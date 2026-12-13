import Link from "next/link";
import type { ReactNode } from "react";
import { i18n, type Bilingual } from "@/shared/i18n";
import { BeforeAfter } from "@/student/BeforeAfter";
import { Bi, HeroArt, LanguageSwitch, Logo } from "@/ui";

const WRAP = "mx-auto w-full max-w-6xl px-4 lg:px-10";

const STEPS: Bilingual[] = [
  i18n.welcome.signIn,
  i18n.welcome.chooseScholarship,
  i18n.welcome.tapAllow,
  i18n.welcome.ministriesVerify,
];

const PRIVACY: { title: Bilingual; body: Bilingual }[] = [
  { title: i18n.home.privacy1, body: i18n.home.privacy1Body },
  { title: i18n.home.privacy2, body: i18n.home.privacy2Body },
  { title: i18n.home.privacy3, body: i18n.home.privacy3Body },
];

const NAV: { href: string; label: Bilingual }[] = [
  { href: "#how", label: i18n.home.navHow },
  { href: "#privacy", label: i18n.home.navPrivacy },
  { href: "#institutions", label: i18n.home.navInstitutions },
];

const buttonBase =
  "flex min-h-14 flex-col justify-center rounded-md border-2 border-ink px-6 font-semibold text-ink shadow-brut hover:-translate-y-0.5";

const Section = ({ id, title, children }: { id?: string; title: Bilingual; children: ReactNode }) => (
  <section id={id} className="scroll-mt-24 py-12 lg:py-16">
    <div className={`${WRAP} flex flex-col gap-8`}>
      <h2 className="max-w-3xl text-h1 font-bold text-ink lg:text-4xl lg:leading-tight">
        <Bi text={title} />
      </h2>
      {children}
    </div>
  </section>
);

const HomePage = () => (
  <>
    <header className="sticky top-0 z-10 border-b-2 border-ink bg-surface">
      <div className={`${WRAP} flex min-h-20 items-center justify-between gap-4`}>
        <Link href="/" className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-5 whitespace-nowrap xl:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="font-medium text-ink underline-offset-4 hover:underline">
              <Bi text={item.label} layout="inline" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LanguageSwitch />
          <Link
            href="/sign-in"
            className="flex min-h-12 shrink-0 flex-col justify-center whitespace-nowrap rounded-md border-2 border-ink bg-accent px-4 font-semibold text-ink shadow-brut-sm hover:bg-lime"
          >
            <Bi text={i18n.home.heroPrimary} />
          </Link>
        </div>
      </div>
    </header>

    <main>
      <section className="py-10 lg:py-20">
        <div className={`${WRAP} grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14`}>
          <div className="stagger flex flex-col gap-6">
            <h1 className="text-[30px] font-bold leading-snug text-ink lg:text-5xl lg:leading-tight">
              <Bi text={i18n.home.headline} />
            </h1>
            <p className="max-w-xl text-lead text-ink">
              <Bi text={i18n.home.body} />
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/sign-in" className={`${buttonBase} bg-accent hover:bg-lime`}>
                <Bi text={i18n.home.heroPrimary} />
              </Link>
              <Link href="/sign-in" className={`${buttonBase} bg-surface hover:bg-sky`}>
                <Bi text={i18n.home.heroSecondary} />
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-lg">
            <HeroArt label={i18n.home.heroArt.en} />
          </div>
        </div>
      </section>

      <div className="border-y-2 border-ink bg-surface">
        <Section title={i18n.home.problemTitle}>
          <p className="-mt-4 max-w-2xl text-lead text-muted">
            <Bi text={i18n.home.problemBody} />
          </p>
          <BeforeAfter heading="h3" />
        </Section>
      </div>

      <Section id="how" title={i18n.home.howTitle}>
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.en} className="panel flex flex-col gap-3 bg-surface p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-accent font-bold text-ink">
                {index + 1}
              </span>
              <span className="text-ink">
                <Bi text={step} />
              </span>
            </li>
          ))}
        </ol>
      </Section>

      <div className="border-y-2 border-ink bg-sky">
        <Section id="privacy" title={i18n.home.privacyTitle}>
          <ul className="grid gap-5 lg:grid-cols-3">
            {PRIVACY.map((point) => (
              <li key={point.title.en} className="panel flex flex-col gap-2 bg-surface p-6">
                <h3 className="text-h3 font-bold text-ink">
                  <Bi text={point.title} />
                </h3>
                <p className="text-muted">
                  <Bi text={point.body} />
                </p>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <Section id="institutions" title={i18n.home.institutionsTitle}>
        <p className="-mt-4 max-w-2xl text-lead text-ink">
          <Bi text={i18n.home.institutionsBody} />
        </p>
        <Link href="/provider" className={`${buttonBase} self-start bg-sky hover:bg-lime`}>
          <Bi text={i18n.home.heroSecondary} />
        </Link>
      </Section>
    </main>

    <footer className="border-t-2 border-ink bg-surface">
      <div className={`${WRAP} flex flex-col items-start gap-3 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8`}>
        <Logo className="shrink-0" />
        <p className="text-caption text-muted">
          <Bi text={i18n.home.footerNote} />
        </p>
      </div>
    </footer>
  </>
);

export default HomePage;
