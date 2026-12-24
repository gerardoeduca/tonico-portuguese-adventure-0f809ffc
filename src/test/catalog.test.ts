import { describe, expect, it } from "vitest";
import { ACADEMIC_CATALOG } from "@/content/catalog";

describe("Academic catalog", () => {
  it("contains twelve courses across languages and technology", () => {
    expect(ACADEMIC_CATALOG).toHaveLength(12);
    expect(ACADEMIC_CATALOG.filter((course) => course.area === "idiomas")).toHaveLength(5);
    expect(ACADEMIC_CATALOG.filter((course) => course.area === "tecnologia")).toHaveLength(7);
  });

  it("uses unique slugs and content keys", () => {
    expect(new Set(ACADEMIC_CATALOG.map((course) => course.slug)).size).toBe(12);
    expect(new Set(ACADEMIC_CATALOG.map((course) => course.contentKey)).size).toBe(12);
  });

  it("includes all catalog prices and classroom routes where available", () => {
    for (const course of ACADEMIC_CATALOG) {
      if (course.status === "upcoming") {
        expect(course.pricing).toBeNull();
        continue;
      }
      expect(course.pricing?.cop).toBeGreaterThan(0);
      expect(course.pricing?.crc).toBeGreaterThan(0);
      expect(course.pricing?.usd).toBeGreaterThan(0);
    }
    expect(ACADEMIC_CATALOG.find((course) => course.slug === "ingles")?.classroomRoute).toBe(
      "/aula-ingles",
    );
  });

  it.each([
    ["excel", 8, 140000, 25000, 35],
    ["python", 10, 190000, 32000, 45],
    ["ia-auto", 8, 220000, 36000, 50],
    ["apps-lovable", 6, 180000, 28000, 40],
    ["git-github-1", 4, 120000, 20000, 30],
    ["git-github-2", 4, 130000, 22000, 32],
  ])("keeps the approved level or module price and sessions for %s", (key, sessions, cop, crc, usd) => {
    const course = ACADEMIC_CATALOG.find(item => item.contentKey === key);
    expect(course).toBeDefined();
    expect(course?.sessions).toBe(sessions);
    expect(course?.pricing).toEqual({ cop, crc, usd });
    expect(course?.status).not.toBe("upcoming");
  });

  it("keeps software development paused without prices or a syllabus", () => {
    const course = ACADEMIC_CATALOG.find(item => item.contentKey === "dev-ia");
    expect(course?.status).toBe("upcoming");
    expect(course?.pricing).toBeNull();
    expect(course?.syllabusOverview).toEqual([]);
    expect(course?.sessions).toBe(0);
  });
});
