/**
 * MoEYS native format (mock). Deliberately different from the canonical model:
 * snake_case names, DD/MM/YYYY dates, the exam year as a string, and subject grades in a keyed object.
 */
import { z } from "zod";

const NativeGrade = z.enum(["A", "B", "C", "D", "E", "F"]);

export const MOEYS_SUBJECT_KEYS = [
  "khmer_literature",
  "mathematics",
  "physics",
  "chemistry",
  "biology",
  "history",
  "english",
] as const;

export const MoeysBaciiRecord = z
  .object({
    candidate_no: z.string(),
    id_card_no: z.string(),
    candidate_name_kh: z.string().min(1),
    candidate_name_en: z.string().min(1),
    /** DD/MM/YYYY */
    dob: z.string().regex(/^\d{2}\/\d{2}\/\d{4}$/, "dob must be DD/MM/YYYY"),
    exam_session: z.string().regex(/^\d{4}$/),
    result: NativeGrade,
    scores: z.partialRecord(z.enum(MOEYS_SUBJECT_KEYS), NativeGrade),
  })
  .strict();

export const MoeysFixtureFile = z.object({ records: z.array(MoeysBaciiRecord) });

export type MoeysBaciiRecord = z.infer<typeof MoeysBaciiRecord>;
