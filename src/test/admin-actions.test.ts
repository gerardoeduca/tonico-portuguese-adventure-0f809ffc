import { describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => {
    let validate: (input: unknown) => unknown = input => input;
    const chain = {
      inputValidator: (fn: typeof validate) => { validate = fn; return chain; },
      middleware: () => chain,
      handler: (fn: (input: unknown) => unknown) => (input: { data: unknown; context: unknown }) => fn({ ...input, data: validate(input.data) }),
    };
    return chain;
  },
}));
vi.mock("@/lib/active-account.middleware", () => ({ requireActiveSupabaseAuth: {} }));

import { saveGroup, unenrollStudent } from "@/lib/admin.functions";

const groupId = "e3b6c103-cd59-4d05-9e6b-e1c8b416625b";
const studentId = "cf3d11e1-e8a9-4623-ba7c-1af7a9fc600d";
// The mock executes the actual validator and handler; auth middleware is tested separately.
const invoke = (fn: unknown, data: unknown, context: unknown) =>
  (fn as (input: { data: unknown; context: unknown }) => Promise<unknown>)({ data, context });

function context(admin = true, removed = true) {
  const query = {
    eq: vi.fn().mockReturnThis(),
    select: vi.fn().mockResolvedValue({ data: removed ? [{ student_id: studentId }] : [], error: null }),
  };
  const table = {
    delete: vi.fn().mockReturnValue(query),
    update: vi.fn().mockReturnValue({ eq: vi.fn().mockResolvedValue({ error: null }) }),
    insert: vi.fn().mockResolvedValue({ error: null }),
  };
  return { userId: "admin", supabase: { rpc: vi.fn().mockResolvedValue({ data: admin, error: null }), from: vi.fn().mockReturnValue(table) }, query, table };
}

describe("Administrator group actions", () => {
  it("requires admin permissions before editing a group", async () => {
    const ctx = context(false);
    await expect(invoke(saveGroup, { id: groupId, courseId: groupId, name: "Grupo de prueba", schedule: "Lunes", meetingUrl: "" }, ctx)).rejects.toThrow("administrador");
    expect(ctx.supabase.from).not.toHaveBeenCalled();
  });
  it("updates an existing group rather than inserting a duplicate", async () => {
    const ctx = context();
    await invoke(saveGroup, { id: groupId, courseId: groupId, name: "Grupo actualizado", schedule: "Lunes", meetingUrl: "https://meet.google.com/azu-jxao-qjm" }, ctx);
    expect(ctx.table.update).toHaveBeenCalledWith({ course_id: groupId, name: "Grupo actualizado", schedule: "Lunes", meeting_url: "https://meet.google.com/azu-jxao-qjm" });
    expect(ctx.table.insert).not.toHaveBeenCalled();
  });
  it("requires admin permissions before removing a student", async () => {
    const ctx = context(false);
    await expect(invoke(unenrollStudent, { groupId, studentId }, ctx)).rejects.toThrow("administradores");
    expect(ctx.supabase.from).not.toHaveBeenCalled();
  });
  it("removes only the selected enrollment, never academic history", async () => {
    const ctx = context();
    await invoke(unenrollStudent, { groupId, studentId }, ctx);
    expect(ctx.supabase.from).toHaveBeenCalledTimes(1);
    expect(ctx.supabase.from).toHaveBeenCalledWith("enrollments");
    expect(ctx.query.eq.mock.calls).toEqual([["group_id", groupId], ["student_id", studentId]]);
  });
  it("does not report success when no enrollment was removed", async () => {
    await expect(invoke(unenrollStudent, { groupId, studentId }, context(true, false))).rejects.toThrow("retirar la matrícula");
  });
});