import { createServerFn } from "@tanstack/react-start";
import { englishModules, englishVerbs } from "@/content/ingles";

export const getEnglishGuide = createServerFn({ method: "GET" }).handler(async () => ({
  modules: englishModules.map((module) => ({
    id: module.id,
    slug: module.slug,
    short: module.short,
    title: module.title,
    summary: module.summary,
    sections: module.sections,
  })),
  verbs: englishVerbs,
}));
