/**
 * The student app's calls. It talks to the scholarship portal's API and the consent registry;
 * it never calls a provider. Every response is checked with zod.
 */
import { z } from "zod";
import {
  CreateApplicationResponse,
  SubmitResponse,
  VerifyResponse,
  type CreateApplicationRequest,
  type ProviderCode,
} from "@/shared/applicationApi";
import { DemoAccountsResponse } from "@/shared/demoAccounts";
import { MyRecordsResponse } from "@/shared/recordsApi";
import { GrantConsentResponse, MyConsentsResponse, type ConsentRequest } from "@/shared/consentApi";
import { ExternalScholarship, Scholarship } from "@/shared/scholarship";
import { ExchangeLogEntry, type Consent } from "@/shared/schemas";

const postJson = (url: string, body?: unknown): Promise<Response> =>
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

const parseOk = async <T>(res: Response, schema: z.ZodType<T>): Promise<T> => {
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return schema.parse(await res.json());
};

export const fetchDemoAccounts = async (): Promise<DemoAccountsResponse> =>
  parseOk(await fetch("/api/demo/accounts", { cache: "no-store" }), DemoAccountsResponse);

export const fetchMyRecords = async (nationalId: string): Promise<MyRecordsResponse> =>
  parseOk(await postJson("/api/student/records", { nationalId }), MyRecordsResponse);

export type ScholarshipList = { scholarships: Scholarship[]; external: ExternalScholarship[] };

export const fetchScholarships = async (): Promise<ScholarshipList> =>
  parseOk(
    await fetch("/api/scholarship/scholarships"),
    z.object({ scholarships: z.array(Scholarship), external: z.array(ExternalScholarship) }),
  );

export const grantConsent = async (request: ConsentRequest): Promise<Consent> =>
  (await parseOk(await postJson("/api/camdx/consents", request), GrantConsentResponse)).consent;

export const createApplication = async (request: CreateApplicationRequest): Promise<string> =>
  (await parseOk(await postJson("/api/scholarship/applications", request), CreateApplicationResponse)).id;

export const verifyWith = async (applicationId: string, provider: ProviderCode): Promise<VerifyResponse> => {
  try {
    const res = await postJson(`/api/scholarship/applications/${applicationId}/verify`, { provider });
    return await parseOk(res, VerifyResponse);
  } catch {
    return { provider, outcome: "error", status: 0, code: "NETWORK", verification: null };
  }
};

export const submitApplication = async (applicationId: string): Promise<SubmitResponse> =>
  parseOk(await postJson(`/api/scholarship/applications/${applicationId}/submit`), SubmitResponse);

export const fetchMyConsents = async (studentId: string): Promise<MyConsentsResponse> =>
  parseOk(await fetch(`/api/camdx/consents?studentId=${encodeURIComponent(studentId)}`), MyConsentsResponse);

export const revokeConsent = async (consentId: string): Promise<void> => {
  const res = await postJson(`/api/camdx/consents/${consentId}/revoke`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
};

export const fetchExchangeLog = async (): Promise<ExchangeLogEntry[]> =>
  (await parseOk(await fetch("/api/camdx/log", { cache: "no-store" }), z.object({ entries: z.array(ExchangeLogEntry) })))
    .entries;

/** "missing": the MoP CSVs aren't in data/ yet. */
export const fetchLocationStatus = async (): Promise<"missing" | "error"> => {
  try {
    const res = await fetch("/api/locations");
    const body = z.object({ error: z.object({ code: z.string() }) }).safeParse(await res.json());
    return body.success && body.data.error.code === "LOCATION_DATA_MISSING" ? "missing" : "error";
  } catch {
    return "error";
  }
};
