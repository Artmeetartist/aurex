import { FxActions, FxButton, FxCtaBand, FxHeading, FxNote, FxPageHero, FxSection } from "@/components/freight/kit";
import { rackBays } from "@/components/freight/pages/trade/cargo";
import { DivisionLedger, GreenBand, LineIndex } from "@/components/freight/pages/trade/hub";
import { TradeRack } from "@/components/freight/pages/trade/rack";
import { RouteDiagram } from "@/components/freight/pages/trade/route";
import { AnchorOnLoad } from "@/components/inquiry/anchor-on-load";
import { divisions } from "@/content/facts";
import { loadPage, metadataFor } from "@/lib/page";
import { contactHref, href } from "@/lib/routes";

export const generateMetadata = metadataFor("trade");

/**
 * The trade hub, in Freight: the brand band with an index of every trade line,
 * the lines themselves as a pallet rack (brand uprights, accent beams), how
 * Coalliancex trades as a ledger of its four business areas on ink (each keeps
 * its division anchor), the Coalliancex model drawn as the home's road with the
 * truck in the theme's livery, Coalliancex Green in its own scope, and the
 * partnership call.
 */
export default async function TradePage({ params }: PageProps<"/[locale]/trade">) {
  const { locale, content } = await loadPage(params);
  const { tradeHub, nav, common, home } = content;
  const lines = rackBays(locale, content);

  return (
    <>
      <FxPageHero
        breadcrumb={{
          label: common.breadcrumb,
          items: [{ label: common.breadcrumbHome, href: href(locale, "home") }, { label: nav.labels.trade }],
        }}
        title={tradeHub.hero.title}
        accent={tradeHub.hero.accent}
        intro={tradeHub.hero.intro}
        actions={
          <FxActions>
            <FxButton href={contactHref(locale, "partnership")} variant="accent" arrow="right">
              {tradeHub.cta.primary}
            </FxButton>
          </FxActions>
        }
      >
        <LineIndex label={tradeHub.lines.eyebrow} bays={rackBays(locale, content, { green: true })} />
      </FxPageHero>
      {divisions.map((d) => (
        <AnchorOnLoad key={d.id} id={d.id} />
      ))}
      <AnchorOnLoad id="lines" />

      {/* Trade lines, each with its own page: the rack. */}
      <FxSection id="lines" tone="paper" labelledBy="lines-title">
        <FxHeading id="lines-title" title={tradeHub.lines.title} accent={tradeHub.lines.accent} intro={tradeHub.lines.intro} layout="split" />
        <TradeRack bays={lines} readMore={common.readMore} className="mt-[clamp(3rem,6vw,4.5rem)]" />
        <FxNote className="mt-10">{tradeHub.lines.note}</FxNote>
      </FxSection>

      {/* How Coalliancex trades: the four core business areas. */}
      <FxSection tone="ink" labelledBy="core-title">
        <FxHeading id="core-title" title={tradeHub.core.title} accent={tradeHub.core.accent} intro={tradeHub.core.intro} />
        <DivisionLedger
          scopeLabel={tradeHub.scopeLabel}
          rows={divisions.map((d) => ({
            id: d.id,
            mode: d.mode,
            modeLabel: home.hero.modes[d.mode],
            name: content.divisions[d.id].name,
            summary: content.divisions[d.id].summary,
            scope: content.divisions[d.id].scope,
          }))}
        />
      </FxSection>

      {/* The Coalliancex model: source, trade, distribute, invest. */}
      <FxSection tone="paper" labelledBy="model-title">
        <FxHeading id="model-title" title={tradeHub.connection.title} accent={tradeHub.connection.accent} intro={tradeHub.connection.intro} />
        <RouteDiagram steps={tradeHub.connection.steps} className="mt-[clamp(3rem,6vw,4.5rem)]" />
      </FxSection>

      <GreenBand
        title={tradeHub.green.title}
        accent={tradeHub.green.accent ?? []}
        text={tradeHub.green.text}
        pillars={content.greenPillars ? Object.values(content.greenPillars).map((p) => p.name) : []}
        link={{
          label: tradeHub.green.link,
          href: href(locale, "sustainability"),
        }}
      />

      <FxCtaBand
        tone="soft"
        title={tradeHub.cta.title}
        accent={tradeHub.cta.accent}
        intro={tradeHub.cta.intro}
        primary={{
          label: tradeHub.cta.primary,
          href: contactHref(locale, "partnership"),
        }}
      />
    </>
  );
}
