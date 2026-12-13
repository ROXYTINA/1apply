/**
 * MoEYS adapter for the organizers' sandbox. Maps their BACII education record to our ExamResult.
 * See docs/organizer-mapping.md.
 */
import { findStudentRef, listBaciiRecords, type OrganizerEducationRecord } from "@/shared/organizerEntities";
import { ExamResult, Grade } from "@/shared/schemas";

export type MoeysOrganizerRecord = { source: "organizer"; record: OrganizerEducationRecord };

/**
 * Finds the student's BacII record from their ID number: ID number or person reference, then person,
 * then that person's records. The most recent academic year wins.
 * A record with no definite pass or fail says nothing we can verify, so it counts as no record.
 */
export const fetchOrganizerExam = async (nationalId: string): Promise<MoeysOrganizerRecord | null> => {
  const student = await findStudentRef(nationalId);
  if (student === null) return null;
  const record = (await listBaciiRecords())
    .filter((r) => r.person_id === student.personId)
    .sort((a, b) => b.academic_year.localeCompare(a.academic_year))[0];
  if (record === undefined || (record.result !== "PASS" && record.result !== "FAIL")) return null;
  return { source: "organizer", record };
};

/** "2025-2026" is the academic year; the exam is sat at its end, so the exam year is 2026. */
const examYearOf = (academicYear: string): number => Number(academicYear.slice(5, 9));

/**
 * The source gives one overall `grade` as free text, and it may sit next to a FAIL (the sandbox has
 * a failed record graded B). We keep the grade as given when it is A–F, and take pass or fail from `result`.
 */
const gradeOf = ({ result, grade }: OrganizerEducationRecord): Grade => {
  const parsed = Grade.safeParse(grade);
  if (parsed.success) return parsed.data;
  if (result === "FAIL") return "F";
  throw new Error("MoEYS organizer record has no usable overall grade (A–F).");
};

export const organizerToCanonical = ({ record }: MoeysOrganizerRecord): ExamResult =>
  ExamResult.parse({
    examNo: record.exam_ref,
    examYear: examYearOf(record.academic_year),
    personRef: record.person_id,
    bacii: { overallGrade: gradeOf(record), passed: record.result === "PASS", subjects: [] },
  });
