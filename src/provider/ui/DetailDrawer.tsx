"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ProviderCode } from "@/shared/applicationApi";
import type { ConsentRecordResponse } from "@/shared/consentApi";
import { formatDate, formatSignedBy, formatTime, i18n, type Bilingual } from "@/shared/i18n";
import type { Scholarship } from "@/shared/scholarship";
import type { z } from "zod";
import { Badge, Bi, DataSourceLabel, EligibilityRules, ErrorState, Icon, Skeleton } from "@/ui";
import { fetchConsentRecord, type Loaded } from "./api";
import { applicantName } from "./labels";
import type { Row } from "./model";

type ConsentRecord = z.infer<typeof ConsentRecordResponse>;

type FieldRow = { path: string; label: Bilingual; value: ReactNode; provider: ProviderCode | null };

const fieldRows = (row: Row): FieldRow[] => {
  const { person, exam, poverty } = row.application.verified;
  return [
    ...(person
      ? [
          { path: "person.name", label: i18n.dataField.name, value: <Bi text={person.name} />, provider: "MOI" as const },
          {
            path: "person.birthDate",
            label: i18n.dataField.birthDate,
            value: <Bi text={formatDate(person.birthDate)} />,
            provider: "MOI" as const,
          },
        ]
      : []),
    ...(exam
      ? [
          { path: "exam.examNo", label: i18n.field.examNo, value: <code>{exam.examNo}</code>, provider: "MOEYS" as const },
          ...(exam.candidateName
            ? [
                {
                  path: "exam.candidateName",
                  label: i18n.dataField.name,
                  value: <Bi text={exam.candidateName} />,
                  provider: "MOEYS" as const,
                },
              ]
            : []),
          ...(exam.birthDate
            ? [
                {
                  path: "exam.birthDate",
                  label: i18n.dataField.birthDate,
                  value: <Bi text={formatDate(exam.birthDate)} />,
                  provider: "MOEYS" as const,
                },
              ]
            : []),
          {
            path: "exam.bacii.overallGrade",
            label: i18n.dataField.overallGrade,
            value: <span className="text-h3 font-bold">{exam.bacii.overallGrade}</span>,
            provider: "MOEYS" as const,
          },
          ...(exam.bacii.subjects.length > 0
            ? [
                {
                  path: "exam.bacii.subjects",
                  label: i18n.dataField.subjectGrades,
                  value: (
                    <code className="tabular">{exam.bacii.subjects.map((s) => `${s.code} ${s.grade}`).join(", ")}</code>
                  ),
                  provider: "MOEYS" as const,
                },
              ]
            : []),
        ]
      : []),
    {
      path: "poverty.level",
      label: i18n.dataField.level,
      value: <Bi text={i18n.povertyLevel[poverty?.poverty.level ?? "NONE"]} />,
      provider: "IDPOOR",
    },
    ...(poverty?.poverty.validUntil
      ? [
          {
            path: "poverty.validUntil",
            label: i18n.dataField.validUntil,
            value: <Bi text={formatDate(poverty.poverty.validUntil)} />,
            provider: "IDPOOR" as const,
          },
        ]
      : []),
    {
      path: "homeVillageCode",
      label: i18n.field.village,
      value: row.application.homeVillageCode ? (
        <code>{row.application.homeVillageCode}</code>
      ) : (
        <span className="text-muted">
          <Bi text={i18n.portal.areaUnknown} />
        </span>
      ),
      provider: null,
    },
  ];
};

const Source = ({ row, provider }: { row: Row; provider: ProviderCode | null }) => {
  if (provider === null) {
    return (
      <span className="flex flex-col gap-1">
        <span className="text-muted">
          <Bi text={i18n.portal.studentEntered} />
        </span>
        <DataSourceLabel origin="REAL_PUBLIC" />
      </span>
    );
  }
  const verification = row.verifications[provider];
  const origin = row.dataOrigins[provider];
  if (!verification || !origin) {
    return (
      <span className="text-muted">
        <Bi text={i18n.portal.noRecord} />
      </span>
    );
  }
  return (
    <span className="flex flex-col gap-1">
      <span className="flex items-start gap-1.5 font-medium text-verified">
        <Icon name="check" className="mt-1 h-4 w-4 shrink-0" />
        <Bi
          text={formatSignedBy(i18n.institutionShort[provider], formatTime(verification.verifiedAt))}
          enClassName="text-verified"
        />
      </span>
      <DataSourceLabel origin={origin} />
    </span>
  );
};

const Section = ({ title, children }: { title: Bilingual; children: ReactNode }) => (
  <section className="flex flex-col gap-3 border-t border-hairline pt-5">
    <h3 className="text-h3 font-semibold text-ink">
      <Bi text={title} />
    </h3>
    {children}
  </section>
);

const useConsentRecord = (consentId: string): Loaded<ConsentRecord> => {
  const [loaded, setLoaded] = useState<Loaded<ConsentRecord>>({ state: "loading" });
  useEffect(() => {
    let cancelled = false;
    fetchConsentRecord(consentId)
      .then((data) => !cancelled && setLoaded({ state: "ready", data }))
      .catch(() => !cancelled && setLoaded({ state: "error" }));
    return () => {
      cancelled = true;
    };
  }, [consentId]);
  return loaded;
};

const ConsentSection = ({ consentId }: { consentId: string }) => {
  const loaded = useConsentRecord(consentId);
  if (loaded.state === "loading") {
    return (
      <div aria-busy="true" className="flex flex-col gap-3">
        <Skeleton className="w-1/3" />
        <Skeleton />
        <Skeleton className="w-2/3" />
      </div>
    );
  }
  if (loaded.state === "error") return <ErrorState title={i18n.myData.loadError} />;
  const { consent, active } = loaded.data;
  const status = consent.revokedAt ? i18n.myData.revoked : active ? i18n.myData.active : i18n.myData.expired;
  const rows: [Bilingual, ReactNode][] = [
    [i18n.consentScreen.who, <code key="who" className="break-all text-simulated">{consent.requester}</code>],
    [i18n.consentScreen.why, <Bi key="why" text={consent.purpose} />],
    [i18n.myData.granted, <Bi key="granted" text={formatDate(consent.grantedAt)} layout="inline" />],
    [i18n.myData.expires, <Bi key="expires" text={formatDate(consent.expiresAt)} layout="inline" />],
    [i18n.portal.colStatus, <Bi key="status" text={status} layout="inline" />],
    [
      i18n.portal.services,
      <code key="services" className="flex flex-col break-all text-caption">
        {consent.services.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </code>,
    ],
  ];
  return (
    <dl className="grid grid-cols-[9rem_1fr] gap-x-4 gap-y-2">
      {rows.map(([label, value]) => (
        <div key={label.en} className="contents">
          <dt className="text-muted">
            <Bi text={label} />
          </dt>
          <dd className="text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
};

type DrawerProps = { row: Row; scholarship: Scholarship | undefined; onClose: () => void };

export const DetailDrawer = ({ row, scholarship, onClose }: DrawerProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const name = applicantName(row);
  const { application, eligibility } = row;

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button type="button" aria-label={i18n.portal.close.en} onClick={onClose} className="absolute inset-0 bg-ink/40" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="relative flex h-full w-full max-w-2xl flex-col gap-5 overflow-y-auto border-l-2 border-ink bg-surface p-5 md:p-8"
      >
        <header className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-muted">
              <Bi text={i18n.portal.details} layout="inline" />{" "}
              <code className="font-semibold text-ink">{application.id.slice(0, 8).toUpperCase()}</code>
            </p>
            <h2 id="drawer-title" className="text-h2 font-bold text-ink">
              {name ? <Bi text={name} enClassName="text-lead font-semibold" /> : application.examNo}
            </h2>
            {scholarship && (
              <p className="text-muted">
                <Bi text={scholarship.name} layout="inline" />
              </p>
            )}
            <p className="text-muted">
              <Bi text={i18n.portal.submitted} layout="inline" />:{" "}
              <Bi text={formatDate(application.submittedAt)} layout="inline" />{" "}
              <Bi text={formatTime(application.submittedAt)} layout="inline" />
            </p>
            <Badge status={application.status === "VERIFIED" ? "verified" : "flagged"} className="mt-1 self-start" />
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex min-h-12 min-w-12 flex-col items-center justify-center rounded-md border-2 border-ink bg-accent px-3 font-semibold text-ink shadow-brut-sm"
          >
            <span lang="km">{i18n.portal.close.km}</span>
            <span lang="en" className="text-caption text-muted">
              {i18n.portal.close.en}
            </span>
          </button>
        </header>

        <Section title={i18n.result.why}>
          <p className="flex items-baseline gap-3">
            <span className="tabular text-h1 font-bold text-navy">{eligibility.score}</span>
            <span className="text-muted">/100</span>
            <span className="font-semibold text-ink">
              <Bi text={i18n.decision[eligibility.decision]} layout="inline" />
            </span>
          </p>
          <EligibilityRules rules={eligibility.rules} />
          <p className="text-muted">
            <Bi text={i18n.portal.flags} layout="inline" />:{" "}
            {application.flags.length > 0 ? (
              <code className="font-semibold text-warning">{application.flags.join(", ")}</code>
            ) : (
              <Bi text={i18n.portal.noFlags} layout="inline" />
            )}
          </p>
        </Section>

        <Section title={i18n.portal.canonicalData}>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-hairline">
                  <th scope="col" className="py-2 pr-3 font-semibold text-ink">
                    <Bi text={i18n.portal.field} />
                  </th>
                  <th scope="col" className="py-2 pr-3 font-semibold text-ink">
                    <Bi text={i18n.portal.value} />
                  </th>
                  <th scope="col" className="py-2 font-semibold text-ink">
                    <Bi text={i18n.portal.source} />
                  </th>
                </tr>
              </thead>
              <tbody>
                {fieldRows(row).map((f) => (
                  <tr key={f.path} className="border-b border-hairline align-top">
                    <th scope="row" className="py-3 pr-3 text-left font-normal">
                      <Bi text={f.label} className="text-ink" />
                      <code className="text-caption text-muted">{f.path}</code>
                    </th>
                    <td className="py-3 pr-3 text-ink">{f.value}</td>
                    <td className="py-3">
                      <Source row={row} provider={f.provider} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-muted">
            <Bi text={i18n.portal.villageCodeOnly} />
          </p>
        </Section>

        <Section title={i18n.portal.consentRecord}>
          <ConsentSection consentId={application.consentId} />
        </Section>
      </aside>
    </div>
  );
};
