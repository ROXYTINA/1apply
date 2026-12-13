import type { DataOrigin } from "@/shared/types";

/**
 * The provenance rule: every piece of data carries a left rule in the colour of its origin.
 * Purple means "not real" everywhere (fictional data and simulated systems).
 */
export const ORIGIN_STYLES: Record<DataOrigin, { rule: string; text: string; soft: string }> = {
  REAL_PUBLIC: { rule: "border-l-action-strong", text: "text-action-strong", soft: "bg-action-soft" },
  ORGANIZER_SYNTHETIC: { rule: "border-l-navy", text: "text-navy", soft: "bg-navy-soft" },
  PARTICIPANT_FICTIONAL: { rule: "border-l-simulated", text: "text-simulated", soft: "bg-simulated-soft" },
};
