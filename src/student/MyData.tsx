"use client";

import { useEffect, useState } from "react";
import type { MyConsentsResponse } from "@/shared/consentApi";
import { formatDate, i18n, type Bilingual } from "@/shared/i18n";
import { NationalId } from "@/shared/schemas";
import { Bi, Button, Card, cn, EmptyState, ErrorState, Input, LogoLoader, SkeletonCard } from "@/ui";
import { fetchMyConsents, revokeConsent } from "./api";
import { recallStudentId } from "./myDataStorage";
import { ScreenTitle } from "./ScreenTitle";
import { providerOfService } from "./services";

type ConsentEntry = MyConsentsResponse["consents"][number];
type Load = { state: "idle" } | { state: "loading" } | { state: "error" } | { state: "ready"; data: MyConsentsResponse };

const consentStatus = (entry: ConsentEntry): { text: Bilingual; tone: string } => {
  if (entry.consent.revokedAt) return { text: i18n.myData.revoked, tone: "bg-surface-alt text-muted" };
  if (!entry.active) return { text: i18n.myData.expired, tone: "bg-warning-soft text-warning" };
  return { text: i18n.myData.active, tone: "bg-verified-soft text-verified" };
};

const Chip = ({ text, tone }: { text: Bilingual; tone: string }) => (
  <span className={cn("inline-flex items-baseline gap-1.5 rounded-sm px-2 py-0.5 font-semibold", tone)}>
    <span lang="km">{text.km}</span>
    <span lang="en" className="text-caption">
      {text.en}
    </span>
  </span>
);

const ConsentCard = ({ entry, onRevoke }: { entry: ConsentEntry; onRevoke: (id: string) => Promise<void> }) => {
  const [revoking, setRevoking] = useState(false);
  const { consent } = entry;
  const status = consentStatus(entry);
  return (
    <Card title={consent.purpose} aside={<Chip {...status} />}>
      <dl className="flex flex-col gap-1 text-muted">
        <div>
          <dt className="inline">
            <Bi text={i18n.consentScreen.who} layout="inline" />:{" "}
          </dt>
          <dd className="inline break-all text-caption text-simulated">
            <code>{consent.requester}</code>
          </dd>
        </div>
        <div>
          <dt className="inline">
            <Bi text={i18n.myData.granted} layout="inline" />:{" "}
          </dt>
          <dd className="inline text-ink">
            <Bi text={formatDate(consent.grantedAt)} layout="inline" />
          </dd>
        </div>
        <div>
          <dt className="inline">
            <Bi text={i18n.myData.expires} layout="inline" />:{" "}
          </dt>
          <dd className="inline text-ink">
            <Bi text={formatDate(consent.expiresAt)} layout="inline" />
          </dd>
        </div>
      </dl>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {consent.services.map((serviceId) => (
          <li key={serviceId} className="rounded-full border-[1.5px] border-ink bg-lime px-2.5 py-0.5 text-ink">
            <Bi text={i18n.institutionShort[providerOfService(serviceId)]} layout="inline" />
          </li>
        ))}
      </ul>
      {entry.active ? (
        <Button
          variant="danger"
          label={i18n.action.revoke}
          fullWidth
          loading={revoking}
          className="mt-4"
          onClick={async () => {
            setRevoking(true);
            await onRevoke(consent.id);
            setRevoking(false);
          }}
        />
      ) : (
        consent.revokedAt && (
          <p className="mt-3 text-muted">
            <Bi text={i18n.myData.revokedNote} />
          </p>
        )
      )}
    </Card>
  );
};

export const MyData = () => {
  const [studentId, setStudentId] = useState("");
  const [load, setLoad] = useState<Load>({ state: "idle" });
  const [showError, setShowError] = useState(false);

  const show = async (id: string) => {
    if (!NationalId.safeParse(id).success) {
      setShowError(true);
      return;
    }
    setShowError(false);
    setLoad({ state: "loading" });
    try {
      setLoad({ state: "ready", data: await fetchMyConsents(id) });
    } catch {
      setLoad({ state: "error" });
    }
  };

  useEffect(() => {
    const remembered = recallStudentId();
    if (!remembered) return;
    // Runs once on mount: fill in the number remembered on this device and load.
    void Promise.resolve().then(() => {
      setStudentId(remembered);
      return show(remembered);
    });
  }, []);

  const revoke = async (consentId: string) => {
    try {
      await revokeConsent(consentId);
    } finally {
      await show(studentId);
    }
  };

  return (
    <>
      <ScreenTitle title={i18n.myData.title} body={i18n.myData.body} />
      <p className="rounded-md border-l-4 border-l-simulated bg-simulated-soft px-3 py-2 text-simulated">
        <Bi text={i18n.myData.noLogin} enClassName="text-simulated" />
      </p>
      <form
        noValidate
        className="flex flex-col gap-3 lg:w-96"
        onSubmit={(e) => {
          e.preventDefault();
          void show(studentId);
        }}
      >
        <Input
          id="myDataId"
          label={i18n.field.nationalId}
          inputMode="numeric"
          maxLength={9}
          value={studentId}
          error={showError ? i18n.validation.nationalIdFormat : undefined}
          onChange={(e) => setStudentId(e.target.value.replace(/\D/g, ""))}
        />
        <Button type="submit" variant="secondary" label={i18n.myData.show} fullWidth />
      </form>

      {load.state === "loading" && (
        <div aria-busy="true" className="flex flex-col gap-5">
          <LogoLoader />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      )}
      {load.state === "error" && (
        <ErrorState
          title={i18n.myData.loadError}
          action={<Button variant="secondary" label={i18n.action.retry} onClick={() => void show(studentId)} />}
        />
      )}
      {load.state === "ready" && (
        <>
          <section className="flex flex-col gap-3">
            <h2 className="text-h3 font-semibold text-ink">
              <Bi text={i18n.myData.consents} />
            </h2>
            {load.data.consents.length === 0 ? (
              <EmptyState title={i18n.myData.noConsents} body={i18n.myData.noConsentsBody} />
            ) : (
              load.data.consents.map((entry) => (
                <ConsentCard key={entry.consent.id} entry={entry} onRevoke={revoke} />
              ))
            )}
          </section>
        </>
      )}
    </>
  );
};
