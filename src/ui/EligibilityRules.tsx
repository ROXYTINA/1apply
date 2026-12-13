import type { RuleResult } from "@/shared/eligibilityTypes";
import { Bi } from "./Bi";
import { cn } from "./cn";
import { Icon } from "./Icon";

const OUTCOME_STYLE: Record<RuleResult["outcome"], { icon: "check" | "cross" | "alert" | null; tone: string }> = {
  met: { icon: "check", tone: "text-verified" },
  not_met: { icon: "cross", tone: "text-error" },
  flag: { icon: "alert", tone: "text-warning" },
  none: { icon: null, tone: "text-muted" },
};

/** The explainable part of eligibility: each rule, whether it was met, and the points it gave. */
export const EligibilityRules = ({ rules }: { rules: RuleResult[] }) => (
  <ul>
    {rules.map((rule) => {
      const style = OUTCOME_STYLE[rule.outcome];
      return (
        <li key={rule.id} className="flex gap-3 border-t border-hairline py-3 first:border-t-0">
          <span className={cn("mt-1 h-5 w-5 shrink-0", style.tone)}>
            {style.icon && <Icon name={style.icon} className="h-5 w-5" />}
          </span>
          <span className="flex-1 text-ink">
            <Bi text={rule.text} />
          </span>
          {rule.maxPoints > 0 && (
            <span className="tabular shrink-0 font-semibold text-ink">
              +{rule.points}
              <span className="text-caption text-muted">/{rule.maxPoints}</span>
            </span>
          )}
        </li>
      );
    })}
  </ul>
);
