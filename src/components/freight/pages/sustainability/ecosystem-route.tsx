import Image from "next/image";
import { FxFitTitle, FxMedia, FxSection, FxTopTruck, Reveal } from "@/components/freight/kit";
import type { GreenPillarId } from "@/content/types";
import { cn } from "@/lib/cn";
import { PillarGlyph, STAGE_COUNT, STAGE_PILLAR, stageStill } from "./shared";

/**
 * The ecosystem as a road, from source to global distribution: the seven
 * stages of the maquette branch off one road (the home's corridor map, in the
 * active theme's asphalt, accent markers and container livery), with a truck
 * parked at the source end. From lg the road runs down the middle under the
 * centred title and the stages alternate sides, each half a step lower than
 * the last (picture over its name at lg; from xl picture by the road, name on
 * the outside), so the eye zig-zags down the chain in order; below lg the road runs down the left and the stages
 * stack beside it (picture and name side by side from sm). Each stage names
 * the pillar it belongs to, linking to that pillar's row.
 */
export function EcosystemRoute({
  title,
  accent,
  label,
  stages,
  pillars,
}: {
  title: string;
  accent?: string[];
  label: string;
  stages: string[];
  pillars: Record<GreenPillarId, { name: string }>;
}) {
  const list = stages.slice(0, STAGE_COUNT);
  return (
    <FxSection tone="soft" labelledBy="green-route-title">
      {/* Centred over the road from lg; on phones the road runs down the left, so the title starts at the left too. */}
      <Reveal className="min-w-0 lg:text-center">
        <FxFitTitle id="green-route-title" title={title} accent={accent} className="max-w-[22ch] lg:mx-auto" />
      </Reveal>

      <div className="relative mt-[clamp(3rem,6vw,5rem)]">
        {/* The road, with a parked truck at the source end. */}
        <div aria-hidden className="absolute inset-y-0 left-0 w-8 overflow-hidden rounded-b-[4px] bg-fx-road lg:left-1/2 lg:w-14 lg:-translate-x-1/2">
          <div className="fx-lane absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 [background-size:2px_1.6rem] lg:[background-size:2px_2.6rem]" />
          <div className="absolute left-1/2 top-5 -translate-x-1/2">
            <FxTopTruck heading="down" className="h-[72px] w-[22px] lg:h-[112px] lg:w-[34px]" />
          </div>
        </div>

        <ol aria-label={label} className="relative grid grid-cols-[minmax(0,1fr)] gap-y-10 pb-6 pl-14 pt-28 sm:gap-y-12 lg:grid-cols-2 lg:gap-x-[calc(var(--half)*2)] lg:gap-y-16 lg:pl-0 lg:pt-32 [--half:3.5rem] xl:[--half:5rem]">
          {list.map((name, i) => {
            const right = i % 2 === 1;
            const pillar = STAGE_PILLAR[i];
            return (
              // Right-hand stages sit half a step (and half a gap) lower, so the order reads top to bottom.
              <li key={name} className={cn("relative min-w-0", right && "lg:translate-y-[calc(50%+2rem)]")}>
                <Reveal
                  y={18}
                  delay={right ? 0.08 : 0}
                  className={cn(
                    "grid grid-cols-[minmax(0,1fr)] gap-x-6 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] sm:items-center lg:grid-cols-[minmax(0,1fr)]",
                    right ? "xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]" : "xl:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]",
                  )}
                >
                  {/* The picture always sits next to the road: on the left from sm, over its name at lg, on the road side from xl. */}
                  <div className={cn("relative", !right && "xl:order-2")}>
                    <FxMedia ratio="16 / 9" className="bg-fx-grey">
                      <Image src={stageStill(i)} alt="" fill sizes="(min-width: 1024px) 26vw, (min-width: 640px) 50vw, 85vw" className="object-cover" />
                    </FxMedia>
                    {/* Branch road from the main road to the stage, and the stage's marker on the road. */}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute right-full top-1/2 h-3 w-6 -translate-y-1/2 bg-fx-road",
                        right ? "lg:w-[calc(var(--half)-1.75rem)]" : "lg:left-full lg:right-auto lg:w-[calc(var(--half)-1.75rem)]",
                      )}
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "absolute right-[calc(100%+2.5rem)] top-1/2 h-4 w-4 -translate-y-1/2 translate-x-1/2 rounded-full bg-fx-accent ring-4 ring-fx-soft",
                        right ? "lg:right-[calc(100%+var(--half))]" : "lg:left-[calc(100%+var(--half))] lg:right-auto lg:-translate-x-1/2",
                      )}
                    />
                  </div>
                  <div className={cn("min-w-0 pt-5 sm:pt-0 lg:pt-5 xl:pt-0", !right && "lg:text-right xl:order-1")}>
                    <h3 className="fx-title text-[clamp(1.25rem,1.6vw,1.5rem)] text-fx-ink [hyphens:auto] [overflow-wrap:break-word]">{name}</h3>
                    <a
                      href={`#${pillar}`}
                      className={cn(
                        "group/s mt-1 inline-flex min-h-11 items-center gap-2 text-fx-mute transition-colors duration-200 hover:text-fx-brand",
                        !right && "lg:flex-row-reverse",
                      )}
                    >
                      <PillarGlyph id={pillar} size={22} className="shrink-0 text-fx-brand" />
                      <span className="fx-label text-[0.6875rem] underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 group-hover/s:decoration-current">
                        {pillars[pillar].name}
                      </span>
                    </a>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </FxSection>
  );
}
