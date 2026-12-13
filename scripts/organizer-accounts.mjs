/**
 * Builds data/organizer/accounts.json: the students in the organizers' sandbox who can apply, i.e. each
 * BACII record that has an exam_ref. A student signs in with their VALID national ID number if they
 * have one, otherwise with their person number (some people in the sandbox have no ID document). These
 * are the accounts the sign-in screen offers when DATA_SOURCE=organizer. All data is fictional.
 *
 * Run:  npm run organizer:accounts
 */
import { mkdir, writeFile } from "node:fs/promises";
import { createClient } from "./organizerApi.mjs";

const { get, list } = await createClient();

const [documents, records] = await Promise.all([
  list("/moi/open-api/v1/identity-documents", { document_type: "NATIONAL_ID" }),
  list("/moeys/open-api/v1/education-records", { record_type: "BACII" }),
]);

const hasIdporCard = async (personId) => {
  const households = (await list(`/moi/open-api/v1/people/${personId}/households`)).filter((h) => h.status === "ACTIVE");
  const coverages = (
    await Promise.all(households.map((h) => list("/mop/open-api/v1/coverages", { programme_code: "IDPOOR", household_id: h.household_id })))
  ).flat();
  const latest = coverages.sort((a, b) => b.assessed_on.localeCompare(a.assessed_on))[0];
  return latest !== undefined && ((latest.status === "ELIGIBLE" && latest.valid_until !== undefined) || latest.status === "EXPIRED");
};

const accounts = [];
for (const record of records) {
  const document = documents.find((d) => d.person_id === record.person_id && d.status === "VALID");
  if ((record.result !== "PASS" && record.result !== "FAIL")) continue;

  const idpoor = await hasIdporCard(record.person_id);
  const person = (await get(`/moi/open-api/v1/people/${record.person_id}`)).body;
  const name = person?.full_name ?? record.person_id;
  const passed = record.result === "PASS";
  const unverified = person?.identity_status !== "VERIFIED";
  accounts.push({
    nationalId: document?.document_ref ?? record.person_id,
    label: {
      km: `${name}៖ ${passed ? "ប្រឡងជាប់" : "ប្រឡងធ្លាក់"}${idpoor ? " មានប័ណ្ណសមធម៌" : ""}${unverified ? " អត្តសញ្ញាណមិនទាន់ផ្ទៀងផ្ទាត់" : ""}`,
      en: `${name}: ${passed ? "Passed" : "Failed"} BacII${idpoor ? ", IDPoor card" : ""}${unverified ? ", identity unverified" : ""}`,
    },
  });
}

await mkdir("data/organizer", { recursive: true });
await writeFile("data/organizer/accounts.json", JSON.stringify(accounts, null, 2) + "\n");
console.log(`Saved ${accounts.length} account(s) to data/organizer/accounts.json`);
for (const a of accounts) console.log(`  ${a.nationalId}  ${a.label.en}`);
