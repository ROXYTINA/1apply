import type { Metadata } from "next";
import { DemoControls } from "@/demo/DemoControls";
import { i18n } from "@/shared/i18n";
import { Bi } from "@/ui";

export const metadata: Metadata = { title: "Demo controls · One Apply" };

const DemoPage = () => (
  <main className="panel mx-auto my-10 flex w-[calc(100%-2rem)] max-w-3xl flex-col gap-6 p-6">
    <div className="flex flex-col gap-2 border-l-4 border-l-simulated pl-4">
      <h1 className="text-h1 font-bold text-ink">
        <Bi text={i18n.demo.title} enClassName="text-h3 font-semibold" />
      </h1>
      <p className="text-muted">
        <Bi text={i18n.demo.body} />
      </p>
    </div>
    <DemoControls />
  </main>
);

export default DemoPage;
