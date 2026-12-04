import { FxCtaBand, FxHeading, FxNote, FxPageHero, FxSection, Reveal } from "@/components/freight/kit";
import { PresenceAtlas } from "@/components/freight/pages/presence/atlas";
import { PresenceHeroPlate } from "@/components/freight/pages/presence/hero-plate";
import { OfficeRegister } from "@/components/freight/pages/presence/office-register";
import { RouteBoard } from "@/components/freight/pages/presence/route-board";
import { presenceCopy } from "@/content/freight/presence";
import { corridors, markets } from "@/content/facts";
import { loadPage, metadataFor } from "@/lib/page";
import { contactHref, href } from "@/lib/routes";

export const generateMetadata = metadataFor("presence");

/**
 * Global presence, in Freight: the brand band opens on the group's ship
 * sailing east; the markets of focus are a drawn map with Europe at the core
 * and the illustrative corridors as roads (with the register of markets under
 * it); the strategic corridors read as a route board on ink; the office
 * register appears only once an office is confirmed; the brand band closes.
 */
export default async function GlobalPresencePage({ params }: PageProps<"/[locale]/global-presence">) {
  const { locale, content } = await loadPage(params);
  const { presence, nav, common } = content;
  const copy = presenceCopy[locale];

  return (
    <>
      <FxPageHero
        breadcrumb={{
          label: common.breadcrumb,
          items: [{ label: common.breadcrumbHome, href: href(locale, "home") }, { label: nav.labels.presence }],
        }}
        title={presence.hero.title}
        accent={presence.hero.accent}
        intro={presence.hero.intro}
        media={<PresenceHeroPlate />}
      />

      {/* Markets of focus: the map, its legend, the register and the footnote. */}
      <FxSection id="markets" labelledBy="markets-title">
        <FxHeading id="markets-title" title={presence.map.title} accent={presence.map.accent} intro={presence.map.intro} layout="split" />
        <PresenceAtlas
          markets={markets.map(({ id }) => ({ id, ...content.markets[id] }))}
          corridors={corridors}
          legend={content.home.reach.legend}
          mapLabel={copy.mapLabel}
          corridorsLabel={copy.corridors}
        />
        <Reveal className="mt-10 md:mt-12">
          <FxNote>{presence.map.footnote}</FxNote>
        </Reveal>
      </FxSection>

      {/* Strategic corridors. */}
      <FxSection tone="ink" id="corridors" labelledBy="corridors-title">
        <FxHeading id="corridors-title" title={presence.corridors.title} accent={presence.corridors.accent} intro={presence.corridors.intro} layout="split" />
        <RouteBoard items={presence.corridors.items} />
      </FxSection>

      {/* Registered office and representation: rendered only once confirmed in facts.ts. */}
      <OfficeRegister copy={presence.offices} />

      <FxCtaBand
        title={presence.cta.title}
        accent={presence.cta.accent}
        intro={presence.cta.intro}
        primary={{ label: presence.cta.primary, href: contactHref(locale) }}
      />
    </>
  );
}
