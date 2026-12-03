"use client";

import { ArrowUpRight, Eye, GlobeHemisphereEast, Hourglass, SealCheck } from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";
import { motion, type MotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { type ComponentType, useRef } from "react";
import { cn } from "@/lib/cn";
import { useScrollRange } from "./scroll";
import { useMedia } from "./use-media";

type Pillar = { title: string; text: string };

const ICONS: ComponentType<IconProps>[] = [SealCheck, Eye, GlobeHemisphereEast, Hourglass];

/**
 * Sea. Deep water seen from above; the container ship sails up through the
 * plate as the reader scrolls (pinned on large screens), the water slipping
 * past beneath it, and the four commitments surface two by two as the bow
 * passes their row. On phones the stage is not pinned: the ship crosses the
 * section as it scrolls by.
 */
export function FxOcean({ title, pillars, link }: { title: string; pillars: Pillar[]; link: { label: string; href: string } }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = !!useReducedMotion();
  const lg = useMedia("(min-width: 1024px)");
  const pinned = useScroll({ target: ref, offset: ["start start", "end end"] }).scrollYProgress;
  const passing = useScroll({ target: ref, offset: ["start end", "end start"] }).scrollYProgress;
  const progress = useTransform(() => (lg ? pinned.get() : passing.get()));

  const shipY = useTransform(progress, [0, 1], reduced ? ["-6%", "-6%"] : lg ? ["62%", "-92%"] : ["70%", "-80%"]);
  const seaY = useTransform(progress, [0, 1], reduced ? ["0%", "0%"] : ["-5%", "5%"]);

  return (
    <section
      ref={ref}
      aria-labelledby="fx-ocean-title"
      data-journey="sea"
      className={cn("fx-dark relative bg-[var(--fx-sea)] text-white", !reduced && "lg:h-[300vh]")}
    >
      <div className={cn("relative overflow-hidden", !reduced && "lg:sticky lg:top-0 lg:h-[100svh]")}>
        <motion.div aria-hidden style={{ y: seaY }} className="absolute inset-[-7%_0]">
          <Image src="/media/freight/sea.jpg" alt="" fill sizes="100vw" className="object-cover" />
        </motion.div>
        <motion.div
          aria-hidden
          style={{ y: shipY }}
          className="absolute left-1/2 top-0 h-full w-auto -translate-x-1/2 aspect-[730/941] will-change-transform lg:h-[112svh]"
        >
          <Image src="/media/freight/ship-cut.webp" alt="" fill sizes="(min-width: 1024px) 90svh, 80vw" className="object-contain" />
        </motion.div>

        {/* Legibility: the outer columns darken toward the edges; the title and the link sit on darker bands. */}
        <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(to_right,rgb(4_20_72/0.78),rgb(4_20_72/0.2)_30%,rgb(4_20_72/0)_42%,rgb(4_20_72/0)_58%,rgb(4_20_72/0.2)_70%,rgb(4_20_72/0.78))] lg:block" />
        <div aria-hidden className="absolute inset-0 bg-[rgb(4_20_72/0.66)] lg:hidden" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(4_20_72/0.9),rgb(4_20_72/0)_30%,rgb(4_20_72/0)_74%,rgb(4_20_72/0.85))]" />

        <div className="fx-container relative flex flex-col py-[clamp(5rem,11vw,8rem)] lg:h-full lg:justify-between lg:py-[9vh]">
          <h2 id="fx-ocean-title" className="fx-wide mx-auto max-w-[20ch] text-center text-[clamp(1.9rem,min(3.4vw,6vh),3.5rem)] [text-wrap:balance]">
            {title}
          </h2>

          <ul className="mt-14 grid gap-12 lg:mt-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)_minmax(0,1fr)] lg:gap-y-[9vh]">
            {pillars.map((p, i) => {
              // Row by row, left before right, as the bow passes.
              const row = Math.floor(i / 2);
              const left = i % 2 === 0;
              return (
                <PillarItem
                  key={p.title}
                  pillar={p}
                  Glyph={ICONS[i] ?? SealCheck}
                  at={0.12 + row * 0.16 + (left ? 0 : 0.05)}
                  progress={progress}
                  animate={!reduced}
                  left={left}
                />
              );
            })}
          </ul>

          <div className="mt-14 flex justify-center lg:mt-0">
            <Link href={link.href} className="fx-pill border border-white/45 bg-[rgb(4_20_72/0.55)] text-white backdrop-blur-sm hover:bg-white/15">
              {link.label}
              <ArrowUpRight size={14} weight="bold" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function PillarItem({
  pillar,
  Glyph,
  at,
  progress,
  animate,
  left,
}: {
  pillar: Pillar;
  Glyph: ComponentType<IconProps>;
  at: number;
  progress: MotionValue<number>;
  animate: boolean;
  left: boolean;
}) {
  const opacity = useScrollRange(progress, [at - 0.07, at], animate ? [0, 1] : [1, 1]);
  const y = useScrollRange(progress, [at - 0.07, at], animate ? [18, 0] : [0, 0]);
  return (
    <motion.li style={{ opacity, y }} className={cn("flex gap-4", left ? "lg:col-start-1 lg:flex-row-reverse lg:text-right" : "lg:col-start-3")}>
      <Glyph size={40} weight="light" aria-hidden className="shrink-0 text-[var(--fx-accent)]" />
      <span>
        <span className="fx-label block text-[1rem] text-white">{pillar.title}</span>
        <span className={cn("mt-2 block max-w-[24rem] text-[0.9375rem] leading-relaxed text-white/80", left && "lg:ml-auto")}>{pillar.text}</span>
      </span>
    </motion.li>
  );
}
