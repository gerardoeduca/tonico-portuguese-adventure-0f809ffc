import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, GraduationCap } from "lucide-react";
import type { Exercise } from "@/content/types";
import { ExerciseRunner } from "@/components/exercise-runner";
import { RouteError } from "@/components/route-error";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getClassroom } from "@/lib/classroom.functions";

const englishClassroomQuery = queryOptions({
  queryKey: ["classroom", "ingles"],
  queryFn: () => getClassroom({ data: "ingles" }),
});

export const Route = createFileRoute("/_authenticated/aula-ingles")({
  loader: ({ context }) => context.queryClient.ensureQueryData(englishClassroomQuery),
  errorComponent: RouteError,
  component: EnglishClassroomPage,
});

function toExercise(
  exercise: { id: string; type: "mc"; prompt: string; options: string[] } |
    { id: string; type: "text"; prompt: string; placeholder?: string },
  moduleTitle: string,
): Exercise {
  if (exercise.type === "mc") {
    return {
      id: exercise.id,
      type: "mc",
      title: moduleTitle,
      instructions: "Responde la pregunta.",
      items: [{ prompt: exercise.prompt, options: exercise.options, answer: 0 }],
    };
  }
  return {
    id: exercise.id,
    type: "fill",
    title: moduleTitle,
    instructions: "Escribe la respuesta.",
    items: [{ prompt: exercise.prompt, answers: [""] }],
  };
}

function EnglishClassroomPage() {
  const { data } = useSuspenseQuery(englishClassroomQuery);
  const [selectedModule, setSelectedModule] = useState(1);
  const modules = data.englishModules ?? [];
  const module = modules.find((item) => item.id === selectedModule);
  const completed = useMemo(
    () =>
      data.progress.filter((row) =>
        modules.some((item) =>
          row.activity_key.startsWith(`english-${item.slug}-`),
        ) && row.completed,
      ).length,
    [data.progress, modules],
  );
  const totalActivities = modules.reduce(
    (total, item) => total + item.exercises.length,
    0,
  );

  if (!data.access || !data.course) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <BookOpen className="mx-auto size-10 text-primary" />
        <h1 className="mt-5 font-display text-4xl font-semibold">
          English Guide
        </h1>
        <p className="mt-4 leading-7 text-muted-foreground">{data.reason}</p>
        <Button asChild className="mt-6">
          <Link to="/dashboard"><ArrowLeft />Volver a mi inicio</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="adults-classroom mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[2rem] bg-primary p-7 text-primary-foreground sm:p-9">
        <div className="tile-pattern absolute inset-0 opacity-20" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sun">
              <GraduationCap className="size-4" /> Inglés · English Guide
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
              {data.course.title}
            </h1>
            <p className="mt-3 text-primary-foreground/75">
              Trece módulos con teoría, práctica calificada y examen final.
            </p>
          </div>
          <div className="min-w-56 rounded-2xl bg-card/10 p-5 backdrop-blur">
            <div className="flex items-center justify-between text-sm">
              <span>Tu avance</span>
              <strong>{completed} actividades</strong>
            </div>
            <Progress
              value={totalActivities ? (completed / totalActivities) * 100 : 0}
              className="mt-3 bg-primary-foreground/20"
            />
          </div>
        </div>
      </section>

      <div className="mt-8 grid gap-7 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 px-2 text-xs font-extrabold uppercase tracking-widest text-muted-foreground">
            Recorrido inglés
          </p>
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {modules.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedModule(item.id)}
                className={`flex min-w-52 items-center gap-3 rounded-2xl border bg-card p-3 text-left transition lg:min-w-0 lg:w-full ${
                  item.id === selectedModule ? "border-primary bg-secondary" : "hover:border-primary/40"
                }`}
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted font-display text-lg font-bold">
                  {item.id}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold">{item.short}</span>
                </span>
              </button>
            ))}
          </div>
        </aside>

        {module && (
          <main className="min-w-0">
            <p className="text-sm font-bold text-primary">MÓDULO {module.id}</p>
            <h2 className="mt-1 font-display text-4xl font-semibold">{module.title}</h2>
            <p className="mt-2 text-muted-foreground">{module.summary}</p>

            <Tabs defaultValue="lesson" className="mt-6">
              <TabsList className="grid h-auto w-full grid-cols-2 rounded-2xl">
                <TabsTrigger value="lesson" className="py-3"><BookOpen className="mr-2 size-4" />Teoría</TabsTrigger>
                <TabsTrigger value="practice" className="py-3"><CheckCircle2 className="mr-2 size-4" />Práctica</TabsTrigger>
              </TabsList>
              <TabsContent value="lesson" className="mt-6 space-y-5">
                {(module.sections ?? []).map((section) => (
                  <section key={section.title} className="rounded-2xl border bg-card p-5 sm:p-6">
                    <h3 className="font-display text-xl font-semibold">{section.title}</h3>
                    {section.body && <p className="mt-3 leading-7">{section.body}</p>}
                    {section.formula && (
                      <ul className="mt-4 space-y-2">
                        {section.formula.map((formula) => (
                          <li key={formula} className="rounded-lg border-l-4 border-primary bg-secondary/50 px-4 py-2 text-sm">
                            {formula}
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.table && (
                      <div className="mt-4 overflow-x-auto rounded-xl border">
                        <table className="w-full text-left text-sm">
                          <thead className="bg-primary text-primary-foreground">
                            <tr>{section.table.head.map((heading) => <th key={heading} className="px-3 py-2">{heading}</th>)}</tr>
                          </thead>
                          <tbody>
                            {section.table.rows.map((row, rowIndex) => (
                              <tr key={rowIndex} className="border-t even:bg-muted/50">
                                {row.map((cell, cellIndex) => <td key={cellIndex} className="px-3 py-2 align-top">{cell}</td>)}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    {section.alert && <p className="mt-4 rounded-xl bg-sun/20 p-3 text-sm">{section.alert}</p>}
                  </section>
                ))}
              </TabsContent>
              <TabsContent value="practice" className="mt-6 space-y-5">
                {module.exercises.map((exercise) => {
                  const converted = toExercise(exercise, module.short);
                  const saved = data.progress.find((row) => row.activity_key === exercise.id);
                  return (
                    <ExerciseRunner
                      key={exercise.id}
                      exercise={converted}
                      contentKey="ingles"
                      saved={saved}
                      canSubmit={data.canSubmit}
                      kids={false}
                    />
                  );
                })}
              </TabsContent>
            </Tabs>

            <div className="mt-8 flex items-center justify-between">
              <Button
                variant="outline"
                disabled={selectedModule === 1}
                onClick={() => setSelectedModule((current) => Math.max(1, current - 1))}
              >
                <ArrowLeft />Módulo anterior
              </Button>
              <Button
                variant="outline"
                disabled={selectedModule === modules.length}
                onClick={() => setSelectedModule((current) => Math.min(modules.length, current + 1))}
              >
                Siguiente módulo<ArrowRight />
              </Button>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
