"use client";

import { type MotionValue, useTransform } from "motion/react";

/**
 * Scroll-linked keyframes padded out to 0 and 1.
 *
 * Motion runs `useTransform(scrollYProgress, …)` on the browser's native scroll
 * timeline when it can. A range that stops short of the ends (say [0.1, 0.18])
 * becomes keyframes at those offsets only, and the browser then interpolates
 * back toward the underlying value outside them, so a word that faded in at 18%
 * fades out again by the end. Holding the first and last values at 0 and 1
 * keeps every end state in place.
 */
export function useScrollRange<T>(progress: MotionValue<number>, input: number[], output: T[]): MotionValue<T> {
  const i = input.map((v) => Math.min(1, Math.max(0, v)));
  const o = [...output];
  if (i[0] > 0) {
    i.unshift(0);
    o.unshift(o[0]);
  }
  if (i[i.length - 1] < 1) {
    i.push(1);
    o.push(o[o.length - 1]);
  }
  return useTransform(progress, i, o);
}
