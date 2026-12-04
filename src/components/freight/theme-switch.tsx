"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { DESIGNS, setDesign, type DesignId } from "@/lib/design";
import { PALETTES } from "@/lib/palette";
import { setPalette, usePalette } from "@/lib/use-palette";
import { usePreviewer } from "@/lib/preview";

/**
 * Each design dresses the switch in its own materials: Freight's squared
 * ink-band panel (its --fx tokens), or the first website's round dark pills
 * (its ink tokens). The classic tree has no --fx tokens, hence two looks.
 */
const LOOKS = {
  freight: {
    panel:
      "rounded-[10px] bg-fx-ink-2/92 shadow-[0_14px_36px_-14px_color-mix(in_oklab,var(--fx-ink-2)_70%,transparent)] ring-1 ring-white/12",
    caption: "fx-label pl-2.5 pr-1 text-[0.625rem] text-white/60",
    name: "fx-label pl-1 text-[0.6875rem] text-white",
    item: "rounded-[7px]",
    swatch: "rounded-[5px]",
    option: "fx-label px-3 text-[0.6875rem]",
    active: "bg-white text-fx-ink-2",
  },
  classic: {
    panel:
      "rounded-full bg-ink-950/92 shadow-[0_12px_32px_-12px_color-mix(in_oklab,var(--color-ink-950)_70%,transparent)] ring-1 ring-white/10",
    caption: "pl-3 pr-1 text-[0.8125rem] font-medium text-white/60",
    name: "pl-1.5 text-[0.8125rem] font-medium text-white",
    item: "rounded-full",
    swatch: "rounded-full",
    option: "px-3.5 text-[0.8125rem] font-medium",
    active: "bg-white text-ink-950",
  },
} as const;

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-white";

/**
 * Floating preview switch: the design (Freight, or Classic = the first
 * Coalliancex website, served at the same URLs) and the colour theme, a swatch
 * per theme (its brand band and accent). A theme change re-colours the whole
 * page with a cross-fade where View Transitions are supported; a design change
 * saves the choice and reloads, since the server sends the other design.
 *
 * Shown only in development or to a previewer (cookie cx_preview=1, set by any
 * ?palette= or ?design= link), so ordinary visitors never see it and always get
 * Freight in Original. It renders after hydration in a fixed position: no
 * layout shift.
 */
export function ThemeSwitch({ design = "freight" }: { design?: DesignId }) {
  const visible = usePreviewer();
  const palette = usePalette();
  // Phones: the two rows fold into one small button, so they never cover the page.
  const [open, setOpen] = useState(false);
  const panelsId = useId();
  if (!visible) return null;
  const look = LOOKS[design];
  const current = PALETTES.find((p) => p.id === palette) ?? PALETTES[0];
  const currentDesign = DESIGNS.find((d) => d.id === design) ?? DESIGNS[0];

  return (
    <div
      className="fixed bottom-4 right-4 z-[200] flex flex-col items-end gap-2 text-white"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div id={panelsId} className={cn("flex-col items-end gap-2 sm:flex", open ? "flex" : "hidden")}>
        <div
          role="group"
          aria-label="Design"
          className={cn("flex items-center gap-0.5 p-1 backdrop-blur-md", look.panel)}
        >
          <span className={look.caption}>Design</span>
          {DESIGNS.map((d) => {
            const on = d.id === design;
            return (
              <button
                key={d.id}
                type="button"
                aria-pressed={on}
                title={`${d.label}: ${d.note}`}
                onClick={() => {
                  if (!on) setDesign(d.id);
                }}
                className={cn(
                  "inline-flex min-h-9 items-center transition-[background-color,color,transform] duration-200 active:scale-[0.96]",
                  look.item,
                  look.option,
                  focusRing,
                  on ? look.active : "text-white/85 hover:bg-white/10 hover:text-white",
                )}
              >
                {d.label}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Colour theme"
          className={cn("flex items-center gap-0.5 p-1 backdrop-blur-md", look.panel)}
        >
          <span className={look.caption}>Theme</span>
          <span aria-live="polite" className={cn("w-[4.75rem]", look.name)}>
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
                  "grid size-9 place-items-center transition-[background-color,transform] duration-200 active:scale-[0.94]",
                  look.item,
                  focusRing,
                  on ? "bg-white/18" : "hover:bg-white/10",
                )}
              >
                <span
                  aria-hidden
                  className={cn("block size-5 ring-1 ring-white/25", look.swatch, on && "ring-2 ring-white")}
                  // The swatch shows each theme's own colours, whichever theme is active.
                  style={{
                    background: `linear-gradient(135deg, ${p.swatch.surface} 55%, ${p.swatch.accent} 55%)`,
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelsId}
        onClick={() => setOpen((v) => !v)}
        className={cn("flex min-h-11 items-center gap-2 p-1 pr-3 backdrop-blur-md sm:hidden", look.panel, focusRing)}
      >
        <span className={cn("grid size-9 place-items-center bg-white/12", look.item)}>
          <span
            aria-hidden
            className={cn("block size-5 ring-1 ring-white/25", look.swatch)}
            style={{
              background: `linear-gradient(135deg, ${current.swatch.surface} 55%, ${current.swatch.accent} 55%)`,
            }}
          />
        </span>
        <span className={look.name}>{open ? "Close" : `${currentDesign.label} · ${current.label}`}</span>
      </button>
    </div>
  );
}
