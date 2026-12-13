/**
 * The organization registry (Ministry of Commerce), education institutions only. No personal data.
 * The organizers' records are used when DATA_SOURCE=organizer; otherwise two fictional institutions.
 */
import { z } from "zod";
import type { InstitutionsResponse } from "@/shared/instituteApi";
import { organizerList } from "@/shared/organizerClient";

const Organization = z.object({ id: z.string(), legal_name: z.string(), kind: z.string(), status: z.string() });

export const listEducationInstitutions = async (): Promise<InstitutionsResponse> => {
  if (process.env.DATA_SOURCE !== "organizer") {
    return {
      institutions: [
        { id: "DEMO-UNIVERSITY", name: "Demo University" },
        { id: "DEMO-INSTITUTE", name: "Demo Institute of Technology" },
      ],
      dataOrigin: "PARTICIPANT_FICTIONAL",
    };
  }
  const all = await organizerList("/moc/open-api/v1/organizations", {}, Organization);
  return {
    institutions: all
      .filter((o) => o.kind === "EDUCATION" && o.status === "ACTIVE" && !/primary school/i.test(o.legal_name))
      .map((o) => ({ id: o.id, name: o.legal_name })),
    dataOrigin: "ORGANIZER_SYNTHETIC",
  };
};
