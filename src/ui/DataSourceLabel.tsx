import { i18n } from "@/shared/i18n";
import type { DataOrigin } from "@/shared/types";
import { cn } from "./cn";
import { ORIGIN_STYLES } from "./origin";

/** Says where a piece of data comes from, with the provenance rule as a short bar. */
export const DataSourceLabel = ({ origin, className }: { origin: DataOrigin; className?: string }) => {
  const style = ORIGIN_STYLES[origin];
  const text = i18n.origin[origin];
  return (
    <span className={cn("flex items-stretch gap-2 font-medium", style.text, className)}>
      <span aria-hidden="true" className={cn("w-0 shrink-0 rounded-full border-l-4", style.rule)} />
      <span>
        <span lang="km">{text.km}</span>{" "}
        <span lang="en" className="text-caption">
          {text.en}
        </span>
      </span>
    </span>
  );
};
