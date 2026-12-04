"use client";

import { useEffect, useRef } from "react";
import { FxTopTruck } from "@/components/freight/kit/truck";
import { cn } from "@/lib/cn";
import { useReducedMotionSafe } from "../../use-media";

type Step = { title: string; text: string };

/** Ease-in-out cubic, as the truck's CSS timing function below: time share at which it covers `f` of the road. */
const timeAt = (f: number) => (f < 0.5 ? Math.cbrt(f / 4) : 1 - Math.cbrt(2 * (1 - f)) / 2);
const DRIVE = 2.6;

/**
 * An ordered journey drawn as the home's road: asphalt with lane markings,
 * a branch road down to each stop (an accent marker), and the Coalliancex
 * truck in the theme's livery parked at the far end. Across the page from lg,
 * down the left on phones.
 *
 * One authored moment: the first time the road scrolls into view the truck
 * drives it once and each stop lights as the cab passes. The page renders the
 * finished state (truck parked, every stop lit), so reduced motion, no script
 * and a road already on screen at load simply show it at rest; the run is
 * armed from an effect, by a data attribute, only when the road is still
 * below the fold.
 */
export function RouteDiagram({ steps, surface = "paper", className }: { steps: Step[]; surface?: "paper" | "soft"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    el.dataset.phase = "armed";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        // Two frames, so the armed position is painted before the transition starts.
        requestAnimationFrame(() => requestAnimationFrame(() => (el.dataset.phase = "run")));
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      delete el.dataset.phase;
    };
  }, [reduced]);

  const ring = surface === "soft" ? "ring-fx-soft" : "ring-fx-paper";
  const n = steps.length;
  // When the cab reaches stop i: stops sit at the start of each column (or row); the cab starts
  // `from` percent along the road and covers `span` percent of it.
  const lightAt = (i: number, from: number, span: number) => {
    const at = (i / n) * 100 + 3;
    const f = Math.min(1, Math.max(0, (at - from) / span));
    return `${(timeAt(f) * DRIVE).toFixed(2)}s`;
  };

  return (
    <div ref={ref} className={cn("group/route", className)}>
      {/* Across the page (lg and up). */}
      <div className="hidden lg:block">
        <div aria-hidden className="relative h-14 overflow-hidden rounded-[4px] bg-fx-road">
          <div className="fx-lane-x absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2" />
          <div className="absolute inset-0 group-data-[phase=armed]/route:-translate-x-[88%] group-data-[phase=run]/route:transition-transform group-data-[phase=run]/route:duration-[2600ms] group-data-[phase=run]/route:ease-[cubic-bezier(0.65,0,0.35,1)]">
            <span className="absolute right-[4%] top-1/2 -translate-y-1/2">
              <FxTopTruck className="block h-[42.5px] w-[140px]" />
            </span>
          </div>
        </div>
        <ol className="grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {steps.map((s, i) => (
            <li key={s.title} className="relative pr-8 pt-[4.25rem]">
              <span aria-hidden className="absolute left-[1.375rem] top-0 h-9 w-3.5 bg-fx-road" />
              <Stop className={cn("left-4 top-[2.125rem]", ring)} delay={lightAt(i, 8, 88)} />
              <h3 className="fx-title text-[clamp(1.2rem,1.6vw,1.45rem)] text-fx-ink [overflow-wrap:break-word]">{s.title}</h3>
              <p className="mt-3 max-w-[22rem] text-[0.9875rem] leading-relaxed text-fx-mute [overflow-wrap:break-word] hyphens-auto [hyphenate-limit-chars:16_8_6]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Down the left (phones and tablets). */}
      <div className="relative lg:hidden">
        <div aria-hidden className="absolute inset-y-0 left-0 w-9 overflow-hidden rounded-[3px] bg-fx-road">
          <div className="fx-lane absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 [background-size:2px_1.6rem]" />
          <div className="absolute inset-0 group-data-[phase=armed]/route:-translate-y-[84%] group-data-[phase=run]/route:transition-transform group-data-[phase=run]/route:duration-[2600ms] group-data-[phase=run]/route:ease-[cubic-bezier(0.65,0,0.35,1)]">
            <span className="absolute bottom-[3%] left-1/2 -translate-x-1/2">
              <FxTopTruck heading="down" className="block h-[72px] w-[22px]" />
            </span>
          </div>
        </div>
        <ol className="grid gap-10 py-6 pl-[4.25rem]">
          {steps.map((s, i) => (
            <li key={s.title} className="relative min-w-0">
              <span aria-hidden className="absolute left-[-2rem] top-[0.35rem] h-3 w-[1rem] bg-fx-road" />
              <Stop className={cn("left-[-1.45rem] top-[0.15rem]", ring)} delay={lightAt(i, 13, 84)} />
              <h3 className="fx-title text-[1.2rem] text-fx-ink [overflow-wrap:break-word]">{s.title}</h3>
              <p className="mt-2 text-[0.9875rem] leading-relaxed text-fx-mute [overflow-wrap:break-word] hyphens-auto [hyphenate-limit-chars:16_8_6]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** A stop on the road: lit (accent) at rest; grey while the run is armed, lit as the cab passes. */
function Stop({ className, delay }: { className?: string; delay: string }) {
  return (
    <span
      aria-hidden
      style={{ transitionDelay: delay }}
      className={cn(
        "absolute h-[1.125rem] w-[1.125rem] rounded-full bg-fx-accent ring-4",
        "group-data-[phase=armed]/route:bg-fx-grey group-data-[phase=run]/route:transition-colors group-data-[phase=run]/route:duration-300",
        className,
      )}
    />
  );
}

