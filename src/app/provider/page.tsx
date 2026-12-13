import type { Metadata } from "next";
import Link from "next/link";
import { i18n } from "@/shared/i18n";
import { PortalDashboard } from "@/provider/ui/PortalDashboard";
import { Bi, LanguageSwitch, Logo } from "@/ui";

export const metadata: Metadata = { title: "វិបផតថលអាហារូបករណ៍ · Scholarship portal · One Apply" };

const ProviderPage = () => (
  <div className="min-h-dvh">
    <header className="border-b-2 border-ink bg-surface">
      <div className="mx-auto flex max-w-[96rem] flex-wrap items-end justify-between gap-4 px-4 py-5 md:px-8">
        <div className="flex flex-col gap-1">
          <Link href="/" className="mb-2 self-start">
            <Logo />
          </Link>
          <h1 className="text-h2 font-bold text-navy">
            <Bi text={i18n.portal.title} enClassName="text-lead font-semibold" />
          </h1>
          <p className="text-muted">
            <Bi text={i18n.portal.subtitle} />
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/demo" className="font-medium text-simulated underline underline-offset-4">
            <Bi text={i18n.welcome.demoControls} layout="inline" enClassName="text-simulated" />
          </Link>
          <Link href="/institute" className="font-medium text-ink underline underline-offset-4">
            <Bi text={i18n.institute.title} layout="inline" />
          </Link>
          <LanguageSwitch />
        </div>
      </div>
    </header>
    <main className="mx-auto max-w-[96rem] px-4 py-6 md:px-8">
      <PortalDashboard />
    </main>
  </div>
);

export default ProviderPage;
