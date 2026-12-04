import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { FxAccent } from "./accent";
import { longestWordEm } from "./fit";

/** The kit's title sizes (font-size values; any CSS length works too). */
export const FX_TITLE_SIZE = {
  /** Statement titles beside a column of text (Green intro and close). */
  xl: "clamp(2.25rem,min(5vw,8.5vh),4.75rem)",
  /** Section openers (FxHeading lg). */
  lg: "clamp(2rem,min(4.2vw,7.5vh),4rem)",
  /** Sub-sections and long titles (FxHeading md). */
  md: "clamp(1.6rem,min(3vw,5.5vh),2.75rem)",
  /** The closing call (FxCtaBand). */
  cta: "clamp(2rem,min(4.6vw,8vh),4.5rem)",
} as const;

export type FxTitleSize = keyof typeof FX_TITLE_SIZE;

/**
 * A wide uppercase title (accent words in the tone-aware accent) that always
 * fits its column: the title is an inline-size container and its text caps
 * its size at the width its widest word needs (`longestWordEm`), so a long
 * Polish or Dutch word ("PRZEKONANIEM.", "HANDELSPRAKTIJK") shrinks the title
 * on a phone or in a narrow column instead of breaking mid-word or widening
 * the page. Titles that fit keep `size` exactly. FxHeading and FxCtaBand use
 * it; use it directly for a title in a layout of your own.
 *
 * `size`: a kit size (xl | lg | md | cta) or any CSS length. `className` goes
 * on the heading element (the container: margins, a max-width in `ch`, sticky),
 * `innerClassName` on the text inside it. Give `id` for aria-labelledby.
 */
export function FxFitTitle({
  as: Tag = "h2",
  id,
  title,
  accent,
  size = "lg",
  className,
  innerClassName,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  title: string;
  accent?: string[];
  size?: FxTitleSize | (string & {});
  className?: string;
  innerClassName?: string;
}) {
  const fontSize = size in FX_TITLE_SIZE ? FX_TITLE_SIZE[size as FxTitleSize] : size;
  return (
    <Tag
      id={id}
      className={cn("fx-wide min-w-0 text-fx-on [container-type:inline-size]", className)}
      style={{ fontSize, "--fx-fit": longestWordEm(title) } as CSSProperties}
    >
      <span
        className={cn(
          "block text-[length:min(1em,calc(100cqi/var(--fx-fit)))] [overflow-wrap:break-word] [text-wrap:balance]",
          innerClassName,
        )}
      >
        <FxAccent text={title} accent={accent} />
      </span>
    </Tag>
  );
}
