/**
 * Tiny helper for the scripts that call the organizers' sandbox API.
 * The token comes from .env.local (ORGANIZER_API_TOKEN) and goes only in the Authorization header.
 * It is never printed and never written to a file.
 */
import { readFile } from "node:fs/promises";

const readEnv = async () => {
  const env = {};
  for (const line of (await readFile(".env.local", "utf8")).split(/\r?\n/)) {
    const match = /^([A-Z0-9_]+)=(.*)$/.exec(line);
    if (match) env[match[1]] = match[2].trim();
  }
  return env;
};

export const createClient = async () => {
  const env = await readEnv();
  const base = (env.ORGANIZER_API_BASE_URL || "https://sbh-api.tsc.gov.kh").replace(/\/+$/, "");
  const token = env.ORGANIZER_API_TOKEN;
  if (!token || token.startsWith("PASTE_")) {
    console.error("ORGANIZER_API_TOKEN is missing in .env.local. Save your team token there first.");
    process.exit(1);
  }

  /** GET a path. Returns { status, body }; body is null when the response is not JSON. */
  const get = async (path) => {
    const res = await fetch(base + path, { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(15000) });
    const body = await res.json().catch(() => null);
    return { status: res.status, body };
  };

  /** GET every record of a list route, 100 at a time. */
  const list = async (path, query = {}) => {
    const all = [];
    for (let offset = 0; ; ) {
      const params = new URLSearchParams({ ...query, limit: "100", offset: String(offset) });
      const { status, body } = await get(`${path}?${params}`);
      if (status !== 200 || !body) throw new Error(`HTTP ${status} for ${path}`);
      all.push(...body.items);
      offset += body.items.length;
      if (body.items.length === 0 || offset >= body.total) return all;
    }
  };

  return { get, list };
};
