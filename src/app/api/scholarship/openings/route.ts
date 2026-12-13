import { listInstitutions } from "@/camdx/institutions";
import { listOpenings, publishOpening } from "@/provider/openings";
import { apiError, readJson } from "@/shared/apiErrors";
import { CreateOpeningRequest } from "@/shared/instituteApi";

export const dynamic = "force-dynamic";

export const GET = () => Response.json({ openings: listOpenings() });

export const POST = async (request: Request) => {
  const parsed = CreateOpeningRequest.safeParse(await readJson(request));
  if (!parsed.success) return apiError(400, "BAD_REQUEST", "Invalid opening.");
  const { institutions } = await listInstitutions();
  const institution = institutions.find((i) => i.id === parsed.data.institutionId);
  if (!institution) return apiError(404, "NOT_FOUND", "No such institution.");
  return Response.json(publishOpening(parsed.data, institution), { status: 201 });
};
