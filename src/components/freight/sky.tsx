"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";
import { FxThemeImage } from "./kit/theme-image";
import { useScrollRange } from "./scroll";
import { useMedia, useReducedMotionSafe } from "./use-media";

/** Engine exhausts in the plane image (fractions of its box), where the contrails start. */
const ENGINES = [
  { x: 0.342, y: 0.41 },
  { x: 0.658, y: 0.41 },
];

/**
 * Air. Clouds over open sea, seen from above. The Coalliancex freighter climbs
 * up through the pinned plate as the reader scrolls; its contrails form behind
 * it, its shadow falls on the clouds far below, and near cloud wisps stream past
 * faster than the far ones, so the stage reads as altitude rather than a picture.
 */
export function FxSky({
  title,
  accent,
  chapter,
}: {
  title: string;
  accent: string[];
  chapter: { title: string; text: string };
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotionSafe();
  const lg = useMedia("(min-width: 1024px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Camera follows the plane, so the far clouds slip down slowly and the near ones quickly.
  const farY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-7%", "7%"]);
  const nearY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-38%", "30%"]);

  const planeY = useScrollRange(scrollYProgress, [0, 0.9], reduced ? ["8svh", "8svh"] : ["104svh", "-72svh"]);
  const planeX = useScrollRange(scrollYProgress, [0, 0.9], reduced ? ["0vw", "0vw"] : lg ? ["7vw", "-3vw"] : ["4vw", "-2vw"]);
  const planeRotate = useScrollRange(scrollYProgress, [0, 0.9], reduced ? [-4, -4] : [-11, -2]);
  const trail = useScrollRange(scrollYProgress, [0.04, 0.6], reduced ? [1, 1] : [0.04, 1]);
  const shadowY = useScrollRange(scrollYProgress, [0, 0.9], reduced ? ["20svh", "20svh"] : ["118svh", "-50svh"]);

  const accentSet = new Set(accent.map(clean));

  return (
    <section ref={ref} aria-labelledby="fx-air-title" data-journey="air" className={cn("fx-dark relative bg-fx-sea text-white", !reduced && "h-[300vh]")}>
      <div className={cn("relative overflow-hidden", reduced ? "min-h-[100svh]" : "sticky top-0 h-[100svh]")}>
        {/* Far: clouds over the sea. */}
        <motion.div aria-hidden style={{ y: farY }} className="absolute inset-[-9%_0]">
          <Image src="/media/freight/sky.jpg" alt="" fill sizes="100vw" className="object-cover" />
          {/* The sea under the clouds takes the theme's sea colour; the clouds stay white. */}
          <div className="fx-water-tint absolute inset-0" />
        </motion.div>

        {/* The plane's shadow on the clouds far below: offset, soft, lagging the plane. */}
        <motion.div
          aria-hidden
          style={{ y: shadowY, x: planeX, rotate: planeRotate }}
          className="pointer-events-none absolute left-[56%] top-0 w-[clamp(13rem,58vw,24rem)] -translate-x-1/2 text-fx-ink-2 opacity-30 blur-[6px] lg:left-[70%] lg:w-[clamp(14rem,22vw,26rem)]"
        >
          <FxThemeImage image="plane" silhouette className="w-full" />
        </motion.div>

        {/* The freighter, with its contrails drawn behind it. */}
        <motion.div
          aria-hidden
          style={{ y: planeY, x: planeX, rotate: planeRotate }}
          className="absolute left-1/2 top-0 w-[clamp(15rem,70vw,30rem)] -translate-x-1/2 will-change-transform lg:left-[64%] lg:w-[clamp(18rem,30vw,36rem)]"
        >
          {ENGINES.map((e) => (
            <motion.span
              key={e.x}
              style={{ left: `${e.x * 100}%`, top: `${e.y * 100}%`, scaleY: trail }}
              className="fx-contrail absolute h-[150svh] w-[5%] origin-top -translate-x-1/2 blur-[2px] [clip-path:polygon(44%_0,56%_0,100%_100%,0_100%)]"
            />
          ))}
          <FxThemeImage image="plane" className="relative w-full drop-shadow-[0_18px_30px_color-mix(in_oklab,var(--fx-deep)_35%,transparent)]" />
        </motion.div>

        {/* Near: soft wisps that stream past above the plane. Screen keeps only the white of the clouds. */}
        <motion.div aria-hidden style={{ y: nearY }} className="pointer-events-none absolute inset-[-30%_-20%] opacity-55 mix-blend-screen">
          <Image src="/media/freight/sky.jpg" alt="" fill sizes="100vw" className="scale-x-[-1] object-cover blur-[5px] brightness-[0.55] contrast-[2.4]" />
        </motion.div>

        {/* Legibility: the copy side darkens toward the theme's deep water. */}
        <div aria-hidden className="fx-scrim-sky absolute inset-0" />

        <div className="fx-container relative flex h-full min-h-[100svh] flex-col justify-end pb-[14svh] lg:justify-center lg:pb-0">
          <Reveal className="max-w-[36rem]">
            <h2 id="fx-air-title" className="fx-wide text-[clamp(2.1rem,min(4.4vw,7.6vh),4.75rem)] [text-wrap:balance]">
              {title.split(" ").map((w, i) => (
                <span key={i} className={accentSet.has(clean(w)) ? "text-fx-accent" : undefined}>
                  {w}{" "}
                </span>
              ))}
            </h2>
            <div className="mt-8 max-w-[30rem]">
              <p className="fx-label text-[1rem] text-white">{chapter.title}</p>
              <p className="mt-2 text-[1rem] leading-relaxed text-white/80">{chapter.text}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function clean(word: string) {
  return word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}
