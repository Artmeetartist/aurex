/**
 * Home hero backgrounds, shared by both designs: three films (the 3D film made
 * from the aerial photos, the first film the site launched with, and a reel of
 * free stock footage) and four stock photographs, two of them with the
 * Coalliancex logo painted on the ship's hull. A visitor picks one in the
 * header's theme menu; the choice is saved in the cookie below and read by the
 * server (Classic home, Freight's Video hero), so the first paint is right.
 *
 * Plain module (no "use client"): server pages import it.
 */
export const HERO_BG_IDS = ["film", "original", "reel", "ship-sea", "ship-deck", "harbour", "cranes"] as const;
export type HeroBgId = (typeof HERO_BG_IDS)[number];
export const DEFAULT_HERO_BG: HeroBgId = "film";
export const HERO_BG_COOKIE = "cx_hero_bg";
/** Fired on window when the background choice changes. */
export const HERO_BG_EVENT = "cx:hero-bg";

export const isHeroBgId = (value: unknown): value is HeroBgId =>
  typeof value === "string" && (HERO_BG_IDS as readonly string[]).includes(value);

/** The saved choice from a cookie value, or the default. */
export const heroBgFrom = (value: unknown): HeroBgId => (isHeroBgId(value) ? value : DEFAULT_HERO_BG);
