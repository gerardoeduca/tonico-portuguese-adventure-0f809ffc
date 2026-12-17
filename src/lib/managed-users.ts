import { z } from "zod";

export const managedRoleSchema = z.enum(["admin", "teacher", "student", "guardian"]);

export const createManagedUserSchema = z.object({
  fullName: z.string().trim().min(2, "Escribe el nombre completo.").max(120),
  email: z.string().trim().email("Escribe un correo válido.").max(255),
  role: managedRoleSchema,
  audience: z.enum(["kids", "adults"]).nullable(),
  password: z
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres.")
    .max(128)
    .optional(),
});

export const setManagedUserActiveSchema = z.object({
  userId: z.string().uuid(),
  active: z.boolean(),
});

export const sendPasswordRecoverySchema = z.object({
  email: z.string().trim().email("Escribe un correo válido.").max(255),
});

export function assertAdminRole(isAdmin: boolean | null) {
  if (!isAdmin) throw new Error("Esta acción es solo para administradores.");
}

export function assertCanSetManagedUserActive(
  userId: string,
  currentUserId: string,
  active: boolean,
) {
  if (userId === currentUserId && !active) {
    throw new Error("No puedes desactivar tu propia cuenta.");
  }
}

export function assertActiveAccount(active: boolean | null | undefined) {
  if (active !== true) {
    throw new Error("Tu cuenta está desactivada. Contacta al administrador.");
  }
}
