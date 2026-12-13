/**
 * How a consumer asks for data: only ever through the CamDX gateway, as its own X-Road client.
 */
import { z } from "zod";
import type { ProviderCode } from "@/shared/applicationApi";
import { GatewayError, gatewayEnvelope, type GatewayErrorCode, type Verification } from "@/shared/gatewayContract";
import { ExamResult, Person, PovertyStatus, type DataOrigin, type ServiceId } from "@/shared/schemas";

type ServiceCall<T extends z.ZodType> = { serviceId: ServiceId; queryKey: "nationalId"; schema: T };

export const SERVICE_FOR = {
  MOEYS: { serviceId: "CAMDX-DEMO/GOV/MOEYS/exam/bacii-result", queryKey: "nationalId", schema: ExamResult },
  MOI: { serviceId: "CAMDX-DEMO/GOV/MOI/identity/person", queryKey: "nationalId", schema: Person },
  IDPOOR: { serviceId: "CAMDX-DEMO/GOV/IDPOOR/poverty/status", queryKey: "nationalId", schema: PovertyStatus },
} as const satisfies Record<ProviderCode, ServiceCall<z.ZodType>>;

export type GatewayResult<T> =
  | { ok: true; status: number; data: T; verification: Verification; dataOrigin: DataOrigin }
  | { ok: false; status: number; code: GatewayErrorCode | "NETWORK" };

type CallInput = { origin: string; client: string; studentId: string; queryValue: string };

export const callGateway = async <T extends z.ZodType>(
  call: ServiceCall<T>,
  { origin, client, studentId, queryValue }: CallInput,
): Promise<GatewayResult<z.infer<T>>> => {
  const url = new URL(`/api/camdx/r1/${call.serviceId}`, origin);
  url.searchParams.set(call.queryKey, queryValue);
  try {
    const res = await fetch(url, {
      cache: "no-store",
      headers: { "X-Road-Client": client, "X-Student-Id": studentId },
    });
    const body: unknown = await res.json();
    if (res.ok) {
      const envelope = gatewayEnvelope(z.unknown()).parse(body);
      const data: z.infer<T> = call.schema.parse(envelope.data);
      return { ok: true, status: res.status, data, verification: envelope.verification, dataOrigin: envelope.dataOrigin };
    }
    return { ok: false, status: res.status, code: GatewayError.parse(body).error.code };
  } catch {
    return { ok: false, status: 0, code: "NETWORK" };
  }
};
