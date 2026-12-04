import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { FxFitTitle } from "./fit-title";
import { Reveal } from "./motion";

/**
 * A section heading: optional small label, the wide uppercase title (accent
 * words in the accent colour), an optional intro and an optional action. All
 * colours are tone-aware, so it reads on any FxSection tone.
 *
 * layout "stack" (default): label, title, intro, action one under another.
 * layout "split": title on the left (7 of 12 columns), intro and action on the
 * right, bottoms aligned (the home's trade lines heading).
 * size "lg" (section openers) or "md" (sub-sections, long titles).
 * The title fits its column in every language (FxFitTitle): a word too long
 * for the column shrinks the title instead of breaking or widening the page.
 * Give `id` and pass it to the section's `labelledBy`.
 */
export function FxHeading({
  label,
  title,
  accent,
  intro,
  action,
  id,
  as: Tag = "h2",
  size = "lg",
  layout = "stack",
  align = "start",
  className,
}: {
  label?: string;
  title: string;
  accent?: string[];
  intro?: string;
  action?: ReactNode;
  id?: string;
  as?: "h1" | "h2" | "h3";
  size?: "lg" | "md";
  layout?: "stack" | "split";
  align?: "start" | "center";
  className?: string;
}) {
  const centered = align === "center" && layout === "stack";
  const titleEl = (
    <FxFitTitle
      as={Tag}
      id={id}
      title={title}
      accent={accent}
      size={size}
      className={cn(centered && "mx-auto", layout === "stack" && "max-w-[22ch]")}
    />
  );
  const labelEl = label ? <p className="fx-label mb-4 text-[0.75rem] text-fx-on-mute">{label}</p> : null;
  const introEl = intro ? (
    <p className={cn("max-w-[36rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-on-mute", centered && "mx-auto")}>{intro}</p>
  ) : null;

  if (layout === "split") {
    return (
      <div className={cn("grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-12 lg:items-end lg:gap-10", className)}>
        <Reveal className="min-w-0 lg:col-span-7">
          {labelEl}
          {titleEl}
        </Reveal>
        {(introEl || action) && (
          <Reveal delay={0.1} className="min-w-0 lg:col-span-5 lg:pb-1">
            {introEl}
            {action && <div className={cn(introEl && "mt-6")}>{action}</div>}
          </Reveal>
        )}
      </div>
    );
  }

  return (
    <Reveal className={cn("min-w-0", centered && "text-center", className)}>
      {labelEl}
      {titleEl}
      {introEl && <div className="mt-5">{introEl}</div>}
      {action && <div className={cn("mt-7", centered && "flex justify-center")}>{action}</div>}
    </Reveal>
  );
}
