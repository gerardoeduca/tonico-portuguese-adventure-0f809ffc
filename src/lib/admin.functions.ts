import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireActiveSupabaseAuth } from "./active-account.middleware";
import {
  assertAdminRole,
  assertCanSetManagedUserActive,
  createManagedUserSchema,
  sendPasswordRecoverySchema,
  setManagedUserActiveSchema,
} from "./managed-users";
import { parseCourseWeights } from "./course-weights";

export const getAdminData = createServerFn({ method: "GET" })
  .middleware([requireActiveSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data: admin } = await supabase.rpc("has_role", { _role: "admin", _user_id: userId });
    if (!admin) throw new Error("Esta sección es solo para administradores.");
    const [profiles, roles, courses, groups, teachers, enrollments, guardians, submissions, attendance, contacts, interests] = await Promise.all([
      supabase.from("profiles").select("id,full_name,email,audience,active,created_at").order("created_at", { ascending: false }),
      supabase.from("user_roles").select("id,user_id,role"),
      supabase.from("courses").select("id,title,audience,content_key,start_date,end_date,weeks,weights,pass_grade,min_attendance"),
      supabase.from("groups").select("id,name,course_id,schedule,meeting_url,created_at").order("created_at"),
      supabase.from("group_teachers").select("group_id,teacher_id"),
      supabase.from("enrollments").select("group_id,student_id,created_at"),
      supabase.from("guardian_links").select("guardian_id,student_id"),
      supabase.from("submissions").select("id,student_id,course_id,week,grade"),
      supabase.from("attendance").select("group_id,student_id,week,status"),
      supabase.from("contact_submissions").select("id,name,email,audience,message,created_at").order("created_at", { ascending: false }).limit(100),
      supabase.from("course_interest_responses").select("id,country,audience,days,time_windows,created_at").order("created_at", { ascending: false }).limit(1000),
    ]);
    if (profiles.error || roles.error) throw new Error("No pudimos cargar las personas y sus roles.");
    if ([courses, groups, teachers, enrollments, guardians, submissions, attendance].some(result => result.error)) throw new Error("No pudimos cargar los grupos y sus registros. Intenta de nuevo.");
    if (contacts.error) throw new Error("No pudimos cargar las consultas.");
    if (interests.error) throw new Error("No pudimos cargar la disponibilidad.");
    return {
      contacts: contacts.data ?? [],
      interests: interests.data ?? [],
      profiles: profiles.data ?? [], roles: roles.data ?? [], courses: courses.data ?? [],
      groups: groups.data ?? [], teachers: teachers.data ?? [], enrollments: enrollments.data ?? [],
      guardians: guardians.data ?? [], submissions: submissions.data ?? [], attendance: attendance.data ?? [],
      currentUserId: userId,
    };
  });

export const saveGroup = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({
    id: z.string().uuid().optional(), courseId: z.string().uuid(), name: z.string().trim().min(3).max(120),
    schedule: z.string().trim().max(300), meetingUrl: z.union([z.string().url(), z.literal("")]),
  }).parse(data))
  .middleware([requireActiveSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede gestionar grupos.");
    const values = { course_id: data.courseId, name: data.name, schedule: data.schedule, meeting_url: data.meetingUrl };
    const result = data.id
      ? await context.supabase.from("groups").update(values).eq("id", data.id)
      : await context.supabase.from("groups").insert(values);
    if (result.error) throw new Error("No pudimos guardar el grupo.");
    return { ok: true };
  });

export const deleteGroup = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ groupId: z.string().uuid() }).parse(data))
  .middleware([requireActiveSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin, error: roleError } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (roleError) throw new Error("No pudimos verificar tus permisos.");
    if (!admin) throw new Error("Solo el administrador puede eliminar grupos.");

    const [{ count: enrollmentCount, error: enrollmentError }, { count: attendanceCount, error: attendanceError }, { count: announcementCount, error: announcementError }] = await Promise.all([
      context.supabase.from("enrollments").select("student_id", { count: "exact", head: true }).eq("group_id", data.groupId),
      context.supabase.from("attendance").select("group_id", { count: "exact", head: true }).eq("group_id", data.groupId),
      context.supabase.from("announcements").select("id", { count: "exact", head: true }).eq("group_id", data.groupId),
    ]);
    if (enrollmentError || attendanceError || announcementError) {
      throw new Error("No pudimos verificar los registros del grupo.");
    }
    if ((enrollmentCount ?? 0) > 0) {
      throw new Error("No puedes eliminar un grupo que tiene estudiantes matriculados. Desmatricúlalos primero.");
    }
    if ((attendanceCount ?? 0) > 0 || (announcementCount ?? 0) > 0) {
      throw new Error("No puedes eliminar un grupo que conserva asistencias o anuncios.");
    }

    const { error: teacherError } = await context.supabase.from("group_teachers").delete().eq("group_id", data.groupId);
    if (teacherError) throw new Error("No pudimos retirar la asignación del profesor.");
    const { data: deleted, error } = await context.supabase.from("groups").delete().eq("id", data.groupId).select("id");
    if (error || !deleted?.length) throw new Error("No pudimos eliminar el grupo.");
    return { ok: true };
  });

export const enrollStudent = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ groupId: z.string().uuid(), studentId: z.string().uuid() }).parse(data))
  .middleware([requireActiveSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede matricular estudiantes.");
    const [{ data: group }, { data: student }] = await Promise.all([
      context.supabase.from("groups").select("course_id,courses!inner(audience)").eq("id", data.groupId).single(),
      context.supabase.from("profiles").select("audience").eq("id", data.studentId).single(),
    ]);
    if (!group || !student) throw new Error("Revisa el grupo y el estudiante.");
    const audience = (group.courses as unknown as { audience: string }).audience;
    if (student.audience && student.audience !== audience) throw new Error(`Este grupo es para ${audience === "kids" ? "niños" : "adultos"}. Actualiza la categoría del perfil antes de matricular.`);
    const { error } = await context.supabase.from("enrollments").upsert({ group_id: data.groupId, student_id: data.studentId });
    if (error) throw new Error("No pudimos completar la matrícula.");
    return { ok: true };
  });

export const unenrollStudent = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ groupId: z.string().uuid(), studentId: z.string().uuid() }).parse(data))
  .middleware([requireActiveSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin, error: roleError } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (roleError) throw new Error("No pudimos verificar tus permisos.");
    assertAdminRole(admin);
    const { data: removed, error } = await context.supabase.from("enrollments").delete().eq("group_id", data.groupId).eq("student_id", data.studentId).select("student_id");
    if (error || !removed?.length) throw new Error("No pudimos retirar la matrícula. Actualiza la lista.");
    return { ok: true };
  });

export const assignTeacher = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ groupId: z.string().uuid(), teacherId: z.string().uuid() }).parse(data))
  .middleware([requireActiveSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede asignar profesores.");
    const { error } = await context.supabase.from("group_teachers").upsert({ group_id: data.groupId, teacher_id: data.teacherId });
    if (error) throw new Error("No pudimos asignar el profesor.");
    return { ok: true };
  });

export const assignRole = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ userId: z.string().uuid(), role: z.enum(["admin", "teacher", "student", "guardian"]) }).parse(data))
  .middleware([requireActiveSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede asignar roles.");
    const { error } = await context.supabase.from("user_roles").upsert({ user_id: data.userId, role: data.role }, { onConflict: "user_id,role" });
    if (error) throw new Error("No pudimos asignar el rol.");
    return { ok: true };
  });

export const updateProfile = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({
    userId: z.string().uuid(), fullName: z.string().trim().min(2).max(120),
    audience: z.enum(["kids", "adults"]).nullable(),
  }).parse(data))
  .middleware([requireActiveSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede editar perfiles.");
    const { error } = await context.supabase.from("profiles").update({ full_name: data.fullName, audience: data.audience }).eq("id", data.userId);
    if (error) throw new Error("No pudimos actualizar el perfil.");
    return { ok: true };
  });

export const createManagedUser = createServerFn({ method: "POST" })
  .inputValidator((data) => createManagedUserSchema.parse(data))
  .middleware([requireActiveSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: isAdmin, error: permissionError } = await context.supabase.rpc("has_role", {
      _role: "admin",
      _user_id: context.userId,
    });
    if (permissionError) throw new Error("No pudimos verificar tus permisos.");
    assertAdminRole(isAdmin);

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const email = data.email.trim().toLowerCase();
    const { data: created, error: createError } = await supabaseAdmin.auth.admin.inviteUserByEmail(email, {
      data: { full_name: data.fullName },
      redirectTo: getPasswordRedirectUrl(),
    });

    if (createError || !created.user) {
      if (createError?.code === "email_exists" || createError?.code === "user_already_exists") {
        throw new Error("Ya existe una cuenta con este correo.");
      }
      throw new Error("No pudimos crear la cuenta ni enviar su invitación.");
    }

    const { error: passwordError } = await supabaseAdmin.auth.admin.updateUserById(created.user.id, {
      password: data.password ?? `${crypto.randomUUID()}Aa1!`,
    });
    if (passwordError) {
      const { error: cleanupError } = await supabaseAdmin.auth.admin.deleteUser(created.user.id);
      if (cleanupError) {
        console.error("[admin] Could not clean up an invited user after password setup failed", {
          userId: created.user.id,
          code: cleanupError.code,
        });
        throw new Error("No pudimos preparar la contraseña y tampoco limpiar la cuenta incompleta. Solicita revisión técnica.");
      }
      throw new Error("No pudimos preparar la contraseña de la cuenta.");
    }

    const { data: profile, error: profileError } = await supabaseAdmin
      .from("profiles")
      .update({ full_name: data.fullName, audience: data.audience, active: true })
      .eq("id", created.user.id)
      .select("id")
      .maybeSingle();

    if (profileError || !profile) {
      const { error: cleanupError } = await supabaseAdmin.auth.admin.deleteUser(created.user.id);
      if (cleanupError) {
        console.error("[admin] Could not clean up an incomplete managed user", {
          userId: created.user.id,
          code: cleanupError.code,
        });
        throw new Error("No pudimos guardar el perfil y tampoco limpiar la cuenta incompleta. Solicita revisión técnica.");
      }
      throw new Error("No pudimos completar el perfil de la cuenta.");
    }

    const { error: roleError } = await supabaseAdmin
      .from("user_roles")
      .upsert({ user_id: created.user.id, role: data.role }, { onConflict: "user_id,role" });

    if (roleError) {
      const { error: cleanupError } = await supabaseAdmin.auth.admin.deleteUser(created.user.id);
      if (cleanupError) {
        console.error("[admin] Could not clean up a managed user after role assignment failed", {
          userId: created.user.id,
          code: cleanupError.code,
        });
        throw new Error("No pudimos asignar el rol y tampoco limpiar la cuenta incompleta. Solicita revisión técnica.");
      }
      throw new Error("No pudimos asignar el rol a la cuenta.");
    }

    return { ok: true, userId: created.user.id };
  });

export const setManagedUserActive = createServerFn({ method: "POST" })
  .inputValidator((data) => setManagedUserActiveSchema.parse(data))
  .middleware([requireActiveSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: isAdmin, error: permissionError } = await context.supabase.rpc("has_role", {
      _role: "admin",
      _user_id: context.userId,
    });
    if (permissionError) throw new Error("No pudimos verificar tus permisos.");
    assertAdminRole(isAdmin);
    assertCanSetManagedUserActive(data.userId, context.userId, data.active);

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: profile, error: lookupError } = await supabaseAdmin
      .from("profiles")
      .select("active")
      .eq("id", data.userId)
      .maybeSingle();
    if (lookupError || !profile) throw new Error("No pudimos actualizar el estado de la cuenta.");

    const { data: updated, error: updateError } = await supabaseAdmin
      .from("profiles")
      .update({ active: data.active })
      .eq("id", data.userId)
      .select("id")
      .maybeSingle();
    if (updateError || !updated) throw new Error("No pudimos actualizar el estado de la cuenta.");

    const { error: authError } = await supabaseAdmin.auth.admin.updateUserById(data.userId, {
      ban_duration: data.active ? "none" : "876000h",
    });
    if (authError) {
      const { error: rollbackError } = await supabaseAdmin
        .from("profiles")
        .update({ active: profile.active })
        .eq("id", data.userId)
        .select("id")
        .single();
      if (rollbackError) {
        console.error("[admin] Could not roll back a managed user status change", {
          userId: data.userId,
          code: rollbackError.code,
        });
        throw new Error("No pudimos actualizar ni revertir el estado de la cuenta. Solicita revisión técnica.");
      }
      throw new Error("No pudimos actualizar el estado de la cuenta.");
    }

    return { ok: true };
  });

export const sendManagedPasswordRecovery = createServerFn({ method: "POST" })
  .inputValidator((data) => sendPasswordRecoverySchema.parse(data))
  .middleware([requireActiveSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: isAdmin, error: permissionError } = await context.supabase.rpc("has_role", {
      _role: "admin",
      _user_id: context.userId,
    });
    if (permissionError) throw new Error("No pudimos verificar tus permisos.");
    assertAdminRole(isAdmin);

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const email = data.email.trim().toLowerCase();
    const { data: profile, error: profileError } = await supabaseAdmin
      .from("profiles")
      .select("id")
      .eq("email", email)
      .maybeSingle();
    if (profileError) throw new Error("No pudimos procesar la solicitud de recuperación.");
    if (!profile) return { ok: true };

    const { data: authUser, error: authUserError } = await supabaseAdmin.auth.admin.getUserById(profile.id);
    if (authUserError) throw new Error("No pudimos procesar la solicitud de recuperación.");
    if (!authUser.user) return { ok: true };

    const result = authUser.user.email_confirmed_at
      ? await supabaseAdmin.auth.resetPasswordForEmail(email, { redirectTo: getPasswordRedirectUrl() })
      : await supabaseAdmin.auth.resend({
          type: "signup",
          email,
          options: { emailRedirectTo: getPasswordRedirectUrl() },
        });

    if (result.error) {
      console.error("[admin] Password recovery email could not be sent", {
        code: result.error.code,
        status: result.error.status,
      });
      throw new Error("No pudimos enviar el correo de recuperación. Inténtalo de nuevo.");
    }

    return { ok: true };
  });

export const saveCourseWeights = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({
    courseId: z.string().uuid(),
    weights: z.record(z.string(), z.number().int().min(0).max(100)),
  }).parse(data))
  .middleware([requireActiveSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede editar las ponderaciones.");

    const { data: course, error: courseError } = await context.supabase
      .from("courses")
      .select("audience")
      .eq("id", data.courseId)
      .maybeSingle();
    if (courseError || !course) throw new Error("No encontramos el curso.");

    const weights = parseCourseWeights(course.audience, data.weights);
    const { data: saved, error } = await context.supabase
      .from("courses")
      .update({ weights })
      .eq("id", data.courseId)
      .select("id")
      .single();
    if (error || !saved) throw new Error("No pudimos guardar las ponderaciones.");
    return { ok: true };
  });

export const linkGuardian = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ guardianId: z.string().uuid(), studentId: z.string().uuid() }).parse(data))
  .middleware([requireActiveSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (!admin) throw new Error("Solo el administrador puede vincular acudientes.");
    if (data.guardianId === data.studentId) throw new Error("El acudiente y el estudiante deben ser cuentas distintas.");
    const { error } = await context.supabase.from("guardian_links").upsert({ guardian_id: data.guardianId, student_id: data.studentId });
    if (error) throw new Error("No pudimos crear el vínculo.");
    return { ok: true };
  });

export const unlinkGuardian = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ guardianId: z.string().uuid(), studentId: z.string().uuid() }).parse(data))
  .middleware([requireActiveSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { data: admin, error: roleError } = await context.supabase.rpc("has_role", { _role: "admin", _user_id: context.userId });
    if (roleError) throw new Error("No pudimos verificar tus permisos.");
    if (!admin) throw new Error("Solo el administrador puede desvincular acudientes.");
    const { data: removed, error } = await context.supabase
      .from("guardian_links")
      .delete()
      .eq("guardian_id", data.guardianId)
      .eq("student_id", data.studentId)
      .select("guardian_id");
    if (error || !removed?.length) throw new Error("No pudimos retirar el vínculo del acudiente.");
    return { ok: true };
  });

function getPasswordRedirectUrl() {
  const appUrl = process.env["PUBLIC_APP_URL"] ?? "https://brasil-portuguese-learning-path.lovable.app";
  const url = new URL(appUrl);
  if (url.protocol !== "https:" && url.hostname !== "localhost" && url.hostname !== "127.0.0.1") {
    throw new Error("La URL pública de la aplicación debe usar HTTPS.");
  }
  return new URL("/reset-password", url).toString();
}
