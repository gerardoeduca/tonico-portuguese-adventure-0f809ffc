import { describe, expect, it } from "vitest";
import { englishModules, englishVerbs } from "@/content/ingles";

describe("English guide content", () => {
  it("contains the complete 13-module guide and 100 verbs", () => {
    expect(englishModules).toHaveLength(13);
    expect(englishVerbs).toHaveLength(100);
    expect(englishModules.map((module) => module.id)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13,
    ]);
  });

  it("contains the 40-question final exam and server-side exercise answers", () => {
    const final = englishModules.find((module) => module.slug === "examen-final");
    expect(final?.exercises).toHaveLength(40);
    expect(final?.exercises.every((exercise) =>
      exercise.type === "mc"
        ? typeof exercise.answer === "string" && exercise.options.length > 1
        : exercise.answer.length > 0,
    )).toBe(true);
  });
});
