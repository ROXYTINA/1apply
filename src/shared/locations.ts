/**
 * The real MoP 2023 village and commune lists (data.mef.gov.kh).
 * The parser is written only after the CSV headers have been inspected (CLAUDE.md),
 * so for now this only reports whether the files are present. No location data is invented.
 */
import { access } from "node:fs/promises";
import path from "node:path";

export const LOCATION_FILES = ["villages_2023.csv", "communes_2023.csv"] as const;

export const missingLocationFiles = async (): Promise<string[]> => {
  const checks = await Promise.all(
    LOCATION_FILES.map(async (file) => {
      try {
        await access(path.join(process.cwd(), "data", file));
        return null;
      } catch {
        return `data/${file}`;
      }
    }),
  );
  return checks.filter((f) => f !== null);
};
