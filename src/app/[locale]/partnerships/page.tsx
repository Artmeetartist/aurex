import { FxActions, FxButton, FxFitTitle, FxPageHero, FxSection, FxSteps, FxStill, Reveal } from "@/components/freight/kit";
import { Exchange } from "@/components/freight/pages/partnerships/exchange";
import { inquiryFor, inquiryLabel } from "@/components/freight/pages/partnerships/inquiry";
import { RouteBoard } from "@/components/freight/pages/partnerships/route-board";
import { RoutesIn } from "@/components/freight/pages/partnerships/routes-in";
import { partnerModels } from "@/content/facts";
import { loadPage, metadataFor } from "@/lib/page";
import { contactHref, href, inquiryTypes } from "@/lib/routes";

export const generateMetadata = metadataFor("partnerships");

/**
 * Partnerships, in Freight. One idea runs through the page: the ways in.
 * The four partner models hang off the group's main road as an interchange
 * (each one link to its inquiry route), the two sides of a partnership face
 * each other on the sea band, the process is an ordered sequence, and the
 * page closes on a route board with every inquiry route of the contact form.
 */
export default async function PartnershipsPage({ params }: PageProps<"/[locale]/partnerships">) {
  const { locale, content } = await loadPage(params);
  const { partnerships, nav, common, inquiry } = content;
  const primary = { label: partnerships.cta.primary, href: contactHref(locale, "partnership") };

  return (
    <>
      <FxPageHero
        breadcrumb={{
          label: common.breadcrumb,
          items: [{ label: common.breadcrumbHome, href: href(locale, "home") }, { label: nav.labels.partnerships }],
        }}
        title={partnerships.hero.title}
        accent={partnerships.hero.accent}
        intro={partnerships.hero.intro}
        actions={
          <FxActions>
            <FxButton href={primary.href} variant="accent" arrow="right">
              {primary.label}
            </FxButton>
            <FxButton href="#routes" variant="line">
              {content.contact.routes.title.replace(/[.!]$/, "")}
            </FxButton>
          </FxActions>
        }
      />

      {/* The four ways in: the corridors in a picture that rises into the band, then an interchange off the group's main road. */}
      <FxSection tone="paper" id="models" labelledBy="models-title" className="overflow-x-clip">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-5">
            <FxFitTitle id="models-title" title={partnerships.models.title} accent={partnerships.models.accent} size="clamp(1.9rem,min(3.4vw,6vh),3.25rem)" />
            {partnerships.models.intro && (
              <p className="mt-5 max-w-[34rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-mute">{partnerships.models.intro}</p>
            )}
          </Reveal>
          {/* Rises through this section's top padding into the hero's bottom padding, stopping 1.75rem short of the
              hero's actions: two long buttons (nl, fr) reach across into these columns. */}
          <div className="relative z-[1] min-w-0 lg:col-span-7 lg:-mt-[calc(clamp(4.5rem,9vw,7.5rem)_+_clamp(3.5rem,8vw,6.5rem)_-_1.75rem)]">
            <FxStill
              src="/media/photos/aerial-connected.webp"
              ratio="16 / 9"
              preload
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="shadow-[0_30px_60px_-32px_color-mix(in_oklab,var(--fx-ink)_55%,transparent)]"
            />
          </div>
        </div>
        <RoutesIn
          ways={partnerModels.map((id) => {
            const model = content.partnerModels[id];
            const type = inquiryFor(id);
            return { id, name: model.name, summary: model.summary, examples: model.examples, href: contactHref(locale, type), cta: inquiryLabel(content, type) };
          })}
        />
      </FxSection>

      {/* What Coalliancex brings and what it looks for, facing each other. */}
      <FxSection tone="sea" labelledBy="offer-title seek-title">
        <Exchange
          offer={{ label: partnerships.offer.eyebrow, title: partnerships.offer.title, accent: partnerships.offer.accent, intro: partnerships.offer.intro, items: partnerships.offer.items }}
          seek={{ label: partnerships.seek.eyebrow, title: partnerships.seek.title, accent: partnerships.seek.accent, intro: partnerships.seek.intro, items: partnerships.seek.items }}
        />
      </FxSection>

      {/* The process, in order. */}
      <FxSection tone="soft" labelledBy="process-title">
        <Reveal>
          <FxFitTitle id="process-title" title={partnerships.process.title} accent={partnerships.process.accent} size="lg" innerClassName="max-w-[22ch]" />
          {partnerships.process.intro && (
            <p className="mt-5 max-w-[36rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-mute">{partnerships.process.intro}</p>
          )}
        </Reveal>
        <FxSteps steps={partnerships.process.steps} className="mt-[clamp(3rem,6vw,4.5rem)]" />
      </FxSection>

      <RouteBoard
        title={partnerships.cta.title}
        accent={partnerships.cta.accent}
        intro={partnerships.cta.intro}
        primary={primary}
        boardLabel={content.contact.routes.eyebrow}
        routes={inquiryTypes.map((type) => ({
          type,
          label: inquiry.types[type].label,
          description: inquiry.types[type].description,
          href: contactHref(locale, type),
        }))}
      />
    </>
  );
}
