import type { ReactNode } from "react";
import type { Bilingual } from "@/shared/i18n";
import { Bi } from "./Bi";
import { Icon } from "./Icon";

type StateProps = {
  title: Bilingual;
  body?: Bilingual;
  action?: ReactNode;
};

export const EmptyState = ({ title, body, action }: StateProps) => (
  <div className="flex flex-col items-start gap-3 rounded-lg border-2 border-dashed border-ink bg-surface p-6">
    <Icon name="inbox" className="h-6 w-6 text-muted" />
    <p className="text-h3 font-semibold text-ink">
      <Bi text={title} />
    </p>
    {body && (
      <p className="text-muted">
        <Bi text={body} />
      </p>
    )}
    {action}
  </div>
);

/** Error with an optional machine code (e.g. HTTP 503) so the demo can show what the gateway said. */
export const ErrorState = ({ title, body, action, code }: StateProps & { code?: string }) => (
  <div role="alert" className="flex flex-col items-start gap-3 rounded-lg border-2 border-ink bg-error-soft p-6 shadow-brut">
    <div className="flex items-center gap-2 text-error">
      <Icon name="alert" className="h-6 w-6" />
      {code && <span className="tabular text-caption font-semibold">{code}</span>}
    </div>
    <p className="text-h3 font-semibold text-error">
      <Bi text={title} enClassName="text-error" />
    </p>
    {body && (
      <p className="text-ink">
        <Bi text={body} />
      </p>
    )}
    {action}
  </div>
);
