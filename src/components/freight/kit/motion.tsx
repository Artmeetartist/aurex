"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotionSafe } from "../use-media";

export { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Rises into place once, on arrival (not on scroll): for what is on screen when
 * the page opens (page heroes). `delay` in seconds. Under reduced motion it is
 * simply there (no `initial` state, and globals.css shows any [data-reveal]).
 * For content further down the page use Reveal / RevealGroup + RevealItem,
 * which start when they scroll into view.
 */
export function FxRise({
  children,
  delay = 0,
  y = 16,
  className,
  ...props
}: { children: ReactNode; delay?: number; y?: number; className?: string } & Omit<HTMLMotionProps<"div">, "children">) {
  const reduced = useReducedMotionSafe();
  return (
    <motion.div
      data-reveal
      initial={reduced ? false : { opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** A headline's lines rising out of their masks on arrival (the home hero's entrance), for page heroes. */
export function FxRiseMask({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotionSafe();
  return (
    <span className={cn("block overflow-hidden pb-[0.06em]", className)}>
      <motion.span
        data-reveal
        className="block"
        initial={reduced ? false : { y: "108%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}
