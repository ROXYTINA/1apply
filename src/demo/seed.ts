/**
 * "Submit all demo students": runs the real flow for each demo student over HTTP,
 * exactly as the student app does (consent → application → verify ×3 → submit).
 * Nothing is written to the stores directly, so every exchange appears in the gateway log.
 */
import { z } from "zod";
import { PROVIDER_CODES } from "@/shared/applicationApi";
import { SCHOLARSHIP_FUND_CLIENT } from "@/shared/gatewayContract";
import { SERVICE_IDS } from "@/shared/schemas";

const BATCH_SIZE = 5;

type SeedStudent = { nationalId: string };

const post = async (origin: string, path: string, body?: unknown): Promise<{ status: number; json: unknown }> => {
  const res = await fetch(new URL(path, origin), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  return { status: res.status, json: await res.json() };
};

const WithId = z.object({ id: z.string() });
const WithConsent = z.object({ consent: WithId });

const applyFor = async (
  origin: string,
  { nationalId }: SeedStudent,
  scholarshipId: string,
  purpose: unknown,
): Promise<boolean> => {
  const consent = await post(origin, "/api/camdx/consents", {
    studentNationalId: nationalId,
    requester: SCHOLARSHIP_FUND_CLIENT,
    services: [...SERVICE_IDS],
    purpose,
  });
  const application = await post(origin, "/api/scholarship/applications", {
    scholarshipId,
    nationalId,
    homeVillageCode: null,
    consentId: WithConsent.parse(consent.json).consent.id,
  });
  const { id } = WithId.parse(application.json);
  await Promise.all(PROVIDER_CODES.map((provider) => post(origin, `/api/scholarship/applications/${id}/verify`, { provider })));
  return (await post(origin, `/api/scholarship/applications/${id}/submit`)).status === 200;
};

type ScholarshipRef = { id: string; purpose: unknown };

export const seedDemoApplications = async (
  origin: string,
  scholarships: ScholarshipRef[],
  students: SeedStudent[],
): Promise<number> => {
  let submitted = 0;
  for (let start = 0; start < students.length; start += BATCH_SIZE) {
    const batch = students.slice(start, start + BATCH_SIZE);
    const results = await Promise.all(
      batch.map((student, i) => {
        const scholarship = scholarships[(start + i + 1) % scholarships.length];
        return scholarship ? applyFor(origin, student, scholarship.id, scholarship.purpose).catch(() => false) : false;
      }),
    );
    submitted += results.filter(Boolean).length;
  }
  return submitted;
};
