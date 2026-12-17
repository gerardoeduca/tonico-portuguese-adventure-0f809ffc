import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarDays, ChevronRight, GraduationCap, LayoutDashboard, MessageCircle, ShieldCheck, Sparkles, Volume2 } from "lucide-react";
import tonicoAsset from "@/assets/tonico-saludo.png.asset.json";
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
  head: () => ({ meta: [
    { title: "Mi escuela · Gerardo Leyton" },
    { name: "description", content: "Portugués desde cero para adultos y niños: cursos independientes de 4 semanas y 8 horas en vivo. Consulta la oferta y comparte tu disponibilidad." },
    { property: "og:title", content: "Mi escuela · Gerardo Leyton" },
    { property: "og:description", content: "Dos cursos iniciales de 4 semanas y 8 horas en vivo, para adultos y niños. Sin certificación oficial; horarios por definir." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: HomePage,
});

function formatCatalogPrice(value: number, currency: "COP" | "CRC" | "USD") {
  if (currency === "USD") return `$${value.toLocaleString("es-CO")} USD`;
  if (currency === "CRC") return `₡${value.toLocaleString("es-CO")}`;
  return `$${value.toLocaleString("es-CO")} COP`;
}

function CourseCatalog() {
  return (
    <section id="catalogo" className="mt-10 scroll-mt-24" aria-label="Catálogo académico">
      <div className="section-heading">
        <h2>Explora nuestros programas</h2>
        <span>Catálogo completo</span>
      </div>
      <Tabs defaultValue="idiomas" className="mt-5">
        <TabsList className="grid h-auto w-full grid-cols-2 rounded-2xl">
          <TabsTrigger value="idiomas" className="py-3">Idiomas</TabsTrigger>
          <TabsTrigger value="tecnologia" className="py-3">Tecnología</TabsTrigger>
        </TabsList>
        {(["idiomas", "tecnologia"] as const).map((area) => (
          <TabsContent key={area} value={area} className="mt-5">
            <div className="grid gap-5 lg:grid-cols-2">
              {ACADEMIC_CATALOG.filter((course) => course.area === area).map((course) => (
                <CatalogCard key={course.id} course={course} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

function CatalogCard({ course }: { course: CourseCatalogItem }) {
  return (
    <article className="rounded-3xl border bg-card p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-secondary px-3 py-1.5 text-xs font-bold text-primary">
          {course.badge}
        </span>
        <span className="text-right text-xs font-semibold text-muted-foreground">
          {course.sessions} sesiones
        </span>
      </div>
      <h3 className="mt-5 font-display text-2xl font-semibold">{course.title}</h3>
      <p className="mt-1 font-semibold text-primary">{course.subtitle}</p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{course.description}</p>
      <p className="mt-4 text-sm font-bold">{course.hours}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {course.highlights.map((highlight) => (
          <span key={highlight} className="rounded-full border px-3 py-1 text-xs">
            {highlight}
          </span>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-muted/50 p-3 text-center">
        <div><p className="text-xs text-muted-foreground">COP</p><p className="mt-1 font-bold">{formatCatalogPrice(course.pricing.cop, "COP")}</p></div>
        <div><p className="text-xs text-muted-foreground">CRC</p><p className="mt-1 font-bold">{formatCatalogPrice(course.pricing.crc, "CRC")}</p></div>
        <div><p className="text-xs text-muted-foreground">USD</p><p className="mt-1 font-bold">{formatCatalogPrice(course.pricing.usd, "USD")}</p></div>
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        {course.classroomRoute && (
          <Button variant="secondary" asChild className="rounded-xl">
            <Link to={course.classroomRoute as "/portal-ninos" | "/aula-adultos" | "/ingles"}>
              Explorar el aula
              <ArrowRight />
            </Link>
          </Button>
        )}
        <Button
          className="rounded-xl"
          onClick={() => {
            document.querySelector("#matricula")?.scrollIntoView({ behavior: "smooth" });
            window.dispatchEvent(new CustomEvent("academic-course-selected", { detail: course.slug }));
          }}
        >
          Inscribirme
          <ArrowRight />
        </Button>
      </div>
    </article>
  );
}

function EnrollmentSection() {
  const [courseSlug, setCourseSlug] = useState(ACADEMIC_CATALOG[0]?.slug ?? "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("CO");

  useEffect(() => {
    const handler = (event: Event) => {
      const slug = (event as CustomEvent<string>).detail;
      if (slug) setCourseSlug(slug);
    };
    window.addEventListener("academic-course-selected", handler);
    return () => window.removeEventListener("academic-course-selected", handler);
  }, []);

  const selectedCourse = ACADEMIC_CATALOG.find((course) => course.slug === courseSlug);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!selectedCourse) return;
    const message = [
      "Hola, Gerardo Leyton · Educación para el Futuro.",
      `Quiero inscribirme en: ${selectedCourse.title}.`,
      `Nombre: ${name}`,
      `Correo: ${email}`,
      `WhatsApp: ${phone}`,
      `País: ${country === "CO" ? "Colombia" : "Costa Rica"}`,
      `Precio de referencia: COP ${selectedCourse.pricing.cop.toLocaleString("es-CO")} · CRC ${selectedCourse.pricing.crc.toLocaleString("es-CO")} · USD ${selectedCourse.pricing.usd}`,
    ].join("\n");
    window.open(`https://wa.me/573208775543?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="matricula" className="mt-10 scroll-mt-24 rounded-3xl border bg-card p-6 sm:p-8">
      <p className="eyebrow">MATRÍCULA</p>
      <h2 className="mt-2 text-3xl font-bold">Reserva tu lugar</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Completa tus datos y envía la solicitud por WhatsApp. La matrícula y el cupo se confirman después del pago y su revisión.
      </p>
      <form className="mt-6 grid gap-5 lg:grid-cols-[1fr_.75fr]" onSubmit={submit}>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="course">Curso</Label>
            <select id="course" required value={courseSlug} onChange={(event) => setCourseSlug(event.target.value)} className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm">
              {ACADEMIC_CATALOG.map((course) => <option key={course.slug} value={course.slug}>{course.title}</option>)}
            </select>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label htmlFor="name">Nombre</Label><Input id="name" required minLength={2} maxLength={120} value={name} onChange={(event) => setName(event.target.value)} /></div>
            <div className="space-y-2"><Label htmlFor="email">Correo electrónico</Label><Input id="email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label htmlFor="phone">Teléfono / WhatsApp</Label><Input id="phone" required value={phone} onChange={(event) => setPhone(event.target.value)} /></div>
            <div className="space-y-2"><Label htmlFor="country">País</Label><select id="country" value={country} onChange={(event) => setCountry(event.target.value)} className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"><option value="CO">Colombia</option><option value="CR">Costa Rica</option></select></div>
          </div>
          <Button type="submit" className="rounded-xl">Confirmar por WhatsApp<ArrowRight /></Button>
        </div>
        <aside className="rounded-2xl bg-secondary/50 p-5">
          <h3 className="font-bold">Medios de pago</h3>
          <ul className="mt-3 space-y-2 text-sm leading-6">
            <li><strong>Nequi / Daviplata:</strong> 3208775543</li>
            <li><strong>Llaves:</strong> @GLR928</li>
            <li><strong>PayPal:</strong> gerardoleytoneduca@gmail.com</li>
            <li><strong>Costa Rica:</strong> SINPE Móvil acordado por WhatsApp.</li>
          </ul>
        </aside>
      </form>
    </section>
  );
}

function HomePage() {
  const auth = useAuth();
  const { data: offer } = useSuspenseQuery(offerQuery);
  return <div className="school-layout">
    <aside className="school-sidebar">
      <Brand className="school-brand" />
      <p className="sidebar-caption">ESCUELA VIRTUAL</p>
      <nav aria-label="Navegación de la escuela" className="school-nav">
        <Link to="/" className="is-active"><LayoutDashboard />Mi escuela</Link>
        <Link to="/portal-ninos"><Sparkles />Espacio de niños<ChevronRight /></Link>
        <Link to="/aula-adultos"><BookOpen />Espacio de adultos<ChevronRight /></Link>
        <a href="#catalogo"><GraduationCap />Catálogo académico</a>
        <a href="#matricula"><CalendarDays />Inscribirme</a>
        <a href="#encuesta"><CalendarDays />Interés y disponibilidad</a>
        <a href="#contacto"><MessageCircle />Ayuda y contacto</a>
      </nav>
      <div className="sidebar-bottom"><GraduationCap /><p>Aprender hoy.<br /><strong>Transformar el mañana.</strong></p><span>Gerardo Leyton</span></div>
    </aside>
    <div className="school-workspace">
      <header className="school-topbar"><div><span className="hidden sm:inline">Escuela virtual</span><ChevronRight className="hidden size-4 sm:block" /><strong>Mi escuela</strong></div><Button asChild className="h-11 rounded-xl"><Link to={auth.isAuthenticated ? "/dashboard" : "/auth"}>{auth.isAuthenticated ? "Mi aula" : "Entrar a mi aula"}<ArrowRight /></Link></Button></header>
      <main className="school-content">
        <div className="welcome-heading"><div><p className="eyebrow">PORTUGUÉS DE BRASIL</p><h1>Tu lugar para aprender.</h1><p>Elige tu espacio. Cada edad, una forma de descubrir el portugués.</p></div><span className="school-label"><span />Escuela Gerardo Leyton</span></div>
        <section className="school-welcome" aria-label="Acceso a tu aprendizaje"><div className="welcome-icon"><GraduationCap /></div><div><h2>¡Bem-vindo a tu escuela!</h2><p>Entra para retomar tus lecciones, practicar y ver tus avances.</p></div><Button asChild variant="secondary" className="h-11 rounded-xl"><Link to={auth.isAuthenticated ? "/dashboard" : "/auth"}>Continuar mi aprendizaje<ArrowRight /></Link></Button></section>
        <div className="section-heading"><h2>Tres espacios. Un mismo propósito.</h2><span>Aprende desde cero</span></div>
        <section className="learning-spaces" aria-label="Espacios de aprendizaje">
          <article className="kids-space">
            <div className="course-copy"><span className="course-tag"><Sparkles className="size-4" />PARA NIÑOS</span><h2>Olá, Brasil! con Tonico</h2><p><strong>4 semanas · 8 horas en vivo</strong><br />Una clase de 2 horas por semana.</p><p>Tonico guía el primer contacto con el portugués: saludos, palabras y situaciones sencillas mediante juegos, canciones e historias, con movimiento y pausas.</p><div className="course-tools"><span>🎵 Canciones</span><span>🎮 Juegos</span><span>⭐ Historias</span></div><Button asChild className="h-12 rounded-2xl"><Link to="/portal-ninos">Entrar con Tonico<ArrowRight /></Link></Button></div>
            <div className="tonico-stage"><span className="tonico-greeting">Oi! ¡Vamos a jugar!</span><img src={tonicoAsset.url} alt="Tonico de cuerpo completo, mascota del espacio de niños" width={777} height={1117} fetchPriority="high" /><span className="tonico-name">Tu compañero Tonico</span></div>
          </article>
          <article className="adults-space"><div className="adult-decoration" aria-hidden="true">Aa<span>Oi.</span></div><div className="course-copy"><span className="course-tag"><BookOpen className="size-4" />PARA ADULTOS</span><h2>Portugués desde cero: primer contacto</h2><p><strong>4 semanas · 8 horas en vivo</strong><br />Una clase de 2 horas por semana.</p><p>Saludos, presentaciones, pronunciación básica y situaciones cotidianas. Un curso inicial corto para probar el idioma; no equivale a completar A1 ni otorga certificación oficial.</p><div className="course-tools"><span><BookOpen />Lecciones</span><span><Volume2 />Conversación</span><span><ShieldCheck />Práctica</span></div><Button asChild variant="secondary" className="h-12 rounded-xl"><Link to="/aula-adultos">Entrar al aula de adultos<ArrowRight /></Link></Button></div></article>
          <article className="adults-space"><div className="adult-decoration" aria-hidden="true">Aa<span>Do.</span></div><div className="course-copy"><span className="course-tag"><BookOpen className="size-4" />PARA ADULTOS</span><h2>English Guide</h2><p><strong>13 módulos · Práctica calificada</strong><br />Tiempos, pronunciación, condicionales y modales.</p><p>Estudia teoría completa, practica con calificación inmediata y completa el simulacro final de 40 preguntas con 100 verbos frecuentes.</p><div className="course-tools"><span><BookOpen />Teoría</span><span><Volume2 />Ejemplos</span><span><ShieldCheck />Examen</span></div><Button asChild variant="secondary" className="h-12 rounded-xl"><Link to="/ingles">Explorar inglés<ArrowRight /></Link></Button></div></article>
        </section>
        <CourseCatalog />
        <EnrollmentSection />
        <LaunchPrices offer={offer} />
        <InterestSurvey googleFormsUrl={offer.google_forms_url} />
        <section className="study-guide" aria-label="Cómo funciona tu escuela"><div><span>01</span><p><strong>Abre tu semana</strong>Todo el material, en orden.</p></div><div><span>02</span><p><strong>Escucha y practica</strong>Usa el portugués desde hoy.</p></div><div><span>03</span><p><strong>Revisa tus avances</strong>Retoma donde lo dejaste.</p></div></section>
        <section id="contacto" className="school-contact"><div className="contact-info"><p className="eyebrow">ESTAMOS PARA ACOMPAÑARTE</p><h2>¿Necesitas una mano?</h2><p>Consulta sobre tu acceso o sobre los cursos. Escríbenos por WhatsApp o deja tu mensaje aquí.</p><WhatsAppButtons /><div className="course-date"><CalendarDays /><span>Cursos iniciales de 4 semanas · 8 horas<br /><strong>Inicio y horarios por definir con las respuestas</strong></span></div></div><div className="contact-panel"><h3>Escribe a la escuela</h3><ContactForm /></div></section>
        <footer className="school-footer"><span>© 2026 Gerardo Leyton · Educación para el Futuro</span><span>Tu aprendizaje empieza aquí.</span></footer>
      </main>
    </div>
  </div>;
}
