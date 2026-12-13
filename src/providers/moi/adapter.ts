import { toIsoDate } from "@/shared/dates";
import { currentDataSource, readFixture } from "@/shared/fixtures";
import { Person } from "@/shared/schemas";
import type { ProviderAdapter } from "@/shared/types";
import { MoiFixtureFile, type MoiPersonRecord } from "./native";
import { fetchOrganizerPerson, organizerToCanonical, type MoiOrganizerRecord } from "./organizer";

const parseYyyyMmDd = (value: string): string =>
  toIsoDate(value.slice(0, 4), value.slice(4, 6), value.slice(6, 8));

const localToCanonical = (native: MoiPersonRecord): Person =>
  Person.parse({
    nationalId: native.id_no,
    name: { km: native.full_name_kh, en: native.full_name_latin },
    birthDate: parseYyyyMmDd(native.date_of_birth),
  });

const fetchLocal = async (params: Record<string, string>): Promise<MoiPersonRecord | null> => {
  const { records } = await readFixture("moi.json", MoiFixtureFile);
  return records.find((r) => r.id_no === params.nationalId) ?? null;
};

export const moiAdapter: ProviderAdapter<MoiPersonRecord | MoiOrganizerRecord, Person> = {
  provider: "MOI",
  get dataOrigin() {
    return currentDataSource() === "local" ? "PARTICIPANT_FICTIONAL" : "ORGANIZER_SYNTHETIC";
  },
  fetch: (params) =>
    currentDataSource() === "local" ? fetchLocal(params) : fetchOrganizerPerson(params.nationalId ?? ""),
  toCanonical: (native) => ("source" in native ? organizerToCanonical(native) : localToCanonical(native)),
};
