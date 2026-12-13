"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { i18n } from "@/shared/i18n";
import {
  InstitutionsResponse,
  openingPrefix,
  OPENING_KINDS,
  OpeningsResponse,
  type CreateOpeningRequest,
} from "@/shared/instituteApi";
import type { Scholarship } from "@/shared/scholarship";
import { GRADES } from "@/shared/schemas";
import { Bi, Button, DataSourceLabel, EmptyState, ErrorState, Input, LogoLoader, Select } from "@/ui";
import { ApplicationsTable } from "./ApplicationsTable";
import { useApplications } from "./api";
import { DetailDrawer } from "./DetailDrawer";
import { sortForReview } from "./model";

const EMPTY = { kind: "SCHOLARSHIP", name: "", summary: "", minGrade: "C", idpoorPoints: "30" };

export const InstituteDashboard = () => {
  const [registry, setRegistry] = useState<InstitutionsResponse | "error" | null>(null);
  const [institutionId, setInstitutionId] = useState("");
  const [openings, setOpenings] = useState<Scholarship[]>([]);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const applications = useApplications();
  const closeDrawer = useCallback(() => setOpenId(null), []);

  const loadOpenings = useCallback(
    () =>
      fetch("/api/scholarship/openings", { cache: "no-store" })
        .then(async (res) => setOpenings(OpeningsResponse.parse(await res.json()).openings))
        .catch(() => setFailed(true)),
    [],
  );

  useEffect(() => {
    fetch("/api/camdx/institutions")
      .then(async (res) => setRegistry(InstitutionsResponse.parse(await res.json())))
      .catch(() => setRegistry("error"));
    void loadOpenings();
  }, [loadOpenings]);

  if (registry === null) return <LogoLoader />;
  if (registry === "error") return <ErrorState title={i18n.institute.loadError} />;

  const selected = institutionId || registry.institutions[0]?.id || "";
  const mine = openings.filter((o) => o.id.startsWith(openingPrefix(selected)));
  const rows = sortForReview(
    applications.state === "ready"
      ? applications.data.filter((r) => r.application.scholarshipId.startsWith(openingPrefix(selected)))
      : [],
  );
  const names = new Map(mine.map((o) => [o.id, o]));
  const open = rows.find((r) => r.application.id === openId);

  const set = (key: keyof typeof EMPTY) => (event: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: event.target.value }));

  const publish = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setFailed(false);
    const body: CreateOpeningRequest = {
      institutionId: selected,
      kind: form.kind === "PROGRAMME" ? "PROGRAMME" : "SCHOLARSHIP",
      name: form.name,
      summary: form.summary,
      minGrade: GRADES.find((g) => g === form.minGrade) ?? "C",
      idpoorPoints: Number(form.idpoorPoints),
    };
    const res = await fetch("/api/scholarship/openings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).catch(() => null);
    if (res?.ok) {
      setForm(EMPTY);
      await loadOpenings();
    } else setFailed(true);
    setSaving(false);
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
      <div className="flex flex-col gap-6">
        <div className="panel flex flex-col gap-3 p-4">
          <Select
            id="institution"
            label={i18n.institute.institution}
            value={selected}
            onChange={(e) => setInstitutionId(e.target.value)}
            options={registry.institutions.map((i) => ({ value: i.id, label: { km: i.name, en: i.name } }))}
          />
          <DataSourceLabel origin={registry.dataOrigin} />
        </div>

        <form onSubmit={publish} className="panel flex flex-col gap-4 p-4">
          <h2 className="text-h3 font-semibold text-ink">
            <Bi text={i18n.institute.newOpening} />
          </h2>
          <Select
            id="kind"
            label={i18n.institute.kind}
            value={form.kind}
            onChange={set("kind")}
            options={OPENING_KINDS.map((k) => ({ value: k, label: i18n.institute[k] }))}
          />
          <Input id="name" label={i18n.institute.name} value={form.name} onChange={set("name")} required minLength={3} maxLength={80} />
          <Input id="summary" label={i18n.institute.summary} value={form.summary} onChange={set("summary")} required minLength={3} maxLength={200} />
          <Select
            id="minGrade"
            label={i18n.scholarship.minGrade}
            value={form.minGrade}
            onChange={set("minGrade")}
            options={GRADES.filter((g) => g !== "F").map((g) => ({ value: g, label: { km: g, en: g } }))}
          />
          <Input id="idpoorPoints" type="number" min={0} max={60} label={i18n.scholarship.idpoorPoints} value={form.idpoorPoints} onChange={set("idpoorPoints")} required />
          {failed && <ErrorState title={i18n.institute.saveError} />}
          <Button type="submit" label={i18n.institute.publish} loading={saving} disabled={!selected} />
        </form>
      </div>

      <div className="flex min-w-0 flex-col gap-6">
        <section className="panel flex flex-col gap-3 p-4">
          <h2 className="text-h3 font-semibold text-ink">
            <Bi text={i18n.institute.openings} />
          </h2>
          {mine.length === 0 ? (
            <p className="text-muted">
              <Bi text={i18n.institute.noOpenings} />
            </p>
          ) : (
            <ul className="grid gap-3 xl:grid-cols-2">
              {mine.map((o) => (
                <li key={o.id} className="rounded-lg border-2 border-ink bg-lime p-3">
                  <span className="block font-semibold text-ink">{o.name.en}</span>
                  <span className="block text-muted">{o.summary.en}</span>
                  <span className="mt-1 block text-ink">
                    <Bi text={i18n.scholarship.minGrade} layout="inline" />: {o.minGrade}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel flex flex-col gap-3 p-4">
          <h2 className="text-h3 font-semibold text-ink">
            <Bi text={i18n.institute.applications} />
          </h2>
          {rows.length === 0 ? (
            <EmptyState title={i18n.empty.noApplications} body={i18n.institute.noApplicationsBody} />
          ) : (
            <ApplicationsTable rows={rows} scholarships={names} onOpen={(r) => setOpenId(r.application.id)} />
          )}
        </section>
      </div>

      {open && <DetailDrawer row={open} scholarship={names.get(open.application.scholarshipId)} onClose={closeDrawer} />}
    </div>
  );
};
