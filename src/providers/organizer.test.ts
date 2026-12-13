/**
 * Tests for the organizer adapters (DATA_SOURCE=organizer). The sandbox is replaced by a fake fetch that
 * answers in the shape of the real responses (data/organizer/samples.json, schema 0.2).
 * No network and no real token: the token below is a made-up test value.
 *
 * Note: imports all three providers only to test them; providers never import each other.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { assessEligibility } from "@/provider/eligibility";
import { listScholarships } from "@/provider/scholarships";
import { idpoorAdapter } from "./idpoor/adapter";
import { moeysAdapter } from "./moeys/adapter";
import { moiAdapter } from "./moi/adapter";
import { OrganizerError, organizerGet, organizerList } from "@/shared/organizerClient";
import { z } from "zod";

const TEST_TOKEN = "camdx_TEST_ONLY_not_a_real_token";

const doc = (n: number, status: string) => ({
  id: `IDENTITY-DOCUMENT-${String(n).padStart(4, "0")}`,
  person_id: `PERSON-${String(n).padStart(4, "0")}`,
  document_type: "NATIONAL_ID",
  document_ref: `DOC-${String(n).padStart(4, "0")}`,
  issued_date: "2025-01-01",
  status,
  source_owner_id: "ORGANIZATION-0001",
});

const person = (n: number, fullName: string, dob: string) => ({
  id: `PERSON-${String(n).padStart(4, "0")}`,
  full_name: fullName,
  full_name_kh: "ឈ្មោះសាកល្បង",
  dob,
  identity_status: "VERIFIED",
  source_owner_id: "ORGANIZATION-0001",
  civil_registration_status: "REGISTERED",
});

const household = (n: number) => ({
  household_id: `HOUSEHOLD-${String(n).padStart(4, "0")}`,
  member_ids: [],
  area_id: "GEO-AREA-0003",
  status: "ACTIVE",
  source_owner_id: "ORGANIZATION-0001",
  relationships: [],
});

const coverage = (id: number, householdId: number, status: string, validUntil: string | undefined, assessedOn = "2026-11-25") => ({
  id: `COVERAGE-${String(id).padStart(4, "0")}`,
  programme_code: "IDPOOR",
  household_id: `HOUSEHOLD-${String(householdId).padStart(4, "0")}`,
  status,
  assessed_on: assessedOn,
  ...(validUntil ? { valid_until: validUntil } : {}),
  source_owner_id: "ORGANIZATION-0005",
  program_record_ref: `COVERAGE-REF-${String(id).padStart(4, "0")}`,
  basis: "HOUSEHOLD_ASSESSMENT",
});

const bacii = (n: number, personN: number, result: string, grade: string | undefined) => ({
  id: `EDUCATION-RECORD-${String(n).padStart(4, "0")}`,
  person_id: `PERSON-${String(personN).padStart(4, "0")}`,
  record_type: "BACII",
  institution_id: "ORGANIZATION-0002",
  exam_ref: `EXAM-${String(n).padStart(4, "0")}`,
  academic_year: "2025-2026",
  result,
  ...(grade ? { grade } : {}),
  source_owner_id: "ORGANIZATION-0002",
  record_authority_id: "ORGANIZATION-0002",
});

// PERSON-0048 passed (grade B) with a valid IDPoor card. PERSON-0049 failed (also graded B, as in the sandbox).
// PERSON-0050 has an ID but no IDPoor record. PERSON-0001's ID document is marked LOST.
const DOCUMENTS = [doc(1, "LOST"), doc(48, "VALID"), doc(49, "VALID"), doc(50, "VALID")];
const PEOPLE = [
  person(1, "MAO Socheata", "1980-01-01"),
  person(48, "LAY Sophea", "2007-05-14"),
  person(49, "KEO Dara", "2007-09-02"),
  person(50, "NOU Vanna", "2007-01-30"),
];
const HOUSEHOLDS: Record<string, ReturnType<typeof household>[]> = {
  "PERSON-0048": [household(1)],
  "PERSON-0049": [household(2)],
  "PERSON-0050": [],
};
const COVERAGES = [coverage(1, 1, "ELIGIBLE", "2027-11-25"), coverage(5, 2, "NOT_ELIGIBLE", "2027-11-25")];
const BACII = [bacii(1, 48, "PASS", "B"), bacii(3, 49, "FAIL", "B")];

type Handler = (url: URL) => { status: number; body: unknown };
let calls: { url: string; authorization: string | null }[] = [];

const page = (items: unknown[], url: URL) => {
  const limit = Number(url.searchParams.get("limit") ?? 20);
  const offset = Number(url.searchParams.get("offset") ?? 0);
  return { items: items.slice(offset, offset + limit), total: items.length, limit, offset };
};

const route: Handler = (url) => {
  const p = url.pathname;
  if (p === "/moi/open-api/v1/identity-documents") return { status: 200, body: page(DOCUMENTS, url) };
  const personMatch = /^\/moi\/open-api\/v1\/people\/(PERSON-\d{4})$/.exec(p);
  if (personMatch) {
    const found = PEOPLE.find((x) => x.id === personMatch[1]);
    return found ? { status: 200, body: found } : { status: 404, body: { code: 404 } };
  }
  const householdMatch = /^\/moi\/open-api\/v1\/people\/(PERSON-\d{4})\/households$/.exec(p);
  if (householdMatch) return { status: 200, body: page(HOUSEHOLDS[householdMatch[1] ?? ""] ?? [], url) };
  if (p === "/mop/open-api/v1/coverages") {
    const wanted = url.searchParams.get("household_id");
    return { status: 200, body: page(COVERAGES.filter((c) => c.household_id === wanted), url) };
  }
  if (p === "/moeys/open-api/v1/education-records") return { status: 200, body: page(BACII, url) };
  return { status: 404, body: { code: 404 } };
};

const installFetch = (handler: Handler = route) => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string | URL, init?: RequestInit) => {
      const url = new URL(String(input));
      const authorization = new Headers(init?.headers).get("authorization");
      calls.push({ url: url.toString(), authorization });
      const { status, body } = handler(url);
      return new Response(JSON.stringify(body), { status, headers: { "x-correlation-id": "test-correlation-id" } });
    }),
  );
};

beforeEach(() => {
  calls = [];
  vi.stubEnv("DATA_SOURCE", "organizer");
  vi.stubEnv("ORGANIZER_API_TOKEN", TEST_TOKEN);
  vi.stubEnv("ORGANIZER_API_BASE_URL", "https://sandbox.test");
  installFetch();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("organizer client", () => {
  it("sends the token only in the Authorization header", async () => {
    await organizerGet("/moi/open-api/v1/people/PERSON-0048", z.object({ id: z.string() }));
    expect(calls[0]?.authorization).toBe(`Bearer ${TEST_TOKEN}`);
    expect(calls[0]?.url).not.toContain(TEST_TOKEN);
  });

  it("never puts the token in an error message", async () => {
    installFetch(() => ({ status: 401, body: { code: 401 } }));
    const error = await organizerGet("/moi/open-api/v1/people/PERSON-0048", z.object({})).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(OrganizerError);
    expect((error as OrganizerError).status).toBe(401);
    expect((error as OrganizerError).correlationId).toBe("test-correlation-id");
    expect((error as OrganizerError).message).not.toContain(TEST_TOKEN);
  });

  it("refuses to call the API without a token", async () => {
    vi.stubEnv("ORGANIZER_API_TOKEN", "");
    await expect(organizerGet("/x", z.object({}))).rejects.toThrow(/ORGANIZER_API_TOKEN/);
    expect(calls).toHaveLength(0);
  });

  it("reads every page of a list", async () => {
    const many = Array.from({ length: 150 }, (_, i) => ({ n: i }));
    installFetch((url) => ({ status: 200, body: page(many, url) }));
    const all = await organizerList("/list", {}, z.object({ n: z.number() }));
    expect(all).toHaveLength(150);
    expect(calls.map((c) => new URL(c.url).searchParams.get("offset"))).toEqual(["0", "100"]);
  });
});

describe("MoI organizer adapter", () => {
  it("finds a student by ID number and maps the person", async () => {
    const native = await moiAdapter.fetch({ nationalId: "DOC-0048" });
    expect(native).not.toBeNull();
    expect(moiAdapter.toCanonical(native!)).toEqual({
      nationalId: "DOC-0048",
      name: { km: "ឈ្មោះសាកល្បង", en: "LAY Sophea" },
      birthDate: "2007-05-14",
      personRef: "PERSON-0048",
      identityStatus: "VERIFIED",
    });
  });

  it("finds a student by person reference, even with no ID document, and reports an unverified identity", async () => {
    installFetch((url) =>
      url.pathname.endsWith("/people/PERSON-0048")
        ? { status: 200, body: { ...PEOPLE[1], identity_status: "UNVERIFIED" } }
        : { status: 404, body: { code: 404 } },
    );
    const native = await moiAdapter.fetch({ nationalId: "PERSON-0048" });
    const canonical = moiAdapter.toCanonical(native!);
    expect(canonical.nationalId).toBe("PERSON-0048");
    expect(canonical.identityStatus).toBe("UNVERIFIED");
    expect(calls.some((c) => c.url.includes("identity-documents"))).toBe(false);
  });

  it("labels the data as organizer synthetic", () => {
    expect(moiAdapter.dataOrigin).toBe("ORGANIZER_SYNTHETIC");
  });

  it("treats a lost ID document as no record", async () => {
    expect(await moiAdapter.fetch({ nationalId: "DOC-0001" })).toBeNull();
  });

  it("returns no record for an unknown ID number", async () => {
    expect(await moiAdapter.fetch({ nationalId: "DOC-9999" })).toBeNull();
  });
});

describe("MoEYS organizer adapter", () => {
  it("maps a passed BacII record", async () => {
    const native = await moeysAdapter.fetch({ nationalId: "DOC-0048" });
    const canonical = moeysAdapter.toCanonical(native!);
    expect(canonical).toEqual({
      examNo: "EXAM-0001",
      examYear: 2026,
      personRef: "PERSON-0048",
      bacii: { overallGrade: "B", passed: true, subjects: [] },
    });
  });

  it("takes pass or fail from result, not from the grade: a failed record graded B is not passed", async () => {
    const native = await moeysAdapter.fetch({ nationalId: "DOC-0049" });
    const canonical = moeysAdapter.toCanonical(native!);
    expect(canonical.bacii.passed).toBe(false);
    expect(canonical.bacii.overallGrade).toBe("B");
  });

  it("returns no record for a person with no BacII record", async () => {
    expect(await moeysAdapter.fetch({ nationalId: "DOC-0050" })).toBeNull();
  });

  it("uses F for a failed record with no usable grade, and rejects a passed one with none", async () => {
    installFetch((url) => ({
      status: 200,
      body: page([bacii(7, 48, "FAIL", undefined), bacii(8, 49, "PASS", "excellent")], url),
    }));
    const failed = await moeysAdapter.fetch({ nationalId: "PERSON-0048" });
    expect(moeysAdapter.toCanonical(failed!).bacii.overallGrade).toBe("F");
    const passed = await moeysAdapter.fetch({ nationalId: "PERSON-0049" });
    expect(() => moeysAdapter.toCanonical(passed!)).toThrow(/grade/);
  });
});

describe("IDPoor organizer adapter", () => {
  it("follows ID number, person, household, coverage", async () => {
    const native = await idpoorAdapter.fetch({ nationalId: "DOC-0048" });
    expect(idpoorAdapter.toCanonical(native!)).toEqual({
      nationalId: "DOC-0048",
      poverty: { level: "ELIGIBLE", validUntil: "2027-11-25" },
    });
  });

  it("maps NOT_ELIGIBLE to no card", async () => {
    const native = await idpoorAdapter.fetch({ nationalId: "DOC-0049" });
    expect(idpoorAdapter.toCanonical(native!).poverty).toEqual({ level: "NONE", validUntil: null });
  });

  it("returns no record when the household has no IDPoor coverage", async () => {
    expect(await idpoorAdapter.fetch({ nationalId: "DOC-0050" })).toBeNull();
  });

  it("maps an EXPIRED coverage to a card that is past its date", async () => {
    COVERAGES.push(coverage(60, 3, "EXPIRED", "2026-06-30"));
    HOUSEHOLDS["PERSON-0050"] = [household(3)];
    try {
      const native = await idpoorAdapter.fetch({ nationalId: "DOC-0050" });
      expect(idpoorAdapter.toCanonical(native!).poverty).toEqual({ level: "ELIGIBLE", validUntil: "2026-06-30" });
    } finally {
      COVERAGES.pop();
      HOUSEHOLDS["PERSON-0050"] = [];
    }
  });

  it("uses the most recently assessed coverage", async () => {
    COVERAGES.push(coverage(61, 1, "NOT_ELIGIBLE", "2028-01-01", "2026-12-01"));
    try {
      const native = await idpoorAdapter.fetch({ nationalId: "DOC-0048" });
      expect(idpoorAdapter.toCanonical(native!).poverty.level).toBe("NONE");
    } finally {
      COVERAGES.pop();
    }
  });
});

describe("eligibility on organizer data", () => {
  const assess = async (nationalId: string, examStudent = nationalId) => {
    const [personNative, examNative, povertyNative] = await Promise.all([
      moiAdapter.fetch({ nationalId }),
      moeysAdapter.fetch({ nationalId: examStudent }),
      idpoorAdapter.fetch({ nationalId }),
    ]);
    const scholarship = (await listScholarships()).find((s) => s.id === "DEMO-RURAL-FUTURES-2027")!;
    return assessEligibility({
      scholarship,
      nationalId,
      person: moiAdapter.toCanonical(personNative!),
      exam: moeysAdapter.toCanonical(examNative!),
      poverty: povertyNative ? idpoorAdapter.toCanonical(povertyNative) : null,
      provinceCode: null,
      today: "2026-12-12",
    });
  };

  it("links MoI and MoEYS by person reference and gives full IDPoor points for an eligible card", async () => {
    const result = await assess("DOC-0048");
    expect(result.rules.find((r) => r.id === "IDENTITY")?.outcome).toBe("met");
    expect(result.rules.find((r) => r.id === "IDPOOR")?.points).toBe(35);
    expect(result.decision).toBe("ELIGIBLE");
  });

  it("flags a student whose exam record belongs to a different person", async () => {
    const result = await assess("DOC-0048", "DOC-0049");
    expect(result.rules.find((r) => r.id === "IDENTITY")?.outcome).toBe("flag");
  });

  it("sends an unverified identity to manual review, with its own flag", async () => {
    PEOPLE[1]!.identity_status = "UNVERIFIED";
    try {
      const result = await assess("PERSON-0048");
      expect(result.decision).toBe("NEEDS_REVIEW");
      expect(result.flags).toContain("IDENTITY_UNVERIFIED");
      expect(result.flags).not.toContain("IDENTITY_MISMATCH");
    } finally {
      PEOPLE[1]!.identity_status = "VERIFIED";
    }
  });

  it("is not eligible when the record says FAIL, whatever the grade", async () => {
    const result = await assess("DOC-0049");
    expect(result.decision).toBe("NOT_ELIGIBLE");
    expect(result.score).toBe(0);
  });
});
