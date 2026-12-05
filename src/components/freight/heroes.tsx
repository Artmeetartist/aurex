"use client";

import type { ReactNode } from "react";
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
 * background: one of three films or four photos, shared with Classic). The visitor picks one in the
 * header's theme menu. `hero` is the version the server rendered for them
 * (src/proxy.ts sends a saved Night or Motion to src/app/[locale]/hero/[hero]),
 * so the first paint is already right; a new pick swaps it at once.
 */
export function FxHeroes({
  hero: serverHero = "day",
  heroBg,
  pauseLabel,
  playLabel,
  ...copy
}: HeroCopyProps & { hero?: HeroId; heroBg?: HeroBgId; pauseLabel: string; playLabel: string }) {
  const hero = useHero(serverHero);
  // The film's pause button is the only control left in the hero.
  const controls = (extra?: ReactNode) => (extra ? <ControlsSlot>{extra}</ControlsSlot> : null);

  if (hero === "night") return <FxHeroNight key="night" {...copy} />;
  if (hero === "video") return <FxHeroVideo key="video" {...copy} bg={heroBg} pauseLabel={pauseLabel} playLabel={playLabel} controls={controls} />;
  if (hero === "motion") return <FxHeroMotion key="motion" {...copy} pauseLabel={pauseLabel} playLabel={playLabel} controls={controls} />;
  return <FxHero key="day" {...copy} />;
}

/** Where the film's pause button sits. Phones: just under the header, clear of the machinery. Wide screens: bottom left. */
function ControlsSlot({ children }: { children: ReactNode }) {
  return <div className="absolute left-[clamp(1rem,4vw,3.5rem)] top-[5.25rem] z-20 flex items-center gap-2 lg:bottom-9 lg:top-auto">{children}</div>;
}
