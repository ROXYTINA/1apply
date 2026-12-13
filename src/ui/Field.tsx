import type { ReactNode } from "react";
import type { Bilingual } from "@/shared/i18n";
import { Bi } from "./Bi";

type FieldProps = {
  id: string;
  label: Bilingual;
  hint?: Bilingual;
  error?: Bilingual;
  children: ReactNode;
};

/** Label, control, hint and error, wired together for screen readers. */
export const Field = ({ id, label, hint, error, children }: FieldProps) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="font-semibold text-ink">
      <Bi text={label} />
    </label>
    {children}
    {hint && !error && (
      <p id={`${id}-hint`} className="text-muted">
        <Bi text={hint} layout="inline" />
      </p>
    )}
    {error && (
      <p id={`${id}-error`} role="alert" className="font-medium text-error">
        <Bi text={error} layout="inline" enClassName="text-error" />
      </p>
    )}
  </div>
);

export const describedBy = (id: string, hint?: Bilingual, error?: Bilingual): string | undefined => {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
};
