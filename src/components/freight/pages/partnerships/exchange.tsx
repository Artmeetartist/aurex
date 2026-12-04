import { ArrowsLeftRight, Check, GlobeHemisphereEast, Handshake, SealCheck, Stack } from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";
import type { ComponentType } from "react";
import { FxFitTitle, Reveal, RevealGroup, RevealItem } from "@/components/freight/kit";
import type { TitledText } from "@/content/types";

/** European standards, cross-border perspective, integrated disciplines, long-term commitment (content order). */
const OFFER_ICONS: ComponentType<IconProps>[] = [SealCheck, GlobeHemisphereEast, Stack, Handshake];

type Side = { label: string; title: string; accent?: string[]; intro?: string };

/**
 * The two sides of a partnership, facing each other like the parties of an
 * agreement: what Coalliancex brings (left) and what it looks for (right),
 * with the exchange mark between them. Each side keeps its own heading; the
 * small labels on the shared rule name the side. For the sea tone.
 */
export function Exchange({
  offer,
  seek,
}: {
  offer: Side & { items: TitledText[] };
  seek: Side & { items: string[] };
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-y-14 lg:grid-cols-[minmax(0,1fr)_5.5rem_minmax(0,1fr)]">
      <div className="min-w-0">
        <SideHead id="offer-title" side={offer} />
        <RevealGroup as="ul" stagger={0.07} className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 md:mt-12">
          {offer.items.map((item, i) => {
            const Glyph = OFFER_ICONS[i] ?? SealCheck;
            return (
              <RevealItem as="li" key={item.title} y={12} className="min-w-0">
                <Glyph size={36} weight="light" aria-hidden className="text-fx-accent" />
                <h3 className="fx-label mt-4 text-[1rem] text-white [overflow-wrap:break-word]">{item.title}</h3>
                <p className="mt-2.5 max-w-[22rem] text-[0.9375rem] leading-relaxed text-fx-mute-dark">{item.text}</p>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>

      {/* The exchange: a mark on the rule between the two sides (across on phones, down from lg). */}
      <div aria-hidden className="relative flex items-center justify-center lg:items-start">
        <span className="absolute inset-x-0 top-1/2 h-px bg-fx-line-dark lg:inset-x-auto lg:bottom-0 lg:left-1/2 lg:top-[1.4rem] lg:h-auto lg:w-px" />
        <span className="relative grid h-12 w-12 place-items-center rounded-full border border-fx-line-dark bg-fx-sea text-fx-accent lg:mt-2">
          <ArrowsLeftRight size={22} weight="bold" />
        </span>
      </div>

      <div className="min-w-0">
        <SideHead id="seek-title" side={seek} />
        <RevealGroup as="ul" stagger={0.06} className="mt-10 border-t border-fx-line-dark md:mt-12">
          {seek.items.map((item) => (
            <RevealItem as="li" key={item} y={10} className="flex items-start gap-4 border-b border-fx-line-dark py-4 md:py-5">
              <span aria-hidden className="mt-[0.2em] grid h-6 w-6 shrink-0 place-items-center rounded-[5px] bg-fx-accent text-fx-ink">
                <Check size={14} weight="bold" />
              </span>
              <span className="min-w-0 text-[clamp(1.0625rem,1.35vw,1.25rem)] font-medium leading-snug text-white [overflow-wrap:break-word]">{item}</span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </div>
  );
}

function SideHead({ id, side }: { id: string; side: Side }) {
  return (
    <Reveal>
      <p className="fx-label border-b border-fx-line-dark pb-4 text-[0.75rem] text-fx-mute-dark">{side.label}</p>
      <FxFitTitle id={id} title={side.title} accent={side.accent} size="clamp(1.75rem,min(3.2vw,6vh),3rem)" className="mt-7" innerClassName="max-w-[18ch]" />
      {side.intro && <p className="mt-5 max-w-[30rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-mute-dark">{side.intro}</p>}
    </Reveal>
  );
}
