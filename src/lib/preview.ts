"use client";

import { useSyncExternalStore } from "react";
import { PREVIEW_COOKIE } from "./palette";

const noop = () => () => {};

/** True in development, or for a visitor marked as a previewer (cookie set by a ?palette= or ?hero= link). */
export function isPreviewer() {
  return process.env.NODE_ENV !== "production" || document.cookie.split("; ").includes(`${PREVIEW_COOKIE}=1`);
}

/**
 * Whether preview controls (theme switch, hero switch) may show. Always false on
 * the server and during hydration, so ordinary visitors get exactly the static
 * page and previewers see the controls appear right after it.
 */
export function usePreviewer() {
  return useSyncExternalStore(noop, isPreviewer, () => false);
}

/** Remembers this visitor as a previewer for 180 days. */
export function markPreviewer() {
  document.cookie = `${PREVIEW_COOKIE}=1; path=/; max-age=${60 * 60 * 24 * 180}; samesite=lax`;
}
