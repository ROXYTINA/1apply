import type { Bilingual } from "@/shared/i18n";
import { cn } from "./cn";

type BiProps = {
  text: Bilingual;
  /** stacked: Khmer line, English line below. inline: Khmer then a smaller English on one line. */
  layout?: "stacked" | "inline";
  className?: string;
  enClassName?: string;
};

/** Khmer first, English second. Khmer is never smaller than 16 px. */
export const Bi = ({ text, layout = "stacked", className, enClassName }: BiProps) =>
  layout === "inline" ? (
    <span className={className}>
      <span lang="km">{text.km}</span>{" "}
      <span lang="en" className={cn("ml-1 text-[0.875em] font-normal text-muted", enClassName)}>
        {text.en}
      </span>
    </span>
  ) : (
    <span className={cn("flex flex-col", className)}>
      <span lang="km">{text.km}</span>
      <span lang="en" className={cn("text-caption text-muted font-normal", enClassName)}>
        {text.en}
      </span>
    </span>
  );
