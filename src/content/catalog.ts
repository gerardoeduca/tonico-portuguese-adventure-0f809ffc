export interface CourseCatalogItem {
  id: string;
  slug: string;
  contentKey: string;
  area: "idiomas" | "tecnologia";
  title: string;
  subtitle: string;
  hours: string;
  sessions: number;
  badge: string;
  description: string;
  highlights: string[];
  syllabusOverview: { module: string; summary: string }[];
  targetAudience: string;
  classroomRoute?: "/portal-ninos" | "/aula-adultos" | "/aula-ingles";
  status?: "upcoming";
  pricing: { cop: number; crc: number; usd: number } | null;
}

export const ACADEMIC_CATALOG: CourseCatalogItem[] = [
  {
    id: "portugues-ninos",
    slug: "portugues-ninos",
    contentKey: "ninos",
    area: "idiomas",
    title: "Olá, Brasil! con Caju",
    subtitle: "Primer contacto con el portugués para niños",
    hours: "4 semanas · 8 horas en vivo",
    sessions: 4,
    badge: "Niños",
    description:
      "Historias, canciones, juegos y misiones en familia para descubrir el portugués de Brasil con Caju.",
    highlights: ["Canto y movimiento", "Juegos interactivos", "Misiones familiares"],
    syllabusOverview: [
      { module: "Semana 1", summary: "Saludos, nombres y primera conversación." },
      { module: "Semanas 2–3", summary: "Números, colores, escuela, familia y animales." },
      { module: "Semana 4", summary: "Repaso, juego final y presentación." },
    ],
    targetAudience: "Niños con acompañamiento de una persona adulta responsable.",
    classroomRoute: "/portal-ninos",
    pricing: { cop: 99000, crc: 15000, usd: 25 },
  },
  {
    id: "portugues-adultos",
    slug: "portugues-adultos",
    contentKey: "adultos",
    area: "idiomas",
    title: "Portugués desde cero: primer contacto",
    subtitle: "Portugués práctico para adultos principiantes",
    hours: "4 semanas · 8 horas en vivo",
    sessions: 4,
    badge: "Adultos",
    description:
      "Un curso inicial de conversación, pronunciación y situaciones cotidianas, sin certificación oficial.",
    highlights: ["Pronunciación básica", "Situaciones cotidianas", "Práctica guiada"],
    syllabusOverview: [
      { module: "Semanas 1–2", summary: "Saludos, verbos básicos y presentaciones." },
      { module: "Semanas 3–4", summary: "Rutinas, pedidos y conversaciones sencillas." },
    ],
    targetAudience: "Adultos que comienzan desde cero o quieren un primer contacto.",
    classroomRoute: "/aula-adultos",
    pricing: { cop: 99000, crc: 15000, usd: 25 },
  },
  {
    id: "ingles",
    slug: "ingles",
    contentKey: "ingles",
    area: "idiomas",
    title: "English Guide · Gramática y Examen",
    subtitle: "Trece módulos para dominar la gramática esencial",
    hours: "13 módulos + simulacro",
    sessions: 13,
    badge: "Adultos",
    description:
      "Teoría completa, ejemplos traducidos, práctica calificada y un examen integrado de 40 preguntas.",
    highlights: ["100 verbos frecuentes", "Retroalimentación inmediata", "Examen final integrado"],
    syllabusOverview: [
      {
        module: "Módulos 1–7",
        summary: "Tiempos simples, pronunciación, -ing y análisis del pasado.",
      },
      { module: "Módulos 8–12", summary: "Perfectos, futuros, condicionales y verbos modales." },
      { module: "Módulo 13", summary: "Simulacro global de 40 preguntas." },
    ],
    targetAudience:
      "Estudiantes que buscan reforzar gramática inglesa y prepararse para una evaluación.",
    classroomRoute: "/aula-ingles",
    pricing: { cop: 119000, crc: 18000, usd: 30 },
  },
  {
    id: "frances",
    slug: "frances",
    contentKey: "frances",
    area: "idiomas",
    title: "Francés desde cero",
    subtitle: "Comunicación inicial en francés",
    hours: "32 horas por ciclo · 16 sesiones de 2 horas",
    sessions: 16,
    badge: "Adultos",
    description:
      "Base comunicativa para saludarse, presentarse y desenvolverse en situaciones cotidianas en francés.",
    highlights: ["Pronunciación", "Conversación guiada", "Situaciones reales"],
    syllabusOverview: [
      { module: "Ciclo inicial", summary: "Sonidos, saludos, presentación y preguntas básicas." },
      { module: "Ciclo práctico", summary: "Rutinas, compras, viajes y conversación cotidiana." },
    ],
    targetAudience: "Adultos principiantes o estudiantes con conocimientos muy básicos.",
    pricing: { cop: 180000, crc: 28000, usd: 45 },
  },
  {
    id: "italiano",
    slug: "italiano",
    contentKey: "italiano",
    area: "idiomas",
    title: "Italiano desde cero",
    subtitle: "Primeras conversaciones en italiano",
    hours: "32 horas por ciclo · 16 sesiones de 2 horas",
    sessions: 16,
    badge: "Adultos",
    description: "Curso práctico para comprender y producir conversaciones básicas con confianza.",
    highlights: ["Pronunciación italiana", "Diálogos prácticos", "Gramática esencial"],
    syllabusOverview: [
      { module: "Ciclo inicial", summary: "Saludos, artículos, verbos esenciales y presentación." },
      { module: "Ciclo práctico", summary: "Compras, viajes, horarios y conversación cotidiana." },
    ],
    targetAudience: "Adultos sin conocimientos previos o que necesitan reforzar la base.",
    pricing: { cop: 180000, crc: 28000, usd: 45 },
  },
  {
    id: "python", slug: "python", contentKey: "python", area: "tecnologia",
    title: "Python Básico", subtitle: "Primeros pasos en programación, sin experiencia previa",
    hours: "20 horas por módulo · 10 sesiones de 2 horas", sessions: 10, badge: "Principiantes",
    description: "Aprende los fundamentos de Python con ejercicios sencillos y acompañamiento en vivo en grupo pequeño. No es programación avanzada.",
    highlights: ["Desde cero", "Práctica guiada", "Proyecto básico"],
    syllabusOverview: [
      { module: "Primeros pasos", summary: "Entorno de trabajo, variables, tipos de datos, entrada y salida." },
      { module: "Lógica básica", summary: "Condicionales, bucles, listas y diccionarios con ejercicios cotidianos." },
      { module: "Proyecto guiado", summary: "Funciones sencillas, lectura de errores y un pequeño script práctico." },
    ],
    targetAudience: "Personas que comienzan a programar desde cero.",
    pricing: { cop: 190000, crc: 32000, usd: 45 },
  },
  {
    id: "excel-365", slug: "excel-365", contentKey: "excel", area: "tecnologia",
    title: "Excel", subtitle: "Básico, Intermedio y Avanzado · cada nivel se paga por separado",
    hours: "16 horas por nivel · 8 sesiones de 2 horas", sessions: 8, badge: "Por nivel",
    description: "Trabaja con hojas de cálculo mediante casos prácticos en vivo en grupo pequeño. Elige el nivel adecuado a tu experiencia; la tarifa y las 16 horas corresponden a un solo nivel.",
    highlights: ["Tres niveles independientes", "Casos laborales", "Práctica en vivo"],
    syllabusOverview: [
      { module: "Nivel Básico", summary: "Interfaz, formatos, organización de datos y fórmulas esenciales." },
      { module: "Nivel Intermedio", summary: "Funciones lógicas, búsquedas, tablas y gráficos." },
      { module: "Nivel Avanzado", summary: "Tablas dinámicas, análisis de datos e introducción a la automatización." },
    ],
    targetAudience: "Estudiantes, profesionales y equipos administrativos; nivel según experiencia.",
    pricing: { cop: 140000, crc: 25000, usd: 35 },
  },
  {
    id: "dev-ia", slug: "dev-ia", contentKey: "dev-ia", area: "tecnologia",
    title: "Desarrollo de Software con IA", subtitle: "Programa en preparación",
    hours: "", sessions: 0, badge: "Próximamente", status: "upcoming",
    description: "Estamos reestructurando este programa. Próximamente anunciaremos el nuevo plan de estudios, fechas y condiciones. No está abierto a matrícula ni a pagos.",
    highlights: [], syllabusOverview: [], targetAudience: "Por anunciar", pricing: null,
  },
  {
    id: "ia-automatizacion", slug: "ia-automatizacion", contentKey: "ia-auto", area: "tecnologia",
    title: "IA y Automatización (Make, Zapier, Jotform)", subtitle: "Conecta herramientas y ahorra trabajo repetitivo",
    hours: "16 horas por nivel · 8 sesiones de 2 horas", sessions: 8, badge: "Nivel único",
    description: "Automatización práctica con plataformas visuales e IA, sin programación avanzada. Conecta formularios, hojas de cálculo y acciones automáticas en vivo en grupo pequeño.",
    highlights: ["Jotform", "Make y Zapier", "Google Sheets / Excel", "IA práctica"],
    syllabusOverview: [
      { module: "Sesiones 1–2", summary: "Conceptos de automatización, cuentas, conexiones y primer flujo simple." },
      { module: "Sesiones 3–4", summary: "Formularios Jotform y envío automático de datos a Google Sheets o Excel." },
      { module: "Sesiones 5–6", summary: "Escenarios en Make o Zapier: disparador, acción y resultado; correos, tareas y notificaciones." },
      { module: "Sesión 7", summary: "IA responsable para resumir, clasificar y redactar a partir de información estructurada." },
      { module: "Sesión 8", summary: "Proyecto final guiado, revisión y plan de mejora." },
    ],
    targetAudience: "Profesores, estudiantes, emprendedores y trabajadores administrativos.",
    pricing: { cop: 220000, crc: 36000, usd: 50 },
  },
  {
    id: "apps-lovable", slug: "apps-lovable", contentKey: "apps-lovable", area: "tecnologia",
    title: "Seminario: Apps Web con Lovable", subtitle: "El siguiente paso después de IA y Automatización",
    hours: "12 horas por módulo · 6 sesiones de 2 horas", sessions: 6, badge: "Seminario",
    description: "Crea una aplicación web por etapas en un taller práctico en vivo en grupo pequeño. Prepara ideas y prompts antes de generar, utiliza los créditos con cuidado y prioriza los ajustes importantes. No promete creación ilimitada.",
    highlights: ["Lovable", "Prompts cuidados", "Proyecto por etapas", "Uso eficiente de créditos"],
    syllabusOverview: [
      { module: "Sesión 1", summary: "Idea del proyecto, usuario objetivo, pantallas necesarias y prompt maestro." },
      { module: "Sesión 2", summary: "Primera generación guiada con un objetivo concreto y límites definidos." },
      { module: "Sesión 3", summary: "Ajustes de contenido, estructura y navegación." },
      { module: "Sesión 4", summary: "Mejora visual, textos y revisión de errores." },
      { module: "Sesión 5", summary: "Prueba de la app, publicación y correcciones prioritarias." },
      { module: "Sesión 6", summary: "Presentación final y ruta para continuar creando." },
    ],
    targetAudience: "Quienes desean continuar después de IA y Automatización o crear su primera app web guiada.",
    pricing: { cop: 180000, crc: 28000, usd: 40 },
  },
  {
    id: "git-github-1", slug: "git-github-1", contentKey: "git-github-1", area: "tecnologia",
    title: "Seminario: Git y GitHub Práctico · Nivel 1",
    subtitle: "Fundamentos, búsqueda de repositorios y comandos esenciales (sin programación)",
    hours: "8 horas por nivel · 4 sesiones de 2 horas",
    sessions: 4, badge: "Nivel 1",
    description: "Aprende a moverte en GitHub sin saber programar: busca repositorios, programas y descargas seguras, y domina los comandos esenciales de Git desde la terminal y VS Code en grupo pequeño en vivo.",
    highlights: ["Sin programación previa", "Búsqueda y Releases", "Comandos esenciales", "Seguridad (.gitignore)"],
    syllabusOverview: [
      { module: "Sesión 1", summary: "Qué es Git y GitHub, crear cuenta y buscar repositorios, programas y herramientas útiles (filtros, estrellas, licencias, README y Releases)." },
      { module: "Sesión 2", summary: "Comandos esenciales en terminal: git --version, git config, git clone, git status, git add, git commit, git push y git pull." },
      { module: "Sesión 3", summary: "Historial y volver atrás sin miedo (git log, git diff, git restore) y equivalencia visual dentro de VS Code." },
      { module: "Sesión 4", summary: "Qué nunca subir (.gitignore), redactar un README claro y práctica final subiendo tu propio repositorio." },
    ],
    targetAudience: "Estudiantes, emprendedores, docentes y personas sin experiencia en programación.",
    pricing: { cop: 120000, crc: 20000, usd: 30 },
  },
  {
    id: "git-github-2", slug: "git-github-2", contentKey: "git-github-2", area: "tecnologia",
    title: "Seminario: Git y GitHub Práctico · Nivel 2",
    subtitle: "Ramas, colaboración y uso avanzado en GitHub (cada nivel se paga por separado)",
    hours: "8 horas por nivel · 4 sesiones de 2 horas",
    sessions: 4, badge: "Nivel 2",
    description: "Trabaja en paralelo con ramas seguras, colabora con otras personas mediante Pull Requests, organiza proyectos y versiones, y publica tu primera página gratuita con GitHub Pages.",
    highlights: ["Ramas seguras", "Fork y Pull Request", "Issues y Projects", "GitHub Pages"],
    syllabusOverview: [
      { module: "Sesión 1", summary: "Trabajo en paralelo con ramas y copias temporales seguras: git branch, git switch, git merge y git stash." },
      { module: "Sesión 2", summary: "Colaboración real en GitHub: Fork, Pull Requests, revisión de cambios y resolución de conflictos sencillos." },
      { module: "Sesión 3", summary: "Gestión de versiones y proyectos: etiquetas (git tag), Releases, Issues y tableros en GitHub Projects." },
      { module: "Sesión 4", summary: "Publicar una página gratuita con GitHub Pages, introducción conceptual a GitHub Actions y proyecto final colaborativo." },
    ],
    targetAudience: "Quienes completaron el Nivel 1 o ya conocen los comandos básicos (clone, add, commit, push, pull).",
    pricing: { cop: 130000, crc: 22000, usd: 32 },
  },
];
