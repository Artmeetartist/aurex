import Image from "next/image";
import { FxActions, FxButton, FxCtaBand, FxMedia, FxPageHero } from "@/components/freight/kit";
import { AboutLeadership } from "@/components/freight/pages/about/about-leadership";
import { AboutName } from "@/components/freight/pages/about/about-name";
import { AboutPrinciples } from "@/components/freight/pages/about/about-principles";
import { AboutStory } from "@/components/freight/pages/about/about-story";
import { AboutStructure, type StructureLine } from "@/components/freight/pages/about/about-structure";
import { divisions, leaders } from "@/content/facts";
import { aboutFreight } from "@/content/freight/about";
import { loadPage, metadataFor } from "@/lib/page";
import { contactHref, href, tradeHref, tradeIds } from "@/lib/routes";

export const generateMetadata = metadataFor("about");

/**
 * About: the group's story in the Freight world. Brand band hero (the coast
 * still re-tinted to the theme's water) → the name taken apart (paper) → the
 * story, ending on the road with the group's truck (soft) → the principles
 * ledger (brand) → the group structure drawn as roads, with the trade lines
 * and Coalliancex Green (paper) → leadership and governance (ink, #leadership;
 * profiles only once confirmed in facts.ts) → the closing call (brand).
 */
export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale, content } = await loadPage(params);
  const { about, leadership, nav, common, tradeHub, trades } = content;
  const copy = aboutFreight[locale];

  const cargo = (file: string) => ({ src: `/media/freight/${file}`, width: 1440, height: 1080 });
  const lineImages: Record<(typeof tradeIds)[number], StructureLine["image"]> = {
    food: cargo("cargo-food.jpg"),
    medical: cargo("cargo-medical.jpg"),
    electronics: cargo("cargo-electronics.jpg"),
    // The group's own product: the mail armour set (a cut-out, no multiply).
    larp: { src: "/media/larp/chainmail-set.webp", width: 1280, height: 1120, cutout: true },
  };
  const lines: StructureLine[] = [
    ...tradeIds.map((id) => ({ id, name: trades[id].name, href: tradeHref(locale, id), image: lineImages[id] })),
    { id: "green", name: tradeHub.green.eyebrow, href: href(locale, "sustainability"), image: cargo("cargo-green.jpg"), green: true },
  ];

  return (
    <>
      <FxPageHero
        breadcrumb={{
          label: common.breadcrumb,
          items: [{ label: common.breadcrumbHome, href: href(locale, "home") }, { label: nav.labels.about }],
        }}
        title={about.hero.title}
        accent={about.hero.accent}
        intro={about.hero.intro}
        actions={
          <FxActions>
            <FxButton href={contactHref(locale)} variant="accent" arrow="right">
              {nav.cta}
            </FxButton>
            <FxButton href="#structure" variant="line">
              {about.structure.eyebrow}
            </FxButton>
          </FxActions>
        }
        media={
          <FxMedia ratio="4 / 3" className="bg-fx-sea lg:!aspect-[4/5]">
            <Image
              src="/media/stills/still-coast.webp"
              alt=""
              fill
              preload
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover object-[38%_50%]"
            />
            {/* The photograph's water and sky take the hue of the theme's sea (light, detail and the photograph's own saturation kept). */}
            <div aria-hidden className="absolute inset-0 bg-fx-sea mix-blend-hue" />
          </FxMedia>
        }
      />

      <AboutName copy={copy} statement={about.statement} />

      <AboutStory title={about.story.title} accent={about.story.accent} paragraphs={about.story.paragraphs} />

      <AboutPrinciples title={about.principles.title} accent={about.principles.accent} items={about.principles.items} />

      <AboutStructure
        title={about.structure.title}
        accent={about.structure.accent}
        intro={about.structure.intro}
        group={{ label: about.structure.groupLabel, text: about.structure.groupText }}
        divisions={divisions.map((d) => ({
          id: d.id,
          title: content.divisions[d.id].short,
          summary: content.divisions[d.id].summary,
          scope: content.divisions[d.id].scope,
          href: href(locale, "trade", d.id),
        }))}
        readMore={common.readMore}
        lines={{ heading: tradeHub.lines.eyebrow, note: tradeHub.lines.note, items: lines }}
      />

      <AboutLeadership approach={leadership.approach} profiles={leadership.profiles} leaders={leaders} governance={about.governance} />

      <FxCtaBand
        title={about.cta.title}
        accent={about.cta.accent}
        primary={{ label: about.cta.primary, href: href(locale, "trade") }}
        secondary={{ label: about.cta.secondary, href: contactHref(locale) }}
      />
    </>
  );
}
