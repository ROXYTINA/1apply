"use client";

import type { SelectHTMLAttributes } from "react";
import { i18n, type Bilingual } from "@/shared/i18n";
import { cn } from "./cn";
import { describedBy, Field } from "./Field";
import { useLanguage } from "./language";

export type SelectOption = { value: string; label: Bilingual; code?: string };

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "id" | "children"> & {
  id: string;
  label: Bilingual;
  options: SelectOption[];
  hint?: Bilingual;
  error?: Bilingual;
  /** Text of the empty first option. Defaults to "Choose". */
  placeholder?: Bilingual;
};

/** Native select: best on phones. Options read "Khmer · English (code)". */
export const Select = ({
  id,
  label,
  options,
  hint,
  error,
  placeholder = i18n.field.choose,
  className,
  ...rest
}: SelectProps) => {
  const language = useLanguage();
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(
          "min-h-12 w-full rounded-md border-2 bg-surface px-3 text-body text-ink",
          error ? "border-error shadow-[2px_2px_0_0_#B42318]" : "border-ink shadow-brut-sm",
          className,
        )}
        {...rest}
      >
        <option value="">{placeholder[language]}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label[language]}
            {o.code ? ` (${o.code})` : ""}
          </option>
        ))}
      </select>
    </Field>
  );
};
