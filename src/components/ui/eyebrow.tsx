import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Plain text label, kept for existing callers. It is never a kicker above a
 * heading and shows no number: `index` is accepted for compatibility only.
 * `tone="dark"` is for paper surfaces.
 */
export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  index?: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p className={cn("t-small font-medium", tone === "light" ? "text-ivory/85" : "text-ink/85", className)}>{children}</p>
  );
}

/** Small status note (e.g. "Strategic focus"): a dot and a label, no pill. */
export function StatusTag({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[0.875rem] font-medium leading-none",
        tone === "light" ? "text-ivory/75" : "text-ink/65",
        className,
      )}
    >
      <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", tone === "light" ? "bg-gold" : "bg-gold-ink")} />
      {children}
    </span>
  );
}
