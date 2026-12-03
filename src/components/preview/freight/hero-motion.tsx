"use client";

import { Pause, Play } from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { HeroCopy, type HeroCopyProps } from "./hero-copy";
import { useScrollRange } from "./scroll";

/**
 * Motion: a cobalt yard on film. A looping background video, rendered from the
 * 3D scene in tools/hero-film: the reach stacker lifts a Coalliancex container
 * off the stack, turns, lowers it onto a waiting truck, and the truck drives
 * away (after the Details.so scroll-animation reference). Phones get a
 * portrait cut. The film can be paused, and stays still for reduced motion.
 */
export function FxHeroMotion({
  controls,
  pauseLabel,
  playLabel,
  ...copy
}: HeroCopyProps & { controls?: (extra: ReactNode) => ReactNode; pauseLabel: string; playLabel: string }) {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = !!useReducedMotion();
  const [playing, setPlaying] = useState(!reduced);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const filmY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "12%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 90]);
  const copyOpacity = useScrollRange(scrollYProgress, [0, 0.75], reduced ? [1, 1] : [1, 0]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (reduced) v.pause();
    else v.play().catch(() => {});
  }, [reduced]);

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
      className="fx-dark relative flex min-h-[100svh] flex-col overflow-hidden bg-[var(--fx-brand)] bg-[url(/media/freight/motion-9x16.jpg)] bg-cover bg-center pt-[4.5rem] text-white [@media(min-aspect-ratio:4/5)]:bg-[url(/media/freight/motion-16x9.jpg)] lg:bg-[78%_50%]"
    >
      <motion.video
        ref={video}
        aria-hidden
        tabIndex={-1}
        autoPlay={!reduced}
        muted
        loop
        playsInline
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        style={{ y: filmY }}
        className="absolute inset-0 h-full w-full object-cover object-[50%_50%] lg:object-[78%_50%]"
      >
        <source src="/media/freight/motion-9x16.mp4" type="video/mp4" media="(max-aspect-ratio: 4/5)" />
        <source src="/media/freight/motion-16x9.mp4" type="video/mp4" />
      </motion.video>
      {/* Legibility: the copy side darkens toward cobalt ink (left on wide screens, top on phones). */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(7_20_64/0.82),rgb(7_20_64/0.62)_42%,rgb(7_20_64/0)_66%)] lg:bg-[linear-gradient(to_right,rgb(7_20_64/0.9),rgb(7_20_64/0.66)_34%,rgb(7_20_64/0)_60%)]" />

      <div className="fx-container relative z-10 flex flex-1 items-start pt-[clamp(4.5rem,12vh,8rem)] lg:items-center lg:pt-0">
        <HeroCopy {...copy} tone="dark" reduced={reduced} style={{ y: copyY, opacity: copyOpacity }} className="lg:-mt-[10vh]" />
      </div>
      {controls?.(pause)}
    </section>
  );
}
