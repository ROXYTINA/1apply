/** HTTP handler for this provider. Only the CamDX gateway calls it. */
import { providerResponse } from "@/shared/providerResponse";
import { NationalId } from "@/shared/schemas";
import { idpoorAdapter } from "./adapter";

export const handle = async (request: Request): Promise<Response> => {
  const parsed = NationalId.safeParse(new URL(request.url).searchParams.get("nationalId"));
  if (!parsed.success) {
    return Response.json({ error: { code: "BAD_REQUEST", message: "Invalid nationalId." } }, { status: 400 });
  }
  return providerResponse("IDPOOR", idpoorAdapter.dataOrigin, async () => {
    const native = await idpoorAdapter.fetch({ nationalId: parsed.data });
    return native === null ? null : idpoorAdapter.toCanonical(native);
  });
};
