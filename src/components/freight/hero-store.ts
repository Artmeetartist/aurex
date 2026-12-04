"use client";

import { useSyncExternalStore } from "react";
import { HERO_COOKIE, HERO_EVENT, isHeroId, type HeroId } from "./hero-ids";

const AGE = 60 * 60 * 24 * 180;

function subscribe(onChange: () => void) {
  window.addEventListener(HERO_EVENT, onChange);
  return () => window.removeEventListener(HERO_EVENT, onChange);
}

function read(): HeroId {
  const saved = document.cookie.match(new RegExp(`(?:^|; )${HERO_COOKIE}=([^;]+)`))?.[1];
  return isHeroId(saved) ? saved : "day";
}

/**
 * The visitor's home hero. The server already rendered it (`serverHero`, from
 * the cookie via src/proxy.ts), so hydration matches; afterwards the saved
 * choice wins, which also covers a home taken from the client router's cache.
 */
export function useHero(serverHero: HeroId = "day") {
  return useSyncExternalStore(subscribe, read, () => serverHero);
}

/** Saves the visitor's hero and swaps it on the page at once. Day is the default, so it clears the cookie. */
export function setHero(id: HeroId) {
  document.cookie =
    id === "day"
      ? `${HERO_COOKIE}=; path=/; max-age=0; samesite=lax`
      : `${HERO_COOKIE}=${id}; path=/; max-age=${AGE}; samesite=lax`;
  window.dispatchEvent(new Event(HERO_EVENT));
}
