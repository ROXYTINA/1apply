import type { ReactNode } from "react";
import type { ProviderCode } from "@/shared/applicationApi";
import { i18n, type Bilingual } from "@/shared/i18n";
import { Bi, cn } from "@/ui";

/** Same order on every page: who you are, what you studied, your household status. */
export const PROVIDER_ORDER: ProviderCode[] = ["MOI", "MOEYS", "IDPOOR"];

const BAND: Record<ProviderCode, string> = { MOI: "bg-sky", MOEYS: "bg-lime", IDPOOR: "bg-surface-alt" };

export const PROVIDER_TITLE: Record<ProviderCode, Bilingual> = {
  MOI: i18n.records.identity,
  MOEYS: i18n.records.education,
  IDPOOR: i18n.records.poverty,
};

/** The three-across row the institution cards sit in. */
export const PROVIDER_GRID = "stagger grid items-start gap-5 lg:grid-cols-3";

/** One institution's card: its colour band, its name, then whatever the page says about it. */
export const ProviderCard = ({
  provider,
  className,
  children,
}: {
  provider: ProviderCode;
  className?: string;
  children: ReactNode;
}) => (
  <li className={cn("panel flex flex-col overflow-hidden", className)}>
    <h2 className={`${BAND[provider]} border-b-2 border-ink px-5 py-4 text-h3 font-bold text-ink`}>
      <Bi text={PROVIDER_TITLE[provider]} />
    </h2>
    <div className="flex flex-1 flex-col gap-4 p-5">
      <p className="text-muted">
        <Bi text={i18n.institution[provider]} />
      </p>
      {children}
    </div>
  </li>
);
