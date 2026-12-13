/**
 * Calls the organizers' sandbox API with the team token from .env.local and saves the responses
 * to data/organizer/samples.json, so the adapters can be written against real shapes.
 *
 * Run:  node scripts/organizer-samples.mjs
 *
 * The token is read from .env.local (ORGANIZER_API_TOKEN) and sent only in the Authorization header.
 * It is never printed and never written to the output file. The data is fictional.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";

const readEnv = async () => {
  const text = await readFile(".env.local", "utf8");
  const env = {};
  for (const line of text.split(/\r?\n/)) {
    const match = /^([A-Z0-9_]+)=(.*)$/.exec(line);
    if (match) env[match[1]] = match[2].trim();
  }
  return env;
};

const env = await readEnv();
const base = env.ORGANIZER_API_BASE_URL || "https://sbh-api.tsc.gov.kh";
const token = env.ORGANIZER_API_TOKEN;
if (!token || token.startsWith("PASTE_")) {
  console.error("ORGANIZER_API_TOKEN is missing in .env.local. Save your team token there first.");
  process.exit(1);
}

const results = {};

const get = async (name, path) => {
  const res = await fetch(base + path, { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(15000) });
  let body;
  try {
    body = await res.json();
  } catch {
    body = null;
  }
  results[name] = { path, status: res.status, body };
  console.log(`${String(res.status).padEnd(4)} ${name}`);
  return res.ok ? body : null;
};

const documents = await get("identityDocuments", "/moi/open-api/v1/identity-documents?document_type=NATIONAL_ID&limit=3");
const personId = documents?.items?.[0]?.person_id;
if (personId) {
  await get("person", `/moi/open-api/v1/people/${personId}`);
  await get("households", `/moi/open-api/v1/people/${personId}/households`);
}
await get("baciiRecords", "/moeys/open-api/v1/education-records?record_type=BACII&limit=5");
await get("baciiFailed", "/moeys/open-api/v1/education-records?record_type=BACII&result=FAIL&limit=2");
await get("idpoorCoverages", "/mop/open-api/v1/coverages?programme_code=IDPOOR&limit=5");
await get("idpoorExpired", "/mop/open-api/v1/coverages?programme_code=IDPOOR&status=EXPIRED&limit=2");

await mkdir("data/organizer", { recursive: true });
await writeFile("data/organizer/samples.json", JSON.stringify(results, null, 2));
console.log("Saved data/organizer/samples.json (no token inside). Tell Claude it is ready.");
