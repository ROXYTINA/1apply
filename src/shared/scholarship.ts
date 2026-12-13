/** Scholarship schema. Shared because the student app shows it and the scholarship portal scores against it. */
import { z } from "zod";
import { BilingualText, Grade, XRoadClientId } from "./schemas";

export const Scholarship = z
  .object({
    id: z.string().min(1),
    name: BilingualText,
    funder: BilingualText,
    summary: BilingualText,
    /** The X-Road client that will request data (demo identifier). */
    client: XRoadClientId,
    purpose: BilingualText,
    minGrade: Grade,
    /** Points for each rule; they add up to 100. */
    weights: z
      .object({ grade: z.number().int().min(0), idpoor: z.number().int().min(0), area: z.number().int().min(0) })
      .strict()
      .refine((w) => w.grade + w.idpoor + w.area === 100, { message: "weights must add up to 100" }),
    priorityProvinces: z.array(z.object({ code: z.string().regex(/^\d{2}$/), name: BilingualText }).strict()),
  })
  .strict();
export type Scholarship = z.infer<typeof Scholarship>;

/**
 * A scholarship offered outside the Cambodian government exchange (foreign or private funder).
 * It is listed so students can browse it, but it has no CamDX client yet, so it can't be applied for here.
 */
export const ExternalScholarship = z
  .object({
    id: z.string().min(1),
    name: BilingualText,
    funder: BilingualText,
    summary: BilingualText,
    /** Where the student would study. */
    place: BilingualText,
  })
  .strict();
export type ExternalScholarship = z.infer<typeof ExternalScholarship>;

export const ScholarshipFile = z
  .object({
    _note: z.string(),
    scholarships: z.array(Scholarship).min(1),
    external: z.array(ExternalScholarship),
  })
  .strict();
