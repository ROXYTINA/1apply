/** Writes the canonical zod schemas as JSON Schema files to docs/schemas/. Run with `npm run schemas`. */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { CANONICAL_SCHEMAS } from "../src/shared/schemas";

const outDir = path.join(process.cwd(), "docs", "schemas");

const main = async (): Promise<void> => {
  await mkdir(outDir, { recursive: true });
  for (const [name, schema] of Object.entries(CANONICAL_SCHEMAS)) {
    const json = z.toJSONSchema(schema, { unrepresentable: "any" });
    await writeFile(path.join(outDir, `${name}.schema.json`), JSON.stringify(json, null, 2) + "\n");
    console.log(`wrote docs/schemas/${name}.schema.json`);
  }
};

void main();
