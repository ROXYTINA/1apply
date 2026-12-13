/**
 * The gateway's log. Metadata only: time, client, service, status, duration.
 * Every entry is parsed with the strict ExchangeLogEntry schema, which rejects any other key,
 * so a body or a personal field can't be written here by mistake.
 */
import { randomUUID } from "node:crypto";
import { memoryStore } from "@/shared/memoryStore";
import { ExchangeLogEntry } from "@/shared/schemas";

const entries = () => memoryStore("exchangeLog", () => [] as ExchangeLogEntry[]);

export const appendLog = (entry: Omit<ExchangeLogEntry, "id">): ExchangeLogEntry => {
  const parsed = ExchangeLogEntry.parse({ id: randomUUID(), ...entry });
  entries().push(parsed);
  return parsed;
};

/** Newest first. */
export const readLog = (limit = 50): ExchangeLogEntry[] => entries().slice(-limit).reverse();
