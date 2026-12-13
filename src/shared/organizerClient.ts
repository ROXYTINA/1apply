/**
 * Client for the organizers' sandbox API (https://sbh-api.tsc.gov.kh). Server-side only:
 * the team token is read from ORGANIZER_API_TOKEN (.env.local) and sent only in the Authorization header.
 * It is never logged, never put in an error message and never sent to the browser.
 *
 * Only the provider adapters use this. Everything else keeps talking to the CamDX gateway.
 */
import { z } from "zod";

export class OrganizerError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly correlationId: string | null,
  ) {
    super(message);
    this.name = "OrganizerError";
  }
}

const DEFAULT_BASE_URL = "https://sbh-api.tsc.gov.kh";
const TIMEOUT_MS = 8000;
const PAGE_SIZE = 100;
const MAX_PAGES = 5;

const settings = (): { baseUrl: string; token: string } => {
  const token = process.env.ORGANIZER_API_TOKEN;
  if (!token || token.startsWith("PASTE_")) {
    throw new OrganizerError("ORGANIZER_API_TOKEN is not set. Add it to .env.local.", 0, null);
  }
  const baseUrl = (process.env.ORGANIZER_API_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, "");
  return { baseUrl, token };
};

/** GET one JSON document and validate it. Returns null when the API answers 404. */
export const organizerGet = async <T>(path: string, schema: z.ZodType<T>): Promise<T | null> => {
  const { baseUrl, token } = settings();
  const res = await fetch(baseUrl + path, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  if (res.status === 404) return null;
  if (!res.ok) {
    // The path is safe to show; the token is not part of it.
    throw new OrganizerError(`Organizer API answered ${res.status} for ${path.split("?")[0]}`, res.status, res.headers.get("x-correlation-id"));
  }
  return schema.parse(await res.json());
};

const Page = <T>(item: z.ZodType<T>) =>
  z.object({ items: z.array(item), total: z.number().int().nonnegative() });

/** GET a list route and follow its pages (100 at a time) until every record has been read. */
export const organizerList = async <T>(
  path: string,
  query: Record<string, string>,
  item: z.ZodType<T>,
): Promise<T[]> => {
  const all: T[] = [];
  let offset = 0;
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const params = new URLSearchParams({ ...query, limit: String(PAGE_SIZE), offset: String(offset) });
    const body = await organizerGet(`${path}?${params.toString()}`, Page(item));
    if (body === null || body.items.length === 0) break;
    all.push(...body.items);
    offset += body.items.length;
    if (offset >= body.total) break;
  }
  return all;
};
