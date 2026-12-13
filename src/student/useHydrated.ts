import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False while the server's HTML is showing, true once browser storage can be read. */
export const useHydrated = (): boolean =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
