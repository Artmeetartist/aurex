"use client";

import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { motion, type MotionValue, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { useScrollRange } from "./scroll";
import { useReducedMotionSafe } from "./use-media";

type Market = { id: string; name: string; role: string; detail: string };

/**
 * The corridor map, seen from above: an asphalt road runs down the middle of
 * the page with a curved branch road to each market of focus, alternating
 * sides, each ending in an accent marker. The Coalliancex truck drives the road as the reader
 * scrolls and each market lights up as the truck reaches its branch. On small
 * screens the road steps aside and the markets read as a list.
 */
export function FxCorridors({
  title,
  accent,
  intro,
  footnote,
  link,
  markets,
}: {
  title: string;
  accent: string;
  intro: string;
  footnote: string;
  link: { label: string; href: string };
  markets: Market[];
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // The cab leads (the truck is drawn heading down), so `top` is the cab's position on the road:
  // it enters at the top and parks at the end of the road, never past it.
  const truckTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress: listProgress } = useScroll({ target: list, offset: ["start 0.75", "end 0.6"] });
  const listTruckTop = useTransform(listProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} aria-labelledby="fx-corridors-title" data-journey="land" className={cn("relative bg-fx-paper", !reduced && "lg:h-[240vh]")}>
      <div className={cn("overflow-hidden", !reduced && "lg:sticky lg:top-0 lg:h-[100svh]")}>
        <div className="fx-container flex h-full flex-col py-[clamp(4rem,9vw,6rem)] lg:py-[5vh]">
          <div className="mx-auto max-w-[46rem] text-center">
            <h2 id="fx-corridors-title" className="fx-wide text-[clamp(1.9rem,min(3vw,5.4vh),3.25rem)] text-fx-ink [text-wrap:balance]">
              {title} <span className="text-fx-accent-ink">{accent}</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[36rem] text-[1rem] leading-relaxed text-fx-mute">{intro}</p>
          </div>

          {/* Map (desktop): road in the middle, branches alternating left and right. */}
          <div className="relative mt-[4vh] hidden flex-1 lg:block">
            <div aria-hidden className="absolute inset-y-0 left-1/2 w-16 -translate-x-1/2 overflow-hidden bg-fx-road">
              <div className="fx-lane absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2" />
              {!reduced && (
                <motion.div style={{ top: truckTop }} className="absolute left-1/2 -translate-x-1/2 -translate-y-full">
                  <TopDownTruck />
                </motion.div>
              )}
            </div>
            <ol className="absolute inset-0">
              {markets.map((m, i) => (
                <Branch key={m.id} market={m} index={i} count={markets.length} side={i % 2 === 0 ? "left" : "right"} progress={scrollYProgress} reduced={reduced} />
              ))}
            </ol>
          </div>

          {/* Road (phones and tablets): the markets branch off a road down the left, and the truck drives it as the list scrolls by. */}
          <div className="relative mx-auto mt-12 w-full max-w-[34rem] lg:hidden">
            <div aria-hidden className="absolute inset-y-0 left-0 w-9 overflow-hidden bg-fx-road">
              <div className="fx-lane absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 [background-size:2px_1.6rem]" />
              {!reduced && (
                <motion.div style={{ top: listTruckTop }} className="absolute left-1/2 -translate-x-1/2 -translate-y-full">
                  <TopDownTruck small />
                </motion.div>
              )}
            </div>
            <ol ref={list} className="grid gap-10 py-6 pl-[4.25rem]">
              {markets.map((m) => (
                <li key={m.id} className="relative">
                  {/* Branch road from the main road to the market's marker. */}
                  <span aria-hidden className="absolute left-[-2rem] top-[0.4rem] h-2 w-[0.9rem] bg-fx-road" />
                  <span aria-hidden className="absolute left-[-1.4rem] top-[0.2rem] h-3.5 w-3.5 rounded-full bg-fx-accent ring-[3px] ring-fx-paper" />
                  <span className="fx-label block text-[1rem] text-fx-ink">{m.name}</span>
                  <span className="mt-0.5 block text-[0.875rem] text-fx-mute">{m.role}</span>
                  <span className="mt-2 block text-[0.9375rem] leading-relaxed text-fx-ink/80">{m.detail}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 flex flex-col items-center gap-4 text-center lg:mt-[3vh]">
            {/* On a phone a long label (nl) wraps inside the button instead of running off screen. */}
            <Link href={link.href} className="fx-pill fx-pill-line max-w-full whitespace-normal py-2.5 text-center text-fx-ink sm:whitespace-nowrap sm:py-0">
              {link.label}
              <ArrowUpRight size={14} weight="bold" aria-hidden className="shrink-0" />
            </Link>
            <p className="max-w-[32rem] text-[0.8125rem] leading-relaxed text-fx-mute">{footnote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Branch({
  market,
  index,
  count,
  side,
  progress,
  reduced,
}: {
  market: Market;
  index: number;
  count: number;
  side: "left" | "right";
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  // Rows spread down the map; the cab rides at the scroll share equal to its position, so it reaches row i at y%.
  const y = 8 + (index / (count - 1)) * 80;
  const at = y / 100;
  const opacity = useScrollRange(progress, [Math.max(0, at - 0.1), at], reduced ? [1, 1] : [0.3, 1]);
  const left = side === "left";

  return (
    <motion.li
      style={{ opacity, top: `${y}%` }}
      className={cn("absolute flex -translate-y-1/2 items-center", left ? "right-1/2 mr-8 flex-row-reverse" : "left-1/2 ml-8")}
    >
      {/* The branch road leaves the main road with a curve, then runs straight to the marker. */}
      <svg aria-hidden width="28" height="72" viewBox="0 0 28 72" className={cn("shrink-0", left && "-scale-x-100")}>
        <path d="M0 0 Q0 29 28 29 L28 43 Q0 43 0 72 Z" className="fill-fx-road" />
      </svg>
      <span aria-hidden className="h-[14px] w-[clamp(6rem,10vw,10rem)] bg-fx-road" />
      <span aria-hidden className="h-4 w-4 shrink-0 rounded-full bg-fx-accent ring-4 ring-fx-paper" />
      <span className={cn("max-w-[17rem] px-4", left ? "text-right" : "text-left")}>
        <span className="fx-label block text-[1.0625rem] text-fx-ink">{market.name}</span>
        <span className="mt-1 block text-[0.875rem] text-fx-mute">{market.role}</span>
      </span>
    </motion.li>
  );
}

/** A container truck seen from above, heading down the road (cab first): a container in the theme's livery, a white cab. */
function TopDownTruck({ small = false }: { small?: boolean }) {
  return (
    <svg width={small ? 22 : 34} height={small ? 72 : 112} viewBox="0 0 34 112" fill="none" aria-hidden>
      <rect x="3" y="0" width="28" height="80" rx="1.5" className="fill-fx-livery" />
      {Array.from({ length: 13 }, (_, i) => (
        <rect key={i} x="3" y={4 + i * 6} width="28" height="1" style={{ fill: "color-mix(in oklab, var(--fx-livery), #fff 18%)" }} />
      ))}
      <rect x="9" y="80" width="16" height="5" className="fill-fx-ink" />
      <rect x="4" y="85" width="26" height="25" rx="4" style={{ fill: "color-mix(in oklab, #fff 94%, var(--fx-ink))" }} />
      <rect x="7" y="101" width="20" height="6" rx="1.5" style={{ fill: "color-mix(in oklab, var(--fx-mute-dark), var(--fx-ink) 25%)" }} />
    </svg>
  );
}
