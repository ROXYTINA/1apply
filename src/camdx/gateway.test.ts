import { beforeEach, describe, expect, it, vi } from "vitest";
import { sign } from "@/shared/hmac";
import { resetAllStores } from "@/shared/memoryStore";
import { grantConsent, revokeConsent, usesOfConsent } from "./consents";
import { readLog } from "./exchangeLog";
import { handleGatewayRequest, type Forward } from "./gateway";

const KEYS = { MOEYS_HMAC_KEY: "test-moeys-key", MOI_HMAC_KEY: "test-moi-key", IDPOOR_HMAC_KEY: "test-idpoor-key" };
Object.assign(process.env, KEYS);

const CLIENT = "CAMDX-DEMO/GOV/SCHOLARSHIP-FUND/apply";
const STUDENT = "900000001";
const PERSON = { nationalId: STUDENT, name: { km: "សុខ ដារា", en: "Sok Dara" }, birthDate: "2008-03-14" };

const request = (overrides: { student?: string; nationalId?: string; client?: string } = {}) => ({
  servicePath: ["CAMDX-DEMO", "GOV", "MOI", "identity", "person"],
  searchParams: new URLSearchParams({ nationalId: overrides.nationalId ?? STUDENT }),
  headers: new Headers({ "X-Road-Client": overrides.client ?? CLIENT, "X-Student-Id": overrides.student ?? STUDENT }),
});

/** A fake MoI that signs like the real mock provider does. */
const signedReply =
  (payload: unknown, key = KEYS.MOI_HMAC_KEY): Forward =>
  async () => {
    const body = JSON.stringify({ data: payload, dataOrigin: "PARTICIPANT_FICTIONAL" });
    return { status: 200, body, signature: sign(key, body), signedBy: "CAMDX-DEMO/GOV/MOI" };
  };

const consentForMoi = () =>
  grantConsent({
    studentNationalId: STUDENT,
    requester: CLIENT,
    services: ["CAMDX-DEMO/GOV/MOI/identity/person"],
    purpose: { km: "សាកល្បង", en: "Test" },
  });

beforeEach(() => {
  resetAllStores();
});

describe("consent", () => {
  it("returns 403 without consent and never calls the provider", async () => {
    const forward = vi.fn(signedReply(PERSON));
    const res = await handleGatewayRequest(request(), forward);
    expect(res.status).toBe(403);
    expect(forward).not.toHaveBeenCalled();
  });

  it("returns 403 once the consent is revoked", async () => {
    const consent = consentForMoi();
    expect((await handleGatewayRequest(request(), signedReply(PERSON))).status).toBe(200);
    revokeConsent(consent.id);
    expect((await handleGatewayRequest(request(), signedReply(PERSON))).status).toBe(403);
  });

  it("returns 403 for another client, or for another student's ID number", async () => {
    consentForMoi();
    const otherClient = request({ client: "CAMDX-DEMO/GOV/OTHER-UNI/apply" });
    expect((await handleGatewayRequest(otherClient, signedReply(PERSON))).status).toBe(403);
    expect((await handleGatewayRequest(request({ nationalId: "900000002" }), signedReply(PERSON))).status).toBe(403);
  });

  it("returns 400 for a malformed client header", async () => {
    const res = await handleGatewayRequest(request({ client: "not an x-road id" }), signedReply(PERSON));
    expect(res.status).toBe(400);
  });
});

describe("signature and schema", () => {
  it("returns the record with verification metadata when the signature is valid", async () => {
    consentForMoi();
    const res = await handleGatewayRequest(request(), signedReply(PERSON));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.data).toEqual(PERSON);
    expect(body.verification).toMatchObject({ signedBy: "CAMDX-DEMO/GOV/MOI", signatureValid: true });
  });

  it("returns 502 SIGNATURE_INVALID when signed with the wrong key", async () => {
    consentForMoi();
    const res = await handleGatewayRequest(request(), signedReply(PERSON, KEYS.MOEYS_HMAC_KEY));
    expect(res.status).toBe(502);
    expect((await res.json()).error.code).toBe("SIGNATURE_INVALID");
  });

  it("returns 502 SIGNATURE_INVALID when the body changed after signing", async () => {
    consentForMoi();
    const tampered: Forward = async (service, query) => {
      const reply = await signedReply(PERSON)(service, query);
      return { ...reply, body: reply.body.replace("2008-03-14", "2007-03-14") };
    };
    expect((await handleGatewayRequest(request(), tampered)).status).toBe(502);
  });

  it("returns 502 SCHEMA_INVALID for a correctly signed but non-canonical payload", async () => {
    consentForMoi();
    const res = await handleGatewayRequest(request(), signedReply({ ...PERSON, birthDate: "14/03/2008" }));
    expect(res.status).toBe(502);
    expect((await res.json()).error.code).toBe("SCHEMA_INVALID");
  });

  it("returns 503 when the provider is unreachable", async () => {
    consentForMoi();
    const down: Forward = async () => {
      throw new Error("ECONNREFUSED");
    };
    expect((await handleGatewayRequest(request(), down)).status).toBe(503);
  });
});

describe("metadata-only log", () => {
  it("logs time, client, service, status and duration, and nothing personal", async () => {
    consentForMoi();
    await handleGatewayRequest(request(), signedReply(PERSON));
    await handleGatewayRequest(request({ client: "CAMDX-DEMO/GOV/OTHER-UNI/apply" }), signedReply(PERSON));

    const log = readLog();
    expect(log.map((e) => e.status)).toEqual([403, 200]);
    for (const entry of log) {
      expect(Object.keys(entry).sort()).toEqual(["client", "durationMs", "id", "service", "status", "timestamp"]);
    }
    const serialised = JSON.stringify(log);
    expect(serialised).not.toContain(STUDENT);
    expect(serialised).not.toContain("Sok Dara");
    expect(serialised).not.toContain("2008-03-14");
  });

  it("records each use against the consent, for the student's access history", async () => {
    const consent = consentForMoi();
    await handleGatewayRequest(request(), signedReply(PERSON));
    expect(usesOfConsent(consent.id)).toEqual([
      expect.objectContaining({ service: "CAMDX-DEMO/GOV/MOI/identity/person", status: 200 }),
    ]);
  });
});
