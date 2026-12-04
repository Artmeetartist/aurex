import Link from "next/link";
import { FxArrowLabel, FxTopTruck, Reveal, RevealGroup, RevealItem } from "@/components/freight/kit";

export type WayIn = { id: string; name: string; summary: string; examples: string[]; href: string; cta: string };

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The four ways to work with Coalliancex as an interchange, drawn in the
 * language of the home's corridor map: one main road across the page (the
 * group) with a slip road down to each partner model, each ending in an
 * accent marker. Every model is one link to its own inquiry route on the
 * contact form. On phones and tablets the road runs down the left and the
 * models branch off it. The Coalliancex truck (theme livery) rolls in once.
 */
export function RoutesIn({ ways }: { ways: WayIn[] }) {
  return (
    <div className="mt-[clamp(3rem,6vw,4.5rem)]">
      {/* Main road (lg): runs edge to edge of the window. The section clips the overflow. */}
      <div aria-hidden className="relative hidden h-12 bg-fx-road [margin-inline:calc(50%-50vw)] lg:block">
        <div className="fx-lane-x absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2" />
        <div className="absolute inset-y-0 left-1/2 w-full max-w-[96rem] -translate-x-1/2">
          <Reveal
            initial={{ opacity: 0, x: -72 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
            className="absolute right-[clamp(1rem,4vw,3.5rem)] top-1/2 -mt-[17px]"
          >
            <FxTopTruck />
          </Reveal>
        </div>
      </div>

      <div className="relative">
        {/* Road (phones and tablets): down the left, each model branching off it. */}
        <div aria-hidden className="absolute inset-y-0 left-0 w-9 overflow-hidden bg-fx-road lg:hidden">
          <div className="fx-lane absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 [background-size:2px_1.6rem]" />
        </div>

        <RevealGroup as="ol" stagger={0.08} className="grid grid-cols-[minmax(0,1fr)] gap-y-12 py-6 pl-[4.25rem] lg:grid-cols-4 lg:gap-x-8 lg:py-0 lg:pl-0">
          {ways.map((way) => (
            <RevealItem as="li" key={way.id} y={0} className="relative flex min-w-0">
              <Link href={way.href} className="group/way relative flex w-full min-w-0 flex-col rounded-[6px] lg:pt-[4.5rem]">
                {/* Branch (phones): from the road on the left to the marker. */}
                <span aria-hidden className="absolute left-[-2rem] top-[0.55rem] h-2 w-[0.9rem] bg-fx-road lg:hidden" />
                {/* Slip road (lg): down from the main road, with the junction's fillets. */}
                <svg aria-hidden width="48" height="40" viewBox="0 0 48 40" className="absolute left-0 top-0 hidden lg:block">
                  <path d="M0 0 H48 Q32 0 32 16 V40 H16 V16 Q16 0 0 0 Z" className="fill-fx-road" />
                </svg>
                <span
                  aria-hidden
                  className="absolute left-[-1.45rem] top-[0.35rem] h-3.5 w-3.5 rounded-full bg-fx-accent ring-[3px] ring-fx-paper transition-transform duration-300 ease-[var(--ease-out)] group-hover/way:scale-125 motion-reduce:transition-none lg:left-4 lg:top-8 lg:h-4 lg:w-4 lg:ring-4"
                />

                <h3 className="fx-title text-[clamp(1.3rem,1.7vw,1.6rem)] text-fx-ink transition-colors duration-200 [overflow-wrap:break-word] [text-wrap:balance] group-hover/way:text-fx-brand">
                  {way.name}
                </h3>
                <p className="mt-3 max-w-[26rem] text-[0.9875rem] leading-relaxed text-fx-mute">{way.summary}</p>
                <ul className="mt-5 grid gap-2 border-t border-fx-line pt-4">
                  {way.examples.map((example) => (
                    <li key={example} className="flex items-baseline gap-2.5 text-[0.9375rem] leading-snug text-fx-ink">
                      <span aria-hidden className="relative top-[-0.1em] h-1.5 w-3 shrink-0 rounded-[1px] bg-fx-livery" />
                      {example}
                    </li>
                  ))}
                </ul>
                <FxArrowLabel
                  text={way.cta}
                  className="fx-label mt-auto block pt-7 text-[0.75rem] text-fx-brand"
                  arrowClassName="transition-transform duration-200 ease-[var(--ease-out)] group-hover/way:translate-x-1 motion-reduce:transform-none"
                />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </div>
  );
}
