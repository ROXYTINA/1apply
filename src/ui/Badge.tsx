import { i18n } from "@/shared/i18n";
import { cn } from "./cn";
import { Icon } from "./Icon";

export type BadgeStatus = "verified" | "failed" | "pending" | "flagged" | "simulated" | "real";

const STYLES: Record<BadgeStatus, { className: string; icon?: "check" | "cross" | "clock" | "alert" }> = {
  verified: { className: "bg-verified-soft text-verified", icon: "check" },
  failed: { className: "bg-error-soft text-error", icon: "cross" },
  pending: { className: "bg-warning-soft text-warning", icon: "clock" },
  flagged: { className: "bg-warning-soft text-warning", icon: "alert" },
  simulated: { className: "bg-simulated-soft text-simulated" },
  real: { className: "bg-action-soft text-action-strong" },
};

/** Status pill. The text always says the status; colour and icon only reinforce it. */
export const Badge = ({ status, className }: { status: BadgeStatus; className?: string }) => {
  const { className: tone, icon } = STYLES[status];
  const text = i18n.status[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink px-2.5 py-0.5 font-semibold whitespace-nowrap",
        tone,
        className,
      )}
    >
      {icon && <Icon name={icon} className="h-4 w-4 shrink-0" />}
      <span lang="km">{text.km}</span>
      <span lang="en" className="text-caption">
        {text.en}
      </span>
    </span>
  );
};
