"use client";

import { motion, type MotionStyle } from "motion/react";
import Link from "next/link";
import { cn } from "@/lib/cn";

export type LinkItem = { label: string; href: string };
export type HeroCopyProps = { title: string; accent?: string[]; intro: string; primary: LinkItem; secondary: LinkItem };

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The hero's words, shared by every hero version: the wide headline rises line
 * by line out of its mask, then the intro and the two actions follow. `tone`
 * sets ink-on-paper ("light") or white-on-dark ("dark"); on dark the accent
 * word ("Motion.") takes the orange.
 */
export function HeroCopy({
  title,
  accent = [],
  intro,
  primary,
  secondary,
  tone,
  reduced,
  style,
  className,
}: HeroCopyProps & { tone: "light" | "dark"; reduced: boolean; style?: MotionStyle; className?: string }) {
  const dark = tone === "dark";
  // "Value in Motion." sets as two lines: "Value in" / "Motion."
  const words = title.split(" ");
  const lines = words.length > 2 ? [words.slice(0, -1).join(" "), words.at(-1) ?? ""] : [title];
  const accentSet = new Set(accent.map(clean));

  return (
    <motion.div style={style} className={className}>
      <h1 id="fx-hero-title" className={cn("fx-wide max-w-[10ch] text-[clamp(3rem,min(7.4vw,12vh),8rem)]", dark ? "text-white" : "text-[var(--fx-ink)]")}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.04em]">
            <motion.span
              data-reveal
              initial={reduced ? false : { y: "108%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.12 + i * 0.1 }}
              className={cn("block", dark && line.split(" ").some((w) => accentSet.has(clean(w))) && "text-[var(--fx-accent)]")}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h1>
      <motion.div
        data-reveal
        initial={reduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
      >
        <p className={cn("mt-6 max-w-[28rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed", dark ? "text-white/80" : "text-[var(--fx-mute)]")}>{intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={primary.href} className="fx-pill fx-pill-accent">
            {primary.label}
          </Link>
          <Link href={secondary.href} className={cn("fx-pill fx-pill-line", dark ? "text-white" : "text-[var(--fx-ink)]")}>
            {secondary.label}
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}

function clean(word: string) {
  return word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}
