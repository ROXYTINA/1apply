/**
 * IDPoor adapter for the organizers' sandbox. Maps their IDPOOR coverage to our PovertyStatus.
 * See docs/organizer-mapping.md.
 */
import {
  findStudentRef,
  listHouseholdsOf,
  listIdpoorCoverages,
  type OrganizerCoverage,
} from "@/shared/organizerEntities";
import { PovertyStatus } from "@/shared/schemas";

export type IdpoorOrganizerRecord = { source: "organizer"; nationalId: string; coverage: OrganizerCoverage };

/**
 * IDPoor is assessed per household, not per person. The sandbox has no route by ID number, so we follow
 * its own links: ID number or person reference, then person, then their active households, then each household's IDPOOR
 * coverages. The most recently assessed coverage wins. Nothing found means the student has no IDPoor record.
 */
export const fetchOrganizerPoverty = async (nationalId: string): Promise<IdpoorOrganizerRecord | null> => {
  const student = await findStudentRef(nationalId);
  if (student === null) return null;

  const households = (await listHouseholdsOf(student.personId)).filter((h) => h.status === "ACTIVE");
  const coverages = (await Promise.all(households.map((h) => listIdpoorCoverages(h.household_id)))).flat();
  const latest = coverages.sort((a, b) => b.assessed_on.localeCompare(a.assessed_on))[0];
  return latest === undefined ? null : { source: "organizer", nationalId, coverage: latest };
};

/**
 * The sandbox says eligible or not, with no level 1 or 2, so a valid card maps to ELIGIBLE.
 *  - ELIGIBLE with a valid_until date: has a card (ELIGIBLE, until that date).
 *  - EXPIRED: still has a card, now past its date, so the portal flags it (valid_until, else the assessment date).
 *  - NOT_ELIGIBLE, PENDING, UNKNOWN, or ELIGIBLE with no end date: no usable card (NONE).
 */
export const organizerToCanonical = ({ nationalId, coverage }: IdpoorOrganizerRecord): PovertyStatus => {
  const hasCard =
    (coverage.status === "ELIGIBLE" && coverage.valid_until !== undefined) || coverage.status === "EXPIRED";
  return PovertyStatus.parse({
    nationalId,
    poverty: hasCard
      ? { level: "ELIGIBLE", validUntil: coverage.valid_until ?? coverage.assessed_on }
      : { level: "NONE", validUntil: null },
  });
};
