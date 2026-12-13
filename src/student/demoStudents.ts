/** Quick-fill buttons for the demo. Fictional students from src/fixtures/. */
import type { DemoAccount } from "@/shared/demoAccounts";
import { i18n } from "@/shared/i18n";

export const DEMO_STUDENTS: DemoAccount[] = [
  { nationalId: "900000001", label: i18n.demoCase.normal },
  { nationalId: "900000002", label: i18n.demoCase.idpoor },
  { nationalId: "900000004", label: i18n.demoCase.failed },
  { nationalId: "900000007", label: i18n.demoCase.mismatch },
  { nationalId: "900000010", label: i18n.demoCase.expired },
  { nationalId: "900000099", label: i18n.demoCase.noRecord },
];
