/** The gateway's public contract (docs/api.md): what consumers get back. */
import { z } from "zod";
import { DataOrigin, IsoDateTime } from "./schemas";

export const GATEWAY_ERROR_CODES = [
  "BAD_REQUEST",
  "CONSENT_REQUIRED",
  "NOT_FOUND",
  "SIGNATURE_INVALID",
  "SCHEMA_INVALID",
  "PROVIDER_UNAVAILABLE",
] as const;
export const GatewayErrorCode = z.enum(GATEWAY_ERROR_CODES);
export type GatewayErrorCode = z.infer<typeof GatewayErrorCode>;

export const GatewayError = z.object({ error: z.object({ code: GatewayErrorCode, message: z.string() }) });

export const Verification = z
  .object({ signedBy: z.string().min(1), signatureValid: z.literal(true), verifiedAt: IsoDateTime })
  .strict();
export type Verification = z.infer<typeof Verification>;

export const gatewayEnvelope = <T extends z.ZodType>(data: T) =>
  z.object({ data, verification: Verification, dataOrigin: DataOrigin }).strict();

/** The demo consumer's X-Road client ID. Illustrative only, not a real CamDX identifier. */
export const SCHOLARSHIP_FUND_CLIENT = "CAMDX-DEMO/GOV/SCHOLARSHIP-FUND/apply";
