/**
 * Design tokens. The same values are declared for Tailwind in src/app/globals.css (@theme);
 * src/ui/tokens.test.ts fails if the two drift apart or a text pair drops below WCAG AA.
 */

export const colors = {
  /** Headings and brand (near-black in the bold style). */
  navy: "#000000",
  navySoft: "#EFE6D6",
  /** Links and the focus ring. */
  action: "#1F6FEB",
  /** Link text on cream and tinted backgrounds. */
  actionStrong: "#185ABC",
  actionSoft: "#E3EEFD",
  verified: "#137A4B",
  verifiedSoft: "#DDF2E4",
  warning: "#8A5300",
  warningSoft: "#FFEBB8",
  error: "#B42318",
  errorSoft: "#FBE1DC",
  /** Simulated and participant-created data: "not real". */
  simulated: "#5B3BB5",
  simulatedSoft: "#ECE4FF",
  ink: "#000000",
  muted: "#4A463F",
  subtle: "#66625A",
  /** Outlines: every panel, button and input has a 2 px black outline. */
  border: "#000000",
  /** Dividers inside panels. */
  hairline: "#000000",
  /** Cream: cards, panels and the phone frame. */
  surface: "#FFF9F4",
  surfaceAlt: "#FBE6D6",
  /** Page background (peach-cream). */
  canvas: "#FDEFE4",
  /** Primary buttons: black text on yellow. */
  accent: "#FFD60A",
  /** Highlight chips. */
  lime: "#DDF26B",
  /** Secondary buttons and the current step. */
  sky: "#6CCFE3",
} as const;

export type ColorToken = keyof typeof colors;

/** Text/background pairs the UI actually uses. Each must reach 4.5:1 (normal text). */
export const TEXT_PAIRS: ReadonlyArray<readonly [ColorToken, ColorToken]> = [
  ["ink", "surface"],
  ["ink", "surfaceAlt"],
  ["ink", "navySoft"],
  ["muted", "surface"],
  ["muted", "surfaceAlt"],
  ["subtle", "surface"],
  ["surface", "navy"],
  ["surface", "actionStrong"],
  ["actionStrong", "surface"],
  ["actionStrong", "actionSoft"],
  ["verified", "surface"],
  ["verified", "verifiedSoft"],
  ["warning", "surface"],
  ["warning", "warningSoft"],
  ["error", "surface"],
  ["error", "errorSoft"],
  ["simulated", "surface"],
  ["simulated", "simulatedSoft"],
  ["ink", "accent"],
  ["ink", "lime"],
  ["ink", "sky"],
  ["ink", "canvas"],
  ["muted", "canvas"],
];

/** Non-text UI pairs (borders, focus ring). Each must reach 3:1. */
export const UI_PAIRS: ReadonlyArray<readonly [ColorToken, ColorToken]> = [
  ["border", "surface"],
  ["action", "surface"],
];

/** 4 px base. */
export const spacing = { 1: "4px", 2: "8px", 3: "12px", 4: "16px", 6: "24px", 8: "32px", 12: "48px" } as const;

export const radius = { sm: "6px", md: "10px", lg: "16px", full: "9999px" } as const;

/** Hard offset shadow, no blur: the signature of the bold style. */
export const shadow = { brut: "4px 4px 0 0 #000000", brutSm: "2px 2px 0 0 #000000" } as const;

/**
 * Type scale. Khmer is never below 16 px (CLAUDE.md); only the English secondary line may use 14 px.
 * Khmer needs a taller line-height because of stacked subscript consonants and vowels.
 */
export const typeScale = {
  caption: { size: "14px", lineHeight: "20px", use: "English secondary line only" },
  body: { size: "16px", lineHeight: "28px", use: "Body text, Khmer minimum" },
  lead: { size: "18px", lineHeight: "30px", use: "Lead paragraph, buttons" },
  h3: { size: "20px", lineHeight: "32px", use: "Card titles" },
  h2: { size: "24px", lineHeight: "36px", use: "Section titles" },
  h1: { size: "32px", lineHeight: "44px", use: "Page titles" },
} as const;

/** Minimum tap target on the student app. */
export const TAP_TARGET_PX = 48;

/** WCAG 2.x contrast ratio between two #RRGGBB colours. */
export const contrastRatio = (a: string, b: string): number => {
  const luminance = (hex: string): number => {
    const [r = 0, g = 0, bl = 0] = [1, 3, 5].map((i) => {
      const v = parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return ((hi ?? 0) + 0.05) / ((lo ?? 0) + 0.05);
};
