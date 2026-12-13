/** Demo switches that make a mock provider go down or tamper with its response. */
import { z } from "zod";
import { apiError, readJson } from "@/shared/apiErrors";
import { ProviderCode } from "@/shared/applicationApi";
import { FAULTS, listFaults, setFault } from "@/shared/demoFaults";

export const dynamic = "force-dynamic";

const Body = z.object({ provider: ProviderCode, fault: z.enum(FAULTS) }).strict();

export const GET = () => Response.json({ faults: listFaults() });

export const POST = async (request: Request) => {
  const body = Body.safeParse(await readJson(request));
  if (!body.success) return apiError(400, "BAD_REQUEST", "Invalid fault.");
  setFault(body.data.provider, body.data.fault);
  return Response.json({ faults: listFaults() });
};
