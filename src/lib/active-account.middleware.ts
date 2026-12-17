import { createMiddleware } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { assertActiveAccount } from "./managed-users";

export const requireActiveSupabaseAuth = createMiddleware({ type: "function" })
  .middleware([requireSupabaseAuth])
  .server(async ({ context, next }) => {
    const { data: profile, error } = await context.supabase
      .from("profiles")
      .select("active")
      .eq("id", context.userId)
      .maybeSingle();

    if (error) throw new Error("No pudimos verificar el estado de tu cuenta.");
    assertActiveAccount(profile?.active);

    return next();
  });
