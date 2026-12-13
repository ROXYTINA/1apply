import type { ReactNode } from "react";
import type { Bilingual } from "@/shared/i18n";
import type { DataOrigin } from "@/shared/types";
import { Bi } from "./Bi";
import { cn } from "./cn";
import { ORIGIN_STYLES } from "./origin";

type CardProps = {
  title?: Bilingual;
  /** When set, the card carries the provenance rule in that origin's colour. */
  origin?: DataOrigin;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
};

export const Card = ({ title, origin, aside, children, className }: CardProps) => (
  <section
    className={cn(
      "panel p-4",
      origin && cn("border-l-8", ORIGIN_STYLES[origin].rule),
      className,
    )}
  >
    {(title || aside) && (
      <header className="mb-3 flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
        {title && (
          <h3 className="text-h3 font-semibold text-ink">
            <Bi text={title} />
          </h3>
        )}
        {aside}
      </header>
    )}
    {children}
  </section>
);
