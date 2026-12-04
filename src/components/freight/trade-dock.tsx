"use client";

import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotionSafe } from "./use-media";

export type TradeLine = {
  id: string;
  name: string;
  title: string;
  tags: string[];
  href: string;
  image: { src: string; width: number; height: number; cutout?: boolean };
};

/**
 * Trade lines as a loading dock. The stage pins and the lines roll past on a
 * brand-colour dock line as the reader scrolls, each with its cargo, its one-line
 * promise and three of its categories, and each opening its page. Vertical
 * scroll maps one to one onto the horizontal travel. With reduced motion the
 * row is an ordinary horizontal scroller with snap points.
 */
export function FxTradeDock({
  title,
  accent,
  intro,
  link,
  readMore,
  lines,
}: {
  title: string;
  accent: string[];
  intro: string;
  link: { label: string; href: string };
  readMore: string;
  lines: TradeLine[];
}) {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotionSafe();
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // A short hold at both ends, so the first line is read before the dock moves and the last one settles.
  const x = useTransform(scrollYProgress, (p) => (reduced ? 0 : -distance * Math.min(1, Math.max(0, (p - 0.08) / 0.84))));

  const accentSet = new Set(accent.map(clean));
  const pinned = !reduced;

  return (
    <section
      ref={ref}
      aria-labelledby="fx-trade-title"
      data-journey="land"
      className="relative bg-fx-paper"
      style={pinned ? { height: distance ? `calc(100svh + ${Math.round(distance * 1.15)}px)` : "300vh" } : undefined}
    >
      <div className={cn("flex flex-col overflow-hidden", pinned && "sticky top-0 h-[100svh] justify-center pt-[4.5rem]")}>
        {/* minmax(0,1fr): one shrinkable track on phones, so a long word can never widen the column past the screen. */}
        <div className="fx-container grid grid-cols-[minmax(0,1fr)] gap-5 pt-[clamp(1rem,4vh,3rem)] lg:grid-cols-12 lg:items-end lg:gap-10">
          {/* The heading measures its own column (inline-size container) and caps the type so its
              longest word fits: about 0.95em per wide uppercase letter. Matters for long Dutch and
              Polish words on phones; en and fr keep the full size. overflow-wrap is the last resort. */}
          <h2
            id="fx-trade-title"
            className="fx-wide min-w-0 text-[clamp(2rem,min(4vw,7vh),4rem)] text-fx-ink [container-type:inline-size] [overflow-wrap:anywhere] lg:col-span-7"
            style={{ "--fx-n": longestWord(title) } as CSSProperties}
          >
            <span className="block text-[min(1em,calc(100cqi/(var(--fx-n)*0.95)))] [text-wrap:balance]">
              {title.split(" ").map((w, i) => (
                <span key={i} className={accentSet.has(clean(w)) ? "text-fx-accent-ink" : undefined}>
                  {w}{" "}
                </span>
              ))}
            </span>
          </h2>
          <div className="min-w-0 lg:col-span-5 lg:pb-1">
            <p className="max-w-[30rem] text-[1rem] leading-relaxed text-fx-mute">{intro}</p>
            <Link href={link.href} className="fx-pill fx-pill-line mt-5 hidden text-fx-ink sm:inline-flex">
              {link.label}
              <ArrowUpRight size={14} weight="bold" aria-hidden />
            </Link>
          </div>
        </div>

        <div className={cn("relative mt-[clamp(1.5rem,5vh,3.5rem)] pb-[clamp(1.5rem,5vh,3.5rem)]", reduced && "overflow-x-auto [scroll-snap-type:x_mandatory]")}>
          <motion.ol
            ref={track}
            style={{ x }}
            className="relative flex w-max gap-[clamp(2.5rem,5vw,5.5rem)] px-[clamp(1rem,4vw,3.5rem)] [--w:min(76vw,24rem,38svh)] sm:[--w:min(60vw,26rem,40svh)] lg:[--w:min(30rem,44svh)]"
          >
            {/* The dock edge every cargo stands on. */}
            <span aria-hidden className="absolute inset-x-0 top-[calc(var(--w)*0.75)] h-[3px] bg-fx-brand" />
            {lines.map((line) => (
              <li key={line.id} className="relative w-[var(--w)] shrink-0 [scroll-snap-align:start]">
                <Link href={line.href} className="group/t block rounded-[6px]">
                  <span className="relative block aspect-[4/3]">
                    <span className="absolute inset-0 transition-transform duration-500 ease-[var(--ease-out)] group-hover/t:-translate-y-2 motion-reduce:transform-none">
                      <Image
                        src={line.image.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 30rem, 76vw"
                        className={cn("object-contain object-bottom", line.image.cutout ? "p-[6%] pb-[2%]" : "fx-multiply")}
                      />
                    </span>
                  </span>
                  <span className="block pt-6">
                    <span className="fx-wide block text-[clamp(1.4rem,2vw,2rem)] text-fx-ink">{line.name}</span>
                    <span className="mt-2 block text-[1.0625rem] font-medium text-fx-ink">{line.title}</span>
                    <span className="mt-2 block text-[0.875rem] leading-relaxed text-fx-mute">{line.tags.join(" · ")}</span>
                    <span className="fx-label mt-4 inline-flex items-center gap-2 text-[0.75rem] text-fx-brand">
                      {readMore}
                      <ArrowRight
                        size={14}
                        weight="bold"
                        aria-hidden
                        className="transition-transform duration-200 ease-[var(--ease-out)] group-hover/t:translate-x-1 motion-reduce:transform-none"
                      />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </motion.ol>
        </div>

      </div>
    </section>
  );
}

/** Letters in the title's longest word (sizes the heading so that word fits its column). */
function longestWord(title: string) {
  return Math.max(...title.split(" ").map((w) => [...w].length), 1);
}

function clean(word: string) {
  return word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}
