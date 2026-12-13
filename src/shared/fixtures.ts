import { readFile } from "node:fs/promises";
import path from "node:path";
import type { z } from "zod";
import type { DataSource } from "./types";

/** Reads and validates a local fixture file from src/fixtures/. */
export const readFixture = async <T>(fileName: string, schema: z.ZodType<T>): Promise<T> => {
  const fullPath = path.join(process.cwd(), "src", "fixtures", fileName);
  const raw: unknown = JSON.parse(await readFile(fullPath, "utf8"));
  return schema.parse(raw);
};

/** `local` reads src/fixtures/. `organizer` calls the organizers' sandbox API (see src/shared/organizerClient.ts). */
export const currentDataSource = (): DataSource =>
  process.env.DATA_SOURCE === "organizer" ? "organizer" : "local";
