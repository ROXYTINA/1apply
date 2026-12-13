/**
 * Canonical data model: the one shared vocabulary every provider is mapped to.
 * See docs/data-dictionary.md for the field-by-field mapping from each provider's native format.
 *
 * All identifiers and personal records in this prototype are fictional.
 */
import { z } from "zod";

// ---------------------------------------------------------------------------
// Primitives and code lists
// ---------------------------------------------------------------------------

/** ISO 8601 calendar date, YYYY-MM-DD, and a real date (no 2008-02-31). */
export const IsoDate = z.iso.date();

/** ISO 8601 timestamp with offset, e.g. 2026-12-12T09:30:00.000Z. */
export const IsoDateTime = z.iso.datetime({ offset: true });

/**
 * An organizer-style reference such as DOC-0001 or EXAM-0001: letters, then a dash, then 4 digits.
 * The organizers' sandbox uses this shape for document and exam references.
 */
const ORGANIZER_REF = /^[A-Z][A-Z0-9-]*-\d{4}$/;

/** Fictional national ID: 9 digits (our fixtures) or an organizer reference like DOC-0002. */
export const NationalId = z
  .string()
  .refine((v) => /^\d{9}$/.test(v) || ORGANIZER_REF.test(v), "nationalId must be 9 digits or look like DOC-0001");

/** Fictional BacII exam number: DEMO260001 (our fixtures) or an organizer reference like EXAM-0001. */
export const ExamNo = z
  .string()
  .refine((v) => /^DEMO\d{6}$/.test(v) || ORGANIZER_REF.test(v), "examNo must look like DEMO260001 or EXAM-0001");

/**
 * Official MoP 2023 village code. Only checked here as a digit string;
 * whether it exists is checked against the real registry (see createLocatedSchema).
 */
export const VillageCode = z.string().regex(/^\d+$/, "villageCode must be digits");

export const BilingualText = z.object({
  km: z.string().min(1),
  en: z.string().min(1),
});

/** BacII grades. A–E are passing grades, F is a fail. */
export const GRADES = ["A", "B", "C", "D", "E", "F"] as const;
export const Grade = z.enum(GRADES);

/** Canonical BacII subject codes. */
export const SUBJECT_CODES = ["KHM", "MATH", "PHY", "CHEM", "BIO", "HIST", "ENG"] as const;
export const SubjectCode = z.enum(SUBJECT_CODES);

/**
 * IDPoor status. LEVEL_1/LEVEL_2 come from our fixtures. ELIGIBLE means "has a valid IDPoor card, level not given":
 * the organizers' sandbox says eligible or not, with no level.
 */
export const POVERTY_LEVELS = ["NONE", "LEVEL_1", "LEVEL_2", "ELIGIBLE"] as const;
export const PovertyLevel = z.enum(POVERTY_LEVELS);

/** Illustrative X-Road-style identifiers. Demo only, not real CamDX identifiers. */
export const XRoadClientId = z
  .string()
  .regex(/^[A-Z0-9-]+\/[A-Z]+\/[A-Z0-9-]+\/[a-z0-9-]+$/, "expected INSTANCE/CLASS/MEMBER/subsystem");

export const SERVICE_IDS = [
  "CAMDX-DEMO/GOV/MOEYS/exam/bacii-result",
  "CAMDX-DEMO/GOV/MOI/identity/person",
  "CAMDX-DEMO/GOV/IDPOOR/poverty/status",
] as const;
export const ServiceId = z.enum(SERVICE_IDS);

export const DATA_ORIGINS = ["REAL_PUBLIC", "ORGANIZER_SYNTHETIC", "PARTICIPANT_FICTIONAL"] as const;
export const DataOrigin = z.enum(DATA_ORIGINS);

// ---------------------------------------------------------------------------
// Canonical records
// ---------------------------------------------------------------------------

/** From MoI. Minimised: name and birth date only, never the address. */
export const Person = z
  .object({
    nationalId: NationalId,
    name: BilingualText,
    birthDate: IsoDate,
    /** The provider's own stable person reference, when it has one (organizer: PERSON-0001). */
    personRef: z.string().min(1).optional(),
    /** The ministry's own view of this identity. Absent when the source does not say. */
    identityStatus: z.enum(["VERIFIED", "UNVERIFIED"]).optional(),
  })
  .strict();

export const SubjectResult = z
  .object({
    code: SubjectCode,
    grade: Grade,
  })
  .strict();

/** From MoEYS. */
export const ExamResult = z
  .object({
    examNo: ExamNo,
    /** Absent when the source links the record to a person only by reference (organizer: personRef). */
    nationalId: NationalId.optional(),
    examYear: z.number().int().min(2000).max(2100),
    candidateName: BilingualText.optional(),
    birthDate: IsoDate.optional(),
    /** The provider's own person reference, used to cross-check against MoI when names are absent. */
    personRef: z.string().min(1).optional(),
    bacii: z
      .object({
        overallGrade: Grade,
        /** The source's own pass/fail. Kept separate because a source may give a grade for a failed exam. */
        passed: z.boolean(),
        /** Empty when the source gives only an overall grade. */
        subjects: z.array(SubjectResult),
      })
      .strict(),
  })
  .strict();

/** From MoP IDPoor. Minimised: level and validity only, never household details. */
export const PovertyStatus = z
  .object({
    nationalId: NationalId,
    poverty: z
      .object({
        level: PovertyLevel,
        /** null when level is NONE. */
        validUntil: IsoDate.nullable(),
      })
      .strict()
      .refine((p) => (p.level === "NONE") === (p.validUntil === null), {
        message: "validUntil is required for LEVEL_1/LEVEL_2 and must be null for NONE",
      }),
  })
  .strict();

/** A place in the real MoP 2023 administrative hierarchy. */
export const Location = z
  .object({
    villageCode: VillageCode,
    communeCode: z.string().regex(/^\d+$/),
    districtCode: z.string().regex(/^\d+$/),
    provinceCode: z.string().regex(/^\d+$/),
    village: BilingualText,
    commune: BilingualText,
    district: BilingualText,
    province: BilingualText,
  })
  .strict();

export const Consent = z
  .object({
    id: z.string().min(1),
    studentNationalId: NationalId,
    requester: XRoadClientId,
    services: z.array(ServiceId).min(1),
    purpose: BilingualText,
    grantedAt: IsoDateTime,
    expiresAt: IsoDateTime,
    revokedAt: IsoDateTime.nullable(),
  })
  .strict();

export const APPLICATION_STATUSES = ["PENDING", "VERIFIED", "FLAGGED", "FAILED"] as const;
export const ApplicationStatus = z.enum(APPLICATION_STATUSES);

export const Application = z
  .object({
    id: z.string().min(1),
    scholarshipId: z.string().min(1),
    nationalId: NationalId,
    examNo: ExamNo,
    /** null only while the real village list (data/villages_2023.csv) is not loaded. */
    homeVillageCode: VillageCode.nullable(),
    consentId: z.string().min(1),
    submittedAt: IsoDateTime,
    status: ApplicationStatus,
    verified: z
      .object({
        person: Person.nullable(),
        exam: ExamResult.nullable(),
        poverty: PovertyStatus.nullable(),
      })
      .strict(),
    /** Machine-readable reasons, e.g. IDENTITY_MISMATCH, IDPOOR_EXPIRED. */
    flags: z.array(z.string()),
  })
  .strict();

/**
 * What the gateway logs. Metadata only: `.strict()` rejects any extra key,
 * so a response body or a personal field can never slip into the log.
 */
export const ExchangeLogEntry = z
  .object({
    id: z.string().min(1),
    timestamp: IsoDateTime,
    client: XRoadClientId,
    service: ServiceId,
    status: z.number().int().min(100).max(599),
    durationMs: z.number().int().nonnegative(),
  })
  .strict();

// ---------------------------------------------------------------------------
// Registry-aware checks
// ---------------------------------------------------------------------------

/** Anything that can answer "is this an official village code?" (the real CSV registry in the app). */
export type VillageRegistry = { hasVillage: (code: string) => boolean };

/** VillageCode that must also exist in the given registry. */
export const createKnownVillageCode = (registry: VillageRegistry) =>
  VillageCode.refine((code) => registry.hasVillage(code), {
    message: "villageCode is not in the MoP 2023 village list",
  });

/** Application whose home village must exist in the given registry. */
export const createApplicationSchema = (registry: VillageRegistry) =>
  Application.extend({ homeVillageCode: createKnownVillageCode(registry).nullable() });

// ---------------------------------------------------------------------------
// Inferred types
// ---------------------------------------------------------------------------

export type Grade = z.infer<typeof Grade>;
export type SubjectCode = z.infer<typeof SubjectCode>;
export type PovertyLevel = z.infer<typeof PovertyLevel>;
export type ServiceId = z.infer<typeof ServiceId>;
export type DataOrigin = z.infer<typeof DataOrigin>;
export type Person = z.infer<typeof Person>;
export type ExamResult = z.infer<typeof ExamResult>;
export type PovertyStatus = z.infer<typeof PovertyStatus>;
export type Location = z.infer<typeof Location>;
export type Consent = z.infer<typeof Consent>;
export type ApplicationStatus = z.infer<typeof ApplicationStatus>;
export type Application = z.infer<typeof Application>;
export type ExchangeLogEntry = z.infer<typeof ExchangeLogEntry>;

/** Canonical schemas exported as JSON Schema (scripts/gen-json-schema.ts). */
export const CANONICAL_SCHEMAS = {
  Person,
  ExamResult,
  PovertyStatus,
  Location,
  Consent,
  Application,
  ExchangeLogEntry,
} as const;
