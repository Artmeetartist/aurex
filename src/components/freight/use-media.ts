"use client";

import { useSyncExternalStore } from "react";

/** Live media query match; false on the server and before hydration. */
export function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", onChange);
      return () => m.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * The reader's reduced-motion preference, hydration-safe: false on the server
 * AND on the hydration render, the real value right after. (motion's
 * useReducedMotion() is false on the server but already true on the client's
 * first render, so any markup that branches on it fails to hydrate.) The
 * animations themselves still honour the preference from the first frame:
 * MotionProvider sets reducedMotion="user".
 */
export function useReducedMotionSafe() {
  return useMedia("(prefers-reduced-motion: reduce)");
}
