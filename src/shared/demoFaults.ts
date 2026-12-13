/**
 * Demo switches that make a mock provider misbehave, so the demo can show
 * the "provider down" and "signature invalid" states on purpose.
 */
import type { ProviderCode } from "./hmac";
import { memoryStore } from "./memoryStore";

export const FAULTS = ["none", "down", "tampered"] as const;
export type Fault = (typeof FAULTS)[number];

const faults = () => memoryStore("demoFaults", () => new Map<ProviderCode, Fault>());

export const getFault = (provider: ProviderCode): Fault => faults().get(provider) ?? "none";

export const setFault = (provider: ProviderCode, fault: Fault): void => {
  faults().set(provider, fault);
};

export const listFaults = (): Record<ProviderCode, Fault> => ({
  MOEYS: getFault("MOEYS"),
  MOI: getFault("MOI"),
  IDPOOR: getFault("IDPOOR"),
});
