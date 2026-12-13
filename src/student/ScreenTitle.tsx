import type { ReactNode } from "react";
import type { Bilingual } from "@/shared/i18n";
import { Bi } from "@/ui";

/** Every page's heading, with its main buttons (if any) to the right on wide screens. */
export const ScreenTitle = ({ title, body, actions }: { title: Bilingual; body?: Bilingual; actions?: ReactNode }) => (
  <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
    <div className="flex max-w-2xl flex-col gap-3">
      <h1 className="text-h1 font-bold text-ink lg:text-4xl lg:leading-tight">
        <Bi text={title} />
      </h1>
      {body && (
        <p className="text-lead text-muted">
          <Bi text={body} />
        </p>
      )}
    </div>
    {actions && <div className="flex shrink-0 flex-col gap-2 lg:w-80">{actions}</div>}
  </div>
);
