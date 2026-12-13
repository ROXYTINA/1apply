/** "Reset demo": clears consents, applications, the exchange log and provider faults. */
import { resetAllStores } from "@/shared/memoryStore";

export const dynamic = "force-dynamic";

export const POST = () => {
  resetAllStores();
  return Response.json({ ok: true });
};
