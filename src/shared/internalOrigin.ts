/**
 * Where the server calls its own routes. Behind a tunnel or proxy the request says "https" while this
 * process only speaks http, so a deployment sets INTERNAL_ORIGIN (for example http://localhost:3001).
 */
export const internalOrigin = (request: Request): string => process.env.INTERNAL_ORIGIN || new URL(request.url).origin;
