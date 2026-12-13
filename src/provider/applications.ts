/**
 * The scholarship portal's applications (in memory for the demo).
 * A draft is created after the student consents; each institution is then verified through
 * the gateway; on submit, eligibility is computed from the verified data only.
 */
import { randomUUID } from "node:crypto";
import type { CreateApplicationRequest, ProviderCode, SubmitResponse, VerifyResponse } from "@/shared/applicationApi";
import type { Eligibility } from "@/shared/eligibilityTypes";
import type { Verification } from "@/shared/gatewayContract";
import { memoryStore } from "@/shared/memoryStore";
import type { Application, ApplicationStatus, DataOrigin, ExamResult, Person, PovertyStatus } from "@/shared/schemas";
import { assessEligibility } from "./eligibility";
import { callGateway, SERVICE_FOR, type GatewayResult } from "@/shared/gatewayClient";
import { findScholarship } from "./scholarships";

type Verified<T> = { data: T; verification: Verification; dataOrigin: DataOrigin };

type Draft = CreateApplicationRequest & {
  id: string;
  client: string;
  person: Verified<Person> | null;
  exam: Verified<ExamResult> | null;
  /** undefined: not asked yet. null: IDPoor has no record for this student. */
  poverty: Verified<PovertyStatus> | null | undefined;
  submitted: SubmitResponse | null;
};

const drafts = () => memoryStore("applications", () => new Map<string, Draft>());

export const createDraft = async (request: CreateApplicationRequest): Promise<Draft | null> => {
  const scholarship = await findScholarship(request.scholarshipId);
  if (!scholarship) return null;
  const draft: Draft = {
    ...request,
    id: randomUUID(),
    client: scholarship.client,
    person: null,
    exam: null,
    poverty: undefined,
    submitted: null,
  };
  drafts().set(draft.id, draft);
  return draft;
};

export const findDraft = (id: string): Draft | null => drafts().get(id) ?? null;

const toVerified = <T>(result: GatewayResult<T>): Verified<T> | null =>
  result.ok ? { data: result.data, verification: result.verification, dataOrigin: result.dataOrigin } : null;

const toVerifyResponse = (provider: ProviderCode, result: GatewayResult<unknown>): VerifyResponse => {
  if (result.ok) {
    return { provider, outcome: "verified", status: result.status, code: null, verification: result.verification };
  }
  // IDPoor having no record is a normal answer: the student simply has no IDPoor card.
  const noRecord = provider === "IDPOOR" && result.code === "NOT_FOUND";
  return { provider, outcome: noRecord ? "no_record" : "error", status: result.status, code: result.code, verification: null };
};

/** Asks one institution, through the gateway, and keeps the verified record on the draft. */
export const verifyWith = async (draft: Draft, provider: ProviderCode, origin: string): Promise<VerifyResponse> => {
  const base = { origin, client: draft.client, studentId: draft.nationalId };

  if (provider === "MOEYS") {
    const result = await callGateway(SERVICE_FOR.MOEYS, { ...base, queryValue: draft.nationalId });
    draft.exam = toVerified(result);
    return toVerifyResponse(provider, result);
  }
  if (provider === "MOI") {
    const result = await callGateway(SERVICE_FOR.MOI, { ...base, queryValue: draft.nationalId });
    draft.person = toVerified(result);
    return toVerifyResponse(provider, result);
  }
  const result = await callGateway(SERVICE_FOR.IDPOOR, { ...base, queryValue: draft.nationalId });
  draft.poverty = !result.ok && result.code === "NOT_FOUND" ? null : (toVerified(result) ?? undefined);
  return toVerifyResponse(provider, result);
};

const statusFor = (eligibility: Eligibility): ApplicationStatus =>
  eligibility.flags.some((f) => f === "IDENTITY_MISMATCH" || f === "IDENTITY_UNVERIFIED" || f === "IDPOOR_EXPIRED") ? "FLAGGED" : "VERIFIED";

const verificationsOf = (draft: Draft): SubmitResponse["verifications"] => ({
  ...(draft.exam && { MOEYS: draft.exam.verification }),
  ...(draft.person && { MOI: draft.person.verification }),
  ...(draft.poverty && { IDPOOR: draft.poverty.verification }),
});

const originsOf = (draft: Draft): SubmitResponse["dataOrigins"] => ({
  ...(draft.exam && { MOEYS: draft.exam.dataOrigin }),
  ...(draft.person && { MOI: draft.person.dataOrigin }),
  ...(draft.poverty && { IDPOOR: draft.poverty.dataOrigin }),
});

export type SubmitError = "NOT_FOUND" | "NOT_VERIFIED";

/** Needs MoEYS and MoI verified, and IDPoor answered (a record or "no record"). */
export const submitDraft = async (draft: Draft, today = new Date()): Promise<SubmitResponse | SubmitError> => {
  const scholarship = await findScholarship(draft.scholarshipId);
  if (!scholarship) return "NOT_FOUND";
  if (!draft.exam || !draft.person || draft.poverty === undefined) return "NOT_VERIFIED";

  const eligibility = assessEligibility({
    scholarship,
    nationalId: draft.nationalId,
    person: draft.person.data,
    exam: draft.exam.data,
    poverty: draft.poverty?.data ?? null,
    provinceCode: draft.homeVillageCode?.slice(0, 2) ?? null,
    today: today.toISOString().slice(0, 10),
  });

  const application: Application = draft.submitted?.application ?? {
    id: draft.id,
    scholarshipId: draft.scholarshipId,
    nationalId: draft.nationalId,
    examNo: draft.exam.data.examNo,
    homeVillageCode: draft.homeVillageCode,
    consentId: draft.consentId,
    submittedAt: today.toISOString(),
    status: statusFor(eligibility),
    verified: { person: draft.person.data, exam: draft.exam.data, poverty: draft.poverty?.data ?? null },
    flags: eligibility.flags,
  };
  draft.submitted = { application, eligibility, verifications: verificationsOf(draft), dataOrigins: originsOf(draft) };
  return draft.submitted;
};

/** Submitted applications, newest first. For the scholarship portal dashboard. */
export const listSubmitted = (): SubmitResponse[] =>
  [...drafts().values()]
    .flatMap((d) => (d.submitted ? [d.submitted] : []))
    .sort((a, b) => b.application.submittedAt.localeCompare(a.application.submittedAt));
