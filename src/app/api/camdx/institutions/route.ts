import { listInstitutions } from "@/camdx/institutions";
import { apiError } from "@/shared/apiErrors";

export const dynamic = "force-dynamic";

export const GET = async () => {
  try {
    return Response.json(await listInstitutions());
  } catch {
    return apiError(503, "PROVIDER_UNAVAILABLE", "The organization registry did not answer.");
  }
};
