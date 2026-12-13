/**
 * Contract of /api/student/records: the signed-in student looking at their own records.
 * It is an ordinary consumer of the exchange, so it needs the student's consent like any other.
 */
import { z } from "zod";
import { GatewayErrorCode, Verification } from "./gatewayContract";
import { DataOrigin, ExamResult, NationalId, Person, PovertyStatus, ServiceId, XRoadClientId } from "./schemas";

/** Illustrative demo identifier, like the scholarship clients. */
export const MY_RECORDS_CLIENT = XRoadClientId.parse("CAMDX-DEMO/COM/ONE-APPLY/my-records");

export const MY_RECORDS_SERVICES = ServiceId.options;

export const MyRecordsRequest = z.object({ nationalId: NationalId }).strict();

const recordOf = <T extends z.ZodType>(data: T) =>
  z.discriminatedUnion("ok", [
    z.object({ ok: z.literal(true), data, verification: Verification, dataOrigin: DataOrigin }),
    z.object({ ok: z.literal(false), code: z.union([GatewayErrorCode, z.literal("NETWORK")]) }),
  ]);

export const MyRecordsResponse = z.object({
  MOI: recordOf(Person),
  MOEYS: recordOf(ExamResult),
  IDPOOR: recordOf(PovertyStatus),
});
export type MyRecordsResponse = z.infer<typeof MyRecordsResponse>;
