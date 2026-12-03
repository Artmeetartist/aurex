"use client";

import { ArrowRight, List, X } from "@phosphor-icons/react/dist/ssr";
import { useLenis } from "lenis/react";
import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/brand/logo";
import { cn } from "@/lib/cn";

type LinkItem = { label: string; href: string };

/**
 * Slim white header: logo, small uppercase links, one cobalt action. It stays
 * in reach: it slides away while the reader scrolls down and returns as soon as
 * they scroll up. Below large screens the links live in a full-screen menu (a
 * native modal dialog, so focus, Escape and the inert page come for free).
 */
export function FxNav({
  homeHref,
  label,
  links,
  cta,
  menuLabel,
  closeLabel,
}: {
  homeHref: string;
  label: string;
  links: LinkItem[];
  cta: LinkItem & { short: string };
  menuLabel: string;
  closeLabel: string;
}) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [raised, setRaised] = useState(false);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setRaised(y > 8);
    // Hide only after the hero's first stretch, and only on a real downward move.
    if (y > 160 && y - prev > 4) setHidden(true);
    else if (prev - y > 4 || y <= 160) setHidden(false);
  });

  // The journey rail sits under the header on phones; tell it where the header is.
  useEffect(() => {
    document.documentElement.dataset.fxHead = hidden ? "hidden" : raised ? "shown" : "top";
  }, [hidden, raised]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      lenis?.stop();
    } else if (!open && d.open) {
      d.close();
    }
    if (!open) lenis?.start();
  }, [open, lenis]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[160] border-b bg-[var(--fx-paper)] transition-[translate,box-shadow,border-color] duration-300 ease-[var(--ease-out)]",
          hidden ? "-translate-y-full" : "translate-y-0",
          // No shadow while tucked away, or its edge would show as a line along the top of the screen.
          raised && !hidden ? "border-[var(--fx-line)] shadow-[0_10px_30px_-18px_rgb(11_29_81/0.35)]" : "border-transparent",
        )}
      >
        <div className="fx-container flex h-[4.5rem] items-center justify-between gap-4 xl:gap-6">
          <Link href={homeHref} aria-label="Coalliancex" className="flex shrink-0 items-center gap-2.5 text-[var(--fx-ink)]">
            <LogoMark className="h-7 w-7" />
            <span className="fx-wide text-[1rem] tracking-[0.02em] lg:text-[0.875rem] xl:text-[1rem]">Coalliancex</span>
          </Link>
          <nav aria-label={label} className="hidden lg:block">
            <ul className="flex items-center gap-3.5 xl:gap-7">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="fx-label inline-flex min-h-11 items-center whitespace-nowrap text-[0.6875rem] text-[var(--fx-ink)] transition-colors duration-200 hover:text-[var(--fx-brand)] xl:text-[0.75rem]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link href={cta.href} className="fx-pill fx-pill-ink hidden rounded-full min-[400px]:inline-flex">
              {/* The full label only where the links leave room for it. */}
              <span className="hidden sm:inline lg:hidden xl:inline">{cta.label}</span>
              <span className="sm:hidden lg:inline xl:hidden">{cta.short}</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={open}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--fx-ink)] ring-1 ring-[var(--fx-line)] transition-colors duration-200 hover:bg-[var(--fx-soft)] active:scale-[0.97] lg:hidden"
            >
              <List size={20} weight="bold" aria-hidden />
              <span className="sr-only">{menuLabel}</span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label={label}
        className="fx-menu m-0 h-[100dvh] max-h-none w-full max-w-none bg-[var(--fx-paper)] p-0 text-[var(--fx-ink)] backdrop:bg-[rgb(7_20_64/0.4)] lg:hidden"
      >
        <div className="fx-container flex h-full flex-col">
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between">
            <Link href={homeHref} onClick={() => setOpen(false)} aria-label="Coalliancex" className="flex items-center gap-2.5">
              <LogoMark className="h-7 w-7" />
              <span className="fx-wide text-[1rem] tracking-[0.02em]">Coalliancex</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-[var(--fx-line)] transition-colors duration-200 hover:bg-[var(--fx-soft)] active:scale-[0.97]"
            >
              <X size={20} weight="bold" aria-hidden />
              <span className="sr-only">{closeLabel}</span>
            </button>
          </div>
          <ul className="mt-6 flex-1 overflow-y-auto">
            {links.map((l, i) => (
              <li key={l.href} className="fx-menu-item border-b border-[var(--fx-line)]" style={{ "--i": i } as React.CSSProperties}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="group/m flex min-h-16 items-center justify-between gap-4 py-3 text-[clamp(1.35rem,6vw,2rem)]"
                >
                  <span className="fx-wide">{l.label}</span>
                  <ArrowRight size={20} weight="bold" aria-hidden className="text-[var(--fx-brand)] transition-transform duration-200 group-hover/m:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="shrink-0 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6">
            <Link href={cta.href} onClick={() => setOpen(false)} className="fx-pill fx-pill-accent w-full justify-center">
              {cta.label}
              <ArrowRight size={15} weight="bold" aria-hidden />
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
