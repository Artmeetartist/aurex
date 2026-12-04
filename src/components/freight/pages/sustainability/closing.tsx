import Image from "next/image";
import { FxButton, FxFitTitle, FxSection, Reveal } from "@/components/freight/kit";
import { WIDE_STILL } from "./shared";

/**
 * The close, back on the Green forest: the statement and its line beside the
 * partnership call, over the port where the chain ends (the maquette's wide
 * still), framed full width. The footer follows on the theme's ink.
 */
export function GreenClosing({
  title,
  accent,
  text,
  cta,
}: {
  title: string;
  accent?: string[];
  text: string;
  cta: { label: string; href: string };
}) {
  return (
    <FxSection green tone="brand" labelledBy="green-close-title">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <Reveal className="min-w-0 lg:col-span-7">
          <FxFitTitle id="green-close-title" title={title} accent={accent} size="xl" className="max-w-[16ch]" />
        </Reveal>
        <Reveal delay={0.1} className="min-w-0 lg:col-span-5 lg:pb-1">
          <p className="max-w-[34rem] text-[clamp(1.0625rem,1.3vw,1.25rem)] leading-relaxed text-fx-mute-dark">{text}</p>
          <FxButton href={cta.href} variant="accent" arrow="right" className="mt-8">
            {cta.label}
          </FxButton>
        </Reveal>
      </div>

      <Reveal y={24} delay={0.1} className="relative mt-[clamp(3rem,6vw,4.5rem)] aspect-[16/10] overflow-hidden rounded-[14px] bg-fx-ocean sm:aspect-[2/1] lg:aspect-[12/5]">
        <Image src={WIDE_STILL} alt="" fill sizes="(min-width: 1536px) 92rem, 94vw" className="object-cover object-[62%_45%]" />
      </Reveal>
    </FxSection>
  );
}
