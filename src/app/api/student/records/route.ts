import { internalOrigin } from "@/shared/internalOrigin";
import { apiError, readJson } from "@/shared/apiErrors";
import { callGateway, SERVICE_FOR, type GatewayResult } from "@/shared/gatewayClient";
import { MY_RECORDS_CLIENT, MyRecordsRequest } from "@/shared/recordsApi";

export const dynamic = "force-dynamic";

const toRecord = <T>(result: GatewayResult<T>) =>
  result.ok
    ? { ok: true, data: result.data, verification: result.verification, dataOrigin: result.dataOrigin }
    : { ok: false, code: result.code };

/** Asks each institution through the gateway. Without the student's consent, the gateway refuses all three. */
export const POST = async (request: Request) => {
  const body = MyRecordsRequest.safeParse(await readJson(request));
  if (!body.success) return apiError(400, "BAD_REQUEST", "Invalid ID number.");
  const { nationalId } = body.data;
  const call = { origin: internalOrigin(request), client: MY_RECORDS_CLIENT, studentId: nationalId, queryValue: nationalId };

  const [person, exam, poverty] = await Promise.all([
    callGateway(SERVICE_FOR.MOI, call),
    callGateway(SERVICE_FOR.MOEYS, call),
    callGateway(SERVICE_FOR.IDPOOR, call),
  ]);
  return Response.json({ MOI: toRecord(person), MOEYS: toRecord(exam), IDPOOR: toRecord(poverty) });
};
