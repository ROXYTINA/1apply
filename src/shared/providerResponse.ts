/**
 * How every mock provider answers: wait 300–900 ms, sign the exact body bytes with its own key,
 * and say who signed it. Used by each provider; providers never import each other.
 */
import type { DataOrigin } from "./schemas";
import { getFault } from "./demoFaults";
import { hmacKeyFor, sign, type ProviderCode } from "./hmac";

const MEMBER: Record<ProviderCode, string> = {
  MOEYS: "CAMDX-DEMO/GOV/MOEYS",
  MOI: "CAMDX-DEMO/GOV/MOI",
  IDPOOR: "CAMDX-DEMO/GOV/IDPOOR",
};

const randomDelay = (): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, 300 + Math.floor(Math.random() * 600)));

const errorResponse = (status: number, code: string, message: string): Response =>
  Response.json({ error: { code, message } }, { status });

type Lookup<Canonical> = () => Promise<Canonical | null>;

export const providerResponse = async <Canonical>(
  provider: ProviderCode,
  dataOrigin: DataOrigin,
  lookup: Lookup<Canonical>,
): Promise<Response> => {
  await randomDelay();
  const fault = getFault(provider);
  if (fault === "down") return errorResponse(503, "PROVIDER_UNAVAILABLE", "Demo: provider switched off.");

  const record = await lookup();
  if (record === null) return errorResponse(404, "NOT_FOUND", "No matching record.");

  const body = JSON.stringify({ data: record, dataOrigin });
  const signature = sign(hmacKeyFor(provider), body);
  // "tampered": the body changes after signing, as if altered in transit. The JSON still parses.
  const sentBody = fault === "tampered" ? body.replace(/"overallGrade":"[A-F]"/, '"overallGrade":"A"') + " " : body;
  return new Response(sentBody, {
    status: 200,
    headers: { "Content-Type": "application/json", "X-Signature": signature, "X-Signed-By": MEMBER[provider] },
  });
};
