/**
 * Services the demo gateway knows. Illustrative X-Road-style identifiers, demo only:
 * these are not real CamDX identifiers.
 */
import type { z } from "zod";
import type { ProviderCode } from "@/shared/hmac";
import { ExamResult, NationalId, Person, PovertyStatus, type ServiceId } from "@/shared/schemas";

export type ServiceDefinition = {
  id: ServiceId;
  provider: ProviderCode;
  /** X-Road member that must sign the response. */
  member: string;
  /** Where the mock provider lives. Only the gateway uses this. */
  providerPath: string;
  queryKey: "nationalId";
  querySchema: z.ZodType<string>;
  payloadSchema: z.ZodType;
};

export const SERVICES: Record<ServiceId, ServiceDefinition> = {
  "CAMDX-DEMO/GOV/MOEYS/exam/bacii-result": {
    id: "CAMDX-DEMO/GOV/MOEYS/exam/bacii-result",
    provider: "MOEYS",
    member: "CAMDX-DEMO/GOV/MOEYS",
    providerPath: "/api/providers/moeys/exam/bacii-result",
    queryKey: "nationalId",
    querySchema: NationalId,
    payloadSchema: ExamResult,
  },
  "CAMDX-DEMO/GOV/MOI/identity/person": {
    id: "CAMDX-DEMO/GOV/MOI/identity/person",
    provider: "MOI",
    member: "CAMDX-DEMO/GOV/MOI",
    providerPath: "/api/providers/moi/identity/person",
    queryKey: "nationalId",
    querySchema: NationalId,
    payloadSchema: Person,
  },
  "CAMDX-DEMO/GOV/IDPOOR/poverty/status": {
    id: "CAMDX-DEMO/GOV/IDPOOR/poverty/status",
    provider: "IDPOOR",
    member: "CAMDX-DEMO/GOV/IDPOOR",
    providerPath: "/api/providers/idpoor/poverty/status",
    queryKey: "nationalId",
    querySchema: NationalId,
    payloadSchema: PovertyStatus,
  },
};
