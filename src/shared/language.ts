/** The two interface languages. Khmer is the default. */
export type Language = "km" | "en";

export const DEFAULT_LANGUAGE: Language = "km";
export const LANGUAGE_STORAGE_KEY = "one-apply-language";

export const isLanguage = (value: unknown): value is Language => value === "km" || value === "en";
