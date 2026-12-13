/** Pure dashboard logic: how an application is classified, filtered and counted. */
import type { SubmitResponse } from "@/shared/applicationApi";
import type { ApplicationStatus, PovertyLevel } from "@/shared/schemas";
import { trackOf } from "@/shared/track";

export type Row = SubmitResponse;

export type AreaClass = "priority" | "other" | "unknown";
export type IdpoorClass = PovertyLevel | "EXPIRED";

export type Filters = {
  area: AreaClass | "all";
  idpoor: IdpoorClass | "all";
  status: ApplicationStatus | "all";
};

export const NO_FILTERS: Filters = { area: "all", idpoor: "all", status: "all" };

/** Whether the home village is in one of the scholarship's priority areas, from the verified data. */
export const areaOf = (row: Row): AreaClass => {
  if (row.application.homeVillageCode === null) return "unknown";
  const rule = row.eligibility.rules.find((r) => r.id === "PRIORITY_AREA");
  return rule?.outcome === "met" ? "priority" : "other";
};

/** The IDPoor level as verified; an expired card counts as its own class. */
export const idpoorOf = (row: Row): IdpoorClass => {
  if (row.application.flags.includes("IDPOOR_EXPIRED")) return "EXPIRED";
  return row.application.verified.poverty?.poverty.level ?? "NONE";
};

export const applyFilters = (rows: Row[], filters: Filters): Row[] =>
  rows.filter(
    (row) =>
      (filters.area === "all" || areaOf(row) === filters.area) &&
      (filters.idpoor === "all" || idpoorOf(row) === filters.idpoor) &&
      (filters.status === "all" || row.application.status === filters.status),
  );

export type Kpis = { applications: number; verified: number; flagged: number; priorityArea: number };

export const computeKpis = (rows: Row[]): Kpis => ({
  applications: rows.length,
  verified: rows.filter((r) => r.application.status === "VERIFIED").length,
  flagged: rows.filter((r) => r.application.status === "FLAGGED").length,
  priorityArea: rows.filter((r) => areaOf(r) === "priority").length,
});

const isPriority = (row: Row): number => (trackOf(row.eligibility) === "PRIORITY" ? 1 : 0);

/** Priority cases first, then highest score; ties by newest. */
export const sortForReview = (rows: Row[]): Row[] =>
  [...rows].sort(
    (a, b) =>
      isPriority(b) - isPriority(a) ||
      b.eligibility.score - a.eligibility.score ||
      b.application.submittedAt.localeCompare(a.application.submittedAt),
  );
