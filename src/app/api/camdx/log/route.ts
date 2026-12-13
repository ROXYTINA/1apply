/** The gateway's metadata-only log, polled by the exchange log panel. */
import { readLog } from "@/camdx/exchangeLog";

export const dynamic = "force-dynamic";

export const GET = () => Response.json({ entries: readLog() });
