"use client";

import { useEffect, useState, type ReactNode } from "react";
import { formatDate, formatDays, i18n, type Bilingual } from "@/shared/i18n";
import { MY_RECORDS_CLIENT, MY_RECORDS_SERVICES, type MyRecordsResponse } from "@/shared/recordsApi";
import { Bi, Button, ErrorState, LogoLoader, PageLoader, PAGE_LOADER_MS, SkeletonCard } from "@/ui";
import { fetchMyRecords, grantConsent } from "../api";
import { CONSENT_DAYS_SHOWN } from "../consentPolicy";
import { rememberStudentId } from "../myDataStorage";
import { PROVIDER_GRID, PROVIDER_ORDER, ProviderCard } from "../ProviderCard";
import { ScreenTitle } from "../ScreenTitle";
import { REQUESTED_SERVICES } from "../services";

type RecordsScreenProps = {
  nationalId: string;
  onDeny: () => void;
  onNext: (name: Bilingual | null) => void;
};

type Load = { state: "ask" } | { state: "loading" } | { state: "error" } | { state: "ready"; records: MyRecordsResponse };

type Provider = keyof MyRecordsResponse;

const Fact = ({ label, children }: { label: Bilingual; children: ReactNode }) => (
  <div className="flex justify-between gap-3 border-t border-hairline py-1 first:border-t-0">
    <dt className="text-muted">
      <Bi text={label} />
    </dt>
    <dd className="text-right font-semibold text-ink">{children}</dd>
  </div>
);

const RecordCard = <P extends Provider>({
  provider,
  record,
  children,
}: {
  provider: P;
  record: MyRecordsResponse[P];
  children: ReactNode;
}) => (
  <ProviderCard provider={provider}>
    {record.ok ? (
      <dl>{children}</dl>
    ) : (
      <p className="font-semibold text-ink">
        <Bi text={record.code === "NOT_FOUND" ? i18n.records.noRecord : i18n.gatewayError[record.code]} />
      </p>
    )}
  </ProviderCard>
);

const Records = ({ records }: { records: MyRecordsResponse }) => {
  const person = records.MOI.ok ? records.MOI.data : null;
  const exam = records.MOEYS.ok ? records.MOEYS.data : null;
  const poverty = records.IDPOOR.ok ? records.IDPOOR.data.poverty : null;

  return (
    <ul className={PROVIDER_GRID}>
      <RecordCard provider="MOI" record={records.MOI}>
        {person && (
          <>
            <Fact label={i18n.dataField.name}>
              <Bi text={person.name} />
            </Fact>
            <Fact label={i18n.dataField.birthDate}>
              <Bi text={formatDate(person.birthDate)} />
            </Fact>
            {person.identityStatus && (
              <Fact label={i18n.records.status}>
                <Bi
                  text={person.identityStatus === "VERIFIED" ? i18n.result.identityVerified : i18n.result.identityNotVerified}
                />
              </Fact>
            )}
          </>
        )}
      </RecordCard>
      <RecordCard provider="MOEYS" record={records.MOEYS}>
        {exam && (
          <>
            <Fact label={i18n.records.status}>
              <Bi text={exam.bacii.passed ? i18n.records.passed : i18n.records.failed} />
            </Fact>
            <Fact label={i18n.dataField.overallGrade}>{exam.bacii.overallGrade}</Fact>
            <Fact label={i18n.dataField.examYear}>{exam.examYear}</Fact>
            <Fact label={i18n.field.examNo}>{exam.examNo}</Fact>
            {exam.bacii.subjects.length > 0 && (
              <div className="grid grid-cols-2 gap-x-5 border-t border-hairline pt-1">
                {exam.bacii.subjects.map((s) => (
                  <div key={s.code} className="flex justify-between gap-2 py-0.5">
                    <dt className="text-muted">
                      <Bi text={i18n.subject[s.code]} />
                    </dt>
                    <dd className="font-semibold text-ink">{s.grade}</dd>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </RecordCard>
      <RecordCard provider="IDPOOR" record={records.IDPOOR}>
        {poverty && (
          <>
            <Fact label={i18n.dataField.level}>
              <Bi text={i18n.povertyLevel[poverty.level]} />
            </Fact>
            {poverty.validUntil && (
              <Fact label={i18n.dataField.validUntil}>
                <Bi text={formatDate(poverty.validUntil)} />
              </Fact>
            )}
          </>
        )}
      </RecordCard>
    </ul>
  );
};

/** The three cards before permission: which details each institution would send, with no values. */
const Locked = () => (
  <ul className={PROVIDER_GRID}>
    {PROVIDER_ORDER.map((provider) => (
      <ProviderCard key={provider} provider={provider}>
        <ul>
          {REQUESTED_SERVICES.filter((s) => s.provider === provider)
            .flatMap((s) => s.fields)
            .map((field) => (
              <li key={field.en} className="flex items-center justify-between gap-3 border-t border-hairline py-1 first:border-t-0">
                <span className="text-muted">
                  <Bi text={field} />
                </span>
                <span aria-hidden="true" className="h-3 w-16 rounded-full bg-surface-alt" />
              </li>
            ))}
        </ul>
      </ProviderCard>
    ))}
  </ul>
);

/**
 * What each institution holds about the signed-in student. Signing in is not consent: nothing is requested
 * until the student taps Allow, and the consent is listed (and revocable) on the My data page.
 */
export const RecordsScreen = ({ nationalId, onDeny, onNext }: RecordsScreenProps) => {
  const [load, setLoad] = useState<Load>({ state: "ask" });

  const [arriving, setArriving] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setArriving(false), PAGE_LOADER_MS);
    return () => clearTimeout(timer);
  }, []);

  const allow = async () => {
    setLoad({ state: "loading" });
    try {
      await grantConsent({
        studentNationalId: nationalId,
        requester: MY_RECORDS_CLIENT,
        services: [...MY_RECORDS_SERVICES],
        purpose: i18n.records.purpose,
      });
      rememberStudentId(nationalId);
      setLoad({ state: "ready", records: await fetchMyRecords(nationalId) });
    } catch {
      setLoad({ state: "error" });
    }
  };

  if (arriving) return <PageLoader />;

  if (load.state === "loading") {
    return (
      <div aria-busy="true" className="flex flex-col gap-8">
        <LogoLoader label={i18n.records.loading} />
        <div className="grid gap-5 lg:grid-cols-3">
          <SkeletonCard lines={4} />
          <SkeletonCard lines={6} />
          <SkeletonCard lines={3} />
        </div>
      </div>
    );
  }

  if (load.state === "ready") {
    const found = Object.values(load.records).some((record) => record.ok);
    return (
      <>
        <ScreenTitle title={found ? i18n.records.title : i18n.records.nothing} body={found ? i18n.records.body : undefined} />
        <Records records={load.records} />
        <Button label={i18n.action.next} fullWidth onClick={() => onNext(load.records.MOI.ok ? load.records.MOI.data.name : null)} className="lg:w-80 lg:self-end" />
      </>
    );
  }

  return (
    <>
      <ScreenTitle
        title={i18n.records.askTitle}
        body={i18n.records.askBody}
        actions={
          <>
            <Button label={i18n.action.allow} fullWidth onClick={allow} />
            <Button variant="ghost" label={i18n.action.deny} fullWidth onClick={onDeny} />
          </>
        }
      />
      {load.state === "error" && <ErrorState title={i18n.records.loadError} />}
      <Locked />
      <p className="text-muted">
        <Bi text={formatDays(CONSENT_DAYS_SHOWN)} layout="inline" /> · <Bi text={i18n.consentScreen.revokeNote} layout="inline" />
      </p>
    </>
  );
};
