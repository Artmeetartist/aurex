"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { FxHeading, FxSection, Reveal } from "@/components/freight/kit";
import type { SiteContent } from "@/content/types";
import { cn } from "@/lib/cn";
import { CARGO } from "./cargo";

type Showcase = NonNullable<SiteContent["trades"]["larp"]["showcase"]>;
type DetailKey = Showcase["details"][number]["key"];

/** Close-ups of the set, and where each sits on the cut-out (percent of its 1280 × 1120 frame). */
const DETAILS: Record<DetailKey, { src: string; x: number; y: number }> = {
  collar: { src: "/media/larp/detail-collar.webp", x: 19.5, y: 31 },
  weave: { src: "/media/larp/detail-weave.webp", x: 50, y: 47 },
  buckles: { src: "/media/larp/detail-buckles.webp", x: 80.5, y: 33 },
  coif: { src: "/media/larp/detail-coif.webp", x: 31, y: 76 },
  mantle: { src: "/media/larp/detail-mantle.webp", x: 74, y: 83 },
};

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * In focus, for LARP & Historical Goods: the mail-armour set on a white stage
 * standing on the accent beam, with a marker on each detail; the markers and
 * the thumbnail rail choose the close-up shown beside it (after the live
 * showcase, recoloured to the theme and without its scroll tilt: inner pages
 * stay calm). On the soft tone.
 */
export function MailShowcase({ showcase, id = "in-focus" }: { showcase: Showcase; id?: string }) {
  const [active, setActive] = useState<DetailKey>(showcase.details[0]?.key ?? "weave");
  const current = showcase.details.find((d) => d.key === active) ?? showcase.details[0];
  const set = CARGO.larp;

  return (
    <FxSection tone="soft" id={id} labelledBy={`${id}-title`}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <figure className="overflow-hidden rounded-[14px] bg-fx-paper">
            <div className="relative mx-auto w-[90%] pt-[5%]">
              <div className="relative" style={{ aspectRatio: `${set.width} / ${set.height}` }}>
                {/* The figcaption below describes the set, so the picture itself stays silent (no double reading). */}
                <Image src={set.src} alt="" fill sizes="(min-width: 1024px) 52vw, 92vw" className="object-contain" />
                {showcase.details.map((d, i) => {
                  const pos = DETAILS[d.key];
                  const on = d.key === active;
                  return (
                    <button
                      key={d.key}
                      type="button"
                      onClick={() => setActive(d.key)}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(d.key)}
                      aria-pressed={on}
                      aria-controls={`${id}-detail`}
                      aria-label={d.title}
                      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                      className="group/spot absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
                    >
                      <span
                        aria-hidden
                        className="absolute inset-2 rounded-full bg-fx-accent/45 motion-safe:animate-[cx-pulse-ring_2.8s_ease-out_infinite]"
                        style={{ animationDelay: `${i * 0.35}s` }}
                      />
                      <span
                        aria-hidden
                        className={cn(
                          "relative block h-4 w-4 rounded-full ring-2 ring-fx-ink transition-[background-color,scale] duration-300 ease-[var(--ease-out)]",
                          on ? "scale-125 bg-fx-accent" : "bg-fx-paper group-hover/spot:bg-fx-accent",
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
            {/* The beam the set stands on: the trade rack's accent. */}
            <span aria-hidden className="block h-3.5 bg-fx-accent shadow-[inset_0_-4px_0_color-mix(in_oklab,var(--fx-ink)_22%,transparent)]" />
            <figcaption className="px-6 pb-6 pt-5 text-[0.875rem] leading-relaxed text-fx-mute md:px-8">{showcase.setCaption}</figcaption>
          </figure>
        </Reveal>

        <div className="flex min-w-0 flex-col lg:col-span-5 lg:pl-4">
          <FxHeading id={`${id}-title`} title={showcase.title} accent={showcase.accent} intro={showcase.text} size="md" />

          <div
            id={`${id}-detail`}
            aria-live="polite"
            className="mt-10 grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-5 md:grid-cols-[8.5rem_minmax(0,1fr)] md:gap-6"
          >
            <div className="relative aspect-square overflow-hidden rounded-[10px] bg-fx-paper">
              <motion.div
                key={current.key}
                data-reveal
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="absolute inset-0"
              >
                <Image src={DETAILS[current.key].src} alt="" fill sizes="136px" className="object-cover" />
              </motion.div>
            </div>
            <motion.div
              key={current.key}
              data-reveal
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <h3 className="fx-title text-[1.25rem] text-fx-ink">{current.title}</h3>
              <p className="mt-2 text-[1rem] leading-relaxed text-fx-mute">{current.text}</p>
            </motion.div>
          </div>

          <ul className="mt-10 grid grid-cols-5 gap-2.5 lg:mt-auto lg:pt-10">
            {showcase.details.map((d) => {
              const on = d.key === active;
              return (
                <li key={d.key}>
                  <button
                    type="button"
                    onClick={() => setActive(d.key)}
                    aria-pressed={on}
                    aria-controls={`${id}-detail`}
                    className="group/thumb relative block aspect-square w-full overflow-hidden rounded-[6px] bg-fx-paper"
                  >
                    <Image
                      src={DETAILS[d.key].src}
                      alt=""
                      fill
                      sizes="96px"
                      className={cn(
                        "object-cover transition-[opacity,scale] duration-500 ease-[var(--ease-out)] group-hover/thumb:scale-105 motion-reduce:transition-none",
                        on ? "opacity-100" : "opacity-60",
                      )}
                    />
                    <span
                      aria-hidden
                      className={cn("absolute inset-x-0 bottom-0 h-1 bg-fx-accent transition-opacity duration-300", on ? "opacity-100" : "opacity-0")}
                    />
                    <span className="sr-only">{d.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </FxSection>
  );
}
