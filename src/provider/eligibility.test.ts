import { describe, expect, it } from "vitest";
import { idpoorAdapter } from "@/providers/idpoor/adapter";
import { moeysAdapter } from "@/providers/moeys/adapter";
import { moiAdapter } from "@/providers/moi/adapter";
import type { Scholarship } from "@/shared/scholarship";
import { assessEligibility } from "./eligibility";
import { listScholarships } from "./scholarships";

// Test-only shortcut: reads fixtures through the adapters directly. The app goes through the gateway.
const loadStudent = async (n: number) => {
  const nationalId = `9000000${String(n).padStart(2, "0")}`;
  const [exam, person, poverty] = await Promise.all([
    moeysAdapter.fetch({ nationalId }),
    moiAdapter.fetch({ nationalId }),
    idpoorAdapter.fetch({ nationalId }),
  ]);
  if (!exam || !person) throw new Error(`fixture student ${n} is incomplete`);
  return {
    nationalId,
    exam: moeysAdapter.toCanonical(exam),
    person: moiAdapter.toCanonical(person),
    poverty: poverty ? idpoorAdapter.toCanonical(poverty) : null,
  };
};

const rural = async (): Promise<Scholarship> => {
  const found = (await listScholarships()).find((s) => s.id === "DEMO-RURAL-FUTURES-2027");
  if (!found) throw new Error("fixture scholarship missing");
  return found;
};

const assess = async (n: number, provinceCode: string | null = null) =>
  assessEligibility({ ...(await loadStudent(n)), scholarship: await rural(), provinceCode, today: "2026-12-12" });

const rule = (result: Awaited<ReturnType<typeof assess>>, id: string) => result.rules.find((r) => r.id === id);

describe("eligibility on the fixture students", () => {
  it("finds MoI and MoEYS consistent for every student except #07", async () => {
    for (let n = 1; n <= 15; n += 1) {
      const result = await assess(n);
      expect(rule(result, "IDENTITY")?.outcome, `student ${n}`).toBe(n === 7 ? "flag" : "met");
    }
  });

  it("#04 failed BacII: not eligible, score 0", async () => {
    const result = await assess(4);
    expect(result.decision).toBe("NOT_ELIGIBLE");
    expect(result.score).toBe(0);
    expect(result.flags).toContain("BACII_FAILED");
  });

  it("#07 name and birth date differ between MoI and MoEYS: needs review", async () => {
    const result = await assess(7);
    expect(result.decision).toBe("NEEDS_REVIEW");
    expect(result.flags).toContain("IDENTITY_MISMATCH");
    expect(rule(result, "IDENTITY")?.text.en).toMatch(/name.*date of birth/);
  });

  it("#10 expired IDPoor card: flagged and no poverty points", async () => {
    const result = await assess(10);
    expect(result.flags).toContain("IDPOOR_EXPIRED");
    expect(rule(result, "IDPOOR")?.points).toBe(0);
  });

  it("a valid IDPoor card and a priority province change the score", async () => {
    const plain = await assess(2, null);
    const priority = await assess(2, "16");
    expect(rule(plain, "IDPOOR")?.outcome).toBe("met");
    expect(rule(plain, "PRIORITY_AREA")?.outcome).toBe("none");
    expect(rule(priority, "PRIORITY_AREA")?.outcome).toBe("met");
    expect(priority.score).toBeGreaterThan(plain.score);
  });

  it("a province outside the priority list gets no area points", async () => {
    const result = await assess(2, "12");
    expect(rule(result, "PRIORITY_AREA")).toMatchObject({ outcome: "not_met", points: 0 });
  });
});
