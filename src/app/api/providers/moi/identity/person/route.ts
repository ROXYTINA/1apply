import { handle } from "@/providers/moi/handler";

export const dynamic = "force-dynamic";

export const GET = (request: Request) => handle(request);
