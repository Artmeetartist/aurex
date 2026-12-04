import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type FxTone = "paper" | "soft" | "brand" | "ink" | "sea";

const DARK: FxTone[] = ["brand", "ink", "sea"];

/** True for the tones that carry white text (brand, ink, sea). */
export const isDarkTone = (tone: FxTone) => DARK.includes(tone);

/**
 * A page section on one of the five tones, with the system's vertical rhythm
 * and the container. Tones: paper (white), soft (the pale tint), brand (the
 * theme's band), ink (deepest ink), sea (deep water). Dark tones set white
 * text and flip the tone-aware colours (text-fx-on, text-fx-on-mute,
 * text-fx-on-accent, border-fx-on-line) for everything inside.
 *
 * `green` scopes the section to Coalliancex Green (forest and lime in every
 * theme). `spacing`: "default" (72 to 120px), "tight" (48 to 80px) or "none".
 * Pass `labelledBy` with the id of the section's heading.
 */
export function FxSection({
  tone = "paper",
  spacing = "default",
  green = false,
  container = true,
  id,
  labelledBy,
  label,
  className,
  innerClassName,
  children,
}: {
  tone?: FxTone;
  spacing?: "default" | "tight" | "none";
  green?: boolean;
  /** Wrap the children in .fx-container (default). */
  container?: boolean;
  id?: string;
  labelledBy?: string;
  /** Accessible name when the section has no visible heading. */
  label?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      className={cn(
        "relative scroll-mt-[4.5rem]",
        `fx-tone-${tone}`,
        isDarkTone(tone) && "fx-dark",
        green && "fx-green",
        spacing === "default" && "fx-section",
        spacing === "tight" && "fx-section-tight",
        className,
      )}
    >
      {container ? <div className={cn("fx-container", innerClassName)}>{children}</div> : children}
    </section>
  );
}
