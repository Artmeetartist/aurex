import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { FxCard } from "./card";
import { longestWordLetters } from "./fit";
import { RevealGroup, RevealItem } from "./motion";

export type FxItem = { title: string; text?: string; icon?: ReactNode; href?: string; label?: string };

/** Above this many letters in its longest title word, a four-item grid stays two-up on wide screens too. */
const FOUR_UP_MAX = 18;

/**
 * Columns, and the items that start a row (they lose the hairline and indent
 * on their left), per layout. Four-up only from xl: at 1024px a quarter column
 * leaves a title about 180px, too narrow for nl LEVERANCIERSKWALIFICATIE.
 */
const LAYOUT = {
  2: { cols: "md:grid-cols-2", starts: "md:odd:border-l-0 md:odd:pl-0" },
  3: {
    cols: "md:grid-cols-2 lg:grid-cols-3",
    starts: "md:max-lg:odd:border-l-0 md:max-lg:odd:pl-0 lg:[&:nth-child(3n+1)]:border-l-0 lg:[&:nth-child(3n+1)]:pl-0",
  },
  4: {
    cols: "sm:grid-cols-2 xl:grid-cols-4",
    starts: "md:max-xl:odd:border-l-0 md:max-xl:odd:pl-0 xl:[&:nth-child(4n+1)]:border-l-0 xl:[&:nth-child(4n+1)]:pl-0",
  },
  "4-two-up": { cols: "sm:grid-cols-2", starts: "md:odd:border-l-0 md:odd:pl-0" },
} as const;

const CARD_COLS = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" } as const;

/**
 * A grid of titled items (principles, commitments, offers, approach points),
 * staggered into view.
 * - variant "ruled" (default): open columns divided by hairlines, an optional
 *   icon in the accent colour on top (the home's disciplines band).
 * - variant "cards": each item an FxCard (links when `href` is set; pass `cta`).
 * Phosphor icons at size 40, weight "light" match the home.
 *
 * Ruled titles fit their column in every language: each item measures its
 * own width and the titles share the size at which the longest title word
 * fits (down to the label size, then they hyphenate). columns={4} is two-up
 * until xl, and stays two-up when a title word is longer than 18 letters.
 */
export function FxItems({
  items,
  columns = 3,
  variant = "ruled",
  cta,
  titleAs: Title = "h3",
  className,
}: {
  items: FxItem[];
  columns?: 2 | 3 | 4;
  variant?: "ruled" | "cards";
  cta?: string;
  titleAs?: "h3" | "h4";
  className?: string;
}) {
  if (variant === "cards") {
    return (
      <RevealGroup as="ul" stagger={0.06} className={cn("grid gap-3", CARD_COLS[columns], className)}>
        {items.map((item) => (
          <RevealItem as="li" key={item.title} y={12} className="flex min-w-0">
            <FxCard as="div" href={item.href} label={item.label} title={item.title} text={item.text} cta={cta} titleAs={Title} className="w-full">
              {item.icon && <span className="order-first mb-6 text-fx-on-accent">{item.icon}</span>}
            </FxCard>
          </RevealItem>
        ))}
      </RevealGroup>
    );
  }
  const letters = Math.max(...items.map((i) => longestWordLetters(i.title)), 1);
  const layout = LAYOUT[columns === 4 && letters > FOUR_UP_MAX ? "4-two-up" : columns];
  return (
    <RevealGroup
      as="ul"
      stagger={0.08}
      className={cn("grid grid-cols-[minmax(0,1fr)] gap-y-10", layout.cols, className)}
    >
      {items.map((item) => (
        <RevealItem
          as="li"
          key={item.title}
          y={14}
          className={cn(
            "min-w-0 border-t border-fx-on-line pt-6 [container-type:inline-size] md:border-l md:border-t-0 md:px-7 md:pt-1 md:first:border-l-0 md:first:pl-0",
            layout.starts,
          )}
        >
          {item.icon && <span className="mb-6 block text-fx-on-accent">{item.icon}</span>}
          {item.label && <p className="fx-label mb-2 text-[0.6875rem] text-fx-on-mute">{item.label}</p>}
          <Title
            className="fx-label text-[length:max(0.8125rem,min(1.0625rem,calc(100cqi/(var(--fx-n)*0.88))))] text-fx-on hyphens-auto [overflow-wrap:break-word]"
            style={{ "--fx-n": letters } as CSSProperties}
          >
            {item.title}
          </Title>
          {item.text && (
            <p className="mt-3 max-w-[26rem] text-[1rem] leading-relaxed text-fx-on-mute hyphens-auto [hyphenate-limit-chars:16_8_6] [overflow-wrap:break-word]">
              {item.text}
            </p>
          )}
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
