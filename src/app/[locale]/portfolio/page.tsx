import Image from "next/image";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaBand } from "@/components/page/cta-band";
import { PageHero } from "@/components/page/page-hero";
import { HoldingsRegister } from "@/components/sections/portfolio/holdings-register";
import { SectorColumns } from "@/components/sections/portfolio/sector-columns";
import { StatusTag } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { holdings } from "@/content/facts";
import { loadPage, metadataFor } from "@/lib/page";
import { contactHref, href } from "@/lib/routes";

export const generateMetadata = metadataFor("portfolio");

export default async function PortfolioPage({ params }: PageProps<"/[locale]/portfolio">) {
  const { locale, content } = await loadPage(params);
  const { portfolio, nav, common } = content;

  return (
    <>
      <PageHero
        hero={portfolio.hero}
        breadcrumb={{ home: common.breadcrumbHome, homeHref: href(locale, "home"), current: nav.labels.portfolio }}
      />

      {/* Investment approach */}
      <section className="surface-ink section-y">
        <div className="container-x">
          <SectionHeading title={portfolio.approach.title} intro={portfolio.approach.intro} />
          <RevealGroup as="ul" stagger={0.06} className="mt-14 grid gap-2 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
            {portfolio.approach.items.map((item) => (
              <RevealItem as="li" key={item.title} y={10} className="rounded-xl bg-ink-850 p-7 md:p-8">
                <h3 className="t-display-sm text-ivory">{item.title}</h3>
                <p className="t-body mt-4 text-ivory/85">{item.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Investment criteria: heading and a picture beside the criteria */}
      <section className="surface-ivory section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <SectionHeading title={portfolio.criteria.title} intro={portfolio.criteria.intro} tone="dark" />
              <Reveal delay={0.15} className="relative mt-10 aspect-[4/3] max-w-xl overflow-hidden rounded-xl bg-ivory-200">
                <Image
                  src="/media/stills/still-sea.webp"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 36rem, 100vw"
                  className="object-cover"
                />
              </Reveal>
            </div>
          </div>
          <RevealGroup as="ul" className="grid content-start gap-2 lg:col-span-6 lg:col-start-7 lg:pt-2">
            {portfolio.criteria.items.map((item) => (
              <RevealItem as="li" key={item} y={10} className="rounded-xl bg-ivory-200 px-6 py-6 md:px-8 md:py-7">
                <p className="t-lead text-ink [text-wrap:pretty]">{item}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Sectors of interest */}
      <section className="surface-ink-deep section-y">
        <div className="container-x">
          <SectionHeading title={portfolio.sectors.title} intro={portfolio.sectors.intro}>
            <StatusTag className="mt-6">{common.status.strategic}</StatusTag>
          </SectionHeading>
          <div className="mt-14 md:mt-20">
            <SectorColumns locale={locale} content={content} />
          </div>
        </div>
      </section>

      {/* Holdings register — rendered only once holdings are formalised */}
      {holdings.length > 0 && (
        <section className="surface-ivory section-y">
          <HoldingsRegister content={content} />
        </section>
      )}

      <CtaBand
        title={portfolio.cta.title}
        intro={portfolio.cta.intro}
        primary={{ label: portfolio.cta.primary, href: contactHref(locale, "investment") }}
      />
    </>
  );
}
