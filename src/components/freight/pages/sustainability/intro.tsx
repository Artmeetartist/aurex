import { ArrowDown } from "@phosphor-icons/react/dist/ssr";
import { FxFitTitle, FxSection, Reveal, RevealGroup, RevealItem } from "@/components/freight/kit";
import type { GreenPillarId } from "@/content/types";
import { PILLAR_ORDER, PillarGlyph } from "./shared";

/**
 * The opener on white, in the active theme: the positioning title beside the
 * two paragraphs that say what Coalliancex Green trades, then the four pillars
 * as an index, each jumping to its row further down. The index carries the
 * theme: a brand rule over each pillar and the pillar's icon in the brand.
 */
export function GreenIntro({
  title,
  accent,
  body,
  indexLabel,
  pillars,
}: {
  title: string;
  accent?: string[];
  body: string[];
  indexLabel: string;
  pillars: Record<GreenPillarId, { name: string }>;
}) {
  const [lead, ...rest] = body;
  return (
    <FxSection tone="paper" labelledBy="green-intro-title">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12 lg:gap-10">
        <Reveal className="min-w-0 lg:col-span-7">
          <FxFitTitle id="green-intro-title" title={title} accent={accent} size="xl" className="max-w-[14ch]" />
        </Reveal>
        <Reveal delay={0.1} className="min-w-0 lg:col-span-5 lg:pt-2">
          {lead && <p className="text-[clamp(1.125rem,1.45vw,1.375rem)] font-medium leading-[1.45] text-fx-ink [text-wrap:pretty]">{lead}</p>}
          {rest.map((p) => (
            <p key={p} className="mt-5 max-w-[34rem] text-[1rem] leading-relaxed text-fx-mute">
              {p}
            </p>
          ))}
        </Reveal>
      </div>

      <nav aria-label={indexLabel} className="mt-[clamp(3.5rem,7vw,6rem)]">
        <RevealGroup as="ol" stagger={0.07} className="grid grid-cols-[minmax(0,1fr)] gap-x-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {PILLAR_ORDER.map((id) => (
            <RevealItem as="li" key={id} y={12} className="flex min-w-0">
              <a
                href={`#${id}`}
                className="group/p flex w-full min-w-0 items-center gap-5 border-t-[3px] border-fx-brand py-6 transition-colors duration-200 hover:border-fx-accent motion-reduce:transition-none lg:flex-col lg:items-start lg:gap-6 lg:pb-2"
              >
                <PillarGlyph id={id} size={44} className="shrink-0 text-fx-brand" />
                <span className="flex min-w-0 flex-1 items-start justify-between gap-4 lg:w-full">
                  <span className="fx-label min-w-0 text-[1rem] text-fx-ink [overflow-wrap:anywhere]">{pillars[id].name}</span>
                  <ArrowDown
                    size={16}
                    weight="bold"
                    aria-hidden
                    className="mt-0.5 shrink-0 text-fx-mute transition-[translate,color] duration-200 ease-[var(--ease-out)] group-hover/p:translate-y-0.5 group-hover/p:text-fx-brand motion-reduce:transition-none"
                  />
                </span>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </nav>
    </FxSection>
  );
}
