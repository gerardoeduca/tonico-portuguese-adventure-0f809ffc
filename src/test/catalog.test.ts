import { describe, expect, it } from "vitest";
import { ACADEMIC_CATALOG } from "@/content/catalog";

describe("Academic catalog", () => {
  it("contains nine courses across languages and technology", () => {
    expect(ACADEMIC_CATALOG).toHaveLength(9);
    expect(ACADEMIC_CATALOG.filter((course) => course.area === "idiomas")).toHaveLength(5);
    expect(ACADEMIC_CATALOG.filter((course) => course.area === "tecnologia")).toHaveLength(4);
  });

  it("uses unique slugs and content keys", () => {
    expect(new Set(ACADEMIC_CATALOG.map((course) => course.slug)).size).toBe(9);
    expect(new Set(ACADEMIC_CATALOG.map((course) => course.contentKey)).size).toBe(9);
  });

  it("includes all catalog prices and classroom routes where available", () => {
    for (const course of ACADEMIC_CATALOG) {
      expect(course.pricing.cop).toBeGreaterThan(0);
      expect(course.pricing.crc).toBeGreaterThan(0);
      expect(course.pricing.usd).toBeGreaterThan(0);
    }
    expect(ACADEMIC_CATALOG.find((course) => course.slug === "ingles")?.classroomRoute).toBe(
      "/aula-ingles",
    );
  });
});
