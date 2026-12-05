"use client";

import { ArrowUpRight, Check, CopySimple, EnvelopeSimple, MagnifyingGlassPlus, Play, X } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { LogoMark } from "@/components/brand/logo";
import { FxHeading, FxSection } from "@/components/freight/kit";
import type { HeroId } from "@/components/freight/hero-ids";
import type { Locale } from "@/i18n/config";
import { HERO_BACKGROUNDS } from "@/components/hero-bg/backgrounds";
import { cn } from "@/lib/cn";
import { REVIEW_RECIPIENT } from "@/lib/content-review/groups";
import type { DesignId } from "@/lib/design";
import { HERO_BG_IDS, type HeroBgId } from "@/lib/hero-bg";
import { PALETTES, type PaletteId } from "@/lib/palette";
import { setHeroBg } from "@/lib/use-hero-bg";
import { setPalette, usePalette } from "@/lib/use-palette";
import { CURRENT_LOGO, LOGO_OPTIONS, logoLabel, type LogoOption } from "./data";

/* ---------------------------------------------------------------------------
 * The reviewer's picks, kept in this browser only (localStorage): one choice
 * per group plus notes. A tiny external store, so the server render (nothing
 * picked) and the first client render match, and every card re-renders when
 * a pick changes.
 * ------------------------------------------------------------------------- */

type Picks = { logo?: string; design?: DesignId; colour?: PaletteId; hero?: HeroId; background?: HeroBgId; notes: string };

const KEY = "cx_review_picks";
const EMPTY: Picks = { notes: "" };
const listeners = new Set<() => void>();
let cache: Picks | null = null;

function readPicks(): Picks {
  if (cache) return cache;
  try {
    cache = { ...EMPTY, ...JSON.parse(window.localStorage.getItem(KEY) ?? "{}") };
  } catch {
    cache = EMPTY;
  }
  return cache as Picks;
}

function writePicks(next: Picks) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private mode or blocked storage: the picks still hold for this visit.
  }
  listeners.forEach((l) => l());
}

function usePicks() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    readPicks,
    () => EMPTY,
  );
}

const pick = (patch: Partial<Picks>) => writePicks({ ...readPicks(), ...patch });

/* ---------------------------------------------------------------------------
 * A choice card: a real radio button (keyboard: Tab into the group, arrows to
 * move) dressed as a card; the checked card carries a brand ring and a tick.
 * ------------------------------------------------------------------------- */

function Choice({
  name,
  value,
  checked,
  onPick,
  label,
  children,
  className,
}: {
  name: string;
  value: string;
  checked: boolean;
  onPick: () => void;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label
      className={cn(
        "group/choice relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[14px] bg-fx-paper ring-1 ring-fx-line transition-[box-shadow,translate] duration-200 ease-[var(--ease-out)]",
        "hover:-translate-y-0.5 hover:shadow-[0_24px_40px_-28px_color-mix(in_oklab,var(--fx-ink)_45%,transparent)] motion-reduce:hover:translate-y-0",
        "has-[:checked]:ring-2 has-[:checked]:ring-fx-brand has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-fx-brand",
        className,
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onPick} aria-label={label} className="sr-only" />
      {children}
      <span
        aria-hidden
        className={cn(
          "absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-fx-accent text-fx-ink shadow-sm transition-[opacity,scale] duration-200 ease-[var(--ease-out)]",
          checked ? "scale-100 opacity-100" : "scale-75 opacity-0",
        )}
      >
        <Check size={16} weight="bold" />
      </span>
    </label>
  );
}

function CardText({ title, text }: { title: string; text?: string }) {
  return (
    <span className="block px-5 pb-5 pt-4">
      <span className="fx-label block text-[0.8125rem] text-fx-ink">{title}</span>
      {text && <span className="mt-1.5 block text-[0.9375rem] leading-snug text-fx-mute">{text}</span>}
    </span>
  );
}

/* ---------------------------------------------------------------------------
 * The page body.
 * ------------------------------------------------------------------------- */

export type ReviewLabels = {
  designs: Record<DesignId, { label: string; note: string }>;
  palettes: Record<PaletteId, string>;
  heroes: Record<HeroId, string>;
  backgrounds: Record<HeroBgId, string>;
};

const HERO_NOTES: Record<HeroId, string> = {
  day: "A bright still scene: the stacker lifting Coalliancex containers",
  night: "The same scene after dark, on deep ink",
  motion: "A short film: the stacker at work across the yard",
  video: "A full-screen background: one of three films or four photos, picked in the Theme menu",
};

const BACKGROUND_NOTES: Record<HeroBgId, string> = {
  film: "The 3D film made for the site from aerial photographs",
  original: "The film the website first launched with",
  reel: "Free stock footage of sea, air and land, joined by the Coalliancex mark",
  "ship-sea": "A container ship at sea, the Coalliancex logo on its hull",
  "ship-deck": "A loaded container ship, the Coalliancex logo on its hull",
  harbour: "A harbour at dusk, with the Coalliancex mark drawn over it",
  cranes: "Port cranes at dawn, with the Coalliancex mark drawn over it",
};

export function DesignReview({ locale, labels }: { locale: Locale; labels: ReviewLabels }) {
  const picks = usePicks();
  const palette = usePalette();
  const [detail, setDetail] = useState<LogoOption | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (detail && !d.open) d.showModal();
    if (!detail && d.open) d.close();
  }, [detail]);

  const home = `/${locale}`;

  return (
    <>
      {/* 1. Logo */}
      <FxSection tone="soft" id="logo" labelledBy="logo-title">
        <FxHeading
          id="logo-title"
          title="Seven logo ideas"
          layout="split"
          intro="Each idea is shown on white and on dark, as app and browser icons, and in the four website colours. Open an idea to see every version, or keep the current logo."
        />
        <div role="radiogroup" aria-labelledby="logo-title" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LOGO_OPTIONS.map((o) => (
            <div key={o.id} className="relative">
              <Choice
                name="logo"
                value={o.id}
                checked={picks.logo === o.id}
                onPick={() => pick({ logo: o.id })}
                label={`${o.id.toUpperCase()}, ${o.name}: ${o.line}`}
              >
                <span className="relative block aspect-[2.72/1] border-b border-fx-line bg-white">
                  <Image src={`/media/review/logo-${o.id}.webp`} alt="" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-contain" />
                </span>
                <CardText title={`${o.id.toUpperCase()} · ${o.name}`} text={o.line} />
                {/* Room for the "every version" button, which sits outside the label. */}
                <span aria-hidden className="mt-auto block h-14" />
              </Choice>
              <button
                type="button"
                onClick={() => setDetail(o)}
                className="fx-label absolute bottom-5 left-5 inline-flex min-h-9 items-center gap-1.5 rounded-[6px] px-2 text-[0.6875rem] text-fx-brand ring-1 ring-fx-line transition-colors duration-200 hover:bg-fx-soft focus-visible:outline-2 focus-visible:outline-fx-brand"
              >
                <MagnifyingGlassPlus size={14} weight="bold" aria-hidden />
                Every version
                <span className="sr-only">of {o.name}</span>
              </button>
            </div>
          ))}
          <Choice
            name="logo"
            value={CURRENT_LOGO.id}
            checked={picks.logo === CURRENT_LOGO.id}
            onPick={() => pick({ logo: CURRENT_LOGO.id })}
            label={`${CURRENT_LOGO.name}: ${CURRENT_LOGO.line}`}
          >
            <span className="flex aspect-[2.72/1] items-center justify-center gap-3 border-b border-fx-line bg-white text-fx-ink">
              <LogoMark className="h-10 w-10" />
              <span className="fx-wide text-[1.35rem] tracking-[0.02em]">Coalliancex</span>
            </span>
            <CardText title={CURRENT_LOGO.name} text={CURRENT_LOGO.line} />
          </Choice>
        </div>
      </FxSection>

      {/* 2. Website design */}
      <FxSection tone="paper" id="design" labelledBy="design-title">
        <FxHeading
          id="design-title"
          title="Two website designs"
          layout="split"
          intro="Freight is the new design; Classic is the first Coalliancex website. Open each one and look around before you choose. Your browser's back button brings you here."
        />
        <div role="radiogroup" aria-labelledby="design-title" className="mt-12 grid gap-6 md:grid-cols-2">
          {(["freight", "classic"] as const).map((id) => (
            <div key={id} className="flex flex-col gap-3">
              <Choice name="design" value={id} checked={picks.design === id} onPick={() => pick({ design: id })} label={`${labels.designs[id].label}: ${labels.designs[id].note}`}>
                <span className="relative block aspect-video border-b border-fx-line bg-fx-soft">
                  <Image src={`/media/review/design-${id}.webp`} alt="" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover object-top" />
                </span>
                <CardText title={labels.designs[id].label} text={labels.designs[id].note} />
              </Choice>
              <OpenLink href={`${home}?design=${id}&hero=day`}>Open {labels.designs[id].label}</OpenLink>
            </div>
          ))}
        </div>
      </FxSection>

      {/* 3. Colour theme: choosing one repaints this page at once. */}
      <FxSection tone="soft" id="colour" labelledBy="colour-title">
        <FxHeading
          id="colour-title"
          title="Four colour themes"
          layout="split"
          intro="Choosing a colour repaints this page straight away, so you can judge it here. The photographs keep their real colours in every theme."
        />
        <div role="radiogroup" aria-labelledby="colour-title" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PALETTES.map((p) => (
            <Choice
              key={p.id}
              name="colour"
              value={p.id}
              checked={picks.colour === p.id}
              onPick={() => {
                pick({ colour: p.id });
                setPalette(p.id);
              }}
              label={`${labels.palettes[p.id]}: ${p.note}`}
            >
              <span aria-hidden className="relative flex aspect-[16/9] items-end gap-2 p-5" style={{ background: p.swatch.surface }}>
                <span className="size-10 rounded-full ring-2 ring-white/30" style={{ background: p.swatch.accent }} />
                <span className="fx-wide text-[1.1rem] text-white">{labels.palettes[p.id]}</span>
              </span>
              <CardText title={labels.palettes[p.id] + (palette === p.id ? " · on this page now" : "")} text={p.note} />
            </Choice>
          ))}
        </div>
      </FxSection>

      {/* 4. Home page opening */}
      <FxSection tone="paper" id="opening" labelledBy="opening-title">
        <FxHeading
          id="opening-title"
          title="Four home page openings"
          layout="split"
          intro="The opening is the first screen of the Freight home page. Open each one on the real site to see it move."
        />
        <div role="radiogroup" aria-labelledby="opening-title" className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {(["day", "night", "motion", "video"] as const).map((id) => (
            <div key={id} className="flex flex-col gap-3">
              <Choice name="opening" value={id} checked={picks.hero === id} onPick={() => pick({ hero: id })} label={`${labels.heroes[id]}: ${HERO_NOTES[id]}`}>
                <span className="relative block aspect-video border-b border-fx-line bg-fx-soft">
                  <Image src={`/media/review/hero-${id}.webp`} alt="" fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover object-top" />
                </span>
                <CardText title={labels.heroes[id]} text={HERO_NOTES[id]} />
              </Choice>
              <OpenLink href={`${home}?design=freight&hero=${id}`}>Open the {labels.heroes[id]} opening</OpenLink>
            </div>
          ))}
        </div>
      </FxSection>

      {/* 5. Hero background: choosing one also sets it on the real site. */}
      <FxSection tone="soft" id="background" labelledBy="background-title">
        <FxHeading
          id="background-title"
          title="Seven hero backgrounds"
          layout="split"
          intro="The background behind the home page's first screen: three films and four photos. Choosing one here also sets it on the site, so the home page link shows it full size."
        />
        <div role="radiogroup" aria-labelledby="background-title" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_BG_IDS.map((id) => {
            const bg = HERO_BACKGROUNDS[id];
            return (
              <Choice
                key={id}
                name="background"
                value={id}
                checked={picks.background === id}
                onPick={() => {
                  pick({ background: id });
                  setHeroBg(id);
                }}
                label={`${labels.backgrounds[id]}: ${BACKGROUND_NOTES[id]}`}
              >
                <span className="relative block aspect-video border-b border-fx-line bg-fx-soft">
                  <Image src={bg.thumb} alt="" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                  {bg.kind === "video" && (
                    <span aria-hidden className="absolute bottom-3 left-3 grid size-8 place-items-center rounded-full bg-fx-ink/70 text-white">
                      <Play size={13} weight="fill" />
                    </span>
                  )}
                </span>
                <CardText title={`${labels.backgrounds[id]} · ${bg.kind === "video" ? "Film" : "Photo"}`} text={BACKGROUND_NOTES[id]} />
              </Choice>
            );
          })}
        </div>
        <div className="mt-8">
          <OpenLink href={`${home}?design=freight&hero=video`}>Open the home page with your background</OpenLink>
        </div>
      </FxSection>

      {/* 6. The picks, ready to send. */}
      <FxSection tone="brand" id="picks" labelledBy="picks-title">
        <Summary picks={picks} labels={labels} />
      </FxSection>

      <dialog
        ref={dialog}
        onClose={() => setDetail(null)}
        aria-labelledby="logo-detail-title"
        className="m-auto max-h-[calc(100dvh-2rem)] w-[min(72rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-[16px] bg-fx-paper p-0 text-fx-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.5)] backdrop:bg-fx-ink-2/60"
      >
        {detail && (
          <div className="relative grid max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]" data-lenis-prevent>
            {/* First in the dialog, so the focus it receives on opening never scrolls the board out of view. */}
            <button
              type="button"
              onClick={() => setDetail(null)}
              className="absolute right-3 top-3 z-[1] grid size-11 place-items-center rounded-full bg-fx-paper ring-1 ring-fx-line transition-colors duration-200 hover:bg-fx-soft focus-visible:outline-2 focus-visible:outline-fx-brand"
            >
              <X size={18} weight="bold" aria-hidden />
              <span className="sr-only">Close</span>
            </button>
            <div className="relative aspect-[1.2/1] bg-[#eef2f0]">
              <Image src={`/media/review/logo-${detail.id}-board.webp`} alt={`Logo ${detail.id.toUpperCase()}, ${detail.name}: on white, on dark, as app and browser icons, and in the Original, Teal, Cobalt and Navy themes`} fill sizes="(min-width: 1024px) 45rem, 100vw" className="object-contain" />
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <h2 id="logo-detail-title" className="fx-wide pr-12 text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.05]">
                {detail.id.toUpperCase()} · {detail.name}
              </h2>
              <p className="mt-2 text-[0.9375rem] text-fx-mute">{detail.kind}</p>
              <p className="mt-6 text-[1rem] leading-relaxed">{detail.idea}</p>
              <h3 className="fx-label mt-6 text-[0.75rem] text-fx-brand">Strengths</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-snug marker:text-fx-accent">
                {detail.strengths.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <h3 className="fx-label mt-5 text-[0.75rem] text-fx-brand">Keep in mind</h3>
              <p className="mt-2 text-[0.9375rem] leading-snug">{detail.mind}</p>
              <button
                type="button"
                onClick={() => {
                  pick({ logo: detail.id });
                  setDetail(null);
                }}
                className="fx-pill fx-pill-brand mt-8 self-start"
              >
                {picks.logo === detail.id ? "Picked" : `Pick ${detail.id.toUpperCase()}`}
                <Check size={14} weight="bold" aria-hidden />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

function OpenLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="fx-label inline-flex min-h-11 items-center gap-1.5 self-start text-[0.75rem] text-fx-brand underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-fx-brand"
    >
      {children}
      <ArrowUpRight size={13} weight="bold" aria-hidden />
    </a>
  );
}

function Summary({ picks, labels }: { picks: Picks; labels: ReviewLabels }) {
  const [status, setStatus] = useState("");
  const [manual, setManual] = useState(false);
  const manualRef = useRef<HTMLTextAreaElement>(null);
  const rows: [string, string | undefined, string][] = [
    ["Logo", logoLabel(picks.logo), "#logo"],
    ["Website design", picks.design && labels.designs[picks.design].label, "#design"],
    ["Colour theme", picks.colour && labels.palettes[picks.colour], "#colour"],
    ["Home page opening", picks.hero && labels.heroes[picks.hero], "#opening"],
    ["Hero background", picks.background && labels.backgrounds[picks.background], "#background"],
  ];
  const text = [
    "Coalliancex design picks",
    ...rows.map(([k, v]) => `${k}: ${v ?? "not chosen yet"}`),
    ...(picks.notes.trim() ? ["", "Notes:", picks.notes.trim()] : []),
  ].join("\n");

  // Opens the visitor's own mail app with the picks written in, addressed to us.
  const mailto = `mailto:${REVIEW_RECIPIENT}?subject=${encodeURIComponent("Coalliancex design picks")}&body=${encodeURIComponent(text)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setManual(false);
      setStatus("Copied. Paste it into your message to us.");
    } catch {
      // Clipboard blocked (an old browser, an embedded view): show the text, selected, to copy by hand.
      setManual(true);
      setStatus("This browser blocked copying. The text is selected below: press Ctrl+C (⌘C on a Mac).");
      window.setTimeout(() => manualRef.current?.select(), 0);
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <h2 id="picks-title" className="fx-wide text-[clamp(1.9rem,min(3.4vw,6vh),3.25rem)] leading-[0.98] text-fx-on">
          Your picks
        </h2>
        <p className="mt-5 max-w-[30rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-on-mute">
          Your choices are saved in this browser. Email them to us, or copy them into a message, and we will take the website forward in that
          direction.
        </p>
      </div>
      <div className="lg:col-span-7">
        <dl className="divide-y divide-fx-on-line border-y border-fx-on-line">
          {rows.map(([k, v, href]) => (
            <div key={k} className="flex min-h-14 items-center justify-between gap-6 py-3">
              <dt className="fx-label text-[0.75rem] text-fx-on-mute">{k}</dt>
              <dd className="text-right text-[1rem] text-fx-on">
                {v ?? (
                  <a href={href} className="text-fx-on-mute underline underline-offset-4 hover:text-fx-on">
                    Not chosen yet
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <label htmlFor="review-notes" className="fx-label mt-8 block text-[0.75rem] text-fx-on-mute">
          Notes (optional)
        </label>
        <textarea
          id="review-notes"
          rows={4}
          value={picks.notes}
          onChange={(e) => pick({ notes: e.target.value })}
          placeholder="Anything you like or dislike in the other options"
          className="mt-3 block w-full resize-y rounded-[10px] bg-white/8 p-4 text-[1rem] leading-relaxed text-fx-on ring-1 ring-fx-on-line placeholder:text-fx-on-mute focus-visible:outline-2 focus-visible:outline-fx-accent"
        />
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a href={mailto} className="fx-pill fx-pill-accent">
            <EnvelopeSimple size={15} weight="bold" aria-hidden />
            Email my picks
          </a>
          <button type="button" onClick={copy} className="fx-pill fx-pill-line text-fx-on">
            <CopySimple size={15} weight="bold" aria-hidden />
            Copy my picks
          </button>
          <p role="status" aria-live="polite" className="text-[0.9375rem] text-fx-on-mute">
            {status}
          </p>
        </div>
        {manual && (
          <textarea
            ref={manualRef}
            readOnly
            aria-label="Your picks, to copy"
            value={text}
            rows={text.split("\n").length}
            className="mt-4 block w-full resize-none rounded-[10px] bg-white p-4 font-[inherit] text-[0.9375rem] leading-relaxed text-fx-ink focus-visible:outline-2 focus-visible:outline-fx-accent"
          />
        )}
      </div>
    </div>
  );
}
