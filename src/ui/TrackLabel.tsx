import { i18n } from "@/shared/i18n";
import type { Track } from "@/shared/track";
import { Bi } from "./Bi";
import { cn } from "./cn";

const STYLE: Record<Track, string> = {
  PRIORITY: "bg-accent",
  STANDARD: "bg-surface",
  RENEWAL: "bg-warning-soft",
};

export const TrackLabel = ({ track, className }: { track: Track; className?: string }) => (
  <span className={cn("inline-flex rounded-full border-2 border-ink px-3 py-0.5 font-semibold text-ink", STYLE[track], className)}>
    <Bi text={i18n.track[track]} layout="inline" />
  </span>
);
