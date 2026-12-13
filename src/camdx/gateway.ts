/**
 * The mock CamDX gateway: the only path from consumers to providers.
 * Order: validate (400) → consent (403) → forward → signature (502) → schema (502) → metadata log.
 * It keeps nothing from the response body; it reads it only to verify the signature and the schema.
 */
import { z } from "zod";
import type { GatewayErrorCode } from "@/shared/gatewayContract";
import { hmacKeyFor, verifySignature } from "@/shared/hmac";
import { DataOrigin, NationalId, ServiceId, XRoadClientId } from "@/shared/schemas";
import { findValidConsent, recordConsentUse } from "./consents";
import { appendLog } from "./exchangeLog";
import { SERVICES, type ServiceDefinition } from "./services";

export type ProviderReply = { status: number; body: string; signature: string | null; signedBy: string | null };

/** How the gateway reaches a provider. Over HTTP in the app, a fake in tests. */
export type Forward = (service: ServiceDefinition, query: Record<string, string>) => Promise<ProviderReply>;

export type GatewayRequest = { servicePath: string[]; searchParams: URLSearchParams; headers: Headers };

const MESSAGES: Record<GatewayErrorCode, string> = {
  BAD_REQUEST: "Malformed path, query or X-Road-Client header.",
  CONSENT_REQUIRED: "No valid consent for this student, client and service.",
  NOT_FOUND: "The provider has no matching record.",
  SIGNATURE_INVALID: "The provider's signature is missing or does not verify.",
  SCHEMA_INVALID: "The provider's payload does not match the canonical schema.",
  PROVIDER_UNAVAILABLE: "The provider is down or did not answer in time.",
};

const STATUS: Record<GatewayErrorCode, number> = {
  BAD_REQUEST: 400,
  CONSENT_REQUIRED: 403,
  NOT_FOUND: 404,
  SIGNATURE_INVALID: 502,
  SCHEMA_INVALID: 502,
  PROVIDER_UNAVAILABLE: 503,
};

const errorResponse = (code: GatewayErrorCode): Response =>
  Response.json({ error: { code, message: MESSAGES[code] } }, { status: STATUS[code] });

type ParsedRequest = { service: ServiceDefinition; client: string; studentId: string; queryValue: string };

const parseRequest = ({ servicePath, searchParams, headers }: GatewayRequest): ParsedRequest | null => {
  const serviceId = ServiceId.safeParse(servicePath.join("/"));
  const client = XRoadClientId.safeParse(headers.get("x-road-client"));
  const studentId = NationalId.safeParse(headers.get("x-student-id"));
  if (!serviceId.success || !client.success || !studentId.success) return null;

  const service = SERVICES[serviceId.data];
  const queryValue = service.querySchema.safeParse(searchParams.get(service.queryKey));
  if (!queryValue.success) return null;
  return { service, client: client.data, studentId: studentId.data, queryValue: queryValue.data };
};

/** A consent is for one student: a nationalId query must be that student's own ID. */
const queryMatchesStudent = ({ service, studentId, queryValue }: ParsedRequest): boolean =>
  service.queryKey !== "nationalId" || queryValue === studentId;

const signatureIsValid = (service: ServiceDefinition, reply: ProviderReply): boolean =>
  reply.signature !== null &&
  reply.signedBy === service.member &&
  verifySignature(hmacKeyFor(service.provider), reply.body, reply.signature);

const parsePayload = (service: ServiceDefinition, body: string): { data: unknown; dataOrigin: DataOrigin } | null => {
  const envelope = z.object({ data: service.payloadSchema, dataOrigin: DataOrigin }).strict();
  try {
    const parsed = envelope.safeParse(JSON.parse(body));
    return parsed.success ? { data: parsed.data.data, dataOrigin: parsed.data.dataOrigin } : null;
  } catch {
    return null;
  }
};

const replyErrorCode = (status: number): GatewayErrorCode | null => {
  if (status === 200) return null;
  if (status === 404) return "NOT_FOUND";
  if (status >= 500) return "PROVIDER_UNAVAILABLE";
  return "BAD_REQUEST";
};

const forwardSafely = async (forward: Forward, parsed: ParsedRequest): Promise<ProviderReply | null> => {
  try {
    return await forward(parsed.service, { [parsed.service.queryKey]: parsed.queryValue });
  } catch {
    return null;
  }
};

export const handleGatewayRequest = async (
  request: GatewayRequest,
  forward: Forward,
  now: () => Date = () => new Date(),
): Promise<Response> => {
  const startedAt = now();
  const parsed = parseRequest(request);
  if (!parsed) return errorResponse("BAD_REQUEST");

  const finish = (response: Response, consentId: string | null): Response => {
    const timestamp = now();
    appendLog({
      timestamp: timestamp.toISOString(),
      client: parsed.client,
      service: parsed.service.id,
      status: response.status,
      durationMs: Math.max(0, timestamp.getTime() - startedAt.getTime()),
    });
    if (consentId) {
      recordConsentUse({
        consentId,
        service: parsed.service.id,
        timestamp: timestamp.toISOString(),
        status: response.status,
      });
    }
    return response;
  };

  const consent = queryMatchesStudent(parsed)
    ? findValidConsent(parsed.studentId, parsed.client, parsed.service.id, startedAt)
    : null;
  if (!consent) return finish(errorResponse("CONSENT_REQUIRED"), null);

  const reply = await forwardSafely(forward, parsed);
  if (!reply) return finish(errorResponse("PROVIDER_UNAVAILABLE"), consent.id);

  const replyError = replyErrorCode(reply.status);
  if (replyError) return finish(errorResponse(replyError), consent.id);
  if (!signatureIsValid(parsed.service, reply)) return finish(errorResponse("SIGNATURE_INVALID"), consent.id);

  const payload = parsePayload(parsed.service, reply.body);
  if (!payload) return finish(errorResponse("SCHEMA_INVALID"), consent.id);

  const verification = { signedBy: parsed.service.member, signatureValid: true, verifiedAt: now().toISOString() };
  return finish(Response.json({ data: payload.data, verification, dataOrigin: payload.dataOrigin }), consent.id);
};

/** The real forwarder: plain HTTP to the provider, with a 5 s timeout. */
export const httpForward =
  (origin: string): Forward =>
  async (service, query) => {
    const url = new URL(service.providerPath, origin);
    for (const [key, value] of Object.entries(query)) url.searchParams.set(key, value);
    const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(5000) });
    return {
      status: res.status,
      body: await res.text(),
      signature: res.headers.get("x-signature"),
      signedBy: res.headers.get("x-signed-by"),
    };
  };
