import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "dark" | "light";

/**
 * Card surface on a tone step with a restrained hover: the fill shifts one
 * step. Renders a Link when `href` is set so the whole card is clickable.
 * No border, shadow, tilt or spotlight: emphasis comes from content.
 */
export function InteractiveCard({
  href,
  tone = "dark",
  className,
  children,
  ariaLabel,
}: {
  href?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const classes = cn(
    "group/card relative isolate block overflow-hidden rounded-xl transition-colors duration-300 ease-out",
    // Focus: a 2px ring that follows the radius (lime on dark, deep teal on paper).
    "focus-visible:outline-2 focus-visible:outline-offset-4",
    tone === "dark"
      ? "bg-ink-850 hover:bg-ink-800 focus-visible:outline-gold"
      : "bg-ivory-200 hover:bg-ivory-300 focus-visible:outline-gold-ink",
    href && "cursor-pointer",
    className,
  );

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }
  return <div className={classes}>{children}</div>;
}
