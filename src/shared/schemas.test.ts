import { describe, expect, it } from "vitest";
import {
  type Application,
  createApplicationSchema,
  createKnownVillageCode,
  ExchangeLogEntry,
  type VillageRegistry,
} from "./schemas";

/**
 * Test-only stub registry. The app uses the real MoP 2023 CSV;
 * "10000001" is a placeholder used only in this test and is not presented as a real code.
 */
const stubRegistry: VillageRegistry = { hasVillage: (code) => code === "10000001" };

const baseApplication: Application = {
  id: "app-1",
  scholarshipId: "demo-scholarship",
  nationalId: "900000001",
  examNo: "DEMO260001",
  homeVillageCode: "10000001",
  consentId: "consent-1",
  submittedAt: "2026-12-12T09:00:00.000Z",
  status: "PENDING",
  verified: { person: null, exam: null, poverty: null },
  flags: [],
};

describe("village code validation", () => {
  const KnownVillageCode = createKnownVillageCode(stubRegistry);

  it("accepts a code that is in the registry", () => {
    expect(KnownVillageCode.safeParse("10000001").success).toBe(true);
  });

  it("rejects a code that isn't in the registry", () => {
    expect(KnownVillageCode.safeParse("10000002").success).toBe(false);
  });

  it("rejects free text", () => {
    expect(KnownVillageCode.safeParse("Phum Thmei").success).toBe(false);
  });

  it("rejects an application whose home village is unknown", () => {
    const schema = createApplicationSchema(stubRegistry);
    expect(schema.safeParse(baseApplication).success).toBe(true);
    expect(schema.safeParse({ ...baseApplication, homeVillageCode: "99999999" }).success).toBe(false);
  });
});

describe("ExchangeLogEntry", () => {
  const entry = {
    id: "log-1",
    timestamp: "2026-12-12T09:00:00.000Z",
    client: "CAMDX-DEMO/GOV/SCHOLARSHIP-FUND/apply",
    service: "CAMDX-DEMO/GOV/MOEYS/exam/bacii-result",
    status: 200,
    durationMs: 512,
  };

  it("accepts metadata", () => {
    expect(ExchangeLogEntry.safeParse(entry).success).toBe(true);
  });

  it("rejects any extra field, so a body or personal data can't be logged", () => {
    expect(ExchangeLogEntry.safeParse({ ...entry, body: { name: "x" } }).success).toBe(false);
    expect(ExchangeLogEntry.safeParse({ ...entry, nationalId: "900000001" }).success).toBe(false);
  });
});
