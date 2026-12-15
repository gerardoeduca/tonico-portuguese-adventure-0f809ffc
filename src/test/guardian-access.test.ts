import { describe, expect, it } from "vitest";
import { canAccessGuardianPanel } from "@/lib/guardian-access";

describe("Guardian panel access", () => {
  it("allows the administrator without a separate guardian role", () => {
    expect(canAccessGuardianPanel(["admin"])).toBe(true);
  });
  it("retains access for guardians", () => {
    expect(canAccessGuardianPanel(["guardian"])).toBe(true);
  });
  it("does not allow students, teachers or accounts without a role", () => {
    for (const roles of [[], ["student"], ["teacher"]]) {
      expect(canAccessGuardianPanel(roles)).toBe(false);
    }
  });
});
