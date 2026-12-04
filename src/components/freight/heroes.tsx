"use client";

import { type ReactNode, useEffect, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { isPreviewer, markPreviewer, usePreviewer } from "@/lib/preview";
import { FxHero } from "./hero";
import type { HeroCopyProps } from "./hero-copy";
import { FxHeroMotion } from "./hero-motion";
import { HERO_COOKIE, type HeroId, isHeroId } from "./hero-ids";
import { FxHeroNight } from "./hero-night";

/** Previewer-only control labels (never shown to ordinary visitors). */
const OPTIONS: { id: HeroId; label: string }[] = [
  { id: "day", label: "Day" },
  { id: "night", label: "Night" },
  { id: "motion", label: "Motion" },
];

const noop = () => () => {};
const COOKIE_AGE = 60 * 60 * 24 * 180;

/** A previewer's hero: ?hero= wins, then their saved choice, else Day. Everyone else: Day. */
function readHero(): HeroId {
  const asked = new URLSearchParams(window.location.search).get("hero");
  if (isHeroId(asked)) return asked;
  if (!isPreviewer()) return "day";
  const saved = document.cookie.match(new RegExp(`(?:^|; )${HERO_COOKIE}=([^;]+)`))?.[1];
  return isHeroId(saved) ? saved : "day";
}

/**
 * The three hero versions: Day (white, the default every visitor gets), Night
 * (deep ink, floodlit) and Motion (background film). The page is static and
 * always renders Day; a previewer's version (?hero=night, or their saved
 * choice) replaces it on the client right after hydration. Ordinary visitors
 * never see the switch and the hero never changes for them, so there is no
 * layout shift. A ?hero= link marks the visitor as a previewer, like ?palette=.
 */
export function FxHeroes({ pauseLabel, playLabel, ...copy }: HeroCopyProps & { pauseLabel: string; playLabel: string }) {
  const previewer = usePreviewer();
  const initial = useSyncExternalStore(noop, readHero, () => "day" as HeroId);
  const [picked, setPicked] = useState<HeroId | null>(null);
  const hero = picked ?? initial;

  // A shared ?hero= link is remembered and counts as a previewer link.
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("hero");
    if (!isHeroId(asked)) return;
    markPreviewer();
    document.cookie = `${HERO_COOKIE}=${asked}; path=/; max-age=${COOKIE_AGE}; samesite=lax`;
  }, []);

  const choose = (id: HeroId) => {
    setPicked(id);
    document.cookie = `${HERO_COOKIE}=${id}; path=/; max-age=${COOKIE_AGE}; samesite=lax`;
  };
  const controls = (extra?: ReactNode) =>
    previewer ? <HeroSwitch value={hero} onChange={choose} dark={hero !== "day"} extra={extra} /> : extra ? <ControlsSlot>{extra}</ControlsSlot> : null;

  if (hero === "night") return <FxHeroNight key="night" {...copy} controls={controls()} />;
  if (hero === "motion") return <FxHeroMotion key="motion" {...copy} pauseLabel={pauseLabel} playLabel={playLabel} controls={controls} />;
  return <FxHero key="day" {...copy} controls={controls()} />;
}

const slot = "absolute left-[clamp(1rem,4vw,3.5rem)] top-[5.25rem] z-20 flex items-center gap-2 lg:bottom-9 lg:top-auto";

/** Where the film's pause button sits when there is no hero switch. */
function ControlsSlot({ children }: { children: ReactNode }) {
  return <div className={slot}>{children}</div>;
}

function HeroSwitch({ value, onChange, dark, extra }: { value: HeroId; onChange: (id: HeroId) => void; dark: boolean; extra?: ReactNode }) {
  return (
    // Phones: just under the header, clear of the machinery. Wide screens: bottom left.
    <div className={slot}>
      <div
        role="group"
        aria-label="Hero version"
        className={cn(
          "flex items-center gap-0.5 rounded-full p-1 shadow-[0_12px_30px_-16px_color-mix(in_oklab,var(--fx-ink-2)_60%,transparent)] backdrop-blur-md",
          dark ? "bg-white/12 ring-1 ring-white/20" : "bg-fx-paper/90 ring-1 ring-fx-line",
        )}
      >
        <span className={cn("fx-label px-2.5 text-[0.625rem]", dark ? "text-white/60" : "text-fx-mute")}>Hero</span>
        {OPTIONS.map((o) => {
          const on = o.id === value;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(o.id)}
              className={cn(
                "fx-label inline-flex min-h-9 items-center rounded-full px-3.5 text-[0.6875rem] transition-colors duration-200 active:scale-[0.97]",
                on
                  ? dark
                    ? "bg-white text-fx-ink"
                    : "bg-fx-brand text-white"
                  : dark
                    ? "text-white/80 hover:bg-white/12 hover:text-white"
                    : "text-fx-ink hover:bg-fx-soft",
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      {extra}
    </div>
  );
}
