"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ProviderCode, SubmitResponse, VerifyResponse } from "@/shared/applicationApi";
import { formatSignedBy, formatTime, i18n } from "@/shared/i18n";
import type { Scholarship } from "@/shared/scholarship";
import type { Consent } from "@/shared/types";
import { Bi, Button, cn, ErrorState, ExchangeLogPanel, Icon } from "@/ui";
import { createApplication, submitApplication, verifyWith } from "../api";
import { PROVIDER_GRID, PROVIDER_ORDER, ProviderCard } from "../ProviderCard";
import { ScreenTitle } from "../ScreenTitle";

type Row = { phase: "waiting" } | { phase: "done"; response: VerifyResponse };
type Rows = Record<ProviderCode, Row>;

const ALL_WAITING: Rows = { MOEYS: { phase: "waiting" }, MOI: { phase: "waiting" }, IDPOOR: { phase: "waiting" } };

const isAcceptable = (row: Row): boolean =>
  row.phase === "done" && (row.response.outcome === "verified" || row.response.outcome === "no_record");

const allDone = (rows: Rows): boolean => Object.values(rows).every((r) => r.phase === "done");

const RowStatus = ({ provider, row }: { provider: ProviderCode; row: Row }) => {
  if (row.phase === "waiting") {
    return (
      <p className="flex items-center gap-2 text-muted">
        <span aria-hidden="true" className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-hairline border-t-action" />
        <Bi text={i18n.verify.requesting} layout="inline" />
      </p>
    );
  }
  const { response } = row;
  if (response.outcome === "verified" && response.verification) {
    const signed = formatSignedBy(i18n.institutionShort[provider], formatTime(response.verification.verifiedAt));
    return (
      <p className="flex items-start gap-2 font-medium text-verified">
        <Icon name="check" className="mt-1 h-5 w-5 shrink-0" />
        <Bi text={signed} enClassName="text-verified" />
      </p>
    );
  }
  if (response.outcome === "no_record") {
    return (
      <p className="flex items-start gap-2 text-muted">
        <Icon name="inbox" className="mt-1 h-5 w-5 shrink-0" />
        <Bi text={i18n.verify.noIdpoorRecord} />
      </p>
    );
  }
  const message = response.code ? i18n.gatewayError[response.code] : i18n.gatewayError.NETWORK;
  return (
    <p className="flex items-start gap-2 font-medium text-error">
      <Icon name="cross" className="mt-1 h-5 w-5 shrink-0" />
      <span>
        <Bi text={message} enClassName="text-error" />
        {response.status > 0 && <span className="tabular text-caption">HTTP {response.status}</span>}
      </span>
    </p>
  );
};

type VerifyScreenProps = {
  scholarship: Scholarship;
  nationalId: string;
  villageCode: string | null;
  consent: Consent;
  onSubmitted: (result: SubmitResponse) => void;
  onCheckNumbers: () => void;
};

export const VerifyScreen = (props: VerifyScreenProps) => {
  const { scholarship, nationalId, villageCode, consent, onSubmitted, onCheckNumbers } = props;
  const [rows, setRows] = useState<Rows>(ALL_WAITING);
  const [submit, setSubmit] = useState<"idle" | "submitting" | "error">("idle");
  const applicationId = useRef<string | null>(null);
  const started = useRef(false);

  const run = useCallback(
    async (providers: ProviderCode[]) => {
      try {
        applicationId.current ??= await createApplication({
          scholarshipId: scholarship.id,
          nationalId,
          homeVillageCode: villageCode,
          consentId: consent.id,
        });
      } catch {
        const failed: Row = {
          phase: "done",
          response: { provider: "MOEYS", outcome: "error", status: 0, code: "NETWORK", verification: null },
        };
        setRows(Object.fromEntries(providers.map((p) => [p, failed])) as Rows);
        return;
      }
      const id = applicationId.current;
      await Promise.all(
        providers.map(async (provider) => {
          const response = await verifyWith(id, provider);
          setRows((prev) => ({ ...prev, [provider]: { phase: "done", response } }));
        }),
      );
    },
    [scholarship.id, nationalId, villageCode, consent.id],
  );

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void run(["MOEYS", "MOI", "IDPOOR"]);
  }, [run]);

  const everythingVerified = allDone(rows) && Object.values(rows).every(isAcceptable);

  useEffect(() => {
    if (!everythingVerified || submit !== "idle" || !applicationId.current) return;
    const id = applicationId.current;
    void (async () => {
      setSubmit("submitting");
      try {
        onSubmitted(await submitApplication(id));
      } catch {
        setSubmit("error");
      }
    })();
  }, [everythingVerified, submit, onSubmitted]);

  const failedProviders = (Object.keys(rows) as ProviderCode[]).filter(
    (p) => rows[p].phase === "done" && !isAcceptable(rows[p]),
  );
  const examMissing = rows.MOEYS.phase === "done" && rows.MOEYS.response.code === "NOT_FOUND";
  const retry = () => {
    setRows((prev) => ({ ...prev, ...Object.fromEntries(failedProviders.map((p) => [p, { phase: "waiting" }])) }));
    void run(failedProviders);
  };

  return (
    <>
      <ScreenTitle title={i18n.verify.title} body={i18n.verify.body} />
      <ul className={PROVIDER_GRID}>
        {PROVIDER_ORDER.map((provider) => {
          const row = rows[provider];
          const failed = row.phase === "done" && !isAcceptable(row);
          return (
            <ProviderCard key={provider} provider={provider} className={cn(failed && "border-error")}>
              <RowStatus provider={provider} row={row} />
            </ProviderCard>
          );
        })}
      </ul>

      {allDone(rows) && failedProviders.length > 0 && (
        <div className="flex flex-col gap-3 lg:w-80">
          {examMissing ? (
            <Button label={i18n.verify.checkNumbers} fullWidth onClick={onCheckNumbers} />
          ) : (
            <Button label={i18n.action.retry} fullWidth onClick={retry} />
          )}
        </div>
      )}
      {submit === "submitting" && (
        <p className="text-muted" aria-busy="true">
          <Bi text={i18n.verify.submitting} layout="inline" />
        </p>
      )}
      {submit === "error" && (
        <ErrorState
          title={i18n.result.submitError}
          action={<Button variant="secondary" label={i18n.action.retry} onClick={() => setSubmit("idle")} />}
        />
      )}

      <ExchangeLogPanel limit={6} />
    </>
  );
};
