import type { Metadata } from "next";
import Link from "next/link";
import { InstituteDashboard } from "@/provider/ui/InstituteDashboard";
import { i18n } from "@/shared/i18n";
import { Bi, LanguageSwitch, Logo } from "@/ui";

export const metadata: Metadata = { title: "វិបផតថលគ្រឹះស្ថានសិក្សា · Institute portal · One Apply" };

const InstitutePage = () => (
  <div className="min-h-dvh">
    <header className="border-b-2 border-ink bg-surface">
      <div className="mx-auto flex max-w-[96rem] flex-wrap items-end justify-between gap-4 px-4 py-5 md:px-8">
        <div className="flex flex-col gap-1">
          <Link href="/" className="mb-2 self-start">
            <Logo />
          </Link>
          <h1 className="text-h2 font-bold text-navy">
            <Bi text={i18n.institute.title} enClassName="text-lead font-semibold" />
          </h1>
        </div>
        <LanguageSwitch />
      </div>
    </header>
    <main className="mx-auto max-w-[96rem] px-4 py-6 md:px-8">
      <InstituteDashboard />
    </main>
  </div>
);

export default InstitutePage;
