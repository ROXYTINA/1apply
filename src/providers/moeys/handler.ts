/** HTTP handler for this provider. Only the CamDX gateway calls it. */
import { providerResponse } from "@/shared/providerResponse";
import { NationalId } from "@/shared/schemas";
import { moeysAdapter } from "./adapter";

export const handle = async (request: Request): Promise<Response> => {
  const parsed = NationalId.safeParse(new URL(request.url).searchParams.get("nationalId"));
  if (!parsed.success) {
    return Response.json({ error: { code: "BAD_REQUEST", message: "Invalid nationalId." } }, { status: 400 });
  }
  return providerResponse("MOEYS", moeysAdapter.dataOrigin, async () => {
    const native = await moeysAdapter.fetch({ nationalId: parsed.data });
    return native === null ? null : moeysAdapter.toCanonical(native);
  });
};
