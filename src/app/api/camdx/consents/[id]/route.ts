/** One consent record, so the requesting institution can show what it was allowed to do. */
import { z } from "zod";
import { findConsent, isActive } from "@/camdx/consents";
import { apiError } from "@/shared/apiErrors";

export const dynamic = "force-dynamic";

export const GET = async (_request: Request, { params }: { params: Promise<{ id: string }> }) => {
  const id = z.uuid().safeParse((await params).id);
  if (!id.success) return apiError(400, "BAD_REQUEST", "Invalid consent id.");
  const consent = findConsent(id.data);
  if (!consent) return apiError(404, "NOT_FOUND", "No such consent.");
  return Response.json({ consent, active: isActive(consent) });
};
