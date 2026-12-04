import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FxActions, FxButton, FxCtaBand, FxHeading, FxItems, FxPageHero, FxSection } from "@/components/freight/kit";
import { CARGO, rackBays } from "@/components/freight/pages/trade/cargo";
import {
  ApproachBand,
  CategoryManifest,
  MarketsRow,
  OverviewBand,
  PalletStage,
  StandardsRegister,
  StatusLine,
} from "@/components/freight/pages/trade/line";
import { MailShowcase } from "@/components/freight/pages/trade/mail-showcase";
import { TradeRack } from "@/components/freight/pages/trade/rack";
import { RouteDiagram } from "@/components/freight/pages/trade/route";
import { markets } from "@/content/facts";
import { getContent } from "@/content/repository";
import { isLocale } from "@/i18n/config";
import { loadPage } from "@/lib/page";
import { contactHref, href, tradeIdFromSlug, tradeIds, tradeSlugs } from "@/lib/routes";
import { tradeMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return tradeIds.map((id) => ({ slug: tradeSlugs[id] }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/trade/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const id = tradeIdFromSlug(slug);
  if (!isLocale(locale) || !id) return {};
  return tradeMetadata(locale, id, await getContent(locale));
}

/**
 * A trade line, in Freight. One template for every line, with the line's own
 * cargo: the paper hero with the cargo standing on the brand ground strip; the
 * overview and approach on the brand band (LARP lays its mail weave into it);
 * for LARP the mail-armour showcase; the categories as a manifest; how goods
 * move drawn as the road with the truck in the theme's livery, and the markets
 * of focus; the standards register; the counterparts on ink; the other trade
 * lines as the rack; the line's call to action.
 */
export default async function TradeLinePage({ params }: PageProps<"/[locale]/trade/[slug]">) {
  const { slug } = await params;
  const id = tradeIdFromSlug(slug);
  if (!id) notFound();
  const { locale, content } = await loadPage(params);
  const { trades, tradePage, nav, common } = content;
  const trade = trades[id];
  const showcase = trade.showcase;
  const partnership = contactHref(locale, "partnership");

  return (
    <>
      <FxPageHero
        variant="paper"
        breadcrumb={{
          label: common.breadcrumb,
          items: [
            { label: common.breadcrumbHome, href: href(locale, "home") },
            { label: nav.labels.trade, href: href(locale, "trade") },
            { label: trade.name },
          ],
        }}
        title={trade.title}
        accent={trade.accent}
        intro={trade.intro}
        actions={
          <>
            <FxActions>
              <FxButton href={partnership} variant="brand" arrow="right">
                {trade.cta.primary}
              </FxButton>
              <FxButton href={showcase ? "#in-focus" : "#categories"} variant="line">
                {showcase ? showcase.title.replace(/[.!]$/, "") : tradePage.categoriesEyebrow}
              </FxButton>
            </FxActions>
            <StatusLine label={common.status.strategic} className="mt-7" />
          </>
        }
      >
        <PalletStage cargo={CARGO[id]} alt={showcase ? showcase.setCaption : ""} />
      </FxPageHero>

      <OverviewBand trade={trade} labels={tradePage} weave={id === "larp"} />
      <ApproachBand trade={trade} labels={tradePage} />

      {showcase && <MailShowcase showcase={showcase} />}

      <CategoryManifest id={id} trade={trade} labels={tradePage} />

      {/* From origin to market, and where. */}
      <FxSection tone="soft" labelledBy="flow-title">
        <FxHeading id="flow-title" title={tradePage.flowTitle} />
        <RouteDiagram steps={trade.flow} surface="soft" className="mt-[clamp(3rem,6vw,4.5rem)]" />
        <MarketsRow
          heading={tradePage.corridorsEyebrow}
          markets={markets.map((m) => content.markets[m.id].name)}
          href={href(locale, "presence")}
          footnote={common.marketsFootnote}
        />
      </FxSection>

      <StandardsRegister trade={trade} labels={tradePage} />

      <FxSection tone="ink" labelledBy="counterparts-title">
        <FxHeading
          id="counterparts-title"
          title={tradePage.counterpartsTitle}
          layout="split"
          size="md"
          action={
            <FxButton href={partnership} variant="accent" arrow="right">
              {tradePage.counterpartsCta}
            </FxButton>
          }
        />
        <FxItems
          items={trade.counterparts.map((c) => ({
            title: c.title,
            text: c.text,
          }))}
          columns={4}
          className="mt-14"
        />
      </FxSection>

      <FxSection tone="paper" labelledBy="other-title">
        <FxHeading
          id="other-title"
          title={tradePage.otherEyebrow}
          layout="split"
          action={
            <FxButton href={href(locale, "trade")} variant="line" arrow="up-right">
              {tradePage.allTrade}
            </FxButton>
          }
        />
        <TradeRack
          bays={rackBays(locale, content, { exclude: id, green: true })}
          readMore={common.readMore}
          className="mt-[clamp(2.5rem,5vw,4rem)]"
        />
      </FxSection>

      <FxCtaBand title={trade.cta.title} accent={trade.cta.accent} primary={{ label: trade.cta.primary, href: partnership }} />
    </>
  );
}
