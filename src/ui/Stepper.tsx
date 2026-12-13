import type { Bilingual } from "@/shared/i18n";
import { toKhmerDigits } from "@/shared/khmerDigits";
import { cn } from "./cn";

type StepperProps = {
  steps: Bilingual[];
  /** Zero-based index of the current step. */
  current: number;
};

/** Segmented progress bar plus the current step's name. Fits a 390 px screen with up to 8 steps. */
export const Stepper = ({ steps, current }: StepperProps) => {
  const step = steps[current];
  return (
    <nav aria-label="Progress" className="flex flex-col gap-2">
      <ol className="flex gap-1">
        {steps.map((s, i) => (
          <li
            key={s.en}
            aria-current={i === current ? "step" : undefined}
            className={cn(
              "h-3 flex-1 rounded-full border-[1.5px] border-ink",
              i < current && "bg-ink",
              i === current && "bg-accent",
              i > current && "bg-surface",
            )}
          >
            <span className="sr-only">
              {s.en}
              {i < current ? " (done)" : i === current ? " (current)" : ""}
            </span>
          </li>
        ))}
      </ol>
      {step && (
        <p className="flex items-baseline justify-between gap-3">
          <span className="font-semibold">
            <span lang="km">{step.km}</span>
            <span lang="en" className="ml-2 text-caption text-muted">
              {step.en}
            </span>
          </span>
          <span className="tabular shrink-0 text-muted">
            <span lang="km">
              ជំហាន {toKhmerDigits(current + 1)}/{toKhmerDigits(steps.length)}
            </span>
            <span lang="en" className="ml-2 text-caption">
              Step {current + 1} of {steps.length}
            </span>
          </span>
        </p>
      )}
    </nav>
  );
};
