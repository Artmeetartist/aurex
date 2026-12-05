"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_HERO_BG, HERO_BG_COOKIE, HERO_BG_EVENT, heroBgFrom, type HeroBgId } from "./hero-bg";

const AGE = 60 * 60 * 24 * 180;

function subscribe(onChange: () => void) {
  window.addEventListener(HERO_BG_EVENT, onChange);
  return () => window.removeEventListener(HERO_BG_EVENT, onChange);
}

function read(): HeroBgId {
  return heroBgFrom(document.cookie.match(new RegExp(`(?:^|; )${HERO_BG_COOKIE}=([^;]+)`))?.[1]);
}

/**
 * The visitor's hero background. The server rendered `serverBg` (from the
 * cookie), so hydration matches; afterwards the saved choice wins.
 */
export function useHeroBg(serverBg: HeroBgId = DEFAULT_HERO_BG) {
  return useSyncExternalStore(subscribe, read, () => serverBg);
}

/** Saves the visitor's background and swaps it on the page at once. The default clears the cookie. */
export function setHeroBg(id: HeroBgId) {
  document.cookie =
    id === DEFAULT_HERO_BG
      ? `${HERO_BG_COOKIE}=; path=/; max-age=0; samesite=lax`
      : `${HERO_BG_COOKIE}=${id}; path=/; max-age=${AGE}; samesite=lax`;
  window.dispatchEvent(new Event(HERO_BG_EVENT));
}
