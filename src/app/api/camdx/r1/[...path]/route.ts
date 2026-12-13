import { internalOrigin } from "@/shared/internalOrigin";
import { handleGatewayRequest, httpForward } from "@/camdx/gateway";

export const dynamic = "force-dynamic";

export const GET = async (request: Request, { params }: { params: Promise<{ path: string[] }> }) => {
  const { path } = await params;
  const url = new URL(request.url);
  return handleGatewayRequest(
    { servicePath: path, searchParams: url.searchParams, headers: request.headers },
    httpForward(internalOrigin(request)),
  );
};
