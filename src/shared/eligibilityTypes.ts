/** The explainable eligibility result, shared by the scholarship portal (computes it) and the student app (shows it). */
import { z } from "zod";
import { BilingualText } from "./schemas";

export const RULE_IDS = ["IDENTITY", "BACII_PASSED", "MIN_GRADE", "IDPOOR", "PRIORITY_AREA"] as const;
export const RULE_OUTCOMES = ["met", "not_met", "flag", "none"] as const;
export const DECISIONS = ["ELIGIBLE", "NOT_ELIGIBLE", "NEEDS_REVIEW"] as const;

export const RuleResult = z
  .object({
    id: z.enum(RULE_IDS),
    outcome: z.enum(RULE_OUTCOMES),
    points: z.number().int().min(0),
    maxPoints: z.number().int().min(0),
    text: BilingualText,
  })
  .strict();

export const Eligibility = z
  .object({
    decision: z.enum(DECISIONS),
    score: z.number().int().min(0).max(100),
    rules: z.array(RuleResult),
    flags: z.array(z.string()),
  })
  .strict();

export type RuleResult = z.infer<typeof RuleResult>;
export type Eligibility = z.infer<typeof Eligibility>;
export type Decision = Eligibility["decision"];
