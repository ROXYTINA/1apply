"use client";

import { useEffect, useState } from "react";
import { i18n, type Bilingual } from "@/shared/i18n";
import type { DataOrigin } from "@/shared/types";
import { Bi, cn, DataSourceLabel, ORIGIN_STYLES } from "@/ui";
import { fetchLocationDataStatus } from "./api";

type SourceStatus = "inUse" | "notLoaded" | "awaiting" | "checking";

const STATUS_TEXT: Record<SourceStatus, Bilingual> = {
  inUse: i18n.dataSources.inUse,
  notLoaded: i18n.dataSources.notLoaded,
  awaiting: i18n.dataSources.awaiting,
  checking: i18n.dataSources.checking,
};

const STATUS_TONE: Record<SourceStatus, string> = {
  inUse: "bg-verified-soft text-verified",
  notLoaded: "bg-warning-soft text-warning",
  awaiting: "bg-surface-alt text-muted",
  checking: "bg-surface-alt text-muted",
};

const Source = ({ origin, body, status }: { origin: DataOrigin; body: Bilingual; status: SourceStatus }) => (
  <li className={cn("flex flex-col gap-2 border-l-4 py-1 pl-3", ORIGIN_STYLES[origin].rule)}>
    <DataSourceLabel origin={origin} />
    <p className="text-ink">
      <Bi text={body} />
    </p>
    <span className={cn("self-start rounded-sm px-2 py-0.5 font-semibold", STATUS_TONE[status])}>
      <Bi text={STATUS_TEXT[status]} layout="inline" />
    </span>
  </li>
);

/** Which kind of data the demo runs on, said plainly. The real dataset's status is checked live. */
export const DataSourcesPanel = () => {
  const [realStatus, setRealStatus] = useState<SourceStatus>("checking");

  useEffect(() => {
    fetchLocationDataStatus()
      .then((s) => setRealStatus(s === "missing" ? "notLoaded" : "inUse"))
      .catch(() => setRealStatus("notLoaded"));
  }, []);

  return (
    <section className="panel p-4">
      <h2 className="mb-3 font-semibold text-ink">
        <Bi text={i18n.dataSources.title} />
      </h2>
      <ul className="flex flex-col gap-4">
        <Source origin="REAL_PUBLIC" body={i18n.dataSources.realBody} status={realStatus} />
        <Source origin="ORGANIZER_SYNTHETIC" body={i18n.dataSources.organizerBody} status="awaiting" />
        <Source origin="PARTICIPANT_FICTIONAL" body={i18n.dataSources.fictionalBody} status="inUse" />
      </ul>
    </section>
  );
};
