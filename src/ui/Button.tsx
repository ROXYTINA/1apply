import type { ButtonHTMLAttributes } from "react";
import type { Bilingual } from "@/shared/i18n";
import { cn } from "./cn";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  label: Bilingual;
  variant?: ButtonVariant;
  fullWidth?: boolean;
  loading?: boolean;
};

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-accent text-ink",
  secondary: "bg-sky text-ink",
  danger: "bg-surface text-error",
  ghost: "bg-transparent text-ink border-transparent shadow-none hover:bg-surface-alt active:shadow-none",
};

/** Outline and hard shadow; the button presses into its shadow. 48 px minimum tap target. */
const PRESS = "border-2 border-ink shadow-brut transition-[transform,box-shadow] active:translate-x-0.5 active:translate-y-0.5 active:shadow-brut-sm";

/** Khmer label on top, English underneath in small caps. */
export const Button = ({
  label,
  variant = "primary",
  fullWidth = false,
  loading = false,
  disabled,
  className,
  type = "button",
  ...rest
}: ButtonProps) => (
  <button
    type={type}
    disabled={disabled || loading}
    aria-busy={loading || undefined}
    className={cn(
      "inline-flex min-h-12 flex-col items-center justify-center rounded-md px-5 py-2 text-lead font-semibold",
      PRESS,
      "disabled:cursor-not-allowed disabled:opacity-50 disabled:active:translate-x-0 disabled:active:translate-y-0 disabled:active:shadow-brut",
      VARIANTS[variant],
      fullWidth && "w-full",
      className,
    )}
    {...rest}
  >
    <span lang="km" className="leading-7">
      {label.km}
    </span>
    <span lang="en" className="text-caption font-semibold tracking-wider uppercase">
      {loading ? "Working…" : label.en}
    </span>
  </button>
);
