"use client";

import { type ReactNode, useState } from "react";
import { cn } from "@/lib/cn";
import { FxHero } from "./hero";
import type { HeroCopyProps } from "./hero-copy";
import { FxHeroMotion } from "./hero-motion";
import { HERO_COOKIE, type HeroId } from "./hero-ids";
import { FxHeroNight } from "./hero-night";


const OPTIONS: { id: HeroId; label: string }[] = [
  { id: "day", label: "Day" },
  { id: "night", label: "Night" },
  { id: "motion", label: "Motion" },
];

/**
 * The three hero versions behind one switch: Day (white and cobalt), Night
 * (deep ink, floodlit) and Motion (cobalt, background film). The choice is kept
 * in a cookie, so the page renders the chosen hero straight from the server;
 * ?hero=night (or day, motion) opens a version directly for sharing.
 */
export function FxHeroes({
  initial,
  pauseLabel,
  playLabel,
  ...copy
}: HeroCopyProps & { initial: HeroId; pauseLabel: string; playLabel: string }) {
  const [hero, setHero] = useState<HeroId>(initial);
  const choose = (id: HeroId) => {
    setHero(id);
    document.cookie = `${HERO_COOKIE}=${id}; path=/; max-age=${60 * 60 * 24 * 180}; samesite=lax`;
  };
  const controls = (extra?: ReactNode) => <HeroSwitch value={hero} onChange={choose} dark={hero !== "day"} extra={extra} />;

  if (hero === "night") return <FxHeroNight key="night" {...copy} controls={controls()} />;
  if (hero === "motion") return <FxHeroMotion key="motion" {...copy} pauseLabel={pauseLabel} playLabel={playLabel} controls={controls} />;
  return <FxHero key="day" {...copy} controls={controls()} />;
}

function HeroSwitch({ value, onChange, dark, extra }: { value: HeroId; onChange: (id: HeroId) => void; dark: boolean; extra?: ReactNode }) {
  return (
    // Phones: just under the header, clear of the machinery and the bottom controls. Wide screens: bottom left.
    <div className="absolute left-[clamp(1rem,4vw,3.5rem)] top-[5.25rem] z-20 flex items-center gap-2 lg:bottom-9 lg:top-auto">
      <div
        role="group"
        aria-label="Hero version"
        className={cn(
          "flex items-center gap-0.5 rounded-full p-1 shadow-[0_12px_30px_-16px_rgb(7_20_64/0.6)] backdrop-blur-md",
          dark ? "bg-white/12 ring-1 ring-white/20" : "bg-white/90 ring-1 ring-[var(--fx-line)]",
        )}
      >
        <span className={cn("fx-label px-2.5 text-[0.625rem]", dark ? "text-white/60" : "text-[var(--fx-mute)]")}>Hero</span>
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
                    ? "bg-white text-[var(--fx-ink)]"
                    : "bg-[var(--fx-brand)] text-white"
                  : dark
                    ? "text-white/80 hover:bg-white/12 hover:text-white"
                    : "text-[var(--fx-ink)] hover:bg-[var(--fx-soft)]",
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
