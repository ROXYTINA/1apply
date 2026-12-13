import { findDraft, submitDraft } from "@/provider/applications";
import { apiError } from "@/shared/apiErrors";

export const dynamic = "force-dynamic";

export const POST = async (_request: Request, { params }: { params: Promise<{ id: string }> }) => {
  const draft = findDraft((await params).id);
  if (!draft) return apiError(404, "NOT_FOUND", "No such application.");
  const result = await submitDraft(draft);
  if (result === "NOT_FOUND") return apiError(404, "NOT_FOUND", "No such scholarship.");
  if (result === "NOT_VERIFIED") return apiError(409, "NOT_VERIFIED", "MoEYS and MoI must be verified first.");
  return Response.json(result);
};
