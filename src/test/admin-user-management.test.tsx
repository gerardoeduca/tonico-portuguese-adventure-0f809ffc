import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CreateManagedUserCard, ManagedUserStatus } from "@/components/admin-user-management";
import {
  assertActiveAccount,
  assertAdminRole,
  assertCanSetManagedUserActive,
  createManagedUserSchema,
} from "@/lib/managed-users";

const validUser = {
  fullName: "Ada Lovelace",
  email: "ada@example.com",
  role: "student",
  audience: null,
};

describe("Managed user validation and permissions", () => {
  it("rejects missing names, invalid emails, short passwords, and unsupported roles", () => {
    expect(createManagedUserSchema.safeParse({ ...validUser, fullName: " " }).success).toBe(false);
    expect(createManagedUserSchema.safeParse({ ...validUser, email: "invalid" }).success).toBe(
      false,
    );
    expect(createManagedUserSchema.safeParse({ ...validUser, password: "short" }).success).toBe(
      false,
    );
    expect(createManagedUserSchema.safeParse({ ...validUser, role: "owner" }).success).toBe(false);
  });

  it("trims valid identity fields and accepts an optional password", () => {
    expect(
      createManagedUserSchema.parse({
        ...validUser,
        fullName: " Ada Lovelace ",
        email: " ADA@example.com ",
      }),
    ).toEqual({
      ...validUser,
      fullName: "Ada Lovelace",
      email: "ADA@example.com",
    });
  });

  it("requires an administrator and an active account", () => {
    expect(() => assertAdminRole(false)).toThrow("Esta acción es solo para administradores.");
    expect(() => assertActiveAccount(false)).toThrow("Tu cuenta está desactivada.");
    expect(() => assertAdminRole(true)).not.toThrow();
    expect(() => assertActiveAccount(true)).not.toThrow();
  });

  it("prevents self-deactivation before any account update", () => {
    expect(() => assertCanSetManagedUserActive("user-1", "user-1", false)).toThrow(
      "No puedes desactivar tu propia cuenta.",
    );
    expect(() => assertCanSetManagedUserActive("user-1", "user-1", true)).not.toThrow();
    expect(() => assertCanSetManagedUserActive("user-2", "user-1", false)).not.toThrow();
  });
});

describe("Managed user administration UI", () => {
  it("shows account creation fields and both account states", () => {
    render(
      <>
        <CreateManagedUserCard
          isPending={false}
          error={undefined}
          resetKey={0}
          onCreate={vi.fn()}
        />
        <ManagedUserStatus active />
        <ManagedUserStatus active={false} />
      </>,
    );

    expect(screen.getByRole("heading", { name: "Crear una cuenta" })).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre completo")).toBeInTheDocument();
    expect(screen.getByLabelText("Correo electrónico")).toBeInTheDocument();
    expect(screen.getByText("Activa")).toBeInTheDocument();
    expect(screen.getByText("Desactivada")).toBeInTheDocument();
  });
});
