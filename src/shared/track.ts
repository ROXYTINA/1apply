/**
 * Which track an application is on, from the verified IDPoor record alone. A valid card makes it a priority
 * case; it raises the ranking but never replaces the minimum grade, so a student who is not eligible has none.
 */
import type { Eligibility } from "./eligibilityTypes";

export type Track = "PRIORITY" | "STANDARD" | "RENEWAL";

export const trackOf = ({ decision, rules }: Eligibility): Track | null => {
  if (decision === "NOT_ELIGIBLE") return null;
  const idpoor = rules.find((r) => r.id === "IDPOOR")?.outcome;
  if (idpoor === "met") return "PRIORITY";
  return idpoor === "flag" ? "RENEWAL" : "STANDARD";
};
