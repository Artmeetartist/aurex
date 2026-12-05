"use client";

import { Palette, Play } from "@phosphor-icons/react/dist/ssr";
import { useRef, useState } from "react";
import { FxHeading, FxSection } from "@/components/freight/kit";

/**
 * The guide film for the client (public/media/review/guide.mp4): a narrated
 * walk through the real site's Theme menu, made by tools/theme-guide.
 * "Open the Theme menu" under it opens the real menu in the header, so he
 * can try it straight away.
 */

/** Opens the header's Theme menu: back to the top first, where the header always shows. */
function openThemeMenu() {
  window.scrollTo({ top: 0, behavior: "instant" });
  requestAnimationFrame(() => {
    const button = [...document.querySelectorAll<HTMLButtonElement>("header [data-theme-button]")].find((b) => b.offsetWidth > 0);
    if (button && button.getAttribute("aria-expanded") !== "true") button.click();
    button?.focus();
  });
}

/** The film, played in the page, full width of its parent. */
export function GuidePlayer() {
  const video = useRef<HTMLVideoElement>(null);
  // The large play button shows over the cover until the film first plays, under the cover's title.
  const [started, setStarted] = useState(false);

  const play = () => {
    const v = video.current;
    if (!v) return;
    void v.play().catch(() => {});
    v.focus({ preventScroll: true });
  };

  return (
    <div>
      <div className="relative">
        <video
          ref={video}
          // The player's own controls come in once it plays; before that the play button is the only control.
          controls={started}
          playsInline
          preload="metadata"
          poster="/media/review/guide-poster.webp"
          onPlay={() => setStarted(true)}
          className="block aspect-video w-full rounded-[14px] bg-fx-ink shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--fx-ink)_55%,transparent)] ring-1 ring-fx-line"
        >
          <source src="/media/review/guide.mp4" type="video/mp4" />
        </video>
        {!started && (
          <button
            type="button"
            onClick={play}
            aria-label="Play the guide"
            className="group/play absolute inset-0 flex items-end justify-center rounded-[14px] pb-[5%] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fx-brand sm:pb-[9%]"
          >
            <span className="inline-flex items-center gap-3 rounded-full bg-fx-brand p-1.5 text-white shadow-[0_20px_40px_-16px_rgb(0_0_0/0.6)] transition-transform duration-200 ease-out group-hover/play:scale-[1.03] group-active/play:scale-[0.97] sm:py-3 sm:pl-3 sm:pr-6">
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
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="text-[0.875rem] text-fx-mute">Under two minutes, with sound and captions.</p>
        <button type="button" onClick={openThemeMenu} title="The menu opens at the top of the page" className="fx-pill fx-pill-brand">
          <Palette size={15} weight="bold" aria-hidden />
          Open the Theme menu
        </button>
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
        intro="A short film on the real website: how to switch the design, the colour, the logo, the home page opening and its background. Then try them with the Theme menu."
      />
      {/* The guide page's width: the whole film fits on a laptop screen. */}
      <div className="mt-12 max-w-[68rem]">
        <GuidePlayer />
      </div>
    </FxSection>
  );
}
