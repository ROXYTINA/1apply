/**
 * Contract tests: every native fixture maps to a valid canonical record,
 * and bad native data is rejected instead of silently mapped.
 *
 * Note: this test file imports all three providers only to test them; providers never import each other.
 */
import { describe, expect, it } from "vitest";
import { ExamResult, Person, PovertyStatus } from "@/shared/schemas";
import { readFixture } from "@/shared/fixtures";
import { idpoorAdapter } from "./idpoor/adapter";
import { IdpoorFixtureFile, type IdpoorStatusRecord } from "./idpoor/native";
import { moeysAdapter } from "./moeys/adapter";
import { MoeysBaciiRecord, MoeysFixtureFile } from "./moeys/native";
import { moiAdapter } from "./moi/adapter";
import { MoiFixtureFile, MoiPersonRecord } from "./moi/native";

describe("MoEYS adapter", () => {
  it("maps every native fixture to a valid canonical ExamResult", async () => {
    const { records } = await readFixture("moeys.json", MoeysFixtureFile);
    expect(records).toHaveLength(15);
    for (const record of records) {
      const canonical = moeysAdapter.toCanonical(record);
      expect(ExamResult.safeParse(canonical).success).toBe(true);
    }
  });

  it("converts DD/MM/YYYY to ISO and keyed scores to subject codes", async () => {
    const record = await moeysAdapter.fetch({ nationalId: "900000001" });
    expect(record).not.toBeNull();
    const canonical = moeysAdapter.toCanonical(record!);
    expect(canonical.birthDate).toBe("2008-03-14");
    expect(canonical.bacii.subjects.map((s) => s.code)).toContain("MATH");
  });

  it("marks an F overall grade as not passed", async () => {
    const record = await moeysAdapter.fetch({ nationalId: "900000004" });
    const canonical = moeysAdapter.toCanonical(record!);
    expect(canonical.bacii.overallGrade).toBe("F");
    expect(canonical.bacii.passed).toBe(false);
  });

  it("returns null for an exam number that doesn't exist", async () => {
    expect(await moeysAdapter.fetch({ nationalId: "900000099" })).toBeNull();
  });

  it("rejects an ISO date where the native format is DD/MM/YYYY", () => {
    const result = MoeysBaciiRecord.safeParse({
      candidate_no: "DEMO260001",
      id_card_no: "900000001",
      candidate_name_kh: "សុខ ដារា",
      candidate_name_en: "SOK DARA",
      dob: "2008-03-14",
      exam_session: "2026",
      result: "B",
      scores: { mathematics: "B" },
    });
    expect(result.success).toBe(false);
  });

  it("rejects an impossible date such as 31/02/2008", () => {
    expect(() =>
      moeysAdapter.toCanonical({
        candidate_no: "DEMO260001",
        id_card_no: "900000001",
        candidate_name_kh: "សុខ ដារា",
        candidate_name_en: "SOK DARA",
        dob: "31/02/2008",
        exam_session: "2026",
        result: "B",
        scores: { mathematics: "B" },
      }),
    ).toThrow();
  });
});

describe("MoI adapter", () => {
  it("maps every native fixture to a valid canonical Person", async () => {
    const { records } = await readFixture("moi.json", MoiFixtureFile);
    for (const record of records) {
      expect(Person.safeParse(moiAdapter.toCanonical(record)).success).toBe(true);
    }
  });

  it("rejects DD/MM/YYYY where the native format is YYYYMMDD", () => {
    const result = MoiPersonRecord.safeParse({
      id_no: "900000001",
      full_name_kh: "សុខ ដារា",
      full_name_latin: "Sok Dara",
      date_of_birth: "14/03/2008",
    });
    expect(result.success).toBe(false);
  });

  it("keeps the identity-mismatch edge case: MoI and MoEYS birth dates differ", async () => {
    const person = moiAdapter.toCanonical((await moiAdapter.fetch({ nationalId: "900000007" }))!);
    const exam = moeysAdapter.toCanonical((await moeysAdapter.fetch({ nationalId: "900000007" }))!);
    expect(person.nationalId).toBe(exam.nationalId);
    expect(person.birthDate).not.toBe(exam.birthDate);
  });
});

describe("IDPoor adapter", () => {
  it("maps every native fixture to a valid canonical PovertyStatus", async () => {
    const { records } = await readFixture("idpoor.json", IdpoorFixtureFile);
    for (const record of records) {
      expect(PovertyStatus.safeParse(idpoorAdapter.toCanonical(record)).success).toBe(true);
    }
  });

  it("maps numeric poor_level to the canonical code list", async () => {
    const level2 = idpoorAdapter.toCanonical((await idpoorAdapter.fetch({ nationalId: "900000003" }))!);
    const none = idpoorAdapter.toCanonical((await idpoorAdapter.fetch({ nationalId: "900000001" }))!);
    expect(level2.poverty.level).toBe("LEVEL_2");
    expect(none.poverty).toEqual({ level: "NONE", validUntil: null });
  });

  it("keeps the expired-card edge case", async () => {
    const status = idpoorAdapter.toCanonical((await idpoorAdapter.fetch({ nationalId: "900000010" }))!);
    expect(status.poverty.validUntil).toBe("2025-06-30");
  });

  it("rejects a poor card with no expiry date", () => {
    const record: IdpoorStatusRecord = {
      member_id_no: "900000002",
      poor_level: 1,
      card_expiry: null,
      village_id: null,
    };
    expect(() => idpoorAdapter.toCanonical(record)).toThrow();
  });
});
