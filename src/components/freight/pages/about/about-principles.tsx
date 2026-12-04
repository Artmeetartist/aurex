import type { CSSProperties } from "react";
import { FxHeading, FxSection, RevealGroup, RevealItem } from "@/components/freight/kit";
import type { TitledText } from "@/content/types";

/**
 * What the group is built on, on the brand band: the four principles as a
 * ledger. Each principle's name is set wide and large on the left of a ruled
 * row, its meaning on the right beside an accent marker. The names share one
 * size, fitted (container query units) so the longest of them fits its column
 * in every language.
 */
export function AboutPrinciples({ title, accent, items }: { title: string; accent?: string[]; items: TitledText[] }) {
  const longest = Math.max(...items.map((i) => [...i.title].length), 1);
  return (
    <FxSection tone="brand" labelledBy="about-principles-title">
      <FxHeading id="about-principles-title" title={title} accent={accent} />
      <RevealGroup
        as="ul"
        stagger={0.09}
        className="mt-[clamp(2.5rem,6vw,4.5rem)] border-t border-fx-on-line [container-type:inline-size]"
      >
        {items.map((item) => (
          <RevealItem
            as="li"
            key={item.title}
            y={16}
            className="grid grid-cols-[minmax(0,1fr)] gap-5 border-b border-fx-on-line py-[clamp(1.75rem,3.4vw,2.75rem)] lg:grid-cols-12 lg:items-center lg:gap-10"
          >
            <h3
              className="fx-wide text-[min(5.75rem,calc(var(--fx-share)/(var(--fx-n)*0.93)))] leading-[0.9] text-fx-on [--fx-share:100cqi] lg:col-span-7 lg:[--fx-share:56cqi]"
              style={{ "--fx-n": longest } as CSSProperties}
            >
              {item.title}
            </h3>
            <p className="flex max-w-[30rem] gap-4 text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-fx-on-mute lg:col-span-5">
              <span aria-hidden className="mt-[0.6em] h-2 w-2 shrink-0 rounded-[2px] bg-fx-accent" />
              {item.text}
            </p>
          </RevealItem>
        ))}
      </RevealGroup>
    </FxSection>
  );
}
