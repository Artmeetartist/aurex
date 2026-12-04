"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { useReducedMotionSafe } from "@/components/freight/use-media";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The story's truck pulls forward into place once, when the road scrolls into
 * view ("value, carried forward"). The blend (multiply) sits on this moving
 * element itself, so the studio white drops out during the move as well as at
 * rest. Reduced motion: it is simply parked there.
 */
export function TruckArrival({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const reduced = useReducedMotionSafe();
  return (
    <motion.div
      data-reveal
      initial={reduced ? false : { opacity: 0, x: "-14%" }}
      whileInView={{ opacity: 1, x: "0%" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.4, ease: EASE }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
