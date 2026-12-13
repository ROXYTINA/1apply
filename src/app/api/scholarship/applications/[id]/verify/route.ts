import { internalOrigin } from "@/shared/internalOrigin";
import { z } from "zod";
import { findDraft, verifyWith } from "@/provider/applications";
import { apiError, readJson } from "@/shared/apiErrors";
import { ProviderCode } from "@/shared/applicationApi";

export const dynamic = "force-dynamic";

const Body = z.object({ provider: ProviderCode }).strict();

export const POST = async (request: Request, { params }: { params: Promise<{ id: string }> }) => {
  const body = Body.safeParse(await readJson(request));
  if (!body.success) return apiError(400, "BAD_REQUEST", "Invalid provider.");
  const draft = findDraft((await params).id);
  if (!draft) return apiError(404, "NOT_FOUND", "No such application.");
  return Response.json(await verifyWith(draft, body.data.provider, internalOrigin(request)));
};
