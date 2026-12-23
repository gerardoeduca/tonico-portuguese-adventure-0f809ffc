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

import { deleteGroup, saveGroup, unlinkGuardian, unenrollStudent } from "@/lib/admin.functions";

const groupId = "e3b6c103-cd59-4d05-9e6b-e1c8b416625b";
const studentId = "cf3d11e1-e8a9-4623-ba7c-1af7a9fc600d";
const guardianId = "d98e5d6e-07b1-42b8-8ee8-d43a3f51b925";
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

function crudContext({
  admin = true,
  enrollmentCount = 0,
  attendanceCount = 0,
  announcementCount = 0,
  guardianRemoved = true,
  groupRemoved = true,
} = {}) {
  const counts = { enrollments: enrollmentCount, attendance: attendanceCount, announcements: announcementCount };
  const queries: Record<string, { eq: ReturnType<typeof vi.fn> }> = {};
  const from = vi.fn((tableName: string) => {
    if (tableName in counts) {
      const query = { eq: vi.fn().mockResolvedValue({ count: counts[tableName as keyof typeof counts], error: null }) };
      queries[tableName] = query;
      return { select: vi.fn().mockReturnValue(query) };
    }

    const query = {
      eq: vi.fn().mockReturnThis(),
      select: vi.fn().mockResolvedValue({
        data: tableName === "groups"
          ? groupRemoved ? [{ id: groupId }] : []
          : guardianRemoved ? [{ guardian_id: guardianId }] : [],
        error: null,
      }),
    };
    queries[tableName] = query;
    return { delete: vi.fn().mockReturnValue(query) };
  });
  return {
    supabase: { rpc: vi.fn().mockResolvedValue({ data: admin, error: null }), from },
    queries,
  };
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
  it("deletes only empty groups with no attendance or announcements", async () => {
    const ctx = crudContext();
    await invoke(deleteGroup, { groupId }, ctx);
    expect(ctx.supabase.from.mock.calls.map(([tableName]) => tableName)).toEqual([
      "enrollments",
      "attendance",
      "announcements",
      "group_teachers",
      "groups",
    ]);
  });
  it("blocks group deletion when students are still enrolled", async () => {
    const ctx = crudContext({ enrollmentCount: 1 });
    await expect(invoke(deleteGroup, { groupId }, ctx)).rejects.toThrow("estudiantes matriculados");
    expect(ctx.supabase.from.mock.calls.map(([tableName]) => tableName)).toEqual(["enrollments", "attendance", "announcements"]);
  });
  it("preserves attendance by blocking deletion when a group has attendance records", async () => {
    const ctx = crudContext({ attendanceCount: 1 });
    await expect(invoke(deleteGroup, { groupId }, ctx)).rejects.toThrow("asistencias");
    expect(ctx.supabase.from.mock.calls.map(([tableName]) => tableName)).toEqual(["enrollments", "attendance", "announcements"]);
  });
  it("unlinks only the selected guardian and student pair", async () => {
    const ctx = crudContext();
    await invoke(unlinkGuardian, { guardianId, studentId }, ctx);
    expect(ctx.supabase.from).toHaveBeenCalledWith("guardian_links");
    expect(ctx.queries["guardian_links"]?.eq.mock.calls).toEqual([
      ["guardian_id", guardianId],
      ["student_id", studentId],
    ]);
  });
  it("requires administrator permissions for both new actions", async () => {
    const groupCtx = crudContext({ admin: false });
    await expect(invoke(deleteGroup, { groupId }, groupCtx)).rejects.toThrow("administrador");
    expect(groupCtx.supabase.from).not.toHaveBeenCalled();

    const guardianCtx = crudContext({ admin: false });
    await expect(invoke(unlinkGuardian, { guardianId, studentId }, guardianCtx)).rejects.toThrow("administrador");
    expect(guardianCtx.supabase.from).not.toHaveBeenCalled();
  });
  it("preserves group announcements when deleting a group", async () => {
    const ctx = crudContext({ announcementCount: 1 });
    await expect(invoke(deleteGroup, { groupId }, ctx)).rejects.toThrow("asistencias o anuncios");
    expect(ctx.supabase.from.mock.calls.map(([tableName]) => tableName)).toEqual(["enrollments", "attendance", "announcements"]);
  });
});