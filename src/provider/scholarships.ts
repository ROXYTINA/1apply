import { listOpenings } from "./openings";
import { readFixture } from "@/shared/fixtures";
import { ScholarshipFile, type ExternalScholarship, type Scholarship } from "@/shared/scholarship";

/** The fictional scholarships plus whatever institutions have published. */
export const listScholarships = async (): Promise<Scholarship[]> => [
  ...(await readFixture("scholarships.json", ScholarshipFile)).scholarships,
  ...listOpenings(),
];

export const listExternalScholarships = async (): Promise<ExternalScholarship[]> =>
  (await readFixture("scholarships.json", ScholarshipFile)).external;

export const findScholarship = async (id: string): Promise<Scholarship | null> =>
  (await listScholarships()).find((s) => s.id === id) ?? null;
