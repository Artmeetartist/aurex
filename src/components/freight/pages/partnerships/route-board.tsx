import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { FxActions, FxButton, FxFitTitle, FxSection, Reveal, RevealGroup, RevealItem } from "@/components/freight/kit";

type Route = { type: string; label: string; description: string; href: string };

/**
 * The close of the Partnerships page, on the brand band: the invitation and
 * its primary action on the left, and on the right a route board with every
 * inquiry route of the contact form (partnership, investment, corporate,
 * general), each one link that opens the form on that route. `id="routes"`
 * so the hero can send readers straight here.
 */
export function RouteBoard({
  title,
  accent,
  intro,
  primary,
  boardLabel,
  routes,
}: {
  title: string;
  accent?: string[];
  intro?: string;
  primary: { label: string; href: string };
  boardLabel: string;
  routes: Route[];
}) {
  return (
    <FxSection tone="brand" id="routes" labelledBy="cta-title">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="min-w-0 lg:col-span-6 xl:col-span-5">
          <FxFitTitle id="cta-title" title={title} accent={accent} size="cta" innerClassName="max-w-[14ch]" />
          {intro && <p className="mt-6 max-w-[30rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-mute-dark">{intro}</p>}
          <FxActions className="mt-9">
            <FxButton href={primary.href} variant="accent" arrow="right" className="max-w-full whitespace-normal py-2.5 sm:whitespace-nowrap sm:py-0">
              {primary.label}
            </FxButton>
          </FxActions>
        </Reveal>

        <div className="min-w-0 lg:col-span-6 lg:col-start-7">
          <Reveal>
            <h3 className="fx-label text-[0.75rem] text-fx-mute-dark">{boardLabel}</h3>
          </Reveal>
          <RevealGroup as="ul" stagger={0.07} className="mt-5 border-t border-fx-line-dark">
            {routes.map((route) => (
              <RevealItem as="li" key={route.type} y={10}>
                <Link
                  href={route.href}
                  className="group/route grid min-h-11 grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-b border-fx-line-dark py-5 md:py-6"
                >
                  <span className="min-w-0">
                    <span className="fx-wide block text-[clamp(1.25rem,2.1vw,1.85rem)] text-white [overflow-wrap:break-word] transition-colors duration-200 group-hover/route:text-fx-accent">
                      {route.label}
                    </span>
                    <span className="mt-2 block text-[0.9375rem] leading-relaxed text-fx-mute-dark">{route.description}</span>
                  </span>
                  <span
                    aria-hidden
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/35 text-white transition-[background-color,border-color,color] duration-200 group-hover/route:border-fx-accent group-hover/route:bg-fx-accent group-hover/route:text-fx-ink"
                  >
                    <ArrowRight size={16} weight="bold" className="transition-transform duration-200 ease-[var(--ease-out)] group-hover/route:translate-x-0.5 motion-reduce:transform-none" />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </FxSection>
  );
}
