/** Schools and universities, and the openings they publish in the institute portal. */
import { z } from "zod";
import { Scholarship } from "./scholarship";
import { DataOrigin, Grade } from "./schemas";

export const Institution = z.object({ id: z.string().regex(/^[A-Z0-9-]+$/), name: z.string().min(1) });
export type Institution = z.infer<typeof Institution>;

export const InstitutionsResponse = z.object({ institutions: z.array(Institution), dataOrigin: DataOrigin });
export type InstitutionsResponse = z.infer<typeof InstitutionsResponse>;

export const OPENING_KINDS = ["SCHOLARSHIP", "PROGRAMME"] as const;

export const CreateOpeningRequest = z
  .object({
    institutionId: Institution.shape.id,
    kind: z.enum(OPENING_KINDS),
    name: z.string().trim().min(3).max(80),
    summary: z.string().trim().min(3).max(200),
    minGrade: Grade,
    idpoorPoints: z.number().int().min(0).max(60),
  })
  .strict();
export type CreateOpeningRequest = z.infer<typeof CreateOpeningRequest>;

export const OpeningsResponse = z.object({ openings: z.array(Scholarship) });

/** Openings carry their institution in the id, so each portal sees only its own applications. */
export const openingPrefix = (institutionId: string): string => `INST-${institutionId}-`;
