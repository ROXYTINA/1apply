import { i18n, type Bilingual } from "@/shared/i18n";
import { Bi, cn } from "@/ui";
import type { Kpis } from "./model";

const ITEMS: { key: keyof Kpis; label: Bilingual; tone: string }[] = [
  { key: "applications", label: i18n.portal.kpiApplications, tone: "text-navy" },
  { key: "verified", label: i18n.portal.kpiVerified, tone: "text-verified" },
  { key: "flagged", label: i18n.portal.kpiFlagged, tone: "text-warning" },
  { key: "priorityArea", label: i18n.portal.kpiPriority, tone: "text-action-strong" },
];

/** Four numbers across a hairline grid. */
export const KpiRow = ({ kpis }: { kpis: Kpis }) => (
  <dl className="panel grid grid-cols-2 overflow-hidden md:grid-cols-4">
    {ITEMS.map((item, i) => (
      <div
        key={item.key}
        className={cn(
          "flex flex-col gap-1 border-ink px-4 py-4",
          i % 2 === 1 && "border-l-2",
          i >= 2 && "border-t-2 md:border-t-0",
          i === 2 && "md:border-l-2",
        )}
      >
        <dt className="text-muted">
          <Bi text={item.label} />
        </dt>
        <dd className={cn("tabular text-h1 font-bold", item.tone)}>{kpis[item.key]}</dd>
      </div>
    ))}
  </dl>
);
