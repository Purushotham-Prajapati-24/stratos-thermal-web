import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * SSR-safe hydration check without synchronous setState inside useEffect.
 */
export function useIsHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
