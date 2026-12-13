/** The fictional students the sign-in screen offers, and where their data comes from. */
import { z } from "zod";
import { BilingualText, DataOrigin, NationalId } from "./schemas";

export const DemoAccount = z.object({ nationalId: NationalId, label: BilingualText }).strict();
export type DemoAccount = z.infer<typeof DemoAccount>;

export const DemoAccountsResponse = z.object({ accounts: z.array(DemoAccount), dataOrigin: DataOrigin });
export type DemoAccountsResponse = z.infer<typeof DemoAccountsResponse>;
