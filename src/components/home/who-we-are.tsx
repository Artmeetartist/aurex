import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ScrollText } from "@/components/motion/scroll-text";
import { TextLink } from "@/components/ui/button";
import { ArrowRight } from "@/components/ui/icons";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { href } from "@/lib/routes";

/**
 * Who we are: the group statement, with the three disciplines as a short index
 * beside it (a list, not a row of cards). The link reuses the hero's
 * "Discover the group" label, so the page has one label per destination.
 */
export function WhoWeAre({ locale, content }: { locale: Locale; content: SiteContent }) {
  const { who, hero } = content.home;
  // Pillars in content order: Trading, Holdings, Investment.
  const pillarHref = [href(locale, "trade"), href(locale, "portfolio"), href(locale, "portfolio")];
  return (
    <section aria-labelledby="who-title" className="surface-ivory section-y relative">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-x-10">
        <div className="lg:col-span-7">
          <h2 id="who-title" className="sr-only">
            {who.eyebrow}
          </h2>
          <ScrollText text={who.statement} className="t-display-sm text-ink" />
          <TextLink href={href(locale, "about")} tone="dark" className="mt-8">
            {hero.primaryCta}
          </TextLink>
        </div>

        <RevealGroup as="ul" stagger={0.06} className="hairline border-t lg:col-span-4 lg:col-start-9">
          {who.pillars.map((p, i) => (
            <RevealItem as="li" key={p.title} y={10} className="hairline border-b">
              <Link
                href={pillarHref[i] ?? href(locale, "about")}
                className="group/p flex items-start justify-between gap-6 py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink"
              >
                <span>
                  <span className="t-title block text-ink">{p.title}</span>
                  <span className="t-body mt-2 block text-ink/80">{p.text}</span>
                </span>
                <ArrowRight
                  size={16}
                  className="mt-1.5 shrink-0 text-ink/50 transition-[transform,color] duration-200 ease-out group-hover/p:translate-x-1 group-hover/p:text-ink motion-reduce:transform-none"
                />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
