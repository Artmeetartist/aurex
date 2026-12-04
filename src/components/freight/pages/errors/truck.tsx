"use client";

import { motion } from "motion/react";
import { FxThemeImage } from "@/components/freight/kit";
import { cn } from "@/lib/cn";
import { useReducedMotionSafe } from "@/components/freight/use-media";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The 404's truck, in the theme's livery, rolling out of frame on arrival:
 * the page it came for "has moved on". A studio photo on white, multiplied on
 * the paper; its parent clips the white band under the wheels so the tyres
 * sit on the seam (as on the home). Under reduced motion it is simply parked.
 */
export function FxDepartingTruck({ className }: { className?: string }) {
  const reduced = useReducedMotionSafe();
  return (
    <motion.div
      aria-hidden
      data-reveal
      initial={reduced ? false : { x: "-22%" }}
      animate={{ x: "0%" }}
      transition={{ duration: 1.6, ease: EASE, delay: 0.15 }}
      className={cn("fx-multiply will-change-transform", className)}
    >
      <FxThemeImage image="truck" className="w-full" />
    </motion.div>
  );
}
