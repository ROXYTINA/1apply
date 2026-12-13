import { z } from "zod";
import type { Bilingual } from "@/shared/i18n";
import { Scholarship } from "@/shared/scholarship";
import { Consent } from "@/shared/schemas";

/** Carries the signed-in student between /apply and /scholarships, in this browser tab only. */
const STUDENT = "oneApply.student";
const CHOSEN = "oneApply.chosen";

const Student = z.object({
  nationalId: z.string(),
  name: z.object({ km: z.string(), en: z.string() }).nullable(),
});

export type Student = { nationalId: string; name: Bilingual | null };

const read = <T>(key: string, schema: z.ZodType<T>): T | null => {
  try {
    const parsed = schema.safeParse(JSON.parse(sessionStorage.getItem(key) ?? "null"));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
};

const write = (key: string, value: unknown): void => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or storage disabled: the student signs in again.
  }
};

export const saveStudent = (student: Student): void => write(STUDENT, student);
export const readStudent = (): Student | null => read(STUDENT, Student);

/** A scholarship the student has just allowed to receive their data: the flow resumes at verification. */
const Chosen = z.object({ scholarship: Scholarship, consent: Consent });

export type Chosen = z.infer<typeof Chosen>;

export const saveChosen = (chosen: Chosen): void => write(CHOSEN, chosen);
export const readChosen = (): Chosen | null => read(CHOSEN, Chosen);
export const clearChosen = (): void => {
  try {
    sessionStorage.removeItem(CHOSEN);
  } catch {
    // Nothing stored.
  }
};
