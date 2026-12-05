"use client";

import { FxHero } from "./hero";
import type { HeroCopyProps } from "./hero-copy";
import type { HeroId } from "./hero-ids";
import { FxHeroMotion } from "./hero-motion";
import { FxHeroNight } from "./hero-night";
import { FxHeroVideo } from "./hero-video";
import { useHero } from "./hero-store";
import type { HeroBgId } from "@/lib/hero-bg";

/**
 * The four hero versions: Day (white, the default), Night (deep ink,
 * floodlit), Motion (background film) and Video (the visitor's hero
 * background: one of three films or four photos, shared with Classic). The
 * visitor picks one in the header's theme menu. `hero` is the version the server rendered for them
 * (src/proxy.ts sends a saved Night or Motion to src/app/[locale]/hero/[hero]),
 * so the first paint is already right; a new pick swaps it at once.
 */
export function FxHeroes({
  hero: serverHero = "day",
  heroBg,
  ...copy
}: HeroCopyProps & { hero?: HeroId; heroBg?: HeroBgId }) {
  const hero = useHero(serverHero);

  if (hero === "night") return <FxHeroNight key="night" {...copy} />;
  if (hero === "video") return <FxHeroVideo key="video" {...copy} bg={heroBg} />;
  if (hero === "motion") return <FxHeroMotion key="motion" {...copy} />;
  return <FxHero key="day" {...copy} />;
}

