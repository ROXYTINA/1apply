/**
 * MoI adapter for the organizers' sandbox. Maps their Person and NATIONAL_ID document to our Person.
 * See docs/organizer-mapping.md.
 */
import { findStudentRef, getPerson, type OrganizerPerson } from "@/shared/organizerEntities";
import { Person } from "@/shared/schemas";

export type MoiOrganizerRecord = {
  source: "organizer";
  /** What the student signed in with: an ID number, or their person reference. */
  identifier: string;
  person: OrganizerPerson;
};

/**
 * Finds the student by person reference or ID number. An ID document that is lost, revoked or
 * expired does not identify anyone, so it counts as no record.
 */
export const fetchOrganizerPerson = async (identifier: string): Promise<MoiOrganizerRecord | null> => {
  const student = await findStudentRef(identifier);
  if (student === null || (student.document !== null && student.document.status !== "VALID")) return null;
  const person = await getPerson(student.personId);
  return person === null ? null : { source: "organizer", identifier, person };
};

export const organizerToCanonical = ({ identifier, person }: MoiOrganizerRecord): Person =>
  Person.parse({
    nationalId: identifier,
    name: { km: person.full_name_kh ?? person.full_name, en: person.full_name },
    birthDate: person.dob,
    personRef: person.id,
    // Anything the ministry has not marked VERIFIED is reported as unverified.
    identityStatus: person.identity_status === "VERIFIED" ? "VERIFIED" : "UNVERIFIED",
  });
