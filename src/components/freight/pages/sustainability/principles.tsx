import { Check } from "@phosphor-icons/react/dist/ssr";
import { FxHeading, FxSection, Reveal, RevealGroup, RevealItem } from "@/components/freight/kit";
import type { Photo } from "@/content/media";
import { TonedPhoto } from "./toned-photo";

/**
 * "Credibility before claims", on white in the active theme: the title across
 * the top, then a field photograph toned to the theme's water on the left and
 * the four working principles down the right as a ruled register, each ticked
 * in a square of the theme's brand.
 */
export function Principles({
  title,
  accent,
  intro,
  items,
  photo,
}: {
  title: string;
  accent?: string[];
  intro?: string;
  items: { title: string; text: string }[];
  photo: Photo;
}) {
  return (
    <FxSection tone="paper" labelledBy="green-principles-title">
      <FxHeading id="green-principles-title" title={title} accent={accent} intro={intro} layout="split" />

      <div className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-fx-sea lg:col-span-5 lg:aspect-auto lg:min-h-[24rem]">
          <TonedPhoto photo={photo} sizes="(min-width: 1024px) 38vw, 100vw" />
        </Reveal>

        <RevealGroup as="ol" stagger={0.08} className="min-w-0 border-t border-fx-line lg:col-span-6 lg:col-start-7">
          {items.map((item) => (
            <RevealItem
              as="li"
              key={item.title}
              y={12}
              className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-5 border-b border-fx-line py-7 sm:gap-x-6 lg:py-8"
            >
              <span aria-hidden className="mt-0.5 grid h-11 w-11 place-items-center rounded-[6px] bg-fx-brand text-white">
                <Check size={20} weight="bold" />
              </span>
              <div className="min-w-0">
                <h3 className="fx-title text-[clamp(1.25rem,1.6vw,1.5rem)] text-fx-ink [hyphens:auto] [overflow-wrap:break-word]">{item.title}</h3>
                <p className="mt-2.5 max-w-[34rem] text-[1rem] leading-relaxed text-fx-mute">{item.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </FxSection>
  );
}
