"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_PALETTE, isPaletteId, PALETTE_COOKIE, PALETTE_EVENT, PALETTES, type PaletteId } from "./palette";

function subscribe(onChange: () => void) {
  window.addEventListener(PALETTE_EVENT, onChange);
  return () => window.removeEventListener(PALETTE_EVENT, onChange);
}

function read(): PaletteId {
  const value = document.documentElement.dataset.palette;
  return isPaletteId(value) ? value : DEFAULT_PALETTE;
}

/** The active colour theme; updates when the design switch changes it. */
export function usePalette() {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_PALETTE);
}

/**
 * Switches the colour theme for this visitor: saves it, repaints the page
 * (a cross-fade where View Transitions are supported and motion is allowed)
 * and tells the WebGL scenes to recolour.
 */
export function setPalette(id: PaletteId) {
  const apply = () => {
    document.documentElement.dataset.palette = id;
    const color = PALETTES.find((p) => p.id === id)?.themeColor;
    if (color) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
    window.dispatchEvent(new Event(PALETTE_EVENT));
  };
  document.cookie = `${PALETTE_COOKIE}=${id}; path=/; max-age=${60 * 60 * 24 * 180}; samesite=lax`;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "startViewTransition" in document) document.startViewTransition(apply);
  else apply();
}
