export const apiError = (status: number, code: string, message: string): Response =>
  Response.json({ error: { code, message } }, { status });

export const readJson = async (request: Request): Promise<unknown> => request.json().catch(() => null);
