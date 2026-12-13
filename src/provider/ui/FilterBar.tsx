import { i18n } from "@/shared/i18n";
import { APPLICATION_STATUSES } from "@/shared/schemas";
import { Bi, Button, Select, type SelectOption } from "@/ui";
import { AREA_LABEL, IDPOOR_LABEL } from "./labels";
import { NO_FILTERS, type AreaClass, type Filters, type IdpoorClass } from "./model";

const AREAS: AreaClass[] = ["priority", "other", "unknown"];
const IDPOOR: IdpoorClass[] = ["LEVEL_1", "LEVEL_2", "ELIGIBLE", "EXPIRED", "NONE"];
const STATUS_LABEL = { VERIFIED: i18n.portal.statusVerified, FLAGGED: i18n.portal.statusFlagged } as const;
const SHOWN_STATUSES = APPLICATION_STATUSES.filter((s): s is keyof typeof STATUS_LABEL => s in STATUS_LABEL);

const options = <T extends string>(values: readonly T[], label: (v: T) => SelectOption["label"]): SelectOption[] =>
  values.map((value) => ({ value, label: label(value) }));

const isOneOf = <T extends string>(values: readonly T[], value: string): value is T =>
  (values as readonly string[]).includes(value);

type FilterBarProps = { filters: Filters; onChange: (filters: Filters) => void; shown: number; total: number };

/** The "choose" option of each select means "all". */
export const FilterBar = ({ filters, onChange, shown, total }: FilterBarProps) => (
  <section aria-label={i18n.portal.filters.en} className="flex flex-col gap-3">
    <div className="grid gap-3 md:grid-cols-3">
      <Select
        id="filter-area"
        label={i18n.portal.filterArea}
        placeholder={i18n.portal.all}
        options={options(AREAS, (a) => AREA_LABEL[a])}
        value={filters.area === "all" ? "" : filters.area}
        onChange={(e) => onChange({ ...filters, area: isOneOf(AREAS, e.target.value) ? e.target.value : "all" })}
      />
      <Select
        id="filter-idpoor"
        label={i18n.portal.filterIdpoor}
        placeholder={i18n.portal.all}
        options={options(IDPOOR, (l) => IDPOOR_LABEL[l])}
        value={filters.idpoor === "all" ? "" : filters.idpoor}
        onChange={(e) => onChange({ ...filters, idpoor: isOneOf(IDPOOR, e.target.value) ? e.target.value : "all" })}
      />
      <Select
        id="filter-status"
        label={i18n.portal.filterStatus}
        placeholder={i18n.portal.all}
        options={options(SHOWN_STATUSES, (s) => STATUS_LABEL[s])}
        value={filters.status === "all" ? "" : filters.status}
        onChange={(e) =>
          onChange({ ...filters, status: isOneOf(SHOWN_STATUSES, e.target.value) ? e.target.value : "all" })
        }
      />
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="tabular text-muted">
        <Bi text={i18n.portal.shown} layout="inline" />: {shown} / {total}
      </p>
      {(filters.area !== "all" || filters.idpoor !== "all" || filters.status !== "all") && (
        <Button variant="ghost" label={i18n.portal.clearFilters} onClick={() => onChange(NO_FILTERS)} />
      )}
    </div>
  </section>
);
