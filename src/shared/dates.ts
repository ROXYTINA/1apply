import { IsoDate } from "./schemas";

/** Builds an ISO 8601 date from parts and rejects impossible dates such as 31 February. */
export const toIsoDate = (year: string, month: string, day: string): string => {
  const iso = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  return IsoDate.parse(iso);
};
