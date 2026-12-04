import Image from "next/image";
import { FxFitTitle, FxHeading, FxNote, FxSection, Reveal } from "@/components/freight/kit";
import type { GreenPillarId } from "@/content/types";
import { PILLAR_ORDER, PILLAR_STAGE, PillarGlyph, stageStill } from "./shared";

type Pillar = { name: string; summary: string; detail: string; focus: string[] };

/**
 * The four pillars on the Green forest: a ledger, one ruled row per pillar.
 * Its name set wide beside the lime icon, the summary as the row's statement,
 * the scope and the focus areas, and a close view of the maquette stage that
 * shows it. Each row is the target of the intro's index and the route's
 * captions. The positioning note closes the ledger: the categories are areas
 * of focus, not established businesses.
 */
export function PillarLedger({
  title,
  accent,
  intro,
  pillars,
  note,
}: {
  title: string;
  accent?: string[];
  intro?: string;
  pillars: Record<GreenPillarId, Pillar>;
  note: string;
}) {
  return (
    <FxSection green tone="ink" id="pillars" labelledBy="green-pillars-title">
      <FxHeading id="green-pillars-title" title={title} accent={accent} intro={intro} layout={intro ? "split" : "stack"} />

      <ol className="mt-[clamp(3rem,6vw,4.5rem)] border-t border-fx-line-dark">
        {PILLAR_ORDER.map((id) => {
          const p = pillars[id];
          const still = PILLAR_STAGE[id];
          return (
            <li
              key={id}
              id={id}
              className="grid scroll-mt-[5.5rem] grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-7 border-b border-fx-line-dark py-[clamp(2.5rem,5vw,3.75rem)] md:grid-cols-12"
            >
              <Reveal y={14} className="min-w-0 md:col-span-5 lg:col-span-4">
                <PillarGlyph id={id} size={48} className="text-fx-accent" />
                <FxFitTitle as="h3" title={p.name} size="md" className="mt-6 max-w-[14ch]" />
              </Reveal>

              <Reveal y={14} delay={0.08} className="min-w-0 md:col-span-7 lg:col-span-5">
                <p className="text-[clamp(1.125rem,1.4vw,1.3125rem)] font-medium leading-[1.4] text-fx-on [text-wrap:pretty]">{p.summary}</p>
                <p className="mt-4 max-w-[36rem] text-[1rem] leading-relaxed text-fx-mute-dark">{p.detail}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.focus.map((f) => (
                    <li key={f} className="inline-flex min-h-9 items-center gap-2.5 rounded-[6px] border border-fx-line-dark px-3 text-[0.9375rem] text-fx-on">
                      <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-fx-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal y={14} delay={0.14} className="min-w-0 md:col-span-7 md:col-start-6 lg:col-span-3 lg:col-start-auto">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[14px] bg-fx-ocean md:aspect-[2/1] lg:aspect-[4/3]">
                  <Image
                    src={stageStill(still.stage)}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 768px) 55vw, 100vw"
                    className="scale-[1.35] object-cover"
                    style={{ objectPosition: still.focus, transformOrigin: still.focus }}
                  />
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <Reveal className="mt-10">
        <FxNote className="max-w-[46rem]">{note}</FxNote>
      </Reveal>
    </FxSection>
  );
}
