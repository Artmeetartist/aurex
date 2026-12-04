/**
 * Home hero versions: Day (the default every new visitor gets), Night and
 * Motion. A visitor picks one in the header's theme menu; the choice is saved
 * in the cookie below, and src/proxy.ts serves the home with that hero
 * (src/app/[locale]/hero/[hero]) so it never flashes Day first.
 *
 * Plain module (no "use client"): the proxy imports it.
 */
export const HERO_IDS = ["day", "night", "motion"] as const;
export type HeroId = (typeof HERO_IDS)[number];
export const HERO_COOKIE = "cx_fx_hero";
/** Fired on window when the hero choice changes. */
export const HERO_EVENT = "cx:hero";

export const isHeroId = (value: unknown): value is HeroId => typeof value === "string" && (HERO_IDS as readonly string[]).includes(value);
