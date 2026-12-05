import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { LOGO_ASPECT, LOGO_OPTION_IDS, LogoArt, type LogoOptionId } from "./logo-options";

/**
 * Text-only options (C, E) carry their whole weight in the lettering: a little
 * smaller than the symbol-and-wordmark options so they sit at the same weight.
 */
const SCALE: Partial<Record<LogoOptionId, number>> = { c: 0.72, e: 0.76 };

/**
 * The site logo with the logo switch: the design's current logo (`current`)
 * and the seven options, all in the page, of which `<html data-logo>` shows one
 * (src/lib/logo-choice.ts, CSS .cx-logo in globals.css). Options are sized to
 * `height`, or narrower where `maxWidth` would be passed, so a long wordmark
 * never pushes the header apart. Use inside the logo link; it carries the name.
 */
export function BrandLogo({
  current,
  currentClassName,
  height,
  maxWidth,
}: {
  current: ReactNode;
  /** Layout for the current logo's own parts (mark and wordmark), e.g. its gap. */
  currentClassName?: string;
  height: number;
  maxWidth: number;
}) {
  return (
    <>
      <span className={cn("cx-logo items-center", currentClassName)} data-logo-id="current">
        {current}
      </span>
      {LOGO_OPTION_IDS.map((id) => {
        const h = Math.min(height * (SCALE[id] ?? 1), maxWidth / LOGO_ASPECT[id]);
        return (
          <span key={id} className="cx-logo items-center" data-logo-id={id}>
            <LogoArt id={id} style={{ height: h, width: h * LOGO_ASPECT[id] }} />
          </span>
        );
      })}
    </>
  );
}
