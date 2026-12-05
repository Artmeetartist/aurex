"use client";

import { Pause, Play } from "@phosphor-icons/react/dist/ssr";
import { motion, useScroll, useTransform } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { HERO_BACKGROUNDS } from "@/components/hero-bg/backgrounds";
import { HeroBackdrop } from "@/components/hero-bg/hero-backdrop";
import { DEFAULT_HERO_BG, type HeroBgId } from "@/lib/hero-bg";
import { useHeroBg } from "@/lib/use-hero-bg";
import { HeroCopy, type HeroCopyProps } from "./hero-copy";
import { useScrollRange } from "./scroll";
import { useReducedMotionSafe } from "./use-media";

/**
 * Video: the Freight headline over the visitor's hero background, the same
 * choice the Classic home uses (theme menu, Hero background): the 3D film made
 * from the aerial photos, the site's first film, the stock reel, or one of four
 * photos (two with the Coalliancex logo painted on the hull, two with the mark
 * drawing itself over the sky). Films can be paused and rest on their poster
 * for reduced motion. `bg` is the background the server rendered from the
 * visitor's cookie.
 */
export function FxHeroVideo({
  bg: serverBg = DEFAULT_HERO_BG,
  controls,
  pauseLabel,
  playLabel,
  ...copy
}: HeroCopyProps & { bg?: HeroBgId; controls?: (extra: ReactNode) => ReactNode; pauseLabel: string; playLabel: string }) {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotionSafe();
  const bgId = useHeroBg(serverBg);
  const isFilm = HERO_BACKGROUNDS[bgId].kind === "video";
  const [playing, setPlaying] = useState(!reduced);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mediaY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "12%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 90]);
  const copyOpacity = useScrollRange(scrollYProgress, [0, 0.75], reduced ? [1, 1] : [1, 0]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (reduced) v.pause();
    else v.play().catch(() => {});
  }, [reduced, bgId]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const pause = (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? pauseLabel : playLabel}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/12 text-white ring-1 ring-white/20 backdrop-blur-md transition-colors duration-200 hover:bg-white/22 active:scale-[0.97]"
    >
      {playing ? <Pause size={14} weight="fill" aria-hidden /> : <Play size={14} weight="fill" aria-hidden />}
    </button>
  );

  return (
    <section
      ref={ref}
      aria-labelledby="fx-hero-title"
      className="fx-dark relative flex min-h-[100svh] flex-col overflow-hidden bg-fx-ocean-deep pt-[4.5rem] text-white"
    >
      <motion.div style={{ y: mediaY }} className="absolute inset-0">
        <HeroBackdrop
          id={bgId}
          still={reduced}
          videoRef={video}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </motion.div>
      {/* Legibility: the copy side darkens toward deep sky blue, the same in every theme (left on wide screens, top on phones). */}
      <div aria-hidden className="fx-scrim-film absolute inset-0" />

      <div className="fx-container relative z-10 flex flex-1 items-start pt-[clamp(4.5rem,12vh,8rem)] lg:items-center lg:pt-0">
        <HeroCopy {...copy} tone="dark" reduced={reduced} style={{ y: copyY, opacity: copyOpacity }} className="lg:-mt-[10vh]" />
      </div>
      {isFilm ? controls?.(pause) : null}
    </section>
  );
}
