"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { PALETTES } from "@/lib/palette";
import { setPalette, usePalette } from "@/lib/use-palette";

const COOKIE = "cx_preview";

const DESIGNS = [
  { id: "current", label: "Current", href: "/en" },
  { id: "freight", label: "Freight", href: "/preview/freight" },
] as const;

type DesignId = (typeof DESIGNS)[number]["id"];

const subscribe = () => () => {};

const pill =
  "flex items-center gap-1 rounded-full bg-[#0a0f0f]/92 p-1 text-[0.8125rem] font-medium text-white shadow-[0_12px_32px_-12px_rgb(0_0_0/0.55)] ring-1 ring-white/10 backdrop-blur-md";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/**
 * Floating switch between the live design and the design previews, plus (on
 * the live design) its colour themes. On preview pages it always shows and
 * remembers the visitor as a previewer (cookie). On the live site it shows only
 * in development or for someone who has opened a preview, so ordinary
 * visitors never see it.
 */
export function DesignSwitch({
  active,
  always = false,
  palettes = false,
  currentHref = "/en",
}: {
  active: DesignId;
  always?: boolean;
  palettes?: boolean;
  currentHref?: string;
}) {
  const visible = useSyncExternalStore(
    subscribe,
    () => always || process.env.NODE_ENV !== "production" || document.cookie.split("; ").includes(`${COOKIE}=1`),
    () => always,
  );

  useEffect(() => {
    if (always) document.cookie = `${COOKIE}=1; path=/; max-age=${60 * 60 * 24 * 90}; samesite=lax`;
  }, [always]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[200] flex flex-col items-end gap-2 font-[family-name:var(--font-text)]">
      {palettes && <PaletteSwitch />}
      <nav aria-label="Design preview" className={pill}>
        <span className="pl-3 pr-1 text-white/60">Design</span>
        {DESIGNS.map((d) => (
          <Link
            key={d.id}
            href={d.id === "current" ? currentHref : d.href}
            aria-current={d.id === active ? "page" : undefined}
            className={cn(
              "inline-flex min-h-9 items-center rounded-full px-3.5 transition-colors duration-200",
              focusRing,
              d.id === active ? "bg-white text-[#0a0f0f]" : "text-white/85 hover:bg-white/10 hover:text-white",
            )}
          >
            {d.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

/** Colour themes for the live design: a swatch per palette, the active one named. */
function PaletteSwitch() {
  const palette = usePalette();
  const current = PALETTES.find((p) => p.id === palette) ?? PALETTES[0];

  return (
    <div role="group" aria-label="Colour theme" className={pill}>
      <span className="pl-3 text-white/60">Colour</span>
      <span aria-live="polite" className="w-[4.25rem] pl-1.5 text-white">
        {current.label}
      </span>
      {PALETTES.map((p) => {
        const on = p.id === palette;
        return (
          <button
            key={p.id}
            type="button"
            aria-pressed={on}
            aria-label={`${p.label}: ${p.note}`}
            title={`${p.label}: ${p.note}`}
            onClick={() => setPalette(p.id)}
            className={cn(
              "grid size-9 place-items-center rounded-full transition-[background-color,transform] duration-200 active:scale-[0.94]",
              focusRing,
              on ? "bg-white/18" : "hover:bg-white/10",
            )}
          >
            <span
              aria-hidden
              className={cn("block size-5 rounded-full ring-1 ring-white/25", on && "ring-2 ring-white")}
              style={{ background: `linear-gradient(135deg, ${p.swatch.surface} 50%, ${p.swatch.accent} 50%)` }}
            />
          </button>
        );
      })}
    </div>
  );
}
