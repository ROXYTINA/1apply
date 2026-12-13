import { i18n, type Bilingual } from "@/shared/i18n";
import { toKhmerDigits } from "@/shared/khmerDigits";
import { Bi } from "@/ui";

const BEFORE: Bilingual[] = [
  i18n.welcome.copyBacii,
  i18n.welcome.copyId,
  i18n.welcome.copyFamilyBook,
  i18n.welcome.copyIdpoor,
  i18n.welcome.communeStamp,
  i18n.welcome.deliver,
];

const AFTER: Bilingual[] = [
  i18n.welcome.signIn,
  i18n.welcome.chooseScholarship,
  i18n.welcome.pickVillage,
  i18n.welcome.tapAllow,
  i18n.welcome.ministriesVerify,
];

const Column = ({
  title,
  subtitle,
  items,
  tone,
  heading: Heading,
}: {
  title: Bilingual;
  subtitle: Bilingual;
  items: Bilingual[];
  tone: "before" | "after";
  heading: "h2" | "h3";
}) => (
  <section
    className={
      tone === "before"
        ? "rounded-lg border-2 border-ink bg-surface-alt p-4"
        : "rounded-lg border-2 border-ink bg-lime p-4 shadow-brut"
    }
  >
    <header className="mb-3 flex items-baseline gap-3">
      <Heading className="font-semibold text-ink">
        <Bi text={title} />
      </Heading>
      <span className="ml-auto text-right text-muted">
        <Bi text={subtitle} />
      </span>
    </header>
    {tone === "before" ? (
      // A pile of paperwork, in no particular order.
      <ul className="flex flex-col divide-y divide-hairline">
        {items.map((item) => (
          <li key={item.en} className="py-2 text-muted">
            <Bi text={item} />
          </li>
        ))}
      </ul>
    ) : (
      // A real sequence: the student does these in order, so they are numbered.
      <ol className="flex flex-col divide-y divide-hairline">
        {items.map((item, i) => (
          <li key={item.en} className="flex items-start gap-3 py-2 text-ink">
            <span
              aria-hidden="true"
              className="tabular mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-surface font-bold"
            >
              {toKhmerDigits(i + 1)}
            </span>
            <Bi text={item} />
          </li>
        ))}
      </ol>
    )}
  </section>
);

/** The papers needed today next to the steps with One Apply. Shown on the home page. */
export const BeforeAfter = ({ heading = "h2" }: { heading?: "h2" | "h3" }) => (
  <div className="flex flex-col gap-6 lg:grid lg:grid-cols-2 lg:items-start">
    <Column title={i18n.welcome.before} subtitle={i18n.welcome.beforeSub} items={BEFORE} tone="before" heading={heading} />
    <Column title={i18n.welcome.after} subtitle={i18n.welcome.afterSub} items={AFTER} tone="after" heading={heading} />
  </div>
);
