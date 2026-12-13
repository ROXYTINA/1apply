import Link from "next/link";
import type { ReactNode } from "react";
import { LanguageSwitch, Logo } from "@/ui";

type ShellProps = {
  children: ReactNode;
  /** Set once a student is signed in: the app becomes a full web page instead of a framed one. */
  signedIn?: boolean;
};

const WRAP = "mx-auto w-full max-w-6xl px-4 lg:px-10";

const Brand = () => (
  <Link href="/sign-in" className="shrink-0">
    <Logo className="h-9" />
  </Link>
);

const FullPage = ({ children }: Pick<ShellProps, "children">) => (
  <div className="flex min-h-dvh flex-col">
    <header className="border-b-2 border-ink bg-surface">
      <div className={`${WRAP} flex min-h-20 items-center gap-3 py-3`}>
        <Brand />
        <LanguageSwitch className="ml-auto" />
      </div>
    </header>
    <main className={`${WRAP} flex flex-1 flex-col gap-8 pb-14 pt-6 lg:pt-10`}>{children}</main>
  </div>
);

/** Before sign-in (and on My data): a phone-width frame on small screens, a framed panel on wide ones. */
export const Shell = ({ children, signedIn = false }: ShellProps) =>
  signedIn ? (
    <FullPage>{children}</FullPage>
  ) : (
    <div className="mx-auto flex min-h-dvh w-full max-w-[420px] flex-col bg-surface sm:panel sm:my-8 sm:min-h-[calc(100dvh-4rem)] sm:overflow-hidden lg:max-w-6xl">
      <header className="flex items-center justify-between gap-3 border-b-2 border-ink px-4 py-3 lg:px-10">
        <Brand />
        <LanguageSwitch className="ml-auto" />
      </header>
      <main className="flex flex-1 flex-col gap-6 px-4 pb-10 pt-5 lg:gap-8 lg:px-10 lg:pb-14 lg:pt-8">{children}</main>
    </div>
  );
