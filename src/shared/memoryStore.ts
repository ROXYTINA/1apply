/**
 * In-memory stores for the demo (no database). Kept on globalThis so every route handler
 * shares one instance, even when Next.js dev reloads or bundles routes separately.
 */
const registry = globalThis as typeof globalThis & { __oneApplyStores?: Map<string, unknown> };

const stores = (): Map<string, unknown> => {
  registry.__oneApplyStores ??= new Map();
  return registry.__oneApplyStores;
};

/** Returns the store with this name, creating it with `init` the first time. */
export const memoryStore = <T>(name: string, init: () => T): T => {
  const all = stores();
  if (!all.has(name)) all.set(name, init());
  return all.get(name) as T;
};

/** "Reset demo": forget every store. Each is recreated empty on next use. */
export const resetAllStores = (): void => {
  stores().clear();
};
