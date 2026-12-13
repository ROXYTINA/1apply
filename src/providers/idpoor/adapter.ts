import { toIsoDate } from "@/shared/dates";
import { currentDataSource, readFixture } from "@/shared/fixtures";
import { PovertyStatus, type PovertyLevel } from "@/shared/schemas";
import type { ProviderAdapter } from "@/shared/types";
import { IdpoorFixtureFile, type IdpoorStatusRecord } from "./native";
import { fetchOrganizerPoverty, organizerToCanonical, type IdpoorOrganizerRecord } from "./organizer";

const LEVEL_MAP: Record<IdpoorStatusRecord["poor_level"], PovertyLevel> = {
  0: "NONE",
  1: "LEVEL_1",
  2: "LEVEL_2",
};

const parseDdMmYyyy = (value: string): string => {
  const [day = "", month = "", year = ""] = value.split("-");
  return toIsoDate(year, month, day);
};

const localToCanonical = (native: IdpoorStatusRecord): PovertyStatus =>
  PovertyStatus.parse({
    nationalId: native.member_id_no,
    poverty: {
      level: LEVEL_MAP[native.poor_level],
      validUntil: native.card_expiry === null ? null : parseDdMmYyyy(native.card_expiry),
    },
  });

const fetchLocal = async (params: Record<string, string>): Promise<IdpoorStatusRecord | null> => {
  const { records } = await readFixture("idpoor.json", IdpoorFixtureFile);
  return records.find((r) => r.member_id_no === params.nationalId) ?? null;
};

export const idpoorAdapter: ProviderAdapter<IdpoorStatusRecord | IdpoorOrganizerRecord, PovertyStatus> = {
  provider: "IDPOOR",
  get dataOrigin() {
    return currentDataSource() === "local" ? "PARTICIPANT_FICTIONAL" : "ORGANIZER_SYNTHETIC";
  },
  fetch: (params) =>
    currentDataSource() === "local" ? fetchLocal(params) : fetchOrganizerPoverty(params.nationalId ?? ""),
  toCanonical: (native) => ("source" in native ? organizerToCanonical(native) : localToCanonical(native)),
};
