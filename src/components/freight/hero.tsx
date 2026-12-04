"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { type ReactNode, useRef } from "react";
import { preload } from "react-dom";
import { HeroCopy, type HeroCopyProps } from "./hero-copy";
import { FxThemeImage } from "./kit/theme-image";
import { useScrollRange } from "./scroll";
import { themeImagePreload } from "./theme-media";
import { useReducedMotionSafe } from "./use-media";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Day: the white industrial hero (the default). The heavy wide headline and two
 * actions on the left, the branded reach stacker lifting a Coalliancex container
 * on the right, standing on a thin brand-colour ground strip.
 *
 * Arrival is one authored moment: the headline rises line by line out of its
 * mask, the intro and actions follow, the machine rolls in from the right
 * (transform only, so the hero image paints at once) and the ground strip draws
 * across. On scroll the machine drifts up and away while the copy settles.
 */
export function FxHero({ controls, ...copy }: HeroCopyProps & { controls?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  // The machine is the home's largest paint but a CSS background (so it can change with the
  // theme): preload the default theme's picture at high priority, exactly as the image-set asks.
  const lcp = themeImagePreload("stacker");
  preload(lcp.href, { as: "image", fetchPriority: "high", imageSrcSet: lcp.imageSrcSet });
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const machineY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -110]);
  const machineX = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -70]);
  const copyY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 90]);
  const copyOpacity = useScrollRange(scrollYProgress, [0, 0.75], reduced ? [1, 1] : [1, 0]);

  return (
    <section ref={ref} aria-labelledby="fx-hero-title" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[4.5rem]">
      <div className="fx-container relative z-10 flex flex-1 items-start pt-[clamp(2.5rem,12vh,9rem)] lg:items-center lg:pt-0">
        <HeroCopy {...copy} tone="light" reduced={reduced} style={{ y: copyY, opacity: copyOpacity }} className="lg:-mt-[10vh]" />
      </div>

      <motion.div
        aria-hidden
        style={{ y: machineY, x: machineX }}
        className="fx-multiply pointer-events-none absolute bottom-3.5 right-[-14vw] w-[122vw] sm:right-[-6vw] sm:w-[86vw] lg:right-[-1vw] lg:w-[min(62vw,62rem)]"
      >
        <motion.div initial={reduced ? false : { x: "9%" }} animate={{ x: "0%" }} transition={{ duration: 1.4, ease: EASE, delay: 0.15 }}>
          {/* The machine in the theme's livery (theme-media.ts: "stacker"). */}
          <FxThemeImage image="stacker" className="w-full" />
        </motion.div>
      </motion.div>
      <motion.div
        aria-hidden
        initial={reduced ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.3, ease: EASE, delay: 0.1 }}
        className="absolute inset-x-0 bottom-0 h-3.5 origin-left bg-fx-brand"
      />
      {controls}
    </section>
  );
}
