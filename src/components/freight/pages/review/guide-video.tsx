"use client";

import { ArrowDown, Palette, Play } from "@phosphor-icons/react/dist/ssr";
import { useRef, useState } from "react";
import { FxHeading, FxSection } from "@/components/freight/kit";
import { cn } from "@/lib/cn";

/**
 * The guide film for the client (public/media/review/guide.mp4): a narrated
 * walk through the real site's Theme menu, made by tools/theme-guide. Its
 * chapters sit beside it: each one plays from its start, and the ones that
 * match a group on the design review page also link down to it. "Open the
 * Theme menu" opens the real menu in the header, so he can try it straight away.
 */
const CHAPTERS: { t: number; title: string; note: string; group?: string }[] = [
  { t: 0, title: "Welcome", note: "What the guide covers" },
  { t: 9.6, title: "The Theme button", note: "Where every option lives" },
  { t: 24.5, title: "Design", note: "Freight or Classic", group: "design" },
  { t: 37.4, title: "Colour", note: "Original, Teal, Cobalt or Navy", group: "colour" },
  { t: 51.3, title: "Logo", note: "The current logo and seven ideas", group: "logo" },
  { t: 60.3, title: "Home page", note: "Day, Night, Motion or Video", group: "opening" },
  { t: 69.6, title: "Hero background", note: "Three films and four photos", group: "background" },
  { t: 86.1, title: "Every page", note: "Your choices go with you" },
  { t: 90.0, title: "Your picks", note: "Choose, then send them to us", group: "picks" },
];

/** Opens the header's Theme menu: back to the top first, where the header always shows. */
function openThemeMenu() {
  window.scrollTo({ top: 0, behavior: "instant" });
  requestAnimationFrame(() => {
    const button = [...document.querySelectorAll<HTMLButtonElement>("header [data-theme-button]")].find((b) => b.offsetWidth > 0);
    if (button && button.getAttribute("aria-expanded") !== "true") button.click();
    button?.focus();
  });
}

/**
 * The film and its chapters. `reviewHref` is where the chapters' groups are:
 * "" on the design review page itself (same-page links), the review page's
 * address elsewhere (the guide page).
 */
export function GuidePlayer({ reviewHref = "" }: { reviewHref?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [now, setNow] = useState(-1);
  // The large play button shows over the cover until the film first plays, under the cover's title.
  const [started, setStarted] = useState(false);
  const active = now < 0 ? -1 : CHAPTERS.findLastIndex((c) => now >= c.t - 0.05);

  const play = (t?: number) => {
    const v = video.current;
    if (!v) return;
    if (t !== undefined) v.currentTime = t;
    void v.play().catch(() => {});
    v.focus({ preventScroll: true });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-8">
        <div className="relative">
          <video
            ref={video}
            // The player's own controls come in once it plays; before that the play button is the only control.
            controls={started}
            playsInline
            preload="metadata"
            poster="/media/review/guide-poster.webp"
            onPlay={() => setStarted(true)}
            onTimeUpdate={(e) => setNow(e.currentTarget.currentTime)}
            className="block aspect-video w-full rounded-[14px] bg-fx-ink shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--fx-ink)_55%,transparent)] ring-1 ring-fx-line"
          >
            <source src="/media/review/guide.mp4" type="video/mp4" />
          </video>
          {!started && (
            <button
              type="button"
              onClick={() => play()}
              aria-label="Play the guide"
              className="group/play absolute inset-0 flex items-end justify-center rounded-[14px] pb-[5%] sm:pb-[9%] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fx-brand"
            >
              <span className="inline-flex items-center gap-3 rounded-full bg-fx-brand p-1.5 text-white sm:py-3 sm:pl-3 sm:pr-6 shadow-[0_20px_40px_-16px_rgb(0_0_0/0.6)] transition-transform duration-200 ease-out group-hover/play:scale-[1.03] group-active/play:scale-[0.97]">
                <span aria-hidden className="grid size-10 place-items-center rounded-full bg-white text-fx-brand sm:size-12">
                  <Play size={20} weight="fill" />
                </span>
                {/* Phones: the round button alone, so the cover's title stays clear. */}
                <span aria-hidden className="fx-label hidden text-[0.8125rem] sm:inline">
                  Play the guide
                </span>
              </span>
            </button>
          )}
        </div>
        <p className="mt-3 text-[0.875rem] text-fx-mute">Under two minutes, with sound and captions.</p>
      </div>
      <div className="lg:col-span-4">
        <ol className="divide-y divide-fx-line border-y border-fx-line">
          {CHAPTERS.map((c, i) => (
            <li key={c.title} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => play(c.t)}
                aria-current={i === active ? "step" : undefined}
                className={cn(
                  "group/ch flex min-h-14 flex-1 items-center gap-3 rounded-[8px] px-2 py-2 text-left transition-colors duration-200 hover:bg-fx-paper focus-visible:outline-2 focus-visible:outline-fx-brand",
                  i === active && "bg-fx-paper",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full ring-1 transition-colors duration-200",
                    i === active ? "bg-fx-brand text-white ring-fx-brand" : "text-fx-ink ring-fx-line group-hover/ch:bg-fx-soft",
                  )}
                >
                  <Play size={11} weight="fill" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="fx-label block text-[0.75rem] text-fx-ink">{c.title}</span>
                  <span className="block text-[0.875rem] leading-snug text-fx-mute">{c.note}</span>
                </span>
              </button>
              {c.group && (
                <a
                  href={`${reviewHref}#${c.group}`}
                  aria-label={`Go to the ${c.title} choices`}
                  title="Go to the choices"
                  className="grid size-11 shrink-0 place-items-center rounded-[8px] text-fx-brand transition-colors duration-200 hover:bg-fx-paper focus-visible:outline-2 focus-visible:outline-fx-brand"
                >
                  <ArrowDown size={16} weight="bold" aria-hidden className={cn(reviewHref && "-rotate-90")} />
                </a>
              )}
            </li>
          ))}
        </ol>
        <button type="button" onClick={openThemeMenu} className="fx-pill fx-pill-brand mt-6">
          <Palette size={15} weight="bold" aria-hidden />
          Open the Theme menu
        </button>
        <p className="mt-3 text-[0.875rem] leading-snug text-fx-mute">The menu opens at the top of this page.</p>
      </div>
    </div>
  );
}

/** The guide as a section of the design review page. */
export function GuideVideo() {
  return (
    <FxSection tone="soft" id="guide" labelledBy="guide-title">
      <FxHeading
        id="guide-title"
        title="Watch the guide first"
        layout="split"
        intro="A short film on the real website: how to switch the design, the colour, the logo, the home page opening and its background. Each chapter plays on its own, and links down to its group on this page."
      />
      <div className="mt-12">
        <GuidePlayer />
      </div>
    </FxSection>
  );
}
