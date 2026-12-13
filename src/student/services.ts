/** What the student is asked to share, institution by institution. Shown on the consent and verify screens. */
import type { ProviderCode } from "@/shared/applicationApi";
import { i18n, type Bilingual } from "@/shared/i18n";
import type { DataOrigin, ServiceId } from "@/shared/types";

export type RequestedService = {
  provider: ProviderCode;
  serviceId: ServiceId;
  data: Bilingual;
  fields: Bilingual[];
};

export const REQUESTED_SERVICES: RequestedService[] = [
  {
    provider: "MOEYS",
    serviceId: "CAMDX-DEMO/GOV/MOEYS/exam/bacii-result",
    data: i18n.data.baciiResult,
    fields: [i18n.dataField.overallGrade, i18n.dataField.subjectGrades, i18n.dataField.name, i18n.dataField.birthDate],
  },
  {
    provider: "MOI",
    serviceId: "CAMDX-DEMO/GOV/MOI/identity/person",
    data: i18n.data.nameAndBirthDate,
    fields: [i18n.dataField.name, i18n.dataField.birthDate],
  },
  {
    provider: "IDPOOR",
    serviceId: "CAMDX-DEMO/GOV/IDPOOR/poverty/status",
    data: i18n.data.povertyStatus,
    fields: [i18n.dataField.level, i18n.dataField.validUntil],
  },
];

/**
 * Fallback label for data that has not been fetched yet and whose source is not known yet.
 * The sign-in step asks the server which source is in use (local fixtures or the organizers' sandbox),
 * and after fetching, the screens use the dataOrigin the gateway returns instead.
 */
export const EXPECTED_ORIGIN: DataOrigin = "PARTICIPANT_FICTIONAL";

export const providerOfService = (serviceId: ServiceId): ProviderCode =>
  REQUESTED_SERVICES.find((s) => s.serviceId === serviceId)?.provider ?? "MOEYS";
