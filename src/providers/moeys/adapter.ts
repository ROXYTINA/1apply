import { toIsoDate } from "@/shared/dates";
import { currentDataSource, readFixture } from "@/shared/fixtures";
import { ExamResult, type SubjectCode } from "@/shared/schemas";
import type { ProviderAdapter } from "@/shared/types";
import { MOEYS_SUBJECT_KEYS, MoeysFixtureFile, type MoeysBaciiRecord } from "./native";
import { fetchOrganizerExam, organizerToCanonical, type MoeysOrganizerRecord } from "./organizer";

const SUBJECT_MAP: Record<(typeof MOEYS_SUBJECT_KEYS)[number], SubjectCode> = {
  khmer_literature: "KHM",
  mathematics: "MATH",
  physics: "PHY",
  chemistry: "CHEM",
  biology: "BIO",
  history: "HIST",
  english: "ENG",
};

const parseDdMmYyyy = (value: string): string => {
  const [day = "", month = "", year = ""] = value.split("/");
  return toIsoDate(year, month, day);
};

const localToCanonical = (native: MoeysBaciiRecord): ExamResult => {
  const subjects = MOEYS_SUBJECT_KEYS.flatMap((key) => {
    const grade = native.scores[key];
    return grade === undefined ? [] : [{ code: SUBJECT_MAP[key], grade }];
  });

  return ExamResult.parse({
    examNo: native.candidate_no,
    nationalId: native.id_card_no,
    examYear: Number(native.exam_session),
    candidateName: { km: native.candidate_name_kh, en: native.candidate_name_en },
    birthDate: parseDdMmYyyy(native.dob),
    bacii: {
      overallGrade: native.result,
      passed: native.result !== "F",
      subjects,
    },
  });
};

const fetchLocal = async (params: Record<string, string>): Promise<MoeysBaciiRecord | null> => {
  const { records } = await readFixture("moeys.json", MoeysFixtureFile);
  return records.find((r) => r.id_card_no === params.nationalId) ?? null;
};

export const moeysAdapter: ProviderAdapter<MoeysBaciiRecord | MoeysOrganizerRecord, ExamResult> = {
  provider: "MOEYS",
  get dataOrigin() {
    return currentDataSource() === "local" ? "PARTICIPANT_FICTIONAL" : "ORGANIZER_SYNTHETIC";
  },
  fetch: (params) =>
    currentDataSource() === "local" ? fetchLocal(params) : fetchOrganizerExam(params.nationalId ?? ""),
  toCanonical: (native) => ("source" in native ? organizerToCanonical(native) : localToCanonical(native)),
};
