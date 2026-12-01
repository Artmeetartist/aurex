"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { useRange } from "@/components/green/use-range";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { contactHref } from "@/lib/routes";
import { CONTAINER_EDGE, WIDE_STILL } from "./shared";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useRange(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="motion-reduce:!opacity-100">
      {children}
    </motion.span>
  );
}

/**
 * Editorial close: the port panorama in an inset frame (a bookend to the
 * hero), drifting sideways as it scrolls, with the statement lighting word by
 * word, the partnership call to action under it and the positioning note.
 */
export function ClosingStatement({ locale, content }: { locale: Locale; content: SiteContent }) {
  const green = content.home.green;
  const note = content.sustainability.note;

  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress: pass } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const drift = useTransform(pass, (v: number) => `${5 - v * 10}%`);

  const heading = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress: read } = useScroll({ target: heading, offset: ["start 0.9", "end 0.55"] });
  const words = green.statement.split(" ");

  return (
    <section className="relative bg-forest-950 pb-[clamp(4.5rem,8.5vw,7.5rem)] text-cream">
      <div className="px-2 md:px-3">
        <div
          ref={frame}
          style={{ "--edge": CONTAINER_EDGE } as CSSProperties}
          className="relative isolate overflow-hidden rounded-[28px] bg-forest-900 md:rounded-[36px]"
        >
          {/* The panorama is wider than the frame is tall on every screen, so its cover crop follows the height. */}
          <motion.div aria-hidden style={{ x: drift }} className="absolute inset-y-0 -inset-x-[8%] motion-reduce:!transform-none">
            <Image
              src={WIDE_STILL}
              alt=""
              fill
              sizes="(max-aspect-ratio: 12/5) 215vh, 116vw"
              className="object-cover object-[62%_45%]"
            />
          </motion.div>
          <div aria-hidden className="scrim-up absolute inset-0" />
          <div aria-hidden className="scrim-right absolute inset-0" />

          {/* Inset by the frame's own margin, so the copy sits on the page's container edge. */}
          <div className="relative flex min-h-[min(88svh,56rem)] flex-col justify-end px-[calc(var(--edge)_-_0.5rem)] pb-12 pt-32 md:px-[calc(var(--edge)_-_0.75rem)] md:pb-16">
            <h2 ref={heading} className="t-display-lg max-w-[24ch] text-cream [text-wrap:balance]">
              {words.map((w, i) => {
                const start = (i / words.length) * 0.85;
                return (
                  <span key={i}>
                    <Word progress={read} range={[start, start + 0.85 / words.length]}>
                      {w}
                    </Word>
                    {i < words.length - 1 ? " " : ""}
                  </span>
                );
              })}
            </h2>

            <Reveal className="mt-8 md:mt-10">
              <p className="t-lead max-w-[36rem] text-cream/90">{green.statementText}</p>
            </Reveal>
            <Reveal delay={0.12} className="mt-10">
              <ButtonLink href={contactHref(locale, "partnership")} size="lg">
                {green.statementCta}
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="container-x">
        <p className="t-small mt-10 max-w-[46rem] text-mist md:mt-12">{note}</p>
      </div>
    </section>
  );
}
