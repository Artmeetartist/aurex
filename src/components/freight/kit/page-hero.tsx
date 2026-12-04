import { Fragment, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { cleanWord } from "./accent";
import { FxBreadcrumb, type FxCrumb } from "./breadcrumb";
import { longestWordEm, titleUnits } from "./fit";
import { FxRise, FxRiseMask } from "./motion";

/**
 * The opener of every inner page.
 * - variant "band" (default): the theme's brand band, white type, the accent
 *   on accent words. Strong; for section landing pages (About, Trade, …).
 * - variant "paper": white, ink type, accent-ink accent words, with a thin
 *   brand ground strip along the bottom (as the home's Day hero). Quieter; for
 *   legal pages, contact, detail pages.
 *
 * Content: breadcrumb (`label` = content.common.breadcrumb, `items` from home
 * to here), optional `label` (small functional label above the title, e.g. a
 * trade line's name; not a decorative kicker), `title` set wide and heavy with
 * `accent` words coloured, `intro`, `actions` (FxButton/FxActions) and an
 * optional `media` slot on the right from lg (an FxMedia, an FxThemeImage, a
 * cut-out). `children` render under the actions. `green` scopes the hero to
 * Coalliancex Green. The title is the page's only h1 (id `titleId`).
 * Arrival: the title rises word by word out of its masks; reduced motion shows
 * it at rest.
 *
 * Fit: the title's size is capped so its widest word fits (see fit.ts), in
 * every language and at every width. `fit` "column" (default) measures the
 * text column (7 of 12 columns from lg when there is media, so a long word
 * never runs under the picture); "container" measures the whole container
 * (for media that sits low, under the title's lines): the title then runs
 * across the media column from lg. `fitEm` overrides the
 * measured word width, e.g. the widest word of a set of pages that should
 * share one title size (the legal documents).
 */
export function FxPageHero({
  variant = "band",
  breadcrumb,
  label,
  title,
  accent = [],
  intro,
  actions,
  media,
  green = false,
  titleId = "page-title",
  fit = "column",
  fitEm,
  children,
}: {
  variant?: "band" | "paper";
  breadcrumb: { label: string; items: FxCrumb[] };
  label?: string;
  title: string;
  accent?: string[];
  intro?: string;
  actions?: ReactNode;
  media?: ReactNode;
  green?: boolean;
  titleId?: string;
  fit?: "column" | "container";
  fitEm?: number;
  children?: ReactNode;
}) {
  const band = variant === "band";
  const set = new Set(accent.map(cleanWord));
  // Each word rises in its own mask (a one-letter word shares the next word's), so the title wraps naturally in every language.
  const units = titleUnits(title);
  const em = fitEm ?? longestWordEm(title);

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "relative overflow-hidden pt-[4.5rem]",
        band ? "fx-tone-brand fx-dark" : "fx-tone-paper",
        green && "fx-green",
      )}
    >
      <div
        className={cn(
          "fx-container grid grid-cols-[minmax(0,1fr)] gap-12 pb-[clamp(3.5rem,8vw,6.5rem)] pt-[clamp(2rem,5vw,3.5rem)] [container-type:inline-size]",
          media && "lg:grid-cols-12 lg:items-end lg:gap-10",
        )}
      >
        <div className={cn("min-w-0", media && "lg:col-span-7", media && fit === "column" && "[container-type:inline-size]")}>
          <FxRise y={10}>
            <FxBreadcrumb label={breadcrumb.label} items={breadcrumb.items} />
          </FxRise>
          {label && (
            <FxRise delay={0.05} y={10}>
              {/* Small text takes the muted colour (AA on every tone); the accent is the rule beside it. */}
              <p className="fx-label mt-8 flex items-center gap-3 text-[0.75rem] text-fx-on-mute">
                <span aria-hidden className="h-[2px] w-6 shrink-0 bg-fx-on-accent" />
                {label}
              </p>
            </FxRise>
          )}
          <h1
            id={titleId}
            style={{ "--fx-fit": em } as CSSProperties}
            className={cn(
              // At most 16ch wide, but never narrower than its widest word (fit x 1em), which the size cap keeps within the column.
              "fx-wide max-w-[max(16ch,calc(var(--fx-fit)*1em))] text-[length:min(clamp(2.5rem,min(6.6vw,11vh),6.25rem),calc(100cqi/var(--fx-fit)))] text-fx-on [overflow-wrap:break-word] [text-wrap:balance]",
              // fit "container": the title runs across the whole container, over the media column (media that sits low).
              media && fit === "container" && "lg:w-[100cqi]",
              label ? "mt-4" : "mt-8",
            )}
          >
            {units.map((unit, i) => (
              <span key={i}>
                <FxRiseMask delay={0.12 + i * 0.04} className="inline-block max-w-full align-bottom">
                  {unit.map((w, j) => (
                    <Fragment key={j}>
                      {j > 0 && " "}
                      {set.has(cleanWord(w)) ? <span className="text-fx-on-accent">{w}</span> : w}
                    </Fragment>
                  ))}
                </FxRiseMask>
                {i < units.length - 1 && " "}
              </span>
            ))}
          </h1>
          {intro && (
            <FxRise delay={0.45}>
              <p className="mt-7 max-w-[38rem] text-[clamp(1.0625rem,1.3vw,1.25rem)] leading-relaxed text-fx-on-mute">{intro}</p>
            </FxRise>
          )}
          {actions && (
            <FxRise delay={0.55} className="mt-9">
              {actions}
            </FxRise>
          )}
          {children && (
            <FxRise delay={0.6} className="mt-9">
              {children}
            </FxRise>
          )}
        </div>
        {media && (
          <FxRise delay={0.25} y={24} className="min-w-0 lg:col-span-5">
            {media}
          </FxRise>
        )}
      </div>
      {!band && <div aria-hidden className="absolute inset-x-0 bottom-0 h-2 bg-fx-brand" />}
    </section>
  );
}
