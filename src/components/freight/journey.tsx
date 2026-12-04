"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type Stage = { id: "land" | "sea" | "air" | "connected"; label: string; chapter: string };

/**
 * The journey rail: Land, Sea, Air, Connected, each with a line that fills as
 * its stage scrolls by. Stages are found by `data-journey` on the sections
 * (land spans the seam and the corridor map; connected is the footer). It shows
 * only while the journey is on screen, and each label jumps to its stage.
 * Progress is written straight to the DOM to avoid re-rendering on scroll.
 */
export function FxJourney({ label, stages }: { label: string; stages: Stage[] }) {
  const fills = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState<Stage["id"] | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    let raf = 0;
    let current: Stage["id"] | null = null;
    const ranges = () =>
      stages.map((s) => {
        const els = [...document.querySelectorAll<HTMLElement>(`[data-journey="${s.id}"]`)];
        if (!els.length) return null;
        const top = Math.min(...els.map((e) => e.getBoundingClientRect().top + window.scrollY));
        const bottom = Math.max(...els.map((e) => e.getBoundingClientRect().bottom + window.scrollY));
        return { top, bottom };
      });
    const tick = () => {
      const vh = window.innerHeight;
      const doc = document.documentElement.scrollHeight;
      const probe = window.scrollY + vh * 0.5;
      let next: Stage["id"] | null = null;
      const last = stages.length - 1;
      ranges().forEach((r, i) => {
        if (!r) return;
        // The footer is shorter than half a screen, so the last stage starts a little early
        // and ends where the page ends; that way it can become active and fill completely.
        const top = i === last ? Math.min(r.top, doc - vh * 0.75) : r.top;
        const end = i === last ? doc - vh * 0.5 : r.bottom;
        const p = Math.min(1, Math.max(0, (probe - top) / Math.max(1, end - top)));
        const el = fills.current[i];
        if (el) el.style.transform = `scaleX(${p})`;
        if (probe >= top && (probe < r.bottom || i === last)) next = stages[i].id;
      });
      if (next !== current) {
        current = next;
        setActive(next);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [stages]);

  const go = (id: Stage["id"]) => {
    const el = document.querySelector<HTMLElement>(`[data-journey="${id}"]`);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: 1 });
    else el.scrollIntoView();
  };

  const chapter = stages.find((s) => s.id === active)?.chapter;

  return (
    <nav
      aria-label={label}
      inert={!active}
      className={cn(
        "pointer-events-none fixed inset-x-0 top-3 z-[150] flex justify-center px-3 transition-[opacity,translate,top] duration-500 ease-[var(--ease-out)] max-lg:[html[data-fx-head=shown]_&]:top-[5.25rem] lg:inset-x-auto lg:bottom-4 lg:left-4 lg:top-auto lg:justify-start lg:px-0",
        active ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0 lg:translate-y-3",
      )}
    >
      <div className="pointer-events-auto rounded-[14px] bg-fx-ink-2/88 p-1.5 text-white shadow-[0_14px_36px_-14px_color-mix(in_oklab,var(--fx-ink-2)_60%,transparent)] ring-1 ring-white/12 backdrop-blur-md">
        <ol className="flex items-stretch">
          {stages.map((s, i) => {
            const on = s.id === active;
            return (
              // Below 400px the buttons pad less: four Polish labels ("Powietrze", "Połączenie") then still fit a 360px phone.
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => go(s.id)}
                  aria-current={on ? "step" : undefined}
                  className="group/j flex min-h-11 flex-col justify-center rounded-[10px] px-1.5 text-left transition-colors duration-200 hover:bg-white/8 focus-visible:outline-2 focus-visible:outline-fx-accent min-[400px]:px-3 sm:px-4 lg:px-3 xl:px-4"
                >
                  <span className={cn("fx-label text-[0.6875rem] transition-colors duration-300", on ? "text-white" : "text-white/55 group-hover/j:text-white/85")}>
                    {s.label}
                  </span>
                  <span className="mt-1.5 block h-[2px] w-12 overflow-hidden rounded-full bg-white/15 sm:w-16 lg:w-12 xl:w-16">
                    <span
                      ref={(el) => {
                        fills.current[i] = el;
                      }}
                      className="block h-full w-full origin-left scale-x-0 rounded-full bg-fx-accent"
                    />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="hidden px-4 pb-1 pt-1.5 text-[0.75rem] text-white/70 xl:block">
          {chapter}
        </p>
      </div>
    </nav>
  );
}
