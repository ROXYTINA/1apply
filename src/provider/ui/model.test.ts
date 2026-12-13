import { describe, expect, it } from "vitest";
import type { RuleResult } from "@/shared/eligibilityTypes";
import type { PovertyLevel } from "@/shared/schemas";
import { applyFilters, areaOf, computeKpis, idpoorOf, NO_FILTERS, sortForReview, type Row } from "./model";

type RowInput = {
  id: string;
  status?: "VERIFIED" | "FLAGGED";
  village?: string | null;
  area?: RuleResult["outcome"];
  level?: PovertyLevel;
  flags?: string[];
  score?: number;
};

const row = ({ id, status = "VERIFIED", village = null, area, level = "NONE", flags = [], score = 50 }: RowInput): Row => ({
  application: {
    id,
    scholarshipId: "S",
    nationalId: "900000001",
    examNo: "DEMO260001",
    homeVillageCode: village,
    consentId: "c",
    submittedAt: `2026-12-12T09:00:0${id}.000Z`,
    status,
    verified: {
      person: null,
      exam: null,
      poverty: {
        nationalId: "900000001",
        poverty: { level, validUntil: level === "NONE" ? null : "2027-06-30" },
      },
    },
    flags,
  },
  eligibility: {
    decision: "ELIGIBLE",
    score,
    flags,
    rules: area ? [{ id: "PRIORITY_AREA", outcome: area, points: 0, maxPoints: 25, text: { km: "x", en: "x" } }] : [],
  },
  verifications: {},
  dataOrigins: {},
});

const rows = [
  row({ id: "1", village: "16010101", area: "met", level: "LEVEL_1", score: 90 }),
  row({ id: "2", village: "12010101", area: "not_met" }),
  row({ id: "3", status: "FLAGGED", level: "LEVEL_1", flags: ["IDPOOR_EXPIRED"], score: 30 }),
  row({ id: "4", level: "LEVEL_2", score: 90 }),
];

describe("dashboard model", () => {
  it("classifies area from the village code and the priority rule", () => {
    expect(rows.map(areaOf)).toEqual(["priority", "other", "unknown", "unknown"]);
  });

  it("treats an expired IDPoor card as its own class", () => {
    expect(rows.map(idpoorOf)).toEqual(["LEVEL_1", "NONE", "EXPIRED", "LEVEL_2"]);
  });

  it("combines filters", () => {
    expect(applyFilters(rows, NO_FILTERS)).toHaveLength(4);
    expect(applyFilters(rows, { ...NO_FILTERS, area: "priority" }).map((r) => r.application.id)).toEqual(["1"]);
    expect(applyFilters(rows, { ...NO_FILTERS, idpoor: "LEVEL_1" }).map((r) => r.application.id)).toEqual(["1"]);
    expect(applyFilters(rows, { ...NO_FILTERS, status: "FLAGGED", idpoor: "EXPIRED" })).toHaveLength(1);
    expect(applyFilters(rows, { ...NO_FILTERS, status: "FLAGGED", idpoor: "NONE" })).toHaveLength(0);
  });

  it("counts KPIs", () => {
    expect(computeKpis(rows)).toEqual({ applications: 4, verified: 3, flagged: 1, priorityArea: 1 });
  });

  it("lists priority cases first, even with a lower score", () => {
    const poor = row({ id: "5", score: 40 });
    poor.eligibility.rules = [{ id: "IDPOOR", outcome: "met", points: 35, maxPoints: 35, text: { km: "x", en: "x" } }];
    expect(sortForReview([...rows, poor])[0]?.application.id).toBe("5");
    poor.eligibility.decision = "NOT_ELIGIBLE";
    expect(sortForReview([...rows, poor])[0]?.application.id).not.toBe("5");
  });

  it("sorts by score, then newest", () => {
    expect(sortForReview(rows).map((r) => r.application.id)).toEqual(["4", "1", "2", "3"]);
  });
});
