import { handle } from "@/providers/idpoor/handler";

export const dynamic = "force-dynamic";

export const GET = (request: Request) => handle(request);
