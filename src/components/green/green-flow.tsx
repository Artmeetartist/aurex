"use client";

import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { MaskText } from "@/components/motion/reveal";
import type { SiteContent } from "@/content/types";
import { cn } from "@/lib/cn";
import { RailSegment, reachedNode } from "./flow-rail";
import { useRange } from "./use-range";

/**
 * SOURCE → TRADE → DISTRIBUTE → INVEST: the trading-house model behind Coalliancex
 * Green. A flat brass rail draws from node to node as the list scrolls through
 * the viewport, and each node takes the colour as the rail reaches it.
 * Horizontal from `lg`, vertical below it.
 */
export function GreenFlow({ content }: { content: SiteContent }) {
  const copy = content.home.green;
  const steps = content.sustainability.flow.steps;
  const count = copy.flow.length;
  const track = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 0.85", "end 0.55"] });
  const fill = useRange(scrollYProgress, [0, 1], [0, 1]);
  const [reached, setReached] = useState(-1);

  useMotionValueEvent(fill, "change", (v) => {
    const next = reachedNode(v, count);
    if (next !== reached) setReached(next);
  });

  return (
    <div className="container-x relative pb-[clamp(4.5rem,8.5vw,7.5rem)]">
      <MaskText as="h3" text={copy.flowLabel} className="t-display-sm text-cream" />

      <ol ref={track} className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-4 lg:gap-0">
        {copy.flow.map((label, i) => (
          <li key={label} className="relative grid grid-cols-[0.8125rem_1fr] gap-x-6 lg:block lg:pr-8">
            {i < count - 1 && (
              <RailSegment
                progress={fill}
                index={i}
                count={count}
                className="bottom-[calc(-3rem_-_6.5px)] left-[5px] top-[6.5px] w-[3px] lg:-right-[6.5px] lg:bottom-auto lg:left-[6.5px] lg:top-[5px] lg:h-[3px] lg:w-auto"
              />
            )}
            <span
              aria-hidden
              className={cn(
                "relative block h-[0.8125rem] w-[0.8125rem] rounded-full transition-colors duration-700",
                reduce || i <= reached ? "bg-brass" : "bg-forest-800",
              )}
            />
            <div className="-mt-1.5 lg:mt-8">
              <h4 className="t-display-sm text-cream">{label}</h4>
              {steps[i]?.text && <p className="t-body mt-3 max-w-[18rem] text-cream/85">{steps[i].text}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
