/**
 * IDPoor native format (mock). Deliberately different from the canonical model:
 * a numeric poverty level (0/1/2) and DD-MM-YYYY expiry.
 * Minimised: level, expiry and registered village only, never household details.
 */
import { z } from "zod";

export const IdpoorStatusRecord = z
  .object({
    member_id_no: z.string(),
    /** 0 = not poor, 1 = IDPoor level 1, 2 = IDPoor level 2 */
    poor_level: z.union([z.literal(0), z.literal(1), z.literal(2)]),
    /** DD-MM-YYYY, null when poor_level is 0 */
    card_expiry: z
      .string()
      .regex(/^\d{2}-\d{2}-\d{4}$/, "card_expiry must be DD-MM-YYYY")
      .nullable(),
    /**
     * Official MoP 2023 village code where the household is registered.
     * null in the fixtures until the real village CSV is in data/: we never invent codes.
     */
    village_id: z.string().nullable(),
  })
  .strict();

export const IdpoorFixtureFile = z.object({ records: z.array(IdpoorStatusRecord) });

export type IdpoorStatusRecord = z.infer<typeof IdpoorStatusRecord>;
