import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Settings,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { RouteError } from "@/components/route-error";
import { getPortalData } from "@/lib/account.functions";

const portalQuery = queryOptions({ queryKey: ["portal"], queryFn: () => getPortalData() });

export const Route = createFileRoute("/_authenticated/dashboard")({
  loader: ({ context }) => context.queryClient.ensureQueryData(portalQuery),
  errorComponent: RouteError,
  notFoundComponent: () => <p className="p-10 text-center">No encontramos tu espacio.</p>,
  head: () => ({
    meta: [
      { title: "Mi aprendizaje · Gerardo Leyton" },
      { name: "description", content: "Retoma tus cursos y revisa tus actividades y entregas." },
      { property: "og:title", content: "Mi aprendizaje · Gerardo Leyton" },
      { property: "og:description", content: "Tu espacio personal de estudio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const { data } = useSuspenseQuery(portalQuery);
  const isAdmin = data.roles.includes("admin");
  const isTeacher = data.roles.includes("teacher");
  const firstName = data.profile.full_name.trim().split(" ")[0] || "estudiante";
  const ownGroups = data.groups.filter((group) => group.enrolled || isAdmin || isTeacher);
  const completed = data.progress.filter((row) => row.completed).length;
  const pendingHomework = data.submissions.filter((row) => row.grade === null).length;

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
      <section className="relative overflow-hidden rounded-[2rem] bg-primary px-7 py-10 text-primary-foreground sm:px-10 sm:py-12">
        <div className="tile-pattern absolute inset-0 opacity-20" />
        <div className="relative max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-sun">
            Tu espacio de aprendizaje
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            ¡Hola, {firstName}!
          </h1>
          <p className="mt-4 max-w-xl leading-7 text-primary-foreground/75">
            Cada paso cuenta. Conéctate a tus clases, revisa tus materiales y mantén al día tus
            actividades.
          </p>
        </div>
      </section>

      <section className="mt-7 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border bg-card p-5">
          <BookOpen className="size-5 text-primary" />
          <p className="mt-5 text-3xl font-extrabold">{ownGroups.length}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {isAdmin ? "grupos a tu alcance" : "mis grupos"}
          </p>
        </div>
        <div className="rounded-2xl border bg-card p-5">
          <CheckCircle2 className="size-5 text-leaf" />
          <p className="mt-5 text-3xl font-extrabold">{completed}</p>
          <p className="mt-1 text-sm text-muted-foreground">actividades completadas</p>
        </div>
        <div className="rounded-2xl border bg-card p-5">
          <ClipboardList className="size-5 text-accent-foreground" />
          <p className="mt-5 text-3xl font-extrabold">{pendingHomework}</p>
          <p className="mt-1 text-sm text-muted-foreground">entregas esperando nota</p>
        </div>
      </section>

      <div className="mt-10 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Mi recorrido</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">Cursos y grupos</h2>
        </div>
        {isAdmin && (
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/admin">
              <Settings />
              Administrar
            </Link>
          </Button>
        )}
      </div>
      {ownGroups.length ? (
        <section className="mt-5 grid gap-5 lg:grid-cols-2">
          {ownGroups.map((group) => {
            const kids = group.course?.audience === "kids";
            const groupProgress = data.progress.filter(
              (row) => row.course_id === group.course_id && row.completed,
            ).length;
            const contentKey = group.course?.content_key;
            const badgeLabel = kids ? "PORTUGUÉS · NIÑOS" : (group.course?.title ?? "CURSO");
            return (
              <article
                key={group.id}
                className={
                  kids
                    ? "rounded-3xl border border-sun bg-kids p-6 text-kids-foreground sm:p-7"
                    : "rounded-2xl border bg-card p-6 sm:p-7"
                }
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="max-w-[240px] truncate rounded-full bg-secondary px-3 py-1.5 text-xs font-bold text-secondary-foreground">
                    {badgeLabel}
                  </span>
                  <span className="rounded-full bg-sun/50 p-2 text-sun-foreground">
                    {kids ? <Sparkles className="size-5" /> : <BookOpen className="size-5" />}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-3xl font-semibold">{group.course?.title}</h3>
                <p className="mt-1 font-semibold text-primary">{group.name}</p>
                <div className="mt-5 space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <CalendarDays className="size-4 shrink-0" />
                    Clases online en vivo
                  </p>
                  <p className="flex items-center gap-2">
                    <Users className="size-4 shrink-0" />
                    {group.schedule || "Horario por confirmar con el docente"}
                  </p>
                </div>
                {group.enrolled && (
                  <div className="mt-6 text-sm font-semibold">
                    Actividades completadas: {groupProgress}
                  </div>
                )}
                <div className="mt-6 flex flex-wrap gap-3">
                  {group.meeting_url ? (
                    <Button
                      asChild
                      className="rounded-full bg-emerald-600 text-white hover:bg-emerald-700"
                    >
                      <a href={group.meeting_url} target="_blank" rel="noopener noreferrer">
                        <Video className="mr-1.5 size-4" />
                        Unirme a clase en vivo
                        <ArrowRight className="ml-1 size-4" />
                      </a>
                    </Button>
                  ) : (
                    <Button variant="outline" className="rounded-full" disabled>
                      <Video className="mr-1.5 size-4 opacity-60" />
                      Clase en vivo · enlace por definir
                    </Button>
                  )}
                  {contentKey === "ninos" ? (
                    <Button asChild variant="secondary" className="rounded-full">
                      <Link to="/portal-ninos">
                        Entrar al portal de niños
                        <ArrowRight />
                      </Link>
                    </Button>
                  ) : contentKey === "adultos" ? (
                    <Button asChild variant="secondary" className="rounded-full">
                      <Link to="/aula-adultos">
                        Entrar al curso
                        <ArrowRight />
                      </Link>
                    </Button>
                  ) : contentKey === "ingles" ? (
                    <Button asChild variant="secondary" className="rounded-full">
                      <Link to="/aula-ingles">
                        Entrar al English Guide
                        <ArrowRight />
                      </Link>
                    </Button>
                  ) : null}
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <section className="mt-5 rounded-3xl border border-dashed bg-card p-10 text-center">
          <BookOpen className="mx-auto size-9 text-primary" />
          <h3 className="mt-4 font-display text-2xl font-semibold">
            Tu recorrido está por comenzar
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            {isAdmin
              ? "Crea el primer grupo y asigna profesores y estudiantes desde Administración."
              : "Cuando el administrador complete tu matrícula, tu curso aparecerá aquí."}
          </p>
          {isAdmin && (
            <Button asChild className="mt-5">
              <Link to="/admin">Crear el primer grupo</Link>
            </Button>
          )}
        </section>
      )}
    </div>
  );
}
