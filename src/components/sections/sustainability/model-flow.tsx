"use client";

import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { RailSegment, reachedNode } from "@/components/green/flow-rail";
import { useRange } from "@/components/green/use-range";
import { MaskText, Reveal } from "@/components/motion/reveal";
import type { SiteContent } from "@/content/types";
import { cn } from "@/lib/cn";
import { ModelIcon } from "./shared";

/**
 * SOURCE → TRADE → DISTRIBUTE → INVEST: the trading-house model. A flat brass
 * rail draws from node to node as the list scrolls through the viewport, and
 * each node fills as the rail reaches it. Horizontal from `lg`, vertical below.
 */
export function ModelFlow({ content }: { content: SiteContent }) {
  const flow = content.sustainability.flow;
  const steps = flow.steps;
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.8", "end 0.55"] });
  const fill = useRange(scrollYProgress, [0, 1], [0, 1]);
  const [reached, setReached] = useState(-1);

  useMotionValueEvent(fill, "change", (v) => {
    const next = reachedNode(v, steps.length);
    if (next !== reached) setReached(next);
  });

  return (
    <section className="relative bg-forest-950 text-cream">
      <div className="container-x section-y">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-6">
          <MaskText as="h2" text={flow.title} className="t-display-lg text-cream lg:col-span-7" />
          {flow.intro && (
            <Reveal delay={0.12} className="lg:col-span-5">
              <p className="t-lead text-cream/85">{flow.intro}</p>
            </Reveal>
          )}
        </div>

        <ol ref={list} className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-4 lg:gap-0">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="relative grid grid-cols-[3rem_1fr] gap-x-5 md:grid-cols-[5.5rem_1fr] md:gap-x-6 lg:block lg:pr-8"
            >
              {/* Rail to the next node, through both node centres. */}
              {i < steps.length - 1 && (
                <RailSegment
                  progress={fill}
                  index={i}
                  count={steps.length}
                  className="bottom-[calc(-3.5rem_-_1.5rem)] left-[calc(1.5rem_-_1.5px)] top-6 w-[3px] md:bottom-[calc(-3.5rem_-_2.75rem)] md:left-[calc(2.75rem_-_1.5px)] md:top-11 lg:-right-11 lg:bottom-auto lg:left-11 lg:top-[calc(2.75rem_-_1.5px)] lg:h-[3px] lg:w-auto"
                />
              )}
              <span
                aria-hidden
                className={cn(
                  "relative grid h-12 w-12 place-items-center rounded-full transition-colors duration-700 md:h-[5.5rem] md:w-[5.5rem]",
                  reduce || i <= reached ? "bg-brass text-forest-950" : "bg-forest-900 text-cream",
                )}
              >
                <ModelIcon index={i} size={28} className="md:h-12 md:w-12" />
              </span>
              <div className="pt-2 md:pt-6 lg:mt-10 lg:pt-0">
                <h3 className="t-display-sm text-cream">{step.title}</h3>
                <p className="t-body mt-4 max-w-[18rem] text-cream/85">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
