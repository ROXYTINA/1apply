/** Openings published by institutions (in memory for the demo). */
import { openingPrefix, type CreateOpeningRequest, type Institution } from "@/shared/instituteApi";
import { memoryStore } from "@/shared/memoryStore";
import type { Scholarship } from "@/shared/scholarship";

const store = () => memoryStore("openings", () => new Map<string, Scholarship>());

export const listOpenings = (): Scholarship[] => [...store().values()];

const PURPOSE = {
  SCHOLARSHIP: { km: "ដាក់ពាក្យសុំអាហារូបករណ៍", en: "Scholarship application" },
  PROGRAMME: { km: "ដាក់ពាក្យចូលរៀន", en: "Admission application" },
} as const;

export const publishOpening = (request: CreateOpeningRequest, institution: Institution): Scholarship => {
  const both = (text: string) => ({ km: text, en: text });
  const opening: Scholarship = {
    id: `${openingPrefix(institution.id)}${store().size + 1}`,
    name: both(request.name),
    funder: both(institution.name),
    summary: both(request.summary),
    client: `CAMDX-DEMO/COM/${institution.id}/apply`,
    purpose: PURPOSE[request.kind],
    minGrade: request.minGrade,
    weights: { grade: 100 - request.idpoorPoints, idpoor: request.idpoorPoints, area: 0 },
    priorityProvinces: [],
  };
  store().set(opening.id, opening);
  return opening;
};
