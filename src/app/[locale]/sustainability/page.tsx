import { ArrowDown } from "@phosphor-icons/react/dist/ssr";
import { FxActions, FxButton, FxPageHero } from "@/components/freight/kit";
import { GreenClosing } from "@/components/freight/pages/sustainability/closing";
import { EcosystemRoute } from "@/components/freight/pages/sustainability/ecosystem-route";
import { HeroPlate } from "@/components/freight/pages/sustainability/hero-plate";
import { GreenIntro } from "@/components/freight/pages/sustainability/intro";
import { ModelChain } from "@/components/freight/pages/sustainability/model-chain";
import { PillarLedger } from "@/components/freight/pages/sustainability/pillar-ledger";
import { Principles } from "@/components/freight/pages/sustainability/principles";
import { greenPageCopy } from "@/content/freight/sustainability";
import { photos } from "@/content/media";
import { loadPage, metadataFor } from "@/lib/page";
import { contactHref, href } from "@/lib/routes";

export const generateMetadata = metadataFor("sustainability");

/**
 * Coalliancex Green: the group's strategic trading and investment vertical for
 * sustainable products, technologies and materials. Presented as an area of
 * development within a trading and holding house: no impact figures,
 * certifications or projects are claimed.
 *
 * Freight design. The hero is the kit's FxPageHero (Green band).
 * A sub-brand: its signature bands (the hero, the pillars and
 * the close) are in the Green scope (forest and lime in every theme); the
 * white and soft sections, the group's model band (the theme's brand) and the
 * buttons outside the Green bands follow the active theme.
 * Hero (Green band) → intro and pillar index (paper) → the model (brand) →
 * the ecosystem road (soft) → the pillars ledger and the positioning note
 * (Green ink) → principles (paper) → close (Green band) → footer.
 */
export default async function SustainabilityPage({ params }: PageProps<"/[locale]/sustainability">) {
  const { locale, content } = await loadPage(params);
  const { sustainability: s, greenPillars, common, nav } = content;
  const green = content.home.green;
  const copy = greenPageCopy[locale];

  return (
    <>
      <FxPageHero
        green
        breadcrumb={{
          label: common.breadcrumb,
          items: [{ label: common.breadcrumbHome, href: href(locale, "home") }, { label: nav.labels.sustainability }],
        }}
        label={s.hero.eyebrow}
        title={s.hero.title}
        accent={s.hero.accent}
        intro={s.hero.intro}
        actions={
          <FxActions>
            {/* An in-page jump (the smooth scroller handles the anchor), so a plain link rather than a route link. */}
            <a href="#pillars" className="fx-pill fx-pill-accent max-w-full whitespace-normal py-2.5 sm:whitespace-nowrap sm:py-0">
              {green.primaryCta}
              <ArrowDown size={14} weight="bold" aria-hidden className="shrink-0" />
            </a>
            <FxButton href={contactHref(locale, "partnership")} variant="line">
              {green.secondaryCta}
            </FxButton>
          </FxActions>
        }
        media={<HeroPlate />}
      />
      <GreenIntro title={s.intro.title} accent={s.intro.accent} body={green.body} indexLabel={green.pillarsEyebrow} pillars={greenPillars} />
      <ModelChain title={s.flow.title} accent={s.flow.accent} intro={s.flow.intro} steps={s.flow.steps} />
      <EcosystemRoute title={s.ecosystem.title} accent={s.ecosystem.accent} label={green.stagesLabel} stages={green.stages} pillars={greenPillars} />
      <PillarLedger title={s.pillars.title} accent={s.pillars.accent} intro={s.pillars.intro} pillars={greenPillars} note={s.note} />
      <Principles
        title={s.principles.title}
        accent={s.principles.accent}
        intro={s.principles.intro}
        items={s.principles.items}
        photo={photos.sustainability}
      />
      <GreenClosing
        title={green.statement}
        accent={copy.statementAccent}
        text={green.statementText}
        cta={{ label: green.statementCta, href: contactHref(locale, "partnership") }}
      />
    </>
  );
}
