import type { InputHTMLAttributes } from "react";
import type { Bilingual } from "@/shared/i18n";
import { cn } from "./cn";
import { describedBy, Field } from "./Field";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  id: string;
  label: Bilingual;
  hint?: Bilingual;
  error?: Bilingual;
};

export const Input = ({ id, label, hint, error, className, ...rest }: InputProps) => (
  <Field id={id} label={label} hint={hint} error={error}>
    <input
      id={id}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy(id, hint, error)}
      className={cn(
        "tabular min-h-12 w-full rounded-md border-2 bg-surface px-4 text-lead text-ink placeholder:text-subtle",
        error ? "border-error shadow-[2px_2px_0_0_#B42318]" : "border-ink shadow-brut-sm",
        className,
      )}
      {...rest}
    />
  </Field>
);
