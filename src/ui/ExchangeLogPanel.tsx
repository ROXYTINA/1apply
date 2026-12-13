"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import { i18n } from "@/shared/i18n";
import { ExchangeLogEntry } from "@/shared/schemas";
import { Bi } from "./Bi";
import { cn } from "./cn";

const POLL_MS = 1000;

const statusTone = (status: number): string => {
  if (status < 300) return "bg-verified-soft text-verified";
  if (status < 500) return "bg-warning-soft text-warning";
  return "bg-error-soft text-error";
};

/** "CAMDX-DEMO/GOV/MOEYS/exam/bacii-result" → "MOEYS/exam/bacii-result". */
const shortId = (id: string): string => id.split("/").slice(2).join("/");

const useExchangeLog = (limit: number) => {
  const [entries, setEntries] = useState<ExchangeLogEntry[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch("/api/camdx/log", { cache: "no-store" });
        const body = z.object({ entries: z.array(ExchangeLogEntry) }).parse(await res.json());
        if (!cancelled) {
          setEntries(body.entries.slice(0, limit));
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    };
    void load();
    const timer = setInterval(load, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [limit]);

  return { entries, failed };
};

/**
 * The gateway's live log, polled every second. It shows exactly what the gateway stores:
 * metadata only. Identifiers are illustrative demo values, not real CamDX identifiers.
 */
export const ExchangeLogPanel = ({ limit = 8, className }: { limit?: number; className?: string }) => {
  const { entries, failed } = useExchangeLog(limit);

  return (
    <section aria-live="polite" className={cn("panel overflow-hidden", className)}>
      <header className="flex flex-col gap-1 border-b-2 border-ink px-4 py-3">
        <h2 className="flex flex-wrap items-baseline gap-x-2 font-semibold text-ink">
          <span lang="km">{i18n.exchangeLog.title.km}</span>
          <span lang="en" className="text-caption text-muted">
            {i18n.exchangeLog.title.en}
          </span>
          <span className="rounded-full border-[1.5px] border-ink bg-lime px-2 text-caption font-semibold text-ink">
            <span lang="km">{i18n.common.demo.km}</span>
            <span lang="en">{i18n.common.demo.en}</span>
          </span>
        </h2>
        <p className="text-muted">
          <Bi text={i18n.exchangeLog.note} />
        </p>
      </header>
      {failed && entries === null && (
        <p role="alert" className="px-4 py-3 text-error">
          <Bi text={i18n.gatewayError.NETWORK} layout="inline" enClassName="text-error" />
        </p>
      )}
      {!failed && entries === null && (
        <p className="px-4 py-3 text-muted">
          <Bi text={i18n.common.loading} layout="inline" />
        </p>
      )}
      {entries?.length === 0 && (
        <p className="px-4 py-3 text-muted">
          <Bi text={i18n.exchangeLog.empty} layout="inline" />
        </p>
      )}
      {entries && entries.length > 0 && (
        <ol className="divide-y divide-hairline">
          {entries.map((e) => (
            <li key={e.id} className="tabular grid grid-cols-[auto_1fr_auto] items-center gap-x-3 px-4 py-2">
              <span className={cn("rounded-sm px-1.5 text-caption font-semibold", statusTone(e.status))}>
                {e.status}
              </span>
              <span className="min-w-0 text-caption leading-5">
                <span className="block truncate font-semibold text-ink">{shortId(e.service)}</span>
                <span className="block truncate text-muted">
                  {shortId(e.client)}
                  <time className="ml-2" dateTime={e.timestamp}>
                    {new Date(e.timestamp).toLocaleTimeString("en-GB", { hour12: false })}
                  </time>
                </span>
              </span>
              <span className="text-caption text-muted">{e.durationMs} ms</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
};
