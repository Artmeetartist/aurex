import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type FxButtonVariant = "brand" | "accent" | "line";

/**
 * The one button shape (6px radius, wide uppercase label), as a link.
 * - brand: the theme's band colour, white text. For paper and soft tones.
 * - accent: the accent, ink text. The primary action on dark tones (and the
 *   strongest call on light ones; one per view).
 * - line: a 1px outline in the current text colour; works on every tone.
 * On a brand band never use "brand" (it would vanish): use accent or line.
 * `arrow`: "right" (go on), "up-right" (opens another page section or page,
 * as used across the home) or false.
 * Below sm a label too long for the screen ("Dien een partnerschapsaanvraag
 * in") wraps onto two lines inside the button instead of widening the page.
 */
export function FxButton({
  href,
  variant = "brand",
  arrow = false,
  external = false,
  className,
  children,
}: {
  href: string;
  variant?: FxButtonVariant;
  arrow?: "right" | "up-right" | false;
  /** Opens in a new tab (links to other sites). */
  external?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const Icon = arrow === "right" ? ArrowRight : arrow === "up-right" ? ArrowUpRight : null;
  const classes = cn("fx-pill", `fx-pill-${variant}`, "max-w-full whitespace-normal py-2.5 sm:whitespace-nowrap sm:py-0", className);
  const inner = (
    <>
      {children}
      {Icon && <Icon size={14} weight="bold" aria-hidden className="shrink-0" />}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

/** A row of buttons with the system's gap. */
export function FxActions({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex flex-wrap gap-3", className)}>{children}</div>;
}
