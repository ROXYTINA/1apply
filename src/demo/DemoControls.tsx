"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { z } from "zod";
import { PROVIDER_CODES, type ProviderCode } from "@/shared/applicationApi";
import { FAULTS, type Fault } from "@/shared/demoFaults";
import { i18n, type Bilingual } from "@/shared/i18n";
import { Bi, Button, cn, ExchangeLogPanel } from "@/ui";

const FAULT_LABEL: Record<Fault, Bilingual> = {
  none: i18n.demo.faultNone,
  down: i18n.demo.faultDown,
  tampered: i18n.demo.faultTampered,
};

const FaultsResponse = z.object({ faults: z.record(z.enum(PROVIDER_CODES), z.enum(FAULTS)) });

/** Presenter tools: reset the in-memory stores and switch provider failures on and off. */
export const DemoControls = () => {
  const [faults, setFaults] = useState<Record<ProviderCode, Fault> | null>(null);
  const [resetDone, setResetDone] = useState(false);

  useEffect(() => {
    fetch("/api/demo/faults")
      .then(async (res) => setFaults(FaultsResponse.parse(await res.json()).faults))
      .catch(() => setFaults(null));
  }, []);

  const setFault = async (provider: ProviderCode, fault: Fault) => {
    const res = await fetch("/api/demo/faults", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider, fault }),
    });
    setFaults(FaultsResponse.parse(await res.json()).faults);
  };

  const reset = async () => {
    await fetch("/api/demo/reset", { method: "POST" });
    setFaults({ MOEYS: "none", MOI: "none", IDPOOR: "none" });
    setResetDone(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-3">
        <Button variant="danger" label={i18n.demo.reset} onClick={reset} className="self-start" />
        {resetDone && (
          <p role="status" className="text-verified">
            <Bi text={i18n.demo.resetDone} enClassName="text-verified" />
          </p>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-h3 font-semibold text-ink">
          <Bi text={i18n.demo.faults} />
        </h2>
        {PROVIDER_CODES.map((provider) => (
          <fieldset key={provider} className="rounded-lg border-2 border-ink bg-surface-alt p-4">
            <legend className="px-1 font-semibold text-ink">
              <Bi text={i18n.institution[provider]} layout="inline" />
            </legend>
            <div className="flex flex-wrap gap-2">
              {FAULTS.map((fault) => {
                const active = faults?.[provider] === fault;
                return (
                  <button
                    key={fault}
                    type="button"
                    aria-pressed={active}
                    onClick={() => void setFault(provider, fault)}
                    className={cn(
                      "flex min-h-12 flex-col justify-center rounded-md border-2 border-ink px-3 py-1 text-left font-medium",
                      active ? "bg-lime text-ink shadow-brut-sm" : "bg-surface text-muted",
                    )}
                  >
                    <span lang="km">{FAULT_LABEL[fault].km}</span>
                    <span lang="en" className="text-caption">
                      {FAULT_LABEL[fault].en}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </section>

      <Link href="/sign-in" className="self-start font-semibold text-action-strong underline underline-offset-4">
        <Bi text={i18n.demo.openApp} layout="inline" />
      </Link>

      <ExchangeLogPanel limit={20} />
    </div>
  );
};
