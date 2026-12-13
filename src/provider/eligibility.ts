/**
 * Explainable eligibility. Verified data changes the outcome:
 * BacII grade → minimum and grade points; IDPoor level and validity → priority points;
 * home province (from the official village code) → priority-area points; MoI vs MoEYS → fraud flag;
 * an identity MoI has not verified → manual review.
 */
import { eligibilityText } from "@/shared/i18n";
import type { Decision, Eligibility, RuleResult } from "@/shared/eligibilityTypes";
import type { Scholarship } from "@/shared/scholarship";
import { GRADES, type ExamResult, type Grade, type Person, type PovertyStatus } from "@/shared/schemas";

export type EligibilityInput = {
  scholarship: Scholarship;
  nationalId: string;
  person: Person;
  exam: ExamResult;
  /** null when IDPoor has no record for the student. */
  poverty: PovertyStatus | null;
  /** First two digits of the official village code; null until a village is picked. */
  provinceCode: string | null;
  today: string;
};

/** A=1.0 … E=0.2, F=0. */
const GRADE_FACTOR: Record<Grade, number> = { A: 1, B: 0.8, C: 0.6, D: 0.4, E: 0.2, F: 0 };
/** IDPoor level 1 is the poorer household, so it gets more points. */
/** ELIGIBLE (no level given) earns the full priority points: the source says the household is eligible. */
const POVERTY_FACTOR = { NONE: 0, LEVEL_1: 1, LEVEL_2: 0.6, ELIGIBLE: 1 } as const;

const gradeAtLeast = (grade: Grade, minimum: Grade): boolean => GRADES.indexOf(grade) <= GRADES.indexOf(minimum);

const normaliseLatinName = (name: string): string => name.toUpperCase().replace(/\s+/g, " ").trim();

/**
 * Compares MoI and MoEYS on whatever both sides carry. A source that names the student only by a
 * person reference (the organizer's) is linked by that reference instead of by name and birth date.
 */
const identityRule = ({ nationalId, person, exam }: EligibilityInput): RuleResult => {
  const mismatched = [
    (exam.nationalId !== undefined && exam.nationalId !== nationalId) || person.nationalId !== nationalId ||
    (exam.personRef !== undefined && person.personRef !== undefined && exam.personRef !== person.personRef)
      ? ("id" as const)
      : null,
    exam.candidateName !== undefined &&
    normaliseLatinName(person.name.en) !== normaliseLatinName(exam.candidateName.en)
      ? ("name" as const)
      : null,
    exam.birthDate !== undefined && person.birthDate !== exam.birthDate ? ("birthDate" as const) : null,
  ].filter((field) => field !== null);

  const comparedByName = exam.candidateName !== undefined;
  if (mismatched.length === 0 && person.identityStatus === "UNVERIFIED") {
    return { id: "IDENTITY", outcome: "flag", points: 0, maxPoints: 0, text: eligibilityText.identityUnverified() };
  }
  return mismatched.length === 0
    ? {
        id: "IDENTITY",
        outcome: "met",
        points: 0,
        maxPoints: 0,
        text: comparedByName ? eligibilityText.identityMatch() : eligibilityText.identityLinked(),
      }
    : { id: "IDENTITY", outcome: "flag", points: 0, maxPoints: 0, text: eligibilityText.identityMismatch(mismatched) };
};

const passedRule = ({ exam }: EligibilityInput): RuleResult => ({
  id: "BACII_PASSED",
  outcome: exam.bacii.passed ? "met" : "not_met",
  points: 0,
  maxPoints: 0,
  text: exam.bacii.passed ? eligibilityText.baciiPassed(exam.bacii.overallGrade) : eligibilityText.baciiFailed(),
});

const gradeRule = ({ exam, scholarship }: EligibilityInput): RuleResult => {
  const grade = exam.bacii.overallGrade;
  const met = gradeAtLeast(grade, scholarship.minGrade);
  return {
    id: "MIN_GRADE",
    outcome: met ? "met" : "not_met",
    points: met ? Math.round(scholarship.weights.grade * GRADE_FACTOR[grade]) : 0,
    maxPoints: scholarship.weights.grade,
    text: met
      ? eligibilityText.minGradeMet(grade, scholarship.minGrade)
      : eligibilityText.minGradeNotMet(grade, scholarship.minGrade),
  };
};

const povertyRule = ({ poverty, scholarship, today }: EligibilityInput): RuleResult => {
  const maxPoints = scholarship.weights.idpoor;
  const level = poverty?.poverty.level ?? "NONE";
  const validUntil = poverty?.poverty.validUntil ?? null;

  if (level === "NONE" || validUntil === null) {
    return { id: "IDPOOR", outcome: "none", points: 0, maxPoints, text: eligibilityText.idpoorNone() };
  }
  if (validUntil < today) {
    return { id: "IDPOOR", outcome: "flag", points: 0, maxPoints, text: eligibilityText.idpoorExpired(validUntil) };
  }
  return {
    id: "IDPOOR",
    outcome: "met",
    points: Math.round(maxPoints * POVERTY_FACTOR[level]),
    maxPoints,
    text: eligibilityText.idpoorValid(level, validUntil),
  };
};

const areaRule = ({ provinceCode, scholarship }: EligibilityInput): RuleResult | null => {
  const maxPoints = scholarship.weights.area;
  if (maxPoints === 0) return null;
  if (provinceCode === null) {
    return { id: "PRIORITY_AREA", outcome: "none", points: 0, maxPoints, text: eligibilityText.areaUnknown() };
  }
  const province = scholarship.priorityProvinces.find((p) => p.code === provinceCode);
  return province
    ? { id: "PRIORITY_AREA", outcome: "met", points: maxPoints, maxPoints, text: eligibilityText.areaMet(province.name) }
    : { id: "PRIORITY_AREA", outcome: "not_met", points: 0, maxPoints, text: eligibilityText.areaNotMet() };
};

const flagFor = (rule: RuleResult, { person }: EligibilityInput): string | null => {
  if (rule.id === "IDENTITY" && rule.outcome === "flag") {
    return person.identityStatus === "UNVERIFIED" ? "IDENTITY_UNVERIFIED" : "IDENTITY_MISMATCH";
  }
  if (rule.id === "IDPOOR" && rule.outcome === "flag") return "IDPOOR_EXPIRED";
  if (rule.id === "BACII_PASSED" && rule.outcome === "not_met") return "BACII_FAILED";
  return null;
};

const flagsFrom = (rules: RuleResult[], input: EligibilityInput): string[] =>
  rules.map((rule) => flagFor(rule, input)).filter((f) => f !== null);

const decide = (rules: RuleResult[]): Decision => {
  const failed = rules.some((r) => (r.id === "BACII_PASSED" || r.id === "MIN_GRADE") && r.outcome === "not_met");
  if (failed) return "NOT_ELIGIBLE";
  if (rules.some((r) => r.id === "IDENTITY" && r.outcome === "flag")) return "NEEDS_REVIEW";
  return "ELIGIBLE";
};

export const assessEligibility = (input: EligibilityInput): Eligibility => {
  const rules = [identityRule(input), passedRule(input), gradeRule(input), povertyRule(input), areaRule(input)].filter(
    (r): r is RuleResult => r !== null,
  );
  const decision = decide(rules);
  const score = decision === "NOT_ELIGIBLE" ? 0 : rules.reduce((sum, r) => sum + r.points, 0);
  return { decision, score, rules, flags: flagsFrom(rules, input) };
};
