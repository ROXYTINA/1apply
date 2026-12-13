import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DEFAULT_LANGUAGE, isLanguage } from "./language";

describe("language switch", () => {
  it("defaults to Khmer", () => {
    expect(DEFAULT_LANGUAGE).toBe("km");
  });

  it("accepts only km and en", () => {
    expect(isLanguage("km")).toBe(true);
    expect(isLanguage("en")).toBe(true);
    expect(isLanguage("fr")).toBe(false);
    expect(isLanguage(null)).toBe(false);
  });

  it("has a CSS rule hiding the other language for each choice", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    expect(css).toContain('html[data-lang="km"] body [lang="en"]');
    expect(css).toContain('html[data-lang="en"] body [lang="km"]');
    expect(css).toMatch(/html\[data-lang="en"\] body \[lang="en"\]:not\(button\) \{\s*font-size: inherit/);
  });
});
