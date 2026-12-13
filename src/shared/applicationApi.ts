/** Contract between the student app and the scholarship portal's application API. */
import { z } from "zod";
import { Eligibility } from "./eligibilityTypes";
import { GatewayErrorCode, Verification } from "./gatewayContract";
import { Application, DataOrigin, NationalId, VillageCode } from "./schemas";

export const PROVIDER_CODES = ["MOEYS", "MOI", "IDPOOR"] as const;
export const ProviderCode = z.enum(PROVIDER_CODES);
export type ProviderCode = z.infer<typeof ProviderCode>;

export const CreateApplicationRequest = z
  .object({
    scholarshipId: z.string().min(1),
    nationalId: NationalId,
    homeVillageCode: VillageCode.nullable(),
    consentId: z.uuid(),
  })
  .strict();
export type CreateApplicationRequest = z.infer<typeof CreateApplicationRequest>;

export const CreateApplicationResponse = z.object({ id: z.uuid() });

/** One institution's answer, as the student app shows it. No personal data in here. */
export const VerifyResponse = z
  .object({
    provider: ProviderCode,
    outcome: z.enum(["verified", "no_record", "error"]),
    status: z.number().int(),
    code: z.union([GatewayErrorCode, z.literal("NETWORK")]).nullable(),
    verification: Verification.nullable(),
  })
  .strict();
export type VerifyResponse = z.infer<typeof VerifyResponse>;

export const SubmitResponse = z
  .object({
    application: Application,
    eligibility: Eligibility,
    verifications: z.partialRecord(ProviderCode, Verification),
    /** Where each institution's record came from (fixtures today, organizer data later). */
    dataOrigins: z.partialRecord(ProviderCode, DataOrigin),
  })
  .strict();
export type SubmitResponse = z.infer<typeof SubmitResponse>;

/** The portal dashboard's list: every submitted application, newest first. */
export const ApplicationsListResponse = z.object({ applications: z.array(SubmitResponse) });
