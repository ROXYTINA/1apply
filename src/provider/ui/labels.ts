import { i18n, type Bilingual } from "@/shared/i18n";
import type { AreaClass, IdpoorClass, Row } from "./model";

export const AREA_LABEL: Record<AreaClass, Bilingual> = {
  priority: i18n.portal.areaPriority,
  other: i18n.portal.areaOther,
  unknown: i18n.portal.areaUnknown,
};

export const IDPOOR_LABEL: Record<IdpoorClass, Bilingual> = {
  NONE: i18n.povertyLevel.NONE,
  LEVEL_1: i18n.povertyLevel.LEVEL_1,
  LEVEL_2: i18n.povertyLevel.LEVEL_2,
  ELIGIBLE: i18n.povertyLevel.ELIGIBLE,
  EXPIRED: i18n.portal.idpoorExpired,
};

export const applicantName = (row: Row): Bilingual | null =>
  row.application.verified.person?.name ?? row.application.verified.exam?.candidateName ?? null;
