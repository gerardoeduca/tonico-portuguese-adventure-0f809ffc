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
  pricing: { cop: number; crc: number; usd: number };
}

export const ACADEMIC_CATALOG: CourseCatalogItem[] = [
  {
    id: "portugues-ninos",
    slug: "portugues-ninos",
    contentKey: "ninos",
    area: "idiomas",
    title: "Olá, Brasil! con Tonico",
    subtitle: "Primer contacto con el portugués para niños",
    hours: "4 semanas · 8 horas en vivo",
    sessions: 4,
    badge: "Niños",
    description:
      "Historias, canciones, juegos y misiones en familia para descubrir el portugués de Brasil con Tonico.",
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
    id: "python",
    slug: "python",
    contentKey: "python",
    area: "tecnologia",
    title: "Python desde cero",
    subtitle: "Programación práctica con Python",
    hours: "96 horas · 2 módulos · 48 sesiones de 2 horas",
    sessions: 48,
    badge: "Profesional",
    description:
      "Aprendizaje progresivo de Python para resolver problemas, automatizar tareas y crear proyectos.",
    highlights: ["Fundamentos", "Práctica aplicada", "Proyectos por módulo"],
    syllabusOverview: [
      { module: "Módulo 1", summary: "Sintaxis, variables, estructuras de control y funciones." },
      { module: "Módulo 2", summary: "Archivos, datos, APIs básicas y proyecto final." },
    ],
    targetAudience:
      "Principiantes en programación y profesionales que quieren automatizar procesos.",
    pricing: { cop: 450000, crc: 70000, usd: 115 },
  },
  {
    id: "excel-365",
    slug: "excel-365",
    contentKey: "excel",
    area: "tecnologia",
    title: "Excel 365: Básico, Intermedio y Avanzado",
    subtitle: "Dominio práctico de hojas de cálculo",
    hours: "48 horas · 24 sesiones de 2 horas",
    sessions: 24,
    badge: "Laboral",
    description:
      "Tres niveles para trabajar con datos, fórmulas, tablas dinámicas, gráficos y automatizaciones.",
    highlights: ["Tres niveles", "Casos laborales", "Análisis de datos"],
    syllabusOverview: [
      { module: "Básico", summary: "Interfaz, formatos, funciones esenciales y organización." },
      { module: "Intermedio", summary: "Funciones lógicas, búsquedas, tablas y gráficos." },
      { module: "Avanzado", summary: "Automatización, macros y modelos analíticos." },
    ],
    targetAudience: "Estudiantes, profesionales y equipos administrativos.",
    pricing: { cop: 280000, crc: 42000, usd: 70 },
  },
  {
    id: "dev-ia",
    slug: "dev-ia",
    contentKey: "dev-ia",
    area: "tecnologia",
    title: "Desarrollo de Software con IA",
    subtitle: "Construcción asistida de aplicaciones reales",
    hours: "316 horas · 158 sesiones de 2 horas",
    sessions: 158,
    badge: "Especializado",
    description:
      "Formación intensiva en desarrollo moderno, integración de modelos de IA y despliegue de soluciones.",
    highlights: ["Programación asistida", "Integración de IA", "Proyectos de software"],
    syllabusOverview: [
      {
        module: "Fundamentos",
        summary: "Bases de programación, arquitectura y control de versiones.",
      },
      { module: "Aplicaciones", summary: "APIs, interfaces, bases de datos y pruebas." },
      { module: "IA y despliegue", summary: "Integración de modelos, seguridad y publicación." },
    ],
    targetAudience: "Desarrolladores, técnicos y profesionales que quieren crear software con IA.",
    pricing: { cop: 1200000, crc: 180000, usd: 300 },
  },
  {
    id: "ia-automatizacion",
    slug: "ia-automatizacion",
    contentKey: "ia-auto",
    area: "tecnologia",
    title: "IA y Automatización de Procesos",
    subtitle: "Optimiza tareas repetitivas con herramientas de IA",
    hours: "32 horas · 16 sesiones de 2 horas",
    sessions: 16,
    badge: "Profesional",
    description:
      "Diseño de flujos, asistentes y automatizaciones para mejorar operaciones y productividad.",
    highlights: ["Automatización práctica", "Análisis de procesos", "Herramientas con IA"],
    syllabusOverview: [
      { module: "Diagnóstico", summary: "Selección de procesos y diseño del flujo objetivo." },
      { module: "Construcción", summary: "Integración de datos, herramientas y asistentes de IA." },
      { module: "Evaluación", summary: "Pruebas, control de calidad y mantenimiento." },
    ],
    targetAudience: "Profesionales, emprendedores y equipos que quieren optimizar procesos.",
    pricing: { cop: 240000, crc: 38000, usd: 60 },
  },
];
