"use client";

import { ArrowRight, CaretDown, Check, Play, X } from "@phosphor-icons/react/dist/ssr";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { SiteContent } from "@/content/types";
import { cn } from "@/lib/cn";
import { DESIGNS, setDesign, type DesignId } from "@/lib/design";
import { PALETTES } from "@/lib/palette";
import { setPalette, usePalette } from "@/lib/use-palette";
import { LogoMark } from "@/components/brand/logo";
import { LOGO_ASPECT, LOGO_OPTION_IDS, LOGO_OPTION_NAMES, LogoArt } from "@/components/brand/logo-options";
import { HERO_BACKGROUNDS } from "@/components/hero-bg/backgrounds";
import { HERO_BG_IDS } from "@/lib/hero-bg";
import { setHeroBg, useHeroBg } from "@/lib/use-hero-bg";
import { setLogo, useLogo } from "@/lib/use-logo";
import { HERO_IDS } from "./hero-ids";
import { setHero, useHero } from "./hero-store";

export type ThemeMenuLabels = SiteContent["nav"]["theme"];

/**
 * Each design dresses the menu in its own materials: Freight's paper panel and
 * --fx tokens, or the first website's light bar in ink, ivory and gold-ink (the
 * classic tree has no --fx tokens, hence two looks).
 */
const LOOKS = {
  freight: {
    // Where the phone panel starts: under the header.
    wrap: "[--cx-menu-top:4.5rem]",
    // From xl the header also holds the six links and the call to action: the button shrinks to its swatch.
    label: "hidden sm:inline xl:hidden",
    caret: "xl:hidden",
    trigger:
      "fx-label h-11 rounded-[6px] px-2.5 text-[0.75rem] text-fx-ink ring-1 ring-fx-line hover:bg-fx-soft aria-expanded:bg-fx-soft",
    panel:
      "rounded-[14px] bg-fx-paper text-fx-ink shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--fx-ink)_55%,transparent)] ring-1 ring-fx-line",
    heading: "fx-label text-[0.6875rem] text-fx-mute",
    option: "rounded-[10px] ring-1 ring-fx-line hover:bg-fx-soft",
    on: "bg-fx-soft ring-2 ring-fx-brand",
    name: "fx-label text-[0.75rem] text-fx-ink",
    note: "text-fx-mute",
    tileOn: "font-medium text-fx-ink",
    check: "text-fx-brand",
    swatch: "rounded-[4px]",
    tile: "rounded-[4px]",
    segment: "rounded-[8px] bg-fx-soft p-1",
    segmentOn: "bg-fx-brand text-white shadow-sm",
    segmentOff: "text-fx-ink hover:bg-fx-paper",
    focus: "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fx-brand",
    rule: "border-fx-line",
    play: "bg-fx-brand text-white",
    dialog: "rounded-[16px] bg-fx-paper text-fx-ink",
    title: "fx-wide text-[1.0625rem]",
    link: "fx-label text-[0.75rem] text-fx-brand",
  },
  classic: {
    wrap: "[--cx-menu-top:var(--header-h)]",
    label: "hidden sm:inline xl:hidden 2xl:inline",
    caret: "xl:hidden 2xl:block",
    // The Classic header is a light bar: ink on ivory, the accent as gold-ink.
    trigger: "h-11 rounded-[4px] px-3 text-[0.875rem] font-medium text-ink ring-1 ring-ink/15 hover:bg-ink/5 aria-expanded:bg-ink/5",
    panel: "rounded-[6px] bg-ivory text-ink shadow-[0_30px_60px_-24px_rgb(0_0_0/0.4)] ring-1 ring-ink/10",
    heading: "text-[0.8125rem] font-medium text-stone",
    option: "rounded-[4px] ring-1 ring-ink/12 hover:bg-ink/5",
    on: "bg-ink/5 ring-2 ring-gold-ink",
    name: "text-[0.875rem] font-medium text-ink",
    note: "text-stone",
    tileOn: "font-medium text-ink",
    check: "text-gold-ink",
    swatch: "rounded-full",
    tile: "rounded-[3px]",
    segment: "rounded-[4px] bg-ink/5 p-1",
    segmentOn: "bg-ink text-ivory",
    segmentOff: "text-ink hover:bg-ink/5",
    focus: "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink",
    rule: "border-ink/10",
    play: "bg-ink text-ivory",
    dialog: "rounded-[6px] bg-ivory text-ink",
    title: "text-[1.0625rem] font-medium",
    link: "text-[0.875rem] font-medium text-gold-ink",
  },
} as const;

type Look = (typeof LOOKS)[DesignId];

/**
 * The theme menu in the header, for every visitor, in both designs: a button
 * that opens a panel with the design (Freight or Classic), the colour theme
 * (Original, Teal, Cobalt, Navy), the logo (the current one or options A to
 * G from the logo canvas), on the Freight home the hero (Day, Night,
 * Motion, Video), and on either home the hero background (three films, four
 * photos; picking one on the Freight home also switches to the Video hero). A colour or hero change shows at once and the panel stays
 * open so themes can be compared; a design change reloads the page, since the
 * server sends the other design for the same URL. Every choice is saved for
 * 180 days. The button's swatch is coloured in CSS (`swatchCss`), so it is
 * right before any script runs.
 *
 * At the top of the panel, "Watch the guide" plays the guide film
 * (tools/theme-guide) in a dialog over the page. The panel stays open behind
 * it, so closing the film leaves the visitor in the menu, ready to try it.
 */
export function ThemeMenu({ design, labels, homeHref }: { design: DesignId; labels: ThemeMenuLabels; homeHref: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const guide = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [watching, setWatching] = useState(false);
  const panelId = useId();
  const guideTitleId = useId();
  const pathname = usePathname() ?? "";
  const palette = usePalette();
  const hero = useHero();
  const heroBg = useHeroBg();
  const logo = useLogo();
  const look = LOOKS[design];
  const onHome = pathname === homeHref;
  const showHero = design === "freight" && onHome;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // The film's dialog closes itself on Escape; the panel behind it stays open.
      if (guide.current?.open) return;
      // Focus inside the panel would fall to <body> when it hides: hand it back to the button.
      if (wrap.current?.contains(document.activeElement)) toggle.current?.focus();
      setOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // A new page closes the panel (derived during render, no effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const current = `${labels.designs[design].label}, ${labels.palettes[palette]}`;

  // Opened and started in the click itself, so browsers let the film play with sound.
  const watchGuide = () => {
    const d = guide.current;
    const v = film.current;
    if (!d || !v) return;
    if (!d.open) d.showModal();
    setWatching(true);
    v.currentTime = 0;
    void v.play().catch(() => {});
  };

  return (
    // Phones: the panel spans the screen under the header. From sm it hangs from the button.
    <div
      ref={wrap}
      className={cn("sm:relative", look.wrap)}
      onBlur={(e) => {
        if (e.relatedTarget && !wrap.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${labels.button}: ${current}`}
        // The design review page's guide opens the menu from its "Open the Theme menu" button.
        data-theme-button=""
        // Where the button shows only its swatch, a mouse hover still names it.
        title={labels.button}
        onClick={() => setOpen((v) => !v)}
        className={cn("inline-flex items-center gap-2 transition-colors duration-200 active:scale-[0.97]", look.trigger, look.focus)}
      >
        <span aria-hidden className={cn("cx-swatch-now block size-[18px] shrink-0 ring-1 ring-black/10", look.swatch)} />
        <span className={look.label}>{labels.button}</span>
        <CaretDown size={10} weight="bold" aria-hidden className={cn("transition-transform duration-200", look.caret, open && "rotate-180")} />
      </button>

      {/* Closed = hidden, so the panel is out of the tab order. */}
      <div
        id={panelId}
        hidden={!open}
        data-lenis-prevent
        className={cn(
          "cx-pop fixed inset-x-4 top-[calc(var(--cx-menu-top,4.5rem)+0.5rem)] z-10 max-h-[calc(100dvh-var(--cx-menu-top,4.5rem)-1.5rem)] overflow-y-auto overscroll-contain p-4 sm:absolute sm:inset-x-auto sm:right-0 sm:top-[calc(100%+0.6rem)] sm:w-[23rem]",
          look.panel,
        )}
      >
        <button
          type="button"
          onClick={watchGuide}
          className={cn(
            "flex w-full items-center gap-3 px-3 py-2.5 text-left transition-[background-color,box-shadow] duration-200 active:scale-[0.98]",
            look.option,
            look.focus,
          )}
        >
          <span aria-hidden className={cn("grid size-9 shrink-0 place-items-center rounded-full", look.play)}>
            <Play size={13} weight="fill" />
          </span>
          <span className="min-w-0 flex-1">
            <span className={cn("block", look.name)}>{labels.guide}</span>
            <span className={cn("block text-[0.8125rem] leading-snug", look.note)}>{labels.guideNote}</span>
          </span>
        </button>

        <Group title={labels.design} look={look}>
          <div className="grid grid-cols-2 gap-2">
            {DESIGNS.map((d) => {
              const on = d.id === design;
              return (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    if (!on) setDesign(d.id);
                  }}
                  className={cn(
                    "relative flex min-h-16 flex-col items-start justify-center gap-1 px-3.5 py-3 text-left transition-[background-color,box-shadow] duration-200 active:scale-[0.98]",
                    look.option,
                    look.focus,
                    on && look.on,
                  )}
                >
                  <span className={look.name}>{labels.designs[d.id].label}</span>
                  <span className={cn("text-[0.8125rem] leading-snug", look.note)}>{labels.designs[d.id].note}</span>
                  {on && <Check size={14} weight="bold" aria-hidden className={cn("absolute right-2.5 top-2.5", look.check)} />}
                </button>
              );
            })}
          </div>
        </Group>

        <Group title={labels.colour} look={look}>
          <div className="grid grid-cols-4 gap-2">
            {PALETTES.map((p) => {
              const on = p.id === palette;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setPalette(p.id)}
                  className={cn(
                    "flex min-w-0 flex-col items-center gap-2 px-1.5 pb-2 pt-2.5 transition-[background-color,box-shadow] duration-200 active:scale-[0.97]",
                    look.option,
                    look.focus,
                    on && look.on,
                  )}
                >
                  <span
                    aria-hidden
                    className={cn("block h-8 w-full max-w-12 ring-1 ring-black/10", look.tile)}
                    // Each theme's own colours, whichever theme is active.
                    style={{ background: `linear-gradient(135deg, ${p.swatch.surface} 55%, ${p.swatch.accent} 55%)` }}
                  />
                  <span className={cn("block max-w-full truncate text-[0.75rem] leading-tight", on ? look.tileOn : look.note)}>
                    {labels.palettes[p.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </Group>

        <Group title={labels.logo} look={look}>
          {/* Drawn only while the panel is open: eight logos would otherwise ride along in every page. */}
          {open && (
            <div className={cn("grid grid-cols-2 gap-2", design === "classic" && "[--logo-accent:var(--color-gold-ink)]")}>
              {(["current", ...LOGO_OPTION_IDS] as const).map((id) => {
                const on = id === logo;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setLogo(id)}
                    className={cn(
                      "flex min-w-0 flex-col items-start gap-2 px-3 pb-2 pt-3 text-left transition-[background-color,box-shadow] duration-200 active:scale-[0.98]",
                      look.option,
                      look.focus,
                      on && look.on,
                    )}
                  >
                    <span className="flex h-6 w-full items-center">
                      {id === "current" ? (
                        <span className="inline-flex items-center gap-1.5">
                          <LogoMark className="h-5 w-5" />
                          <span className={cn("text-[0.6875rem]", design === "freight" ? "fx-wide" : "font-medium uppercase tracking-[0.22em]")}>Coalliancex</span>
                        </span>
                      ) : (
                        <LogoArt id={id} style={{ height: Math.min(22, 136 / LOGO_ASPECT[id]), width: Math.min(22, 136 / LOGO_ASPECT[id]) * LOGO_ASPECT[id] }} />
                      )}
                    </span>
                    <span className={cn("block max-w-full truncate text-[0.6875rem] leading-tight", on ? look.tileOn : look.note)}>
                      {id === "current" ? labels.logoCurrent : `${id.toUpperCase()} · ${LOGO_OPTION_NAMES[id]}`}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </Group>

        {showHero && (
          <Group title={labels.hero} look={look}>
            <div className={cn("grid grid-cols-4 gap-1", look.segment)}>
              {HERO_IDS.map((id) => {
                const on = id === hero;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setHero(id)}
                    className={cn(
                      "inline-flex min-h-10 items-center justify-center rounded-[6px] px-2 text-[0.8125rem] font-medium transition-colors duration-200 active:scale-[0.97]",
                      look.focus,
                      on ? look.segmentOn : look.segmentOff,
                    )}
                  >
                    {labels.heroes[id]}
                  </button>
                );
              })}
            </div>
          </Group>
        )}

        {onHome && (
          <Group title={labels.background} look={look}>
            {/* Films on the first row, photos on the second. */}
            <div className="grid grid-cols-12 gap-1.5">
              {HERO_BG_IDS.map((id) => {
                const on = id === heroBg && (design === "classic" || hero === "video");
                const bg = HERO_BACKGROUNDS[id];
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setHeroBg(id);
                      if (design === "freight" && hero !== "video") setHero("video");
                    }}
                    className={cn(
                      "flex min-w-0 flex-col gap-1.5 p-1 pb-1.5 text-left transition-[background-color,box-shadow] duration-200 active:scale-[0.97]",
                      bg.kind === "video" ? "col-span-4" : "col-span-3",
                      look.option,
                      look.focus,
                      on && look.on,
                    )}
                  >
                    <span className={cn("relative block aspect-video w-full overflow-hidden bg-black/20", look.tile)}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- 320px thumbnails, already sized */}
                      <img src={bg.thumb} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                      {bg.kind === "video" && (
                        <span className="absolute bottom-1 left-1 inline-flex size-4 items-center justify-center rounded-full bg-black/55 text-white">
                          <Play size={8} weight="fill" aria-hidden />
                        </span>
                      )}
                    </span>
                    <span className={cn("block px-0.5 text-[0.6875rem] leading-tight", on ? look.tileOn : look.note)}>{labels.backgrounds[id]}</span>
                  </button>
                );
              })}
            </div>
          </Group>
        )}
      </div>

      {/* Outside the panel (a hidden parent would hide it), inside the wrap (so clicks in it keep the panel open). */}
      <dialog
        ref={guide}
        aria-labelledby={guideTitleId}
        onClose={() => {
          film.current?.pause();
          setWatching(false);
        }}
        // A click on the backdrop (the dialog itself, outside its content) closes the film.
        onClick={(e) => {
          if (e.target === e.currentTarget) guide.current?.close();
        }}
        data-lenis-prevent
        className={cn(
          "m-auto max-h-[calc(100dvh-2rem)] w-[min(64rem,calc(100vw-2rem))] max-w-none overflow-y-auto p-0 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)] backdrop:bg-black/65",
          look.dialog,
        )}
      >
        <div className="flex items-center justify-between gap-4 py-2 pl-4 pr-2 sm:pl-5">
          <h2 id={guideTitleId} className={look.title}>
            {labels.guide}
          </h2>
          <button
            type="button"
            onClick={() => guide.current?.close()}
            className={cn("grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-200", look.option, look.focus)}
          >
            <X size={18} weight="bold" aria-hidden />
            <span className="sr-only">{labels.guideClose}</span>
          </button>
        </div>
        <video
          ref={film}
          controls
          playsInline
          preload="none"
          // The poster is only asked for once the film is open, so no page pays for it.
          poster={watching ? "/media/review/guide-poster.webp" : undefined}
          className="block aspect-video w-full bg-black"
        >
          <source src="/media/review/guide.mp4" type="video/mp4" />
        </video>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-5">
          <p className={cn("text-[0.875rem] leading-snug", look.note)}>{labels.guideNote}</p>
          <a href={`${homeHref}/review`} className={cn("inline-flex min-h-11 items-center gap-1.5 rounded-[4px]", look.link, look.focus)}>
            {labels.guideReview}
            <ArrowRight size={14} weight="bold" aria-hidden />
          </a>
        </div>
      </dialog>
    </div>
  );
}

function Group({ title, look, children }: { title: string; look: Look; children: ReactNode }) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id} className={cn("mt-4 border-t pt-4 first:mt-0 first:border-t-0 first:pt-0", look.rule)}>
      <p id={id} className={cn("mb-2.5", look.heading)}>
        {title}
      </p>
      {children}
    </div>
  );
}
