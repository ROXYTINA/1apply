"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_LANGUAGE, isLanguage, LANGUAGE_STORAGE_KEY, type Language } from "@/shared/language";
import { cn } from "./cn";
import { CambodiaFlag, UnitedKingdomFlag } from "./flags";

const CHANGE_EVENT = "one-apply-language-change";

const readLanguage = (): Language => {
  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return isLanguage(stored) ? stored : DEFAULT_LANGUAGE;
};

const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

/** Saves the choice, tells the page's CSS which language to show, and tells every open switch. */
export const setLanguage = (language: Language) => {
  window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  document.documentElement.dataset.lang = language;
  document.documentElement.lang = language;
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

/** The current language. Khmer on the server and during the first render, then the saved choice. */
export const useLanguage = (): Language => useSyncExternalStore(subscribe, readLanguage, () => DEFAULT_LANGUAGE);

/** What the button offers while each language is showing: the other language. */
const SWITCH_TO: Record<Language, { value: Language; name: string; Flag: () => React.JSX.Element }> = {
  km: { value: "en", name: "English", Flag: UnitedKingdomFlag },
  en: { value: "km", name: "ភាសាខ្មែរ", Flag: CambodiaFlag },
};

/** One-flag language switch: shows the flag of the language you would switch to. */
export const LanguageSwitch = ({ className }: { className?: string }) => {
  const { value, name, Flag } = SWITCH_TO[useLanguage()];
  return (
    <button
      type="button"
      lang={value}
      title={name}
      aria-label={name}
      onClick={() => setLanguage(value)}
      className={cn(
        "inline-flex min-h-10 shrink-0 items-center rounded-md border-2 border-ink bg-surface px-2 shadow-brut-sm hover:bg-lime",
        className,
      )}
    >
      <Flag />
    </button>
  );
};
