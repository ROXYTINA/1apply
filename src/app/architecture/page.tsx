import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { i18n, type Bilingual } from "@/shared/i18n";
import { missingLocationFiles } from "@/shared/locations";
import { Bi, cn } from "@/ui";

export const metadata: Metadata = {
  title: "ស្ថាបត្យកម្ម · Architecture · One Apply",
};

/**
 * The diagram is read from diagram.svg next to this page.
 * Read inside the component so the dev server picks up edits; the build still renders the page once.
 */
const readDiagram = () => readFileSync(path.join(process.cwd(), "src", "app", "architecture", "diagram.svg"), "utf8");

const t = i18n.architecture;

type Column = { heading: Bilingual; rule: string; items: Bilingual[] };

const COLUMNS: Column[] = [
  {
    heading: t.real,
    rule: "border-action",
    items: [t.realFlow, t.realRules, t.realModel, t.realEligibility, t.realLocations],
  },
  {
    heading: t.simulated,
    rule: "border-simulated",
    items: [t.simGateway, t.simProviders, t.simSignatures, t.simIdentifiers],
  },
  {
    heading: t.planned,
    rule: "border-subtle border-dashed",
    items: [t.planCamdx, t.planCamDigiKey, t.planVerify, t.planNotify, t.planOrganizer],
  },
];

const ArchitecturePage = async () => {
  const diagram = readDiagram();
  // Never claim the real village list is in use before the CSVs are actually in data/.
  const locationsLoaded = (await missingLocationFiles()).length === 0;
  return (
    <div className="min-h-dvh">
      <header className="border-b-2 border-ink bg-surface">
        <div className="mx-auto flex max-w-[96rem] flex-wrap items-end justify-between gap-4 px-4 py-5 md:px-8">
          <div className="flex flex-col gap-1">
            <h1 className="text-h2 font-bold text-navy">
              <Bi text={t.title} enClassName="text-lead font-semibold" />
            </h1>
            <p className="text-muted">
              <Bi text={t.subtitle} />
            </p>
          </div>
          <Link href="/" className="font-medium text-action-strong underline underline-offset-4">
            <Bi text={i18n.app.name} layout="inline" />
          </Link>
        </div>
      </header>
      <main className="mx-auto flex max-w-[96rem] flex-col gap-8 px-4 py-6 md:px-8">
        <figure className="flex flex-col gap-2">
          <p className="text-caption text-muted lg:hidden">
            <Bi text={t.scrollHint} layout="inline" />
          </p>
          <div className="panel overflow-x-auto">
            {/* Our own static file, read at build time; no user input reaches it. */}
            <div className="min-w-[960px]" dangerouslySetInnerHTML={{ __html: diagram }} />
          </div>
        </figure>
        <section aria-labelledby="status-heading" className="panel flex flex-col gap-4 p-5">
          <h2 id="status-heading" className="text-h3 font-bold">
            <Bi text={t.statusHeading} enClassName="text-body font-semibold" />
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {COLUMNS.map((column) => (
              <div key={column.heading.en} className={cn("flex flex-col gap-3 border-l-4 py-1 pl-4", column.rule)}>
                <h3 className="font-bold">
                  <Bi text={column.heading} />
                </h3>
                <ul className="flex flex-col gap-3">
                  {column.items.map((item) => (
                    <li key={item.en}>
                      <Bi text={item} />
                      {item === t.realLocations && !locationsLoaded && (
                        <span className="mt-1 inline-block rounded-full border-[1.5px] border-ink bg-warning-soft px-2.5 text-caption font-semibold text-warning">
                          <Bi text={i18n.dataSources.notLoaded} layout="inline" enClassName="text-warning" />
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default ArchitecturePage;
