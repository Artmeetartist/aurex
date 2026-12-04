import type { ReactNode } from "react";
import { FxButton } from "./button";
import { FxFitTitle } from "./fit-title";
import { Reveal } from "./motion";
import { FxSection, isDarkTone } from "./section";

/**
 * The closing call to action of an inner page: one large statement, an
 * optional intro and the next step, usually the contact page
 * (`contactHref(locale)` from @/lib/routes). On the brand (default) and ink
 * tones the primary is the accent button; on soft it is the brand button.
 * The secondary is an outline button. `children` go under the intro.
 * The title fits its column in every language (FxFitTitle) and the buttons
 * wrap their labels on phones, so a long Dutch or French call never widens
 * the page.
 */
export function FxCtaBand({
  title,
  accent,
  intro,
  primary,
  secondary,
  tone = "brand",
  green = false,
  id = "cta-title",
  children,
}: {
  title: string;
  accent?: string[];
  intro?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  tone?: "brand" | "ink" | "soft";
  green?: boolean;
  id?: string;
  children?: ReactNode;
}) {
  const dark = isDarkTone(tone);
  return (
    <FxSection tone={tone} green={green} labelledBy={id}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12 lg:items-end">
        <Reveal className="min-w-0 lg:col-span-8">
          <FxFitTitle id={id} title={title} accent={accent} size="cta" className="max-w-[20ch]" />
          {intro && <p className="mt-6 max-w-[38rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-on-mute">{intro}</p>}
          {children}
        </Reveal>
        <Reveal delay={0.12} className="flex min-w-0 flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <FxButton href={primary.href} variant={dark ? "accent" : "brand"} arrow="right">
            {primary.label}
          </FxButton>
          {secondary && (
            <FxButton href={secondary.href} variant="line">
              {secondary.label}
            </FxButton>
          )}
        </Reveal>
      </div>
    </FxSection>
  );
}
