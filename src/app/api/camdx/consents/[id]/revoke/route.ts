import { z } from "zod";
import { revokeConsent } from "@/camdx/consents";

export const dynamic = "force-dynamic";

export const POST = async (_request: Request, { params }: { params: Promise<{ id: string }> }) => {
  const id = z.uuid().safeParse((await params).id);
  if (!id.success) {
    return Response.json({ error: { code: "BAD_REQUEST", message: "Invalid consent id." } }, { status: 400 });
  }
  const consent = revokeConsent(id.data);
  if (!consent) {
    return Response.json({ error: { code: "NOT_FOUND", message: "No such consent." } }, { status: 404 });
  }
  return Response.json({ consent });
};
