"use client";

import type { Ref } from "react";
import { MARK_ACCENT_D, MARK_BODY_D } from "@/components/brand/logo";
import type { HeroBgId } from "@/lib/hero-bg";
import { cn } from "@/lib/cn";
import { HERO_BACKGROUNDS } from "./backgrounds";

/**
 * The home hero's background, in either design: one of the films (a muted
 * seamless loop) or a photograph with a slow camera drift. A new choice
 * replaces the element (keyed), so a film's sources load afresh. Fills its
 * positioned parent; the hero adds its own scrims and copy on top.
 */
export function HeroBackdrop({
  id,
  still,
  videoRef,
  onPlay,
  onPause,
}: {
  id: HeroBgId;
  /** Reduced motion: the film rests on its poster and the photo holds still. */
  still: boolean;
  videoRef?: Ref<HTMLVideoElement>;
  onPlay?: () => void;
  onPause?: () => void;
}) {
  const bg = HERO_BACKGROUNDS[id];

  if (bg.kind === "video") {
    return (
      <video
        key={id}
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay={!still}
        muted
        loop
        playsInline
        preload="auto"
        poster={bg.poster}
        aria-hidden
        tabIndex={-1}
        onPlay={onPlay}
        onPause={onPause}
      >
        {bg.sources.map((s) => (
          <source key={s.src} src={s.src} type={s.type} media={s.media} />
        ))}
      </video>
    );
  }

  return (
    <div key={id} aria-hidden className="absolute inset-0 overflow-hidden">
      {/* Art direction: upright screens get a crop around the subject. Files are already sized and compressed. */}
      <picture>
        <source media="(max-aspect-ratio: 4/5)" srcSet={bg.tall} />
        <img
          src={bg.wide}
          alt=""
          decoding="async"
          fetchPriority="high"
          className={cn("absolute inset-0 h-full w-full object-cover", !still && "cx-kenburns")}
          style={{ objectPosition: bg.position }}
        />
      </picture>
      {bg.mark && <BrandMark />}
    </div>
  );
}

/**
 * The Coalliancex mark as a large line drawing over a photo: the two chevrons
 * draw themselves in (white, then the theme accent) and the mark drifts gently.
 * Wide screens only, on the side away from the headline.
 */
function BrandMark() {
  return (
    <div className="pointer-events-none absolute right-[6vw] top-1/2 hidden aspect-square h-[min(58vh,34vw)] -translate-y-1/2 md:block">
      <svg viewBox="0 0 40 40" fill="none" className="cx-draw cx-float h-full w-full overflow-visible drop-shadow-[0_6px_30px_rgb(0_0_0/0.35)]">
        <path d={MARK_BODY_D} pathLength={1} stroke="#ffffff" strokeWidth="2.6" strokeLinejoin="miter" strokeLinecap="square" />
        <path d={MARK_ACCENT_D} pathLength={1} stroke="var(--color-gold)" strokeWidth="2.6" strokeLinejoin="miter" strokeLinecap="square" />
      </svg>
    </div>
  );
}
