"use client";

import { motion, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/cn";

/**
 * One length of a step sequence's rail, from a node to the next: a flat brass
 * fill on a faint track, drawn as `progress` (0–1 over the whole sequence)
 * passes from node `index` to node `index + 1`. Vertical below `lg`,
 * horizontal from `lg`; `className` places it between the two node centres.
 */
export function RailSegment({
  progress,
  index,
  count,
  className,
}: {
  progress: MotionValue<number>;
  index: number;
  count: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const fill = useTransform(progress, (v: number) => Math.min(Math.max(v * (count - 1) - index, 0), 1));

  return (
    <span aria-hidden className={cn("absolute overflow-hidden rounded-full bg-cream/12", className)}>
      <motion.span data-reveal style={reduce ? undefined : { scaleY: fill }} className="absolute inset-0 origin-top bg-brass lg:hidden" />
      <motion.span data-reveal style={reduce ? undefined : { scaleX: fill }} className="absolute inset-0 hidden origin-left bg-brass lg:block" />
    </span>
  );
}

/** Index of the last node the rail has reached (−1 before the first). */
export function reachedNode(progress: number, count: number) {
  return progress <= 0 ? -1 : Math.min(count - 1, Math.floor(progress * (count - 1) + 0.02));
}
