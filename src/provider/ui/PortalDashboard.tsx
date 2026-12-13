"use client";

import { useCallback, useMemo, useState } from "react";
import { i18n } from "@/shared/i18n";
import { Bi, Button, EmptyState, ErrorState, ExchangeLogPanel, LogoLoader, Skeleton } from "@/ui";
import { ApplicationsTable } from "./ApplicationsTable";
import { seedDemoStudents, useApplications, useScholarshipNames } from "./api";
import { DataSourcesPanel } from "./DataSourcesPanel";
import { DetailDrawer } from "./DetailDrawer";
import { FilterBar } from "./FilterBar";
import { KpiRow } from "./KpiRow";
import { applyFilters, computeKpis, NO_FILTERS, sortForReview, type Filters, type Row } from "./model";

const SeedButton = () => {
  const [seeding, setSeeding] = useState(false);
  return (
    <div className="flex flex-col gap-1">
      <Button
        variant="secondary"
        label={i18n.portal.seed}
        loading={seeding}
        onClick={async () => {
          setSeeding(true);
          await seedDemoStudents().catch(() => 0);
          setSeeding(false);
        }}
      />
      <p className="text-muted">
        <Bi text={i18n.portal.seedNote} layout="inline" />
      </p>
    </div>
  );
};

export const PortalDashboard = () => {
  const applications = useApplications();
  const scholarships = useScholarshipNames();
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [openId, setOpenId] = useState<string | null>(null);
  const closeDrawer = useCallback(() => setOpenId(null), []);

  const rows = useMemo(() => (applications.state === "ready" ? sortForReview(applications.data) : []), [applications]);
  const shown = useMemo(() => applyFilters(rows, filters), [rows, filters]);
  const open: Row | undefined = rows.find((r) => r.application.id === openId);

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="flex min-w-0 flex-col gap-6">
        <KpiRow kpis={computeKpis(rows)} />

        {applications.state === "loading" && (
          <div aria-busy="true" className="panel flex flex-col gap-4 p-4">
            <LogoLoader />
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-10" />
            ))}
          </div>
        )}
        {applications.state === "error" && <ErrorState title={i18n.portal.loadError} />}
        {applications.state === "ready" && rows.length === 0 && (
          <EmptyState title={i18n.empty.noApplications} body={i18n.empty.noApplicationsBody} action={<SeedButton />} />
        )}
        {rows.length > 0 && (
          <div className="panel flex flex-col gap-4 p-4">
            <FilterBar filters={filters} onChange={setFilters} shown={shown.length} total={rows.length} />
            {shown.length === 0 ? (
              <EmptyState
                title={i18n.portal.noMatches}
                action={
                  <Button variant="secondary" label={i18n.portal.clearFilters} onClick={() => setFilters(NO_FILTERS)} />
                }
              />
            ) : (
              <ApplicationsTable rows={shown} scholarships={scholarships} onOpen={(r) => setOpenId(r.application.id)} />
            )}
          </div>
        )}
      </div>

      <aside className="flex flex-col gap-6">
        <ExchangeLogPanel limit={12} />
        <DataSourcesPanel />
      </aside>

      {open && (
        <DetailDrawer row={open} scholarship={scholarships.get(open.application.scholarshipId)} onClose={closeDrawer} />
      )}
    </div>
  );
};
