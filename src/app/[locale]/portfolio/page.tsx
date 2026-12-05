import { FxActions, FxButton, FxCtaBand, FxFitTitle, FxPageHero, FxSection, FxStill, Reveal } from "@/components/freight/kit";
import { CriteriaList } from "@/components/freight/pages/portfolio/criteria-list";
import { HoldingsRegister } from "@/components/freight/pages/portfolio/holdings-register";
import { SectorRegister } from "@/components/freight/pages/portfolio/sector-register";
import { StackerPlate } from "@/components/freight/pages/portfolio/stacker-plate";
import { Terms } from "@/components/freight/pages/portfolio/terms";
import { holdings, sectors } from "@/content/facts";
import { portfolioFreight } from "@/content/freight/portfolio";
import type { SectorId, SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { contactHref, href, tradeHref } from "@/lib/routes";
import { loadPage, metadataFor } from "@/lib/page";

export const generateMetadata = metadataFor("portfolio");

/** Where each sector leads: its trade-line page, Coalliancex Green, or an investment inquiry. */
function sectorLink(locale: Locale, content: SiteContent, id: SectorId): { href: string; label: string } {
  switch (id) {
    case "food":
    case "medical":
    case "electronics":
    case "larp":
      return { href: tradeHref(locale, id), label: content.home.green.explore };
    case "sustainability":
      return { href: href(locale, "sustainability"), label: content.home.green.primaryCta };
    case "property":
      return { href: contactHref(locale, "investment"), label: content.portfolio.cta.primary };
  }
}

/**
 * Portfolio, in Freight: a disciplined investor's page, set like an investment
 * memo. The approach as four defined terms under the studio plate of the
 * branded machine, the criteria as a screening checklist beside the corridors,
 * the sectors as a register on ink, the holdings register (only once a holding
 * is confirmed in facts.ts) and the invitation to present an opportunity.
 */
export default async function PortfolioPage({ params }: PageProps<"/[locale]/portfolio">) {
  const { locale, content } = await loadPage(params);
  const { portfolio, nav, common } = content;
  const copy = portfolioFreight[locale];
  const investment = { label: portfolio.cta.primary, href: contactHref(locale, "investment") };

  return (
    <>
      <FxPageHero
        breadcrumb={{
          label: common.breadcrumb,
          items: [{ label: common.breadcrumbHome, href: href(locale, "home") }, { label: nav.labels.portfolio }],
        }}
        title={portfolio.hero.title}
        accent={portfolio.hero.accent}
        intro={portfolio.hero.intro}
        actions={
          <FxActions>
            <FxButton href={investment.href} variant="accent" arrow="right">
              {investment.label}
            </FxButton>
          </FxActions>
        }
      />

      {/* Investment approach: the plate rises into the band; the four principles read as defined terms. */}
      <FxSection tone="paper" labelledBy="approach-title">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-5">
            <FxFitTitle id="approach-title" title={portfolio.approach.title} accent={portfolio.approach.accent} size="clamp(1.9rem,min(3.4vw,6vh),3.25rem)" />
            {portfolio.approach.intro && (
              <p className="mt-5 max-w-[34rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-mute">{portfolio.approach.intro}</p>
            )}
          </Reveal>
          <div className="relative z-[1] min-w-0 lg:col-span-6 lg:col-start-7 lg:-mt-[calc(clamp(4.5rem,9vw,7.5rem)+clamp(4rem,10vw,9rem))]">
            <StackerPlate />
          </div>
        </div>
        <div className="mt-[clamp(3rem,6vw,5rem)]">
          <Terms items={portfolio.approach.items} />
        </div>
      </FxSection>

      {/* Investment criteria, beside a picture of the corridors. */}
      <FxSection tone="soft" labelledBy="criteria-title">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="min-w-0 lg:order-2 lg:col-span-7">
            <Reveal>
              <FxFitTitle id="criteria-title" title={portfolio.criteria.title} accent={portfolio.criteria.accent} size="lg" innerClassName="max-w-[22ch]" />
              {portfolio.criteria.intro && (
                <p className="mt-5 max-w-[36rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-mute">{portfolio.criteria.intro}</p>
              )}
            </Reveal>
            <div className="mt-10 md:mt-12">
              <CriteriaList items={portfolio.criteria.items} />
            </div>
          </div>
          <Reveal delay={0.1} className="min-w-0 lg:order-1 lg:col-span-5">
            <FxStill src="/media/photos/aerial-portland.webp" ratio="4 / 5" position="58% 50%" sizes="(min-width: 1024px) 38vw, 100vw" />
          </Reveal>
        </div>
      </FxSection>

      {/* Sectors of interest: a register; every sector is a strategic focus, stated once beside the heading. */}
      <FxSection tone="ink" labelledBy="sectors-title">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-7">
            <FxFitTitle id="sectors-title" title={portfolio.sectors.title} accent={portfolio.sectors.accent} size="lg" />
          </Reveal>
          <Reveal delay={0.1} className="min-w-0 lg:col-span-5 lg:pb-1">
            {portfolio.sectors.intro && <p className="max-w-[36rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-mute-dark">{portfolio.sectors.intro}</p>}
            <p className="fx-label mt-6 inline-flex items-center gap-2.5 rounded-full border border-fx-line-dark px-4 py-2.5 text-[0.6875rem] text-white">
              <span aria-hidden className="h-2 w-2 rounded-full bg-fx-accent" />
              {common.status.strategic}
            </p>
          </Reveal>
        </div>
        <div className="mt-[clamp(3rem,6vw,4.5rem)]">
          <SectorRegister
            rows={sectors.map((s) => {
              const sector = content.sectors[s.id];
              const link = sectorLink(locale, content, s.id);
              return { id: s.id, name: sector.name, summary: sector.summary, focus: sector.focus, href: link.href, link: link.label };
            })}
          />
        </div>
      </FxSection>

      {/* Holdings register: rendered only once holdings are formalised and cleared for disclosure (facts.ts). */}
      {holdings.length > 0 && (
        <FxSection tone="paper" labelledBy="holdings-title">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <Reveal className="min-w-0 lg:col-span-7">
              <FxFitTitle id="holdings-title" title={portfolio.holdings.title} accent={portfolio.holdings.accent} size="lg" />
            </Reveal>
            {portfolio.holdings.intro && (
              <Reveal delay={0.1} className="min-w-0 lg:col-span-5 lg:pb-1">
                <p className="max-w-[36rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-mute">{portfolio.holdings.intro}</p>
              </Reveal>
            )}
          </div>
          <div className="mt-[clamp(3rem,6vw,4.5rem)]">
            <HoldingsRegister
              caption={portfolio.holdings.title}
              columns={copy.register}
              readMore={common.readMore}
              rows={holdings.map((h) => ({ ...h, sector: content.sectors[h.sector].name }))}
            />
          </div>
        </FxSection>
      )}

      <FxCtaBand title={portfolio.cta.title} accent={portfolio.cta.accent} intro={portfolio.cta.intro} primary={investment} />
    </>
  );
}
