import { i18n, type Bilingual } from "@/shared/i18n";
import type { Scholarship } from "@/shared/scholarship";
import { trackOf } from "@/shared/track";
import { Badge, Bi, cn, TrackLabel } from "@/ui";
import { applicantName, AREA_LABEL, IDPOOR_LABEL } from "./labels";
import { areaOf, idpoorOf, type Row } from "./model";

const RULE_SHORT: Partial<Record<string, Bilingual>> = {
  MIN_GRADE: i18n.portal.ruleGrade,
  IDPOOR: i18n.portal.ruleIdpoor,
  PRIORITY_AREA: i18n.portal.ruleArea,
};

const DECISION_TONE = {
  ELIGIBLE: "text-verified",
  NOT_ELIGIBLE: "text-error",
  NEEDS_REVIEW: "text-warning",
} as const;

type TableProps = { rows: Row[]; scholarships: Map<string, Scholarship>; onOpen: (row: Row) => void };

const Name = ({ row }: { row: Row }) => {
  const name = applicantName(row);
  const track = trackOf(row.eligibility);
  return (
    <span className="flex flex-col">
      {name ? <Bi text={name} className="font-semibold text-ink" /> : <span className="text-muted">—</span>}
      <code className="text-caption text-muted">{row.application.examNo}</code>
      {track && <TrackLabel track={track} className="mt-1 self-start text-caption" />}
    </span>
  );
};

const Village = ({ row }: { row: Row }) =>
  row.application.homeVillageCode ? (
    <code className="tabular">{row.application.homeVillageCode}</code>
  ) : (
    <span className="text-muted">
      <Bi text={AREA_LABEL[areaOf(row)]} />
    </span>
  );

const Idpoor = ({ row }: { row: Row }) => {
  const level = idpoorOf(row);
  return (
    <span className={cn(level === "EXPIRED" && "font-semibold text-warning", level === "NONE" && "text-muted")}>
      <Bi text={IDPOOR_LABEL[level]} />
    </span>
  );
};

/** Score, decision, and which rules gave the points: the explanation in one cell. */
const Score = ({ row }: { row: Row }) => {
  const { eligibility } = row;
  const parts = eligibility.rules.flatMap((r) => {
    const label = RULE_SHORT[r.id];
    return label && r.maxPoints > 0 ? [{ label, points: r.points }] : [];
  });
  return (
    <span className="flex flex-col">
      <span className="flex items-baseline gap-2">
        <span className="tabular text-h3 font-bold text-navy">{eligibility.score}</span>
        <span className={cn("font-semibold", DECISION_TONE[eligibility.decision])}>
          <Bi text={i18n.decision[eligibility.decision]} layout="inline" enClassName="text-caption" />
        </span>
      </span>
      <span className="flex flex-col text-muted">
        {parts.map((p) => (
          <span key={p.label.en} className="tabular">
            <span lang="km">{p.label.km}</span>{" "}
            <span lang="en" className="text-caption">
              {p.label.en}
            </span>{" "}
            <span className="font-semibold text-ink">+{p.points}</span>
          </span>
        ))}
      </span>
    </span>
  );
};

const Status = ({ row }: { row: Row }) => (
  <Badge status={row.application.status === "VERIFIED" ? "verified" : "flagged"} />
);

const OpenButton = ({ row, onOpen }: { row: Row; onOpen: (row: Row) => void }) => (
  <button
    type="button"
    onClick={() => onOpen(row)}
    className="flex min-h-12 flex-col items-center justify-center rounded-md border-2 border-ink bg-sky px-3 font-semibold text-ink shadow-brut-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
  >
    <span lang="km">{i18n.portal.open.km}</span>
    <span lang="en" className="text-caption">
      {i18n.portal.open.en}
    </span>
  </button>
);

const HEADERS: Bilingual[] = [
  i18n.portal.colApplicant,
  i18n.portal.colVillage,
  i18n.portal.colGrade,
  i18n.portal.colIdpoor,
  i18n.portal.colScore,
  i18n.portal.colStatus,
];

export const ApplicationsTable = ({ rows, scholarships, onOpen }: TableProps) => (
  <>
    {/* Wide screens: a table. */}
    <div className="hidden overflow-x-auto rounded-lg border-2 border-ink xl:block">
      <table className="w-full border-collapse text-left">
        <thead className="bg-surface-alt">
          <tr>
            {HEADERS.map((h) => (
              <th key={h.en} scope="col" className="px-3 py-2 align-bottom font-semibold text-ink">
                <Bi text={h} />
              </th>
            ))}
            <th scope="col" className="px-3 py-2">
              <span className="sr-only">{i18n.portal.open.en}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const scholarship = scholarships.get(row.application.scholarshipId);
            return (
              <tr key={row.application.id} className="border-t border-hairline align-top">
                <td className="px-3 py-3">
                  <Name row={row} />
                  {scholarship && (
                    <span className="mt-1 block text-muted">
                      <Bi text={scholarship.name} />
                    </span>
                  )}
                </td>
                <td className="px-3 py-3">
                  <Village row={row} />
                </td>
                <td className="px-3 py-3 text-h3 font-bold text-ink">
                  {row.application.verified.exam?.bacii.overallGrade ?? "—"}
                </td>
                <td className="px-3 py-3">
                  <Idpoor row={row} />
                </td>
                <td className="px-3 py-3">
                  <Score row={row} />
                </td>
                <td className="px-3 py-3">
                  <Status row={row} />
                </td>
                <td className="px-3 py-3">
                  <OpenButton row={row} onOpen={onOpen} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>

    {/* Narrow screens: one card per application. */}
    <ul className="flex flex-col gap-3 xl:hidden">
      {rows.map((row) => {
        const scholarship = scholarships.get(row.application.scholarshipId);
        return (
          <li key={row.application.id} className="rounded-lg border-2 border-ink bg-surface p-4 shadow-brut-sm">
            <div className="flex items-start justify-between gap-3">
              <Name row={row} />
              <Status row={row} />
            </div>
            {scholarship && (
              <p className="mt-1 text-muted">
                <Bi text={scholarship.name} layout="inline" />
              </p>
            )}
            <dl className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <dt className="text-muted">
                  <Bi text={i18n.portal.colGrade} />
                </dt>
                <dd className="text-h3 font-bold text-ink">{row.application.verified.exam?.bacii.overallGrade ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-muted">
                  <Bi text={i18n.portal.colIdpoor} />
                </dt>
                <dd>
                  <Idpoor row={row} />
                </dd>
              </div>
              <div>
                <dt className="text-muted">
                  <Bi text={i18n.portal.colVillage} />
                </dt>
                <dd>
                  <Village row={row} />
                </dd>
              </div>
              <div>
                <dt className="text-muted">
                  <Bi text={i18n.portal.colScore} />
                </dt>
                <dd>
                  <Score row={row} />
                </dd>
              </div>
            </dl>
            <div className="mt-3">
              <OpenButton row={row} onOpen={onOpen} />
            </div>
          </li>
        );
      })}
    </ul>
  </>
);
