import { LogoLoader } from "./LogoLoader";

/** How long the logo stays up on a page change, so it can finish drawing. */
export const PAGE_LOADER_MS = 700;

export const PageLoader = () => <LogoLoader className="min-h-[60dvh] flex-1 justify-center" />;
