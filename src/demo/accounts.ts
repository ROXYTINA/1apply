/**
 * Demo accounts for the simulated CamDigiKey sign-in and for "Submit all demo students".
 * `local`: the fictional students in src/fixtures/. `organizer`: the students found in the organizers'
 * sandbox, listed in data/organizer/accounts.json (built by `npm run organizer:accounts`).
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { DemoAccount, type DemoAccountsResponse } from "@/shared/demoAccounts";
import { currentDataSource } from "@/shared/fixtures";
import { DEMO_STUDENTS } from "@/student/demoStudents";

const LOCAL_SEED_COUNT = 15;

export class AccountsNotBuiltError extends Error {
  constructor() {
    super("data/organizer/accounts.json is missing. Run: npm run organizer:accounts");
    this.name = "AccountsNotBuiltError";
  }
}

const readOrganizerAccounts = async (): Promise<DemoAccount[]> => {
  try {
    const raw = await readFile(path.join(process.cwd(), "data", "organizer", "accounts.json"), "utf8");
    return z.array(DemoAccount).parse(JSON.parse(raw));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") throw new AccountsNotBuiltError();
    throw error;
  }
};

export const loadDemoAccounts = async (): Promise<DemoAccountsResponse> =>
  currentDataSource() === "local"
    ? { accounts: DEMO_STUDENTS, dataOrigin: "PARTICIPANT_FICTIONAL" }
    : { accounts: await readOrganizerAccounts(), dataOrigin: "ORGANIZER_SYNTHETIC" };

/** Every student "Submit all demo students" applies for: the 15 local ones, or every organizer account. */
export const listSeedStudents = async (): Promise<{ nationalId: string }[]> =>
  currentDataSource() === "local"
    ? Array.from({ length: LOCAL_SEED_COUNT }, (_, i) => ({
        nationalId: `9000000${String(i + 1).padStart(2, "0")}`,
      }))
    : readOrganizerAccounts();
