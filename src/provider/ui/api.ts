/** The dashboard's calls: its own portal API, the consent registry, and the location-data check. */
import { useEffect, useState } from "react";
import { z } from "zod";
import { ApplicationsListResponse, type SubmitResponse } from "@/shared/applicationApi";
import { ConsentRecordResponse } from "@/shared/consentApi";
import { Scholarship } from "@/shared/scholarship";

const POLL_MS = 2000;

export type Loaded<T> = { state: "loading" } | { state: "error" } | { state: "ready"; data: T };

/** Submitted applications, refreshed every 2 s so a student's submission appears live. */
export const useApplications = (): Loaded<SubmitResponse[]> => {
  const [loaded, setLoaded] = useState<Loaded<SubmitResponse[]>>({ state: "loading" });

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch("/api/scholarship/applications", { cache: "no-store" });
        const body = ApplicationsListResponse.parse(await res.json());
        if (!cancelled) setLoaded({ state: "ready", data: body.applications });
      } catch {
        if (!cancelled) setLoaded((prev) => (prev.state === "ready" ? prev : { state: "error" }));
      }
    };
    void load();
    const timer = setInterval(load, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  return loaded;
};

export const useScholarshipNames = (): Map<string, Scholarship> => {
  const [byId, setById] = useState(new Map<string, Scholarship>());
  useEffect(() => {
    fetch("/api/scholarship/scholarships")
      .then(async (res) => z.object({ scholarships: z.array(Scholarship) }).parse(await res.json()).scholarships)
      .then((list) => setById(new Map(list.map((s) => [s.id, s]))))
      .catch(() => undefined);
  }, []);
  return byId;
};

export const fetchConsentRecord = async (consentId: string) => {
  const res = await fetch(`/api/camdx/consents/${consentId}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return ConsentRecordResponse.parse(await res.json());
};

export const seedDemoStudents = async (): Promise<number> => {
  const res = await fetch("/api/demo/seed", { method: "POST" });
  return z.object({ submitted: z.number() }).parse(await res.json()).submitted;
};

/** "missing" until the MoP CSVs are in data/. */
export const fetchLocationDataStatus = async (): Promise<"missing" | "loaded"> => {
  const res = await fetch("/api/locations");
  const body = z.object({ error: z.object({ code: z.string() }) }).safeParse(await res.json());
  return body.success && body.data.error.code === "LOCATION_DATA_MISSING" ? "missing" : "loaded";
};
