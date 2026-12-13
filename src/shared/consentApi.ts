/** Contract of the consent registry API (/api/camdx/consents). */
import { z } from "zod";
import { BilingualText, Consent, IsoDateTime, NationalId, ServiceId, XRoadClientId } from "./schemas";

export const ConsentRequest = z
  .object({
    studentNationalId: NationalId,
    requester: XRoadClientId,
    services: z.array(ServiceId).min(1),
    purpose: BilingualText,
  })
  .strict();
export type ConsentRequest = z.infer<typeof ConsentRequest>;

export const ConsentUse = z
  .object({ consentId: z.string().min(1), service: ServiceId, timestamp: IsoDateTime, status: z.number().int() })
  .strict();
export type ConsentUse = z.infer<typeof ConsentUse>;

export const GrantConsentResponse = z.object({ consent: Consent });

export const MyConsentsResponse = z.object({
  consents: z.array(z.object({ consent: Consent, active: z.boolean(), uses: z.array(ConsentUse) }).strict()),
});
export type MyConsentsResponse = z.infer<typeof MyConsentsResponse>;

export const ConsentRecordResponse = z.object({ consent: Consent, active: z.boolean() });
