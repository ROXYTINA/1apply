/**
 * The organizers' sandbox records, as the API returns them (schema 0.2). Only the fields we read.
 * Unknown fields are dropped. Field names and enums come from the public OpenAPI contract
 * (https://sbh-api.tsc.gov.kh/openapi.json), checked against sample responses.
 * IDs are validated against the documented patterns, so they are safe to put in a URL path.
 */
import { z } from "zod";
import { organizerGet, organizerList } from "./organizerClient";

const PersonId = z.string().regex(/^PERSON-\d{4}$/);
const HouseholdId = z.string().regex(/^HOUSEHOLD-\d{4}$/);

export const OrganizerIdentityDocument = z.object({
  id: z.string(),
  person_id: PersonId,
  document_type: z.string(),
  document_ref: z.string(),
  status: z.enum(["VALID", "LOST", "REVOKED", "EXPIRED"]),
});
export type OrganizerIdentityDocument = z.infer<typeof OrganizerIdentityDocument>;

export const OrganizerPerson = z.object({
  id: PersonId,
  full_name: z.string(),
  full_name_kh: z.string().optional(),
  dob: z.string(),
  identity_status: z.string(),
});
export type OrganizerPerson = z.infer<typeof OrganizerPerson>;

export const OrganizerHousehold = z.object({
  household_id: HouseholdId,
  area_id: z.string().optional(),
  status: z.enum(["ACTIVE", "CLOSED"]),
});
export type OrganizerHousehold = z.infer<typeof OrganizerHousehold>;

export const OrganizerEducationRecord = z.object({
  id: z.string(),
  person_id: PersonId,
  record_type: z.string(),
  exam_ref: z.string().optional(),
  academic_year: z.string().regex(/^\d{4}-\d{4}$/),
  result: z.enum(["PASS", "FAIL", "ENROLLED", "NOT_ENROLLED", "UNKNOWN"]),
  grade: z.string().optional(),
});
export type OrganizerEducationRecord = z.infer<typeof OrganizerEducationRecord>;

export const OrganizerCoverage = z.object({
  id: z.string(),
  programme_code: z.string(),
  household_id: HouseholdId.optional(),
  status: z.enum(["ELIGIBLE", "NOT_ELIGIBLE", "UNKNOWN", "PENDING", "EXPIRED"]),
  assessed_on: z.string(),
  valid_until: z.string().optional(),
});
export type OrganizerCoverage = z.infer<typeof OrganizerCoverage>;

/**
 * The sandbox has no route that looks a person up by ID number. A student's national ID number is the
 * `document_ref` of their NATIONAL_ID document, so we read the NATIONAL_ID documents and match it.
 * (The whole sandbox holds 72, so this is one page.)
 */
export const findNationalIdDocument = async (documentRef: string): Promise<OrganizerIdentityDocument | null> => {
  const documents = await organizerList(
    "/moi/open-api/v1/identity-documents",
    { document_type: "NATIONAL_ID" },
    OrganizerIdentityDocument,
  );
  return documents.find((d) => d.document_ref === documentRef) ?? null;
};

/**
 * Who the student is in the sandbox. A person reference (PERSON-0048) is used as it is: it is what a
 * sign-in service would hand us, and some people hold no ID document at all. Otherwise the value is
 * an ID number, looked up through their NATIONAL_ID document (`document` then says if it is still valid).
 */
export const findStudentRef = async (
  identifier: string,
): Promise<{ personId: string; document: OrganizerIdentityDocument | null } | null> => {
  if (PersonId.safeParse(identifier).success) return { personId: identifier, document: null };
  const document = await findNationalIdDocument(identifier);
  return document === null ? null : { personId: document.person_id, document };
};

export const getPerson = (personId: string): Promise<OrganizerPerson | null> =>
  organizerGet(`/moi/open-api/v1/people/${personId}`, OrganizerPerson);

export const listHouseholdsOf = (personId: string): Promise<OrganizerHousehold[]> =>
  organizerList(`/moi/open-api/v1/people/${personId}/households`, {}, OrganizerHousehold);

export const listIdpoorCoverages = (householdId: string): Promise<OrganizerCoverage[]> =>
  organizerList("/mop/open-api/v1/coverages", { programme_code: "IDPOOR", household_id: householdId }, OrganizerCoverage);

export const listBaciiRecords = (): Promise<OrganizerEducationRecord[]> =>
  organizerList("/moeys/open-api/v1/education-records", { record_type: "BACII" }, OrganizerEducationRecord);
