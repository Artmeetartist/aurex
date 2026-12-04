import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import { FxHeading, FxSection, RevealGroup, RevealItem } from "@/components/freight/kit";
import { ModelGlyph } from "./shared";

/**
 * Source, Trade, Distribute, Invest: the group's own model, so it sits on the
 * group's band (the active theme's brand, not the Green forest). Four drawn
 * nodes on a rail, the rail running from each node to the next with an accent
 * arrow; across from lg, down the left below. The steps arrive in order.
 */
export function ModelChain({
  title,
  accent,
  intro,
  steps,
}: {
  title: string;
  accent?: string[];
  intro?: string;
  steps: { title: string; text: string }[];
}) {
  return (
    <FxSection tone="brand" labelledBy="green-model-title">
      <FxHeading id="green-model-title" title={title} accent={accent} intro={intro} layout="split" />

      <RevealGroup
        as="ol"
        stagger={0.12}
        className="mt-[clamp(3.5rem,7vw,5.5rem)] grid grid-cols-[minmax(0,1fr)] gap-y-12 lg:grid-cols-4 lg:gap-x-8"
      >
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <RevealItem
              as="li"
              key={step.title}
              y={14}
              className="relative grid min-w-0 grid-cols-[4rem_minmax(0,1fr)] gap-x-5 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-x-7 lg:block"
            >
              {/* The rail to the next node: down on phones, across from lg, ending in an accent arrow. */}
              {!last && (
                <span
                  aria-hidden
                  className="absolute bottom-[-2.25rem] left-[2rem] top-[4.75rem] w-px bg-fx-line-dark sm:left-[2.75rem] sm:top-[6.25rem] lg:bottom-auto lg:left-[6.5rem] lg:right-[-1.25rem] lg:top-[2.75rem] lg:h-px lg:w-auto"
                >
                  <CaretRight
                    size={14}
                    weight="bold"
                    className="absolute bottom-[-0.5rem] left-1/2 -translate-x-1/2 rotate-90 text-fx-accent lg:bottom-auto lg:left-auto lg:right-[-0.4rem] lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0 lg:rotate-0"
                  />
                </span>
              )}
              <span
                aria-hidden
                className="relative grid h-16 w-16 place-items-center rounded-full border border-fx-line-dark bg-fx-ink-2/25 text-fx-accent sm:h-[5.5rem] sm:w-[5.5rem]"
              >
                <ModelGlyph index={i} size={36} className="sm:h-11 sm:w-11" />
              </span>
              <div className="min-w-0 pt-3 sm:pt-5 lg:pt-8">
                <h3 className="fx-title text-[clamp(1.375rem,1.8vw,1.75rem)] text-fx-on [hyphens:auto] [overflow-wrap:break-word]">{step.title}</h3>
                <p className="mt-3 max-w-[22rem] text-[1rem] leading-relaxed text-fx-mute-dark">{step.text}</p>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </FxSection>
  );
}
