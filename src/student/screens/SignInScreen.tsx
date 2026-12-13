import Link from "next/link";
import { i18n } from "@/shared/i18n";
import { Bi, LanguageSwitch, Logo } from "@/ui";
import { DemoQr } from "../DemoQr";

const STEPS = [i18n.signIn.stepOpen, i18n.signIn.stepScan, i18n.signIn.stepConfirm];

type SignInScreenProps = {
  /** The account a demo scan signs in as: undefined while loading, null if it couldn't be loaded. */
  testUser: string | null | undefined;
  onSignedIn: (nationalId: string) => void;
};

/**
 * Simulated CamDigiKey sign-in. The real service would show a QR code, the citizen would scan it with
 * the CamDigiKey app, and we would receive their verified identity. Here nothing is scanned: clicking the
 * code signs in a test user.
 *
 * It is a whole page of its own (no Shell): words on one half, the code on the other.
 */
export const SignInScreen = ({ testUser, onSignedIn }: SignInScreenProps) => (
  <div className="grid min-h-dvh grid-rows-[auto_1fr] bg-surface lg:grid-cols-2 lg:grid-rows-1">
    <div className="flex flex-col px-5 py-4 lg:px-14 lg:py-8">
      <header className="flex items-center justify-between gap-3">
        <Link href="/sign-in" className="shrink-0">
          <Logo className="h-10" />
        </Link>
        <LanguageSwitch />
      </header>

      <main className="stagger my-auto flex w-full max-w-lg flex-col gap-6 self-center py-6 lg:gap-9">
        <h1 className="text-h1 font-bold text-ink lg:text-5xl lg:leading-tight">
          <Bi text={i18n.signIn.title} />
        </h1>
        <ol className="flex flex-col gap-4">
          {STEPS.map((step, index) => (
            <li key={step.en} className="flex items-center gap-4">
              <span className="tabular flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-accent text-lead font-bold text-ink">
                {index + 1}
              </span>
              <span className="text-lead text-ink">
                <Bi text={step} />
              </span>
            </li>
          ))}
        </ol>
        {testUser === null && (
          <p role="alert" className="font-semibold text-error">
            <Bi text={i18n.signIn.testUserError} />
          </p>
        )}
      </main>
    </div>

    <div className="flex items-center justify-center border-t-2 border-ink bg-sky p-8 lg:border-l-2 lg:border-t-0">
      <button
        type="button"
        aria-label={i18n.signIn.useTestUser.en}
        disabled={!testUser}
        onClick={() => testUser && onSignedIn(testUser)}
        className="w-full max-w-[min(30rem,72dvh)] cursor-pointer rounded-lg border-2 border-ink bg-white p-6 shadow-brut transition-transform hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-50 lg:p-9"
      >
        <span className="relative block">
          <DemoQr label={i18n.signIn.qrLabel.en} />
          <span aria-hidden="true" className="scan-line absolute inset-x-0 h-1 rounded-full bg-action" />
        </span>
      </button>
    </div>
  </div>
);
