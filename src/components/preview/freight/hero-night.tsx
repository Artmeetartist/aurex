"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { type ReactNode, useRef } from "react";
import { HeroCopy, type HeroCopyProps } from "./hero-copy";
import { useScrollRange } from "./scroll";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Night: the yard after dark, in deep cobalt ink. The same branded reach
 * stacker, cut out of its studio white, stands on a dark yard floor under a
 * floodlight that comes on as the page arrives; "Motion." takes the orange.
 */
export function FxHeroNight({ controls, ...copy }: HeroCopyProps & { controls?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const machineY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -90]);
  const copyY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 90]);
  const copyOpacity = useScrollRange(scrollYProgress, [0, 0.75], reduced ? [1, 1] : [1, 0]);

  return (
    <section
      ref={ref}
      aria-labelledby="fx-hero-title"
      className="fx-dark relative flex min-h-[100svh] flex-col overflow-hidden bg-[var(--fx-ink-2)] pt-[4.5rem] text-white"
    >
      {/* Night sky: a cobalt glow where the floodlight falls. */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(55%_65%_at_70%_42%,rgb(20_73_220/0.5),rgb(7_20_64/0)_70%)]" />
      {/* The floodlight: a mast-head lamp and its cone, switched on as the page arrives. */}
      <motion.div
        aria-hidden
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.45 }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute right-[18%] top-[4.5rem] h-[78%] w-[min(60vw,52rem)] translate-x-1/2 bg-[linear-gradient(to_bottom,rgb(214_228_255/0.24),rgb(214_228_255/0.05)_70%,rgb(214_228_255/0))] [clip-path:polygon(47%_0,53%_0,100%_100%,0_100%)]" />
        <div className="absolute right-[18%] top-[4.5rem] h-3 w-14 translate-x-1/2 rounded-b-md bg-[#f3f7ff] shadow-[0_0_40px_12px_rgb(214_228_255/0.55)]" />
      </motion.div>
      {/* Yard floor with lane marks. */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[24%] bg-[linear-gradient(to_bottom,#0c2068,#071440)]">
        <div className="absolute inset-x-0 top-0 h-px bg-white/15" />
        <div className="absolute inset-x-0 top-[42%] h-[2px] bg-[repeating-linear-gradient(to_right,rgb(255_255_255/0.28)_0_48px,transparent_48px_96px)]" />
      </div>

      <div className="fx-container relative z-10 flex flex-1 items-start pt-[clamp(2.5rem,12vh,9rem)] lg:items-center lg:pt-0">
        <HeroCopy {...copy} tone="dark" reduced={reduced} style={{ y: copyY, opacity: copyOpacity }} className="lg:-mt-[10vh]" />
      </div>

      <motion.div
        aria-hidden
        style={{ y: machineY }}
        className="pointer-events-none absolute bottom-[10%] right-[-16vw] w-[120vw] sm:right-[-6vw] sm:w-[84vw] lg:right-[1vw] lg:w-[min(58vw,58rem)]"
      >
        <motion.div initial={reduced ? false : { x: "8%" }} animate={{ x: "0%" }} transition={{ duration: 1.4, ease: EASE, delay: 0.15 }}>
          {/* Contact shadow on the yard floor. */}
          <div className="absolute inset-x-[4%] bottom-[-2%] h-[8%] rounded-[50%] bg-black/55 blur-xl" />
          <Image
            src="/media/freight/stacker-cut.webp"
            alt=""
            width={1445}
            height={910}
            priority
            sizes="(min-width: 1024px) 58vw, 120vw"
            className="relative h-auto w-full drop-shadow-[0_0_60px_rgb(20_73_220/0.35)]"
          />
        </motion.div>
      </motion.div>
      {controls}
    </section>
  );
}
