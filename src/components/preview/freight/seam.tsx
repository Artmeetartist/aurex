"use client";

import {
  AnimatePresence,
  motion,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useScrollRange } from "./scroll";

/** Truck position across the pinned scroll, in vw (its left edge). */
const TRUCK_FROM = -60;
const TRUCK_TO = 104;
/** The labels change while the container roof crosses this part of the screen (vw), so each is read on screen. */
const LABELS_FROM = 12;
const LABELS_TO = 88;

const EASE = [0.23, 1, 0.32, 1] as const;

type Cargo = { name: string; title: string };

/**
 * The seam: a pinned stage split into white and cobalt. The Coalliancex truck
 * drives right along the line where the two meet and writes the giant word
 * into the road behind it. Above its container a cargo label hovers and rides
 * along, naming each trade line in turn as the truck drives (the next one rises
 * in, the last one floats away); in the cobalt half, the group's line appears
 * word by word as the truck passes, its last phrase in orange.
 */
export function FxSeam({ word, headline, accent, cargo }: { word: string; headline: string; accent: string; cargo: Cargo[] }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const truckVw = useScrollRange(scrollYProgress, [0, 0.92], [TRUCK_FROM, TRUCK_TO]);
  const truckX = useTransform(truckVw, (v) => (reduced ? "18vw" : `${v}vw`));
  // The word is written in the truck's wake: everything left of the trailer's tail shows.
  const reveal = useTransform(truckVw, (v) => (reduced ? "inset(0 0 0 0)" : `inset(-10% ${Math.max(0, 100 - (v + 3))}vw -10% 0)`));
  const wordX = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["4%", "-38%"]);

  // The label reads where the container roof really is on screen. The truck can be moved by the
  // browser's own scroll timeline, so the DOM is the truth, not the JS copy of its position.
  const anchorRef = useRef<HTMLDivElement>(null);
  const labelBox = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(0);
  const labelShift = useMotionValue(0);
  const placeLabel = () => {
    const anchorEl = anchorRef.current;
    if (!anchorEl) return;
    const vw = window.innerWidth;
    const anchor = anchorEl.getBoundingClientRect().left;
    // Which trade line the hovering label names.
    const step = (LABELS_TO - LABELS_FROM) / cargo.length;
    const next = Math.min(cargo.length - 1, Math.max(0, Math.floor(((anchor / vw) * 100 - LABELS_FROM) / step)));
    setLoad((current) => (current === next ? current : next));
    // Keep the label box on screen near the edges, but never let it slide off its tether:
    // once the truck leaves, the label leaves with it.
    const label = labelBox.current;
    if (!label) return;
    const half = label.offsetWidth / 2;
    const margin = 12;
    const room = Math.max(0, half - 20);
    const shift = Math.min(vw - margin - half, Math.max(margin + half, anchor)) - anchor;
    labelShift.set(Math.max(-room, Math.min(room, shift)));
  };
  // The truck may be moved by the browser's scroll timeline without JS scroll events, so while the
  // stage is on screen the label checks the container's position every frame (one rect read).
  useEffect(() => {
    const stage = ref.current;
    if (!stage || reduced) return;
    let raf = 0;
    const tick = () => {
      placeLabel();
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(stage);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  });
  // A new label has its own width: place it as soon as it renders.
  useLayoutEffect(() => {
    placeLabel();
  });
  const current = cargo[load];

  const words = [...headline.split(" ").map((w) => ({ w, accent: false })), ...accent.split(" ").map((w) => ({ w, accent: true }))];

  return (
    <section ref={ref} aria-labelledby="fx-seam-title" data-journey="land" className={cn("relative", !reduced && "h-[240vh]")}>
      <div className={cn("flex flex-col overflow-hidden", !reduced && "sticky top-0 h-[100svh]")}>
        <div className="relative h-[54%] min-h-[17rem] shrink-0 overflow-hidden">
          {/* Faint guide of the whole word, so the reader sees what is being written. */}
          <motion.p
            aria-hidden
            style={{ x: wordX }}
            className="fx-wide absolute left-0 top-[10%] whitespace-nowrap text-[clamp(7rem,min(22vw,34vh),24rem)] leading-[0.82] text-[#f5f8ff]"
          >
            {word}
          </motion.p>
          <motion.div aria-hidden style={{ clipPath: reveal }} className="absolute inset-0">
            <motion.p
              style={{ x: wordX }}
              className="fx-wide absolute left-0 top-[10%] whitespace-nowrap text-[clamp(7rem,min(22vw,34vh),24rem)] leading-[0.82] text-[var(--fx-grey)]"
            >
              {word}
            </motion.p>
          </motion.div>
          {/* The photo has a band of white under the wheels; dropping it by a quarter puts the tyres on the seam. */}
          <motion.div
            aria-hidden
            style={{ x: truckX }}
            className="fx-multiply absolute bottom-0 left-0 w-[clamp(21rem,70vw,48rem)] translate-y-[25%] will-change-transform"
          >
            <Image src="/media/freight/truck-brand.jpg" alt="" width={1536} height={1024} sizes="70vw" className="h-auto w-full" />
          </motion.div>

          {/* The hovering cargo label rides with the truck, outside the multiply layer so its colours stay true.
              Anchored over the middle of the container roof (39% across, 34% down the truck image). */}
          {!reduced && current && (
            <motion.div
              aria-hidden
              style={{ x: truckX }}
              className="pointer-events-none absolute bottom-0 left-0 aspect-[1536/1024] w-[clamp(21rem,70vw,48rem)] translate-y-[25%] will-change-transform"
            >
              <div ref={anchorRef} className="absolute left-[39%] top-[34%] h-0 w-0">
                <div className="fx-hover absolute bottom-0 left-0">
                  {/* The tether down to the container roof. */}
                  <span className="absolute bottom-0 left-0 h-[clamp(1.25rem,3vh,2rem)] w-px -translate-x-1/2 bg-[linear-gradient(to_bottom,var(--fx-brand),rgb(11_60_193/0.15))]" />
                  <motion.div style={{ x: labelShift }} className="absolute bottom-[clamp(1.25rem,3vh,2rem)] left-0">
                    <AnimatePresence initial={false}>
                      <motion.div
                        key={load}
                        ref={labelBox}
                        initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -26, filter: "blur(4px)" }}
                        transition={{ duration: 0.55, ease: EASE }}
                        className="absolute bottom-0 left-0 w-max max-w-[min(20rem,72vw)] -translate-x-1/2 rounded-[10px] bg-[var(--fx-brand)] px-4 py-2.5 text-center text-white shadow-[0_14px_30px_-14px_rgb(11_60_193/0.65)]"
                      >
                        <span className="fx-label flex items-center justify-center gap-2 text-[0.8125rem]">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fx-accent)]" />
                          {current.name}
                        </span>
                        <span className="mt-1 block text-[0.8125rem] leading-snug text-white/80">{current.title}</span>
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="fx-dark relative flex flex-1 items-center bg-[var(--fx-brand)] text-white">
          <div className="fx-container text-center">
            <h2 id="fx-seam-title" className="fx-wide mx-auto max-w-[36ch] text-[clamp(1.7rem,min(3.3vw,6vh),3.5rem)] [text-wrap:balance]">
              {words.map((item, i) => (
                <RevealWord key={i} index={i} count={words.length} progress={scrollYProgress} reduced={reduced} accent={item.accent}>
                  {item.w}
                </RevealWord>
              ))}
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}

/** One word of the line, brought up from a faint state as the truck drives past it. */
function RevealWord({
  children,
  index,
  count,
  progress,
  reduced,
  accent,
}: {
  children: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
  reduced: boolean;
  accent: boolean;
}) {
  const at = 0.18 + (index / Math.max(1, count - 1)) * 0.5;
  const opacity = useScrollRange(progress, [at - 0.08, at], reduced ? [1, 1] : [0.16, 1]);
  const y = useScrollRange(progress, [at - 0.08, at], reduced ? ["0em", "0em"] : ["0.18em", "0em"]);
  return (
    <>
      <motion.span style={{ opacity, y }} className={cn("inline-block", accent && "text-[var(--fx-accent)]")}>
        {children}
      </motion.span>{" "}
    </>
  );
}
