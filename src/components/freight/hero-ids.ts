/** Home hero versions: Day is what every visitor gets; Night and Motion are previewer choices. */
export const HERO_IDS = ["day", "night", "motion"] as const;
export type HeroId = (typeof HERO_IDS)[number];
export const HERO_COOKIE = "cx_fx_hero";

export const isHeroId = (value: unknown): value is HeroId => typeof value === "string" && (HERO_IDS as readonly string[]).includes(value);
