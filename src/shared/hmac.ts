/**
 * HMAC-SHA256 signing. In this prototype it stands in for the PKI signatures that
 * real CamDX security servers use. Each provider has its own key in .env.local.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

export type ProviderCode = "MOEYS" | "MOI" | "IDPOOR";

const KEY_ENV: Record<ProviderCode, string> = {
  MOEYS: "MOEYS_HMAC_KEY",
  MOI: "MOI_HMAC_KEY",
  IDPOOR: "IDPOOR_HMAC_KEY",
};

export const hmacKeyFor = (provider: ProviderCode): string => {
  const key = process.env[KEY_ENV[provider]];
  if (!key) {
    throw new Error(`${KEY_ENV[provider]} is not set. Copy .env.example to .env.local and fill in the keys.`);
  }
  return key;
};

export const sign = (key: string, body: string): string =>
  createHmac("sha256", key).update(body, "utf8").digest("base64");

export const verifySignature = (key: string, body: string, signature: string): boolean => {
  const expected = Buffer.from(sign(key, body), "base64");
  const given = Buffer.from(signature, "base64");
  return expected.length === given.length && timingSafeEqual(expected, given);
};
