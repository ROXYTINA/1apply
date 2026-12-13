import { createDraft, listSubmitted } from "@/provider/applications";
import { apiError, readJson } from "@/shared/apiErrors";
import { CreateApplicationRequest } from "@/shared/applicationApi";

export const dynamic = "force-dynamic";

export const POST = async (request: Request) => {
  const parsed = CreateApplicationRequest.safeParse(await readJson(request));
  if (!parsed.success) return apiError(400, "BAD_REQUEST", "Invalid application.");
  const draft = await createDraft(parsed.data);
  if (!draft) return apiError(404, "NOT_FOUND", "No such scholarship.");
  return Response.json({ id: draft.id }, { status: 201 });
};

export const GET = () => Response.json({ applications: listSubmitted() });
