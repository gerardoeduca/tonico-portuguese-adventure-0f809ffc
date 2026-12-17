import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { BookOpen, CheckCircle2, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { RouteError } from "@/components/route-error";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getEnglishGuide } from "@/lib/english.functions";

const englishGuideQuery = queryOptions({
  queryKey: ["english-guide"],
  queryFn: () => getEnglishGuide(),
});

export const Route = createFileRoute("/ingles")({
  loader: ({ context }) => context.queryClient.ensureQueryData(englishGuideQuery),
  errorComponent: RouteError,
  component: EnglishGuidePage,
});

function EnglishGuidePage() {
  const { data } = useSuspenseQuery(englishGuideQuery);
  const [selectedModule, setSelectedModule] = useState(1);
  const [search, setSearch] = useState("");
  const module = data.modules.find((item) => item.id === selectedModule);
  const filteredVerbs = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return data.verbs;
    return data.verbs.filter((verb) =>
      [verb.base, verb.past, verb.participle, verb.meaning].some((value) =>
        value.toLowerCase().includes(query),
      ),
    );
  }, [data.verbs, search]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <section className="rounded-[2rem] bg-primary p-7 text-primary-foreground sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-sun">
          English Guide
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold sm:text-5xl">
          Inglés con teoría completa y práctica calificada
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-primary-foreground/75">
          Trece módulos, tiempos verbales, condicionales, modales y 100 verbos frecuentes.
        </p>
      </section>

      <Tabs defaultValue="modules" className="mt-8">
        <TabsList className="grid h-auto w-full grid-cols-2 rounded-2xl">
          <TabsTrigger value="modules" className="py-3">Módulos</TabsTrigger>
          <TabsTrigger value="verbs" className="py-3">100 verbos</TabsTrigger>
        </TabsList>
        <TabsContent value="modules" className="mt-7 grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="space-y-2">
            {data.modules.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedModule(item.id)}
                className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                  item.id === selectedModule
                    ? "border-primary bg-secondary"
                    : "bg-card hover:border-primary/40"
                }`}
              >
                <span className="text-xs font-bold text-primary">Módulo {item.id}</span>
                <span className="mt-1 block font-semibold">{item.short}</span>
              </button>
            ))}
          </aside>
          {module && (
            <article>
              <header>
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <BookOpen className="size-4" /> Módulo {module.id}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold">{module.title}</h2>
                <p className="mt-2 text-muted-foreground">{module.summary}</p>
              </header>
              <div className="mt-6 space-y-5">
                {module.sections.map((section) => (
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
                            <tr>
                              {section.table.head.map((heading) => (
                                <th key={heading} className="px-3 py-2">{heading}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {section.table.rows.map((row, rowIndex) => (
                              <tr key={rowIndex} className="border-t even:bg-muted/50">
                                {row.map((cell, cellIndex) => (
                                  <td key={cellIndex} className="px-3 py-2 align-top">{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    {section.alert && (
                      <p className="mt-4 flex gap-2 rounded-xl bg-sun/20 p-3 text-sm">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        {section.alert}
                      </p>
                    )}
                  </section>
                ))}
              </div>
            </article>
          )}
        </TabsContent>
        <TabsContent value="verbs" className="mt-7">
          <div className="relative max-w-lg">
            <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="pl-9"
              placeholder="Buscar verbo, participio o significado"
            />
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{filteredVerbs.length} de 100 verbos</p>
          <div className="mt-4 overflow-x-auto rounded-2xl border">
            <table className="w-full min-w-[580px] text-left text-sm">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  <th className="px-4 py-3">Verbo</th>
                  <th className="px-4 py-3">Pasado</th>
                  <th className="px-4 py-3">Participio</th>
                  <th className="px-4 py-3">Significado</th>
                </tr>
              </thead>
              <tbody>
                {filteredVerbs.map((verb) => (
                  <tr key={verb.base} className="border-t even:bg-muted/50">
                    <th className="px-4 py-3 text-primary">{verb.base}</th>
                    <td className="px-4 py-3">{verb.past}</td>
                    <td className="px-4 py-3 font-semibold">{verb.participle}</td>
                    <td className="px-4 py-3">{verb.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
