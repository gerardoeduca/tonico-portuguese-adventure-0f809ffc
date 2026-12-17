import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getSession();
    if (!data.session) throw redirect({ to: "/auth" });

    const { data: profile, error } = await supabase
      .from("profiles")
      .select("active")
      .eq("id", data.session.user.id)
      .maybeSingle();
    if (error) throw new Error("No pudimos verificar el estado de tu cuenta.");
    if (!profile?.active) {
      await supabase.auth.signOut({ scope: "local" });
      throw redirect({ to: "/auth" });
    }

    return { user: data.session.user };
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  return <AppShell><Outlet /></AppShell>;
}
