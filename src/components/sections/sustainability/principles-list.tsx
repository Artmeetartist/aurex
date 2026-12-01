import { Photo } from "@/components/media/photo";
import { MaskText, Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { photos } from "@/content/media";
import type { SiteContent } from "@/content/types";

/**
 * "Credibility before claims": the heading and a photograph of the field hold
 * the wide column, the four working principles run down the narrow one.
 */
export function PrinciplesList({ content }: { content: SiteContent }) {
  const principles = content.sustainability.principles;

  return (
    <section className="relative bg-cream text-graphite-950">
      <div className="container-x section-y grid gap-12 md:gap-16 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-7">
          <MaskText as="h2" text={principles.title} className="t-display-lg max-w-[18ch] text-graphite-950" />
          {principles.intro && (
            <Reveal delay={0.12}>
              <p className="t-lead mt-7 max-w-md text-graphite-950/85">{principles.intro}</p>
            </Reveal>
          )}
          <Reveal className="relative mt-10 aspect-[4/3] overflow-hidden rounded-lg bg-ivory-200 sm:aspect-[16/10] md:mt-12">
            <Photo photo={photos.sustainability} sizes="(min-width: 1024px) 58vw, 100vw" />
          </Reveal>
        </div>

        <RevealGroup as="ol" className="grid content-start gap-12 md:gap-14 lg:col-span-5">
          {principles.items.map((item) => (
            <RevealItem as="li" key={item.title}>
              <h3 className="t-display-sm text-graphite-950">{item.title}</h3>
              <p className="t-body mt-3 max-w-[30rem] text-graphite-950/85">{item.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
