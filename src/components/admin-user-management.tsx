import { useEffect, useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { createManagedUserSchema, managedRoleSchema } from "@/lib/managed-users";
import type { z } from "zod";

type ManagedRole = z.infer<typeof managedRoleSchema>;
export type CreateManagedUserInput = z.infer<typeof createManagedUserSchema>;

export function CreateManagedUserCard({
  isPending,
  error,
  resetKey,
  onCreate,
}: {
  isPending: boolean;
  error: string | undefined;
  resetKey: number;
  onCreate: (data: CreateManagedUserInput) => void;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<ManagedRole>("student");
  const [audience, setAudience] = useState<"none" | "kids" | "adults">("none");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (resetKey === 0) return;
    setFullName("");
    setEmail("");
    setRole("student");
    setAudience("none");
    setPassword("");
  }, [resetKey]);

  function submit(event: FormEvent) {
    event.preventDefault();
    onCreate({
      fullName,
      email,
      role,
      audience: audience === "none" ? null : audience,
      ...(password.trim() ? { password } : {}),
    });
    setPassword("");
  }

  return (
    <section className="rounded-3xl border bg-card p-6">
      <h2 className="font-display text-2xl font-semibold">Crear una cuenta</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Crea una cuenta para una persona y define su rol inicial. Después podrás asignarla a un
        grupo, matricularla o vincularla como acudiente.
      </p>
      <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={submit}>
        <div className="space-y-2">
          <Label htmlFor="managed-user-name">Nombre completo</Label>
          <Input
            id="managed-user-name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="managed-user-email">Correo electrónico</Label>
          <Input
            id="managed-user-email"
            type="email"
            autoComplete="email"
            required
            maxLength={255}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="managed-user-role">Rol inicial</Label>
          <Select value={role} onValueChange={(value) => setRole(value as ManagedRole)}>
            <SelectTrigger id="managed-user-role">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="student">Estudiante</SelectItem>
              <SelectItem value="teacher">Profesor</SelectItem>
              <SelectItem value="guardian">Acudiente</SelectItem>
              <SelectItem value="admin">Administrador</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="managed-user-audience">Categoría académica</Label>
          <Select value={audience} onValueChange={(value) => setAudience(value as typeof audience)}>
            <SelectTrigger id="managed-user-audience">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Sin categoría</SelectItem>
              <SelectItem value="adults">Adultos</SelectItem>
              <SelectItem value="kids">Niños</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="managed-user-password">Contraseña inicial (opcional)</Label>
          <Input
            id="managed-user-password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            maxLength={128}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <p className="text-xs leading-5 text-muted-foreground">
            La cuenta debe confirmar el correo. Si dejas este campo vacío, podrá definir su
            contraseña desde el enlace de confirmación.
          </p>
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive sm:col-span-2">
            {error}
          </p>
        )}
        <div className="sm:col-span-2">
          <Button type="submit" disabled={isPending || fullName.trim().length < 2 || !email.trim()}>
            {isPending ? "Creando…" : "Crear cuenta"}
          </Button>
        </div>
      </form>
    </section>
  );
}

export function ManagedUserStatus({ active }: { active: boolean }) {
  return (
    <Badge variant={active ? "default" : "destructive"}>{active ? "Activa" : "Desactivada"}</Badge>
  );
}
