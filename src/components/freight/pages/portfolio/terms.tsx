import { Handshake, Intersect, Scales, SunHorizon } from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";
import type { ComponentType } from "react";
import { longestWordEm, RevealGroup, RevealItem } from "@/components/freight/kit";
import type { TitledText } from "@/content/types";

/** Horizon, Alignment, Partnership, Discipline (content order). */
const ICONS: ComponentType<IconProps>[] = [SunHorizon, Intersect, Handshake, Scales];

/**
 * The investment approach set as the defined terms of an investment memo: each
 * principle a large wide word, its definition beside it, the rows ruled under
 * a brand rule. Every term takes the size at which the longest one fits its
 * column, so the four read as one set in every language. For light tones.
 */
export function Terms({ items }: { items: TitledText[] }) {
  const em = Math.max(...items.map((i) => longestWordEm(i.title)));
  return (
    <RevealGroup as="dl" stagger={0.08} className="border-t-[3px] border-fx-brand">
      {items.map((item, i) => {
        const Glyph = ICONS[i] ?? Scales;
        return (
          <RevealItem
            key={item.title}
            y={14}
            className="grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-4 border-b border-fx-line py-7 md:py-9 lg:grid-cols-12 lg:items-center"
          >
            <dt className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 lg:col-span-7">
              <Glyph size={44} weight="light" aria-hidden className="shrink-0 text-fx-accent-ink" />
              <span className="fx-wide block min-w-0 flex-1 text-fx-ink [container-type:inline-size]">
                <span className="block" style={{ fontSize: `min(clamp(2.25rem, 5.2vw, 5rem), calc(100cqi / ${em}))` }}>
                  {item.title}
                </span>
              </span>
            </dt>
            <dd className="max-w-[32rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-mute lg:col-span-5">{item.text}</dd>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
