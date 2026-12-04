"use client";

import { ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { useLenis } from "lenis/react";

/** Footer control: back to the top of the page, smooth unless the reader prefers reduced motion. */
export function FxBackToTop({ label }: { label: string }) {
  const lenis = useLenis();
  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) lenis.scrollTo(0, { immediate: reduce, duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <button
      type="button"
      onClick={toTop}
      className="group/top inline-flex min-h-11 items-center gap-3 text-[0.8125rem] text-white/70 transition-colors duration-200 hover:text-white"
    >
      {label}
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] ring-1 ring-fx-line-dark transition-colors duration-200 group-hover/top:bg-white/10">
        <ArrowUp size={14} weight="bold" aria-hidden />
      </span>
    </button>
  );
}
