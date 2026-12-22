import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Code2,
  GraduationCap,
  Languages,
  LayoutDashboard,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Brand } from "@/components/brand";
import { ContactForm, WhatsAppButtons } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getCourseOffer } from "@/lib/offer.functions";
import { InterestSurvey, LaunchPrices } from "@/components/course-offer";
import { RouteError } from "@/components/route-error";
import { ACADEMIC_CATALOG, type CourseCatalogItem } from "@/content/catalog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState, type FormEvent } from "react";

const offerQuery = queryOptions({ queryKey: ["course-offer"], queryFn: () => getCourseOffer() });

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(offerQuery),
  errorComponent: RouteError,
  notFoundComponent: () => <p className="p-10">Página no encontrada.</p>,
  head: () => ({
    meta: [
      { title: "Escuela Virtual de Idiomas y Tecnología · Gerardo Leyton" },
      {
        name: "description",
        content:
          "Explora programas de idiomas y tecnología, consulta sus temarios y solicita información sobre matrícula, precios y disponibilidad.",
      },
      { property: "og:title", content: "Escuela Virtual de Idiomas y Tecnología · Gerardo Leyton" },
      {
        property: "og:description",
        content:
          "Explora el catálogo académico y consulta la oferta vigente y la disponibilidad de los cursos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function formatCatalogPrice(value: number, currency: "COP" | "CRC" | "USD") {
  if (currency === "USD") return `$${value.toLocaleString("es-CO")} USD`;
  if (currency === "CRC") return `₡${value.toLocaleString("es-CO")}`;
  return `$${value.toLocaleString("es-CO")} COP`;
}

function ProgramExplorer({
  selectedSlug,
  onSelectCourse,
}: {
  selectedSlug: string;
  onSelectCourse: (slug: string) => void;
}) {
  const [activeArea, setActiveArea] = useState<CourseCatalogItem["area"]>("idiomas");
  const courses = ACADEMIC_CATALOG.filter((course) => course.area === activeArea);
  const selectedCourse = courses.find((course) => course.slug === selectedSlug) ?? courses[0];

  useEffect(() => {
    const selectedCourse = ACADEMIC_CATALOG.find((course) => course.slug === selectedSlug);
    if (selectedCourse && selectedCourse.area !== activeArea) {
      setActiveArea(selectedCourse.area);
    }
  }, [activeArea, selectedSlug]);

  function changeArea(value: string) {
    if (value !== "idiomas" && value !== "tecnologia") return;
    setActiveArea(value);
    const firstCourse = ACADEMIC_CATALOG.find((course) => course.area === value);
    if (firstCourse) onSelectCourse(firstCourse.slug);
  }

  return (
    <section id="catalogo" className="mt-10 scroll-mt-24" aria-label="Catálogo académico">
      <div className="section-heading">
        <h2>Explora la oferta académica</h2>
        <span>Temarios y valores de referencia</span>
      </div>
      <Tabs value={activeArea} onValueChange={changeArea} className="mt-5">
        <TabsList className="grid h-auto w-full grid-cols-2 rounded-2xl">
          <TabsTrigger value="idiomas" className="py-3">
            Idiomas
          </TabsTrigger>
          <TabsTrigger value="tecnologia" className="py-3">
            Tecnología
          </TabsTrigger>
        </TabsList>
        {(["idiomas", "tecnologia"] as const).map((area) => (
          <TabsContent key={area} value={area} className="mt-5">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <div className="space-y-2" aria-label={`Programas de ${area}`}>
                {ACADEMIC_CATALOG.filter((course) => course.area === area).map((course) => (
                  <button
                    key={course.id}
                    type="button"
                    aria-pressed={selectedCourse?.slug === course.slug}
                    onClick={() => onSelectCourse(course.slug)}
                    className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                      selectedCourse?.slug === course.slug
                        ? "border-primary bg-primary/5"
                        : "bg-card hover:bg-muted/60"
                    }`}
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span>
                        <span className="block font-bold">{course.title}</span>
                        <span className="mt-1 block text-sm text-muted-foreground">
                          {course.subtitle}
                        </span>
                      </span>
                      <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold">
                        {course.badge}
                      </span>
                    </span>
                  </button>
                ))}
              </div>

              {selectedCourse ? (
                <article className="rounded-3xl border bg-card p-5 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="rounded-full bg-secondary px-3 py-1.5 text-xs font-bold text-primary">
                        {selectedCourse.badge}
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-semibold">
                        {selectedCourse.title}
                      </h3>
                      <p className="mt-1 font-semibold text-primary">{selectedCourse.subtitle}</p>
                    </div>
                    {selectedCourse.status !== "upcoming" && <span className="text-right text-sm font-semibold text-muted-foreground">
                      {selectedCourse.sessions} sesiones
                    </span>}
                  </div>

                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    {selectedCourse.description}
                  </p>
                  {selectedCourse.status !== "upcoming" && <p className="mt-3 text-sm font-bold">{selectedCourse.hours}</p>}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedCourse.highlights.map((highlight) => (
                      <span key={highlight} className="rounded-full border px-3 py-1 text-xs">
                        {highlight}
                      </span>
                    ))}
                  </div>

                  {selectedCourse.status !== "upcoming" && <h4 className="mt-6 font-bold">Temario general</h4>}
                  <ul className="mt-3 space-y-3">
                    {selectedCourse.syllabusOverview.map((item) => (
                      <li key={item.module} className="rounded-xl bg-muted/50 p-3 text-sm">
                        <strong className="block">{item.module}</strong>
                        <span className="mt-1 block text-muted-foreground">{item.summary}</span>
                      </li>
                    ))}
                  </ul>

                  {selectedCourse.status !== "upcoming" && <p className="mt-4 text-xs leading-5 text-muted-foreground">
                    <strong className="text-foreground">Dirigido a: </strong>
                    {selectedCourse.targetAudience}
                  </p>}

                  <div className="mt-5 rounded-2xl border bg-muted/40 p-4">
                    {selectedCourse.status === "upcoming" ? <p className="text-sm font-semibold">Próximamente · Sin matrícula ni pagos disponibles.</p> : selectedCourse.contentKey === "ninos" ||
                    selectedCourse.contentKey === "adultos" ? (
                      <>
                        <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                          Oferta dinámica de Portugués
                        </p>
                        <p className="mt-2 text-sm leading-5 text-muted-foreground">
                          Consulta las tarifas y fechas de pago vigentes para los cursos
                          introductorios de adultos y niños.
                        </p>
                        <a
                          className="mt-2 inline-block text-sm font-bold text-primary underline"
                          href="#oferta-portugues"
                        >
                          Ver oferta de Portugués
                        </a>
                      </>
                    ) : selectedCourse.pricing ? (
                      <>
                        <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                          Precio por nivel o módulo
                        </p>
                        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                          <div>
                            <p className="text-xs text-muted-foreground">Colombia</p>
                            <p className="mt-1 text-sm font-bold">
                              {formatCatalogPrice(selectedCourse.pricing.cop, "COP")}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Costa Rica</p>
                            <p className="mt-1 text-sm font-bold">
                              {formatCatalogPrice(selectedCourse.pricing.crc, "CRC")}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Internacional</p>
                            <p className="mt-1 text-sm font-bold">
                              {formatCatalogPrice(selectedCourse.pricing.usd, "USD")}
                            </p>
                          </div>
                        </div>
                        <p className="mt-3 text-xs leading-5 text-muted-foreground">
                          Pago por nivel o módulo, no por hora ni por todo el programa. Clases online en vivo en grupos pequeños, no grabadas ni 1 a 1. Confirma disponibilidad antes de pagar.
                        </p>
                      </>
                    ) : null}
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <Button
                      className="flex-1 rounded-xl"
                      onClick={() => {
                        onSelectCourse(selectedCourse.slug);
                        document
                          .querySelector("#matricula")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      {selectedCourse.status === "upcoming" ? "Consultar próxima apertura" : "Solicitar información"}
                      <ArrowRight />
                    </Button>
                    {selectedCourse.classroomRoute && (
                      <Button variant="outline" asChild className="rounded-xl">
                        <Link to={selectedCourse.classroomRoute}>
                          Explorar el aula
                          <ArrowRight />
                        </Link>
                      </Button>
                    )}
                  </div>
                </article>
              ) : (
                <p className="rounded-2xl border border-dashed p-6 text-sm text-muted-foreground">
                  No hay programas disponibles en esta categoría.
                </p>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

function EnrollmentSection({
  selectedSlug,
  onSelectCourse,
}: {
  selectedSlug: string;
  onSelectCourse: (slug: string) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("CO");
  const [otherCountry, setOtherCountry] = useState("");
  const [schedule, setSchedule] = useState("flexible");
  const [formError, setFormError] = useState("");
  const selectedCourse = ACADEMIC_CATALOG.find((course) => course.slug === selectedSlug);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (
      !selectedCourse ||
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      (country === "OTHER" && !otherCountry.trim())
    ) {
      setFormError("Completa tus datos y selecciona un programa para continuar.");
      return;
    }
    const countryLabel =
      country === "CO" ? "Colombia" : country === "CR" ? "Costa Rica" : otherCountry.trim();
    const scheduleLabel =
      schedule === "flexible"
        ? "Flexible / a convenir"
        : schedule === "morning"
          ? "Mañanas (8:00 a. m. a 12:00 m.)"
          : schedule === "afternoon"
            ? "Tardes (2:00 p. m. a 6:00 p. m.)"
            : schedule === "evening"
              ? "Noches (6:00 p. m. a 9:00 p. m.)"
              : "Fines de semana";
    const message = [
      "Hola, Gerardo Leyton · Educación para el Futuro.",
      selectedCourse.status === "upcoming" ? `Quiero consultar la próxima apertura de: ${selectedCourse.title}.` : `Quiero recibir información para inscribirme en: ${selectedCourse.title}.`,
      `Nombre: ${name.trim()}`,
      `Correo: ${email.trim()}`,
      `WhatsApp: ${phone.trim()}`,
      `País: ${countryLabel}`,
      `Horario preferido (no confirmado): ${scheduleLabel}`,
      ...(selectedCourse.status === "upcoming" ? ["Programa en preparación: sin precio ni matrícula disponible."] : selectedCourse.contentKey === "ninos" || selectedCourse.contentKey === "adultos"
        ? ["Precio: consultar la oferta dinámica de los cursos introductorios de Portugués."]
        : selectedCourse.pricing ? [
            `Precio por nivel o módulo: COP ${selectedCourse.pricing.cop.toLocaleString("es-CO")} · CRC ${selectedCourse.pricing.crc.toLocaleString("es-CO")} · USD ${selectedCourse.pricing.usd}`,
          ] : []),
      "Entiendo que esta solicitud no confirma pago ni reserva de cupo.",
    ].join("\n");
    setFormError("");
    window.open(
      `https://wa.me/573208775543?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section id="matricula" className="mt-10 scroll-mt-24 rounded-3xl border bg-card p-6 sm:p-8">
      <p className="eyebrow">SOLICITUD DE INSCRIPCIÓN</p>
      <h2 className="mt-2 text-3xl font-bold">Conversemos sobre tu próximo curso</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Envía tus datos por WhatsApp para consultar disponibilidad, horarios y condiciones. La
        solicitud no reserva cupo ni confirma una matrícula.
      </p>
      <form className="mt-6 grid gap-5 lg:grid-cols-[1fr_.75fr]" onSubmit={submit}>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="course">Programa de interés</Label>
            <select
              id="course"
              required
              value={selectedSlug}
              onChange={(event) => onSelectCourse(event.target.value)}
              className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              <optgroup label="Idiomas">
                {ACADEMIC_CATALOG.filter((course) => course.area === "idiomas").map((course) => (
                  <option key={course.slug} value={course.slug}>
                    {course.title}{course.status === "upcoming" ? " · Próximamente (solo consulta)" : ""}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Tecnología">
                {ACADEMIC_CATALOG.filter((course) => course.area === "tecnologia").map((course) => (
                  <option key={course.slug} value={course.slug}>
                    {course.title}{course.status === "upcoming" ? " · Próximamente (solo consulta)" : ""}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre</Label>
              <Input
                id="name"
                required
                minLength={2}
                maxLength={120}
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input
                id="email"
                type="email"
                required
                maxLength={254}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono / WhatsApp</Label>
              <Input
                id="phone"
                required
                maxLength={40}
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="country">País</Label>
              <select
                id="country"
                value={country}
                onChange={(event) => {
                  setCountry(event.target.value);
                  if (event.target.value !== "OTHER") setOtherCountry("");
                }}
                className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="CO">Colombia</option>
                <option value="CR">Costa Rica</option>
                <option value="OTHER">Otro país</option>
              </select>
            </div>
          </div>
          {country === "OTHER" && (
            <div className="space-y-2">
              <Label htmlFor="other-country">¿Cuál país?</Label>
              <Input
                id="other-country"
                required
                maxLength={80}
                value={otherCountry}
                onChange={(event) => setOtherCountry(event.target.value)}
              />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="schedule">Horario de preferencia (orientativo)</Label>
            <select
              id="schedule"
              value={schedule}
              onChange={(event) => setSchedule(event.target.value)}
              className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="morning">Mañanas (8:00 a. m. a 12:00 m.)</option>
              <option value="afternoon">Tardes (2:00 p. m. a 6:00 p. m.)</option>
              <option value="evening">Noches (6:00 p. m. a 9:00 p. m.)</option>
              <option value="weekends">Fines de semana</option>
              <option value="flexible">Flexible / a convenir</option>
            </select>
            <p className="text-xs text-muted-foreground">
              La disponibilidad y el horario definitivo se confirman con la escuela.
            </p>
          </div>
          {formError && (
            <p role="alert" className="text-sm text-destructive">
              {formError}
            </p>
          )}
          <Button type="submit" className="rounded-xl">
            Enviar solicitud por WhatsApp
            <ArrowRight />
          </Button>
        </div>
        <aside className="rounded-2xl bg-secondary/50 p-5">
          <h3 className="font-bold">Medios de pago</h3>
          <ul className="mt-3 space-y-2 text-sm leading-6">
            <li>
              <strong>Colombia · Nequi / Daviplata:</strong> 320 877 5543
            </li>
            <li>
              <strong>Colombia · Llaves:</strong> @GLR928
            </li>
            <li>
              <strong>Internacional · PayPal:</strong> gerardleython@gmail.com
            </li>
            <li>
              <strong>Costa Rica · SINPE Móvil:</strong> Josué Orlando Díaz Santana · +506 8875 1056.
            </li>
          </ul>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            El pago es por nivel o módulo, no por hora ni por todo el programa. No envíes pagos hasta confirmar por WhatsApp el curso, su disponibilidad y las
            instrucciones correspondientes.
          </p>
        </aside>
      </form>
    </section>
  );
}

function HomePage() {
  const auth = useAuth();
  const { data: offer } = useSuspenseQuery(offerQuery);
  const [selectedSlug, setSelectedSlug] = useState(ACADEMIC_CATALOG[0]?.slug ?? "");
  const languageCount = ACADEMIC_CATALOG.filter((course) => course.area === "idiomas").length;
  const technologyCount = ACADEMIC_CATALOG.filter((course) => course.area === "tecnologia").length;
  const classroomCount = ACADEMIC_CATALOG.filter((course) => course.classroomRoute).length;

  return (
    <div className="school-layout">
      <aside className="school-sidebar">
        <Brand className="school-brand" />
        <p className="sidebar-caption">ESCUELA VIRTUAL</p>
        <nav aria-label="Navegación de la escuela" className="school-nav">
          <Link to="/" className="is-active">
            <LayoutDashboard />
            Mi escuela
          </Link>
          <Link to="/portal-ninos">
            <Sparkles />
            Espacio de niños
            <ChevronRight />
          </Link>
          <Link to="/aula-adultos">
            <BookOpen />
            Espacio de adultos
            <ChevronRight />
          </Link>
          <a href="#catalogo">
            <GraduationCap />
            Catálogo académico
          </a>
          <a href="#matricula">
            <CalendarDays />
            Solicitar información
          </a>
          <a href="#oferta-portugues">
            <CalendarDays />
            Oferta de Portugués
          </a>
          <a href="#encuesta">
            <CalendarDays />
            Disponibilidad de portugués
          </a>
          <a href="#contacto">
            <MessageCircle />
            Ayuda y contacto
          </a>
        </nav>
        <div className="sidebar-bottom">
          <GraduationCap />
          <p>
            Aprender hoy.
            <br />
            <strong>Transformar el mañana.</strong>
          </p>
          <span>Gerardo Leyton</span>
        </div>
      </aside>
      <div className="school-workspace">
        <header className="school-topbar">
          <div>
            <span className="hidden sm:inline">Escuela virtual</span>
            <ChevronRight className="hidden size-4 sm:block" />
            <strong>Idiomas y tecnología</strong>
          </div>
          <Button asChild className="h-11 rounded-xl">
            <Link to={auth.isAuthenticated ? "/dashboard" : "/auth"}>
              {auth.isAuthenticated ? "Mi aprendizaje" : "Entrar a mi aula"}
              <ArrowRight />
            </Link>
          </Button>
        </header>
        <main className="school-content">
          <div className="welcome-heading">
            <div>
              <p className="eyebrow">ESCUELA VIRTUAL · IDIOMAS Y TECNOLOGÍA</p>
              <h1>Aprende nuevas habilidades para tu futuro.</h1>
              <p>
                Explora los programas, revisa sus temarios y consulta con la escuela sobre
                disponibilidad y condiciones.
              </p>
            </div>
            <span className="school-label">
              <span />
              Escuela Gerardo Leyton
            </span>
          </div>

          <section className="school-welcome" aria-label="Acceso a tu aprendizaje">
            <div className="welcome-icon">
              <GraduationCap />
            </div>
            <div>
              <h2>Continúa tu aprendizaje</h2>
              <p>
                Accede a tus cursos, actividades y aulas interactivas desde tu espacio personal.
              </p>
            </div>
            <Button asChild variant="secondary" className="h-11 rounded-xl">
              <Link to={auth.isAuthenticated ? "/dashboard" : "/auth"}>
                {auth.isAuthenticated ? "Ir a mi aprendizaje" : "Iniciar sesión"}
                <ArrowRight />
              </Link>
            </Button>
          </section>

          <section className="mt-8 grid gap-4 sm:grid-cols-3" aria-label="Resumen del catálogo">
            <div className="rounded-2xl border bg-card p-5">
              <Languages className="size-6 text-primary" />
              <p className="mt-3 font-display text-2xl font-bold">
                {languageCount} programas de idiomas
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Portugués, inglés, francés e italiano.
              </p>
            </div>
            <div className="rounded-2xl border bg-card p-5">
              <Code2 className="size-6 text-primary" />
              <p className="mt-3 font-display text-2xl font-bold">
                {technologyCount} programas de tecnología
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Programación, productividad e inteligencia artificial.
              </p>
            </div>
            <div className="rounded-2xl border bg-card p-5">
              <BookOpen className="size-6 text-primary" />
              <p className="mt-3 font-display text-2xl font-bold">
                {classroomCount} aulas interactivas
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Contenido disponible para Portugués e English Guide.
              </p>
            </div>
          </section>

          <ProgramExplorer selectedSlug={selectedSlug} onSelectCourse={setSelectedSlug} />
          <EnrollmentSection selectedSlug={selectedSlug} onSelectCourse={setSelectedSlug} />
          <LaunchPrices offer={offer} />
          <InterestSurvey googleFormsUrl={offer.google_forms_url} />

          <section className="study-guide" aria-label="Cómo elegir tu programa">
            <div>
              <span>01</span>
              <p>
                <strong>Explora el catálogo</strong>Compara programas y temarios.
              </p>
            </div>
            <div>
              <span>02</span>
              <p>
                <strong>Consulta tus opciones</strong>Indica país y horario preferido.
              </p>
            </div>
            <div>
              <span>03</span>
              <p>
                <strong>Confirma con la escuela</strong>Verifica disponibilidad y condiciones antes
                de pagar.
              </p>
            </div>
          </section>

          <section id="contacto" className="school-contact">
            <div className="contact-info">
              <p className="eyebrow">ESTAMOS PARA ACOMPAÑARTE</p>
              <h2>¿Tienes dudas sobre los programas?</h2>
              <p>
                Consulta sobre contenidos, disponibilidad, formas de pago o acceso. Escríbenos por
                WhatsApp o deja tu mensaje aquí.
              </p>
              <WhatsAppButtons />
              <div className="course-date">
                <CalendarDays />
                <span>
                  Orientación personalizada
                  <br />
                  <strong>Fechas y horarios se confirman con la escuela</strong>
                </span>
              </div>
            </div>
            <div className="contact-panel">
              <h3>Escribe a la escuela</h3>
              <ContactForm />
            </div>
          </section>
          <footer className="school-footer">
            <span>© 2026 Gerardo Leyton · Educación para el Futuro</span>
            <span>Tu aprendizaje empieza aquí.</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
