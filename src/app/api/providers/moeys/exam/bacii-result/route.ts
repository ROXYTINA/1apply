import { handle } from "@/providers/moeys/handler";

export const dynamic = "force-dynamic";

export const GET = (request: Request) => handle(request);
