import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { colors, contrastRatio, TEXT_PAIRS, UI_PAIRS } from "./tokens";

describe("colour tokens", () => {
  it.each(TEXT_PAIRS)("text %s on %s passes WCAG AA (4.5:1)", (fg, bg) => {
    expect(contrastRatio(colors[fg], colors[bg])).toBeGreaterThanOrEqual(4.5);
  });

  it.each(UI_PAIRS)("UI %s on %s passes 3:1", (fg, bg) => {
    expect(contrastRatio(colors[fg], colors[bg])).toBeGreaterThanOrEqual(3);
  });

  it("globals.css declares every token with the same value", () => {
    const css = readFileSync(path.join(process.cwd(), "src", "app", "globals.css"), "utf8");
    for (const [name, hex] of Object.entries(colors)) {
      const cssName = name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
      expect(css, `--color-${cssName}`).toContain(`--color-${cssName}: ${hex};`);
    }
  });
});
