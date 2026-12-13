import { i18n, type Bilingual } from "@/shared/i18n";
import type { DataOrigin } from "@/shared/types";
import { Bi } from "./Bi";
import { cn } from "./cn";
import { DataSourceLabel } from "./DataSourceLabel";
import { ORIGIN_STYLES } from "./origin";

type ConsentItemProps = {
  /** What data, e.g. "BacII exam result". */
  data: Bilingual;
  /** Which institution holds it. */
  source: Bilingual;
  /** Short list of the fields that will be shared. */
  fields: Bilingual[];
  origin: DataOrigin;
};

/** One row on the consent screen: what data, from which institution, which fields exactly. */
export const ConsentItem = ({ data, source, fields, origin }: ConsentItemProps) => (
  <li className={cn("rounded-md border-2 border-l-8 border-ink bg-surface py-3 pl-4 pr-3", ORIGIN_STYLES[origin].rule)}>
    <p className="text-h3 font-semibold text-ink">
      <Bi text={data} />
    </p>
    <p className="mt-1 text-muted">
      <span lang="km">{i18n.consent.from.km}</span>{" "}
      <span className="font-medium text-ink">
        <Bi text={source} layout="inline" />
      </span>
    </p>
    <ul className="mt-2 flex flex-wrap gap-1.5">
      {fields.map((f) => (
        <li key={f.en} className="rounded-full border-[1.5px] border-ink bg-lime px-2.5 py-0.5 text-ink">
          <Bi text={f} layout="inline" enClassName="text-muted" />
        </li>
      ))}
    </ul>
    <DataSourceLabel origin={origin} className="mt-2" />
  </li>
);
