import Image from "next/image";
import { STAGE_COUNT, STAGE_PILLAR } from "@/components/green/stages";
import { MaskText, Reveal } from "@/components/motion/reveal";
import type { SiteContent } from "@/content/types";
import { cn } from "@/lib/cn";
import { stageStill } from "./shared";

/**
 * The seven stages of the sustainable-commerce ecosystem as an ordered set of
 * stills from the maquette: three to a row on large screens, with the port,
 * where the chain ends, across the full width. Phones list them as rows of
 * still and name.
 */
export function EcosystemGallery({ content }: { content: SiteContent }) {
  const heading = content.sustainability.ecosystem;
  const stages = content.home.green.stages.slice(0, STAGE_COUNT);

  return (
    <section className="relative bg-forest-950 text-cream">
      <div className="container-x section-y">
        <MaskText as="h2" text={heading.title} className="t-display-lg max-w-[24ch] text-cream" />

        <ol
          aria-label={content.home.green.stagesLabel}
          className="mt-12 grid gap-y-6 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-10 md:mt-16 md:grid-cols-3 md:gap-x-6 md:gap-y-14"
        >
          {stages.map((name, i) => {
            const last = i === stages.length - 1;
            return (
              <li key={name} className={cn(last && "sm:col-span-2 md:col-span-3")}>
                <Reveal
                  delay={last ? 0 : (i % 3) * 0.08}
                  className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-x-5 sm:block"
                >
                  <div
                    className={cn(
                      "relative aspect-[4/3] overflow-hidden rounded-lg bg-forest-900",
                      last && "sm:aspect-[16/9] md:aspect-[21/9]",
                    )}
                  >
                    <Image
                      src={stageStill(i)}
                      alt=""
                      fill
                      sizes={last ? "(min-width: 640px) 92vw, 40vw" : "(min-width: 768px) 34vw, (min-width: 640px) 50vw, 40vw"}
                      className="object-cover"
                    />
                  </div>
                  <div className="sm:mt-5">
                    <h3 className="t-display-sm text-cream">{name}</h3>
                    <p className="t-small mt-1 text-cream/75">{content.greenPillars[STAGE_PILLAR[i]].name}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
