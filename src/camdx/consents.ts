/**
 * Consent registry. It has to know whose consent it is, so it holds the student's ID number,
 * plus a record of each time a consent was used (for the student's "who accessed my data" page).
 * The gateway's exchange log, by contrast, holds metadata only.
 */
import { randomUUID } from "node:crypto";
import type { ConsentRequest, ConsentUse } from "@/shared/consentApi";
import { memoryStore } from "@/shared/memoryStore";
import { Consent, type ServiceId } from "@/shared/schemas";

export const CONSENT_DAYS = 30;

const consents = () => memoryStore("consents", () => new Map<string, Consent>());
const uses = () => memoryStore("consentUses", () => [] as ConsentUse[]);

export const grantConsent = (request: ConsentRequest, now = new Date()): Consent => {
  const expires = new Date(now.getTime() + CONSENT_DAYS * 24 * 60 * 60 * 1000);
  const consent = Consent.parse({
    id: randomUUID(),
    ...request,
    grantedAt: now.toISOString(),
    expiresAt: expires.toISOString(),
    revokedAt: null,
  });
  // One permission per student and recipient: the new one replaces the old, so revoking it really stops access.
  for (const old of consents().values()) {
    if (old.studentNationalId === consent.studentNationalId && old.requester === consent.requester && isActive(old, now)) {
      revokeConsent(old.id, now);
    }
  }
  consents().set(consent.id, consent);
  return consent;
};

export const revokeConsent = (id: string, now = new Date()): Consent | null => {
  const consent = consents().get(id);
  if (!consent) return null;
  const revoked = { ...consent, revokedAt: consent.revokedAt ?? now.toISOString() };
  consents().set(id, revoked);
  return revoked;
};

export const isActive = (consent: Consent, now = new Date()): boolean =>
  consent.revokedAt === null && new Date(consent.expiresAt) > now;

/** The gateway's question: may this client read this service about this student right now? */
export const findValidConsent = (
  studentNationalId: string,
  client: string,
  service: ServiceId,
  now = new Date(),
): Consent | null =>
  [...consents().values()].find(
    (c) =>
      c.studentNationalId === studentNationalId &&
      c.requester === client &&
      c.services.includes(service) &&
      isActive(c, now),
  ) ?? null;

export const consentsForStudent = (studentNationalId: string): Consent[] =>
  [...consents().values()]
    .filter((c) => c.studentNationalId === studentNationalId)
    .sort((a, b) => b.grantedAt.localeCompare(a.grantedAt));

export const recordConsentUse = (use: ConsentUse): void => {
  uses().push(use);
};

export const usesOfConsent = (consentId: string): ConsentUse[] =>
  uses()
    .filter((u) => u.consentId === consentId)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));

export const findConsent = (id: string): Consent | null => consents().get(id) ?? null;
