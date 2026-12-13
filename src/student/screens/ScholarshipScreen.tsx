"use client";

import { useEffect, useState, type ReactNode } from "react";
import { i18n, type Bilingual } from "@/shared/i18n";
import type { ExternalScholarship, Scholarship } from "@/shared/scholarship";
import { Bi, Button, ErrorState, LogoLoader, PAGE_LOADER_MS, SkeletonCard } from "@/ui";
import { fetchScholarships, type ScholarshipList } from "../api";

type Load = { state: "loading" } | { state: "error" } | { state: "ready"; list: ScholarshipList };

const provinceList = (scholarship: Scholarship): Bilingual =>
  scholarship.priorityProvinces.length === 0
    ? i18n.scholarship.noPriorityProvinces
    : {
        km: scholarship.priorityProvinces.map((p) => p.name.km).join(", "),
        en: scholarship.priorityProvinces.map((p) => p.name.en).join(", "),
      };

const Rule = ({ label, children }: { label: Bilingual; children: ReactNode }) => (
  <div className="border-t border-hairline py-2">
    <dt className="text-muted">
      <Bi text={label} layout="inline" />
    </dt>
    <dd className="font-semibold text-ink">{children}</dd>
  </div>
);

const Rules = ({ scholarship }: { scholarship: Scholarship }) => (
  <dl className="mt-3">
    <Rule label={i18n.scholarship.minGrade}>{scholarship.minGrade}</Rule>
    <Rule label={i18n.scholarship.idpoorPoints}>
      <span className="tabular">{scholarship.weights.idpoor} / 100</span>
    </Rule>
    <Rule label={i18n.scholarship.priorityProvinces}>
      <Bi text={provinceList(scholarship)} />
    </Rule>
  </dl>
);

const ExternalCard = ({ scholarship }: { scholarship: ExternalScholarship }) => (
  <li className="rounded-lg border-2 border-dashed border-ink bg-surface-alt p-4">
    <span className="block text-h3 font-semibold text-ink">
      <Bi text={scholarship.name} />
    </span>
    <span className="mt-1 block text-muted">
      <Bi text={scholarship.summary} />
    </span>
    <dl className="mt-3">
      <Rule label={i18n.scholarship.funder}>
        <Bi text={scholarship.funder} />
      </Rule>
      <Rule label={i18n.scholarship.place}>
        <Bi text={scholarship.place} />
      </Rule>
    </dl>
    <span className="mt-3 inline-flex items-baseline gap-1.5 rounded-full border-[1.5px] border-ink bg-surface px-2.5 py-0.5 font-semibold text-ink">
      <Bi text={i18n.scholarship.notConnected} layout="inline" />
    </span>
  </li>
);

/** The scholarships, each with its rules and an Apply button. */
export const ScholarshipScreen = ({ onApply }: { onApply: (s: Scholarship) => void }) => {
  const [load, setLoad] = useState<Load>({ state: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const shown = new Promise((resolve) => setTimeout(resolve, PAGE_LOADER_MS));
    Promise.all([fetchScholarships(), shown])
      .then(([list]) => !cancelled && setLoad({ state: "ready", list }))
      .catch(() => !cancelled && setLoad({ state: "error" }));
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  return (
    <>
      {load.state === "loading" && (
        <div aria-busy="true" className="flex flex-col gap-6">
          <LogoLoader />
          <div className="grid gap-5 lg:grid-cols-3">
            <SkeletonCard lines={5} />
            <SkeletonCard lines={5} />
            <SkeletonCard lines={5} />
          </div>
        </div>
      )}
      {load.state === "error" && (
        <ErrorState
          title={i18n.scholarship.loadError}
          action={
            <Button
              variant="secondary"
              label={i18n.action.retry}
              onClick={() => {
                setLoad({ state: "loading" });
                setAttempt((n) => n + 1);
              }}
            />
          }
        />
      )}
      {load.state === "ready" && (
        <>
          <section className="flex flex-col gap-3">
            <h2 className="text-h3 font-semibold text-ink">
              <Bi text={i18n.scholarship.government} />
            </h2>
            <p className="text-muted">
              <Bi text={i18n.scholarship.governmentBody} layout="inline" />
            </p>
            <ul className="stagger flex flex-col gap-3 lg:grid lg:grid-cols-3 lg:gap-5">
              {load.list.scholarships.map((s) => (
                <li key={s.id} className="panel flex flex-col p-4">
                  <span className="block text-h3 font-semibold text-ink">
                    <Bi text={s.name} />
                  </span>
                  <span className="mt-1 block text-muted">
                    <Bi text={s.summary} />
                  </span>
                  <Rules scholarship={s} />
                  <span className="mb-3" />
                  <Button label={i18n.dashboard.apply} fullWidth onClick={() => onApply(s)} className="mt-auto" />
                </li>
              ))}
            </ul>
          </section>
          {load.list.external.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="text-h3 font-semibold text-ink">
                <Bi text={i18n.scholarship.external} />
              </h2>
              <p className="text-muted">
                <Bi text={i18n.scholarship.externalBody} layout="inline" />
              </p>
              <ul className="flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:gap-5">
                {load.list.external.map((s) => (
                  <ExternalCard key={s.id} scholarship={s} />
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </>
  );
};
