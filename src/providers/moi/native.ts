/**
 * MoI identity native format (mock). Deliberately different from the canonical model:
 * compact YYYYMMDD birth date and different name fields. Minimised: no address.
 */
import { z } from "zod";

export const MoiPersonRecord = z
  .object({
    id_no: z.string(),
    full_name_kh: z.string().min(1),
    full_name_latin: z.string().min(1),
    /** YYYYMMDD */
    date_of_birth: z.string().regex(/^\d{8}$/, "date_of_birth must be YYYYMMDD"),
  })
  .strict();

export const MoiFixtureFile = z.object({ records: z.array(MoiPersonRecord) });

export type MoiPersonRecord = z.infer<typeof MoiPersonRecord>;
