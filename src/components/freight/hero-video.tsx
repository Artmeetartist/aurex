"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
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
 * drawing itself over the sky). No pause button; films rest on their poster
 * for reduced motion. `bg` is the background the server rendered from the
 * visitor's cookie.
 */
export function FxHeroVideo({
  bg: serverBg = DEFAULT_HERO_BG,
  ...copy
}: HeroCopyProps & { bg?: HeroBgId }) {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotionSafe();
  const bgId = useHeroBg(serverBg);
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

  return (
    <section
      ref={ref}
      aria-labelledby="fx-hero-title"
      className="fx-dark relative flex min-h-[100svh] flex-col overflow-hidden bg-fx-ocean-deep pt-[4.5rem] text-white"
    >
      <motion.div style={{ y: mediaY }} className="absolute inset-0">
        <HeroBackdrop id={bgId} still={reduced} videoRef={video} />
      </motion.div>
      {/* Legibility: the copy side darkens toward deep sky blue, the same in every theme (left on wide screens, top on phones). */}
      <div aria-hidden className="fx-scrim-film absolute inset-0" />

      <div className="fx-container relative z-10 flex flex-1 items-start pt-[clamp(4.5rem,12vh,8rem)] lg:items-center lg:pt-0">
        <HeroCopy {...copy} tone="dark" reduced={reduced} style={{ y: copyY, opacity: copyOpacity }} className="lg:-mt-[10vh]" />
      </div>
    </section>
  );
}
