/**
 * Shared types. Providers and consumers may import from src/shared, never from each other.
 */
export type {
  Application,
  ApplicationStatus,
  Consent,
  DataOrigin,
  ExamResult,
  ExchangeLogEntry,
  Grade,
  Location,
  Person,
  PovertyLevel,
  PovertyStatus,
  ServiceId,
  SubjectCode,
  VillageRegistry,
} from "./schemas";

/** Where provider data comes from: our fixtures, or the organizers' sandbox API. */
export type DataSource = "local" | "organizer";

/**
 * Every data provider sits behind this interface (docs/ARCHITECTURE.md §6).
 * `fetch` returns the provider's own native record, or null when no record matches.
 * `toCanonical` maps a native record to the shared canonical model and throws if it cannot.
 */
export type ProviderAdapter<Native, Canonical> = {
  provider: "MOEYS" | "MOI" | "IDPOOR";
  dataOrigin: "ORGANIZER_SYNTHETIC" | "PARTICIPANT_FICTIONAL";
  fetch: (params: Record<string, string>) => Promise<Native | null>;
  toCanonical: (native: Native) => Canonical;
};
