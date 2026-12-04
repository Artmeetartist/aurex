"use client";

import { type ReactNode, type RefObject, useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "../../use-media";

export type ArrivalPhase = "rest" | "armed" | "go";

/**
 * One arrival per block, played when it scrolls into view. The server and the
 * hydration render are "rest" (the finished picture), so a page without
 * JavaScript, a block already on screen at load and a reader who prefers
 * reduced motion all see it complete. Only a block that starts below the fold
 * is "armed" (hidden, without a transition) and then set to "go" as it comes
 * into view; styles transition from armed to go.
 */
export function useArrival(ref: RefObject<Element | null>): ArrivalPhase {
  const reduced = useReducedMotionSafe();
  const [phase, setPhase] = useState<ArrivalPhase>("rest");

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        // Two frames: let the armed state paint before the transition starts.
        frame = requestAnimationFrame(() => (frame = requestAnimationFrame(() => setPhase((p) => (p === "armed" ? "go" : p)))));
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    // Arm only what starts below the fold; what is already in view stays at rest.
    frame = requestAnimationFrame(() => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      setPhase("armed");
      io.observe(el);
    });
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [ref, reduced]);

  return reduced ? "rest" : phase;
}

/**
 * A wrapper that carries its arrival phase as `data-arrival` (rest | armed |
 * go), so server-rendered children can style it with
 * `group-data-[arrival=armed]/arrival:` variants. Give it `className="group/arrival"`.
 */
export function Arrival({ children, className, as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "ul" | "ol" }) {
  const ref = useRef<HTMLDivElement & HTMLUListElement & HTMLOListElement>(null);
  const phase = useArrival(ref);
  return (
    <Tag ref={ref} data-arrival={phase} className={className}>
      {children}
    </Tag>
  );
}
