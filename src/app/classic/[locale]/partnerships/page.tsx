import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { CtaBand } from "@/components/page/cta-band";
import { PageHero } from "@/components/page/page-hero";
import { ModelCards } from "@/components/sections/partnerships/model-cards";
import { OfferGrid } from "@/components/sections/partnerships/offer-grid";
import { ProcessSteps } from "@/components/sections/partnerships/process-steps";
import { SeekList } from "@/components/sections/partnerships/seek-list";
import { SectionHeading } from "@/components/ui/section-heading";
import { loadPage, metadataFor } from "@/lib/page";
import { contactHref, href } from "@/lib/routes";

export const generateMetadata = metadataFor("partnerships");

/** A still of the trade corridors, shown at its own resolution so it is never blown up. */
function Still({ name, eager = false }: { name: string; eager?: boolean }) {
  return (
    <Image
      src={`/media/photos/${name}.webp`}
      alt=""
      fill
      unoptimized
      sizes="100vw"
      {...(eager ? { loading: "eager", fetchPriority: "high" } : {})}
      className="object-cover"
    />
  );
}

export default async function PartnershipsPage({ params }: PageProps<"/classic/[locale]/partnerships">) {
  const { locale, content } = await loadPage(params);
  const { partnerships, nav, common } = content;

  return (
    <>
      <PageHero
        hero={partnerships.hero}
        backdrop={<Still name="aerial-connected" eager />}
        breadcrumb={{ home: common.breadcrumbHome, homeHref: href(locale, "home"), current: nav.labels.partnerships }}
      />

      {/* Partnership models: the heading beside a picture of the corridors, then the four routes in.
          On phones the heading starts below the first screen instead of being cut by it. */}
      <section className="surface-ivory section-y max-md:pt-[max(4.5rem,calc(12svh+1rem))]">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
            <SectionHeading
              title={partnerships.models.title}
              intro={partnerships.models.intro}
              tone="dark"
              className="lg:col-span-6"
            />
            <Reveal
              delay={0.1}
              className="relative aspect-[16/9] overflow-hidden rounded-xl bg-ivory-300 lg:col-span-6 lg:col-start-7 lg:aspect-[2/1]"
            >
              <Still name="aerial-portland" />
            </Reveal>
          </div>
          <ModelCards locale={locale} content={content} className="mt-14 md:mt-20" />
        </div>
      </section>

      {/* What Coalliancex brings, then what it looks for beside a picture of the sea lanes. */}
      <section className="surface-ink section-y">
        <div className="container-x">
          <SectionHeading title={partnerships.offer.title} intro={partnerships.offer.intro} />
          <OfferGrid items={partnerships.offer.items} className="mt-14 md:mt-20" />

          <div className="mt-24 grid gap-12 md:mt-32 lg:grid-cols-12 lg:gap-x-6">
            <div className="lg:col-span-6">
              <SectionHeading title={partnerships.seek.title} intro={partnerships.seek.intro} />
              <Reveal delay={0.1} className="relative mt-10 aspect-[3/2] overflow-hidden rounded-xl bg-ink-850 md:mt-12">
                <Still name="aerial-coast" />
              </Reveal>
            </div>
            <SeekList items={partnerships.seek.items} className="lg:col-span-6 lg:col-start-7" />
          </div>
        </div>
      </section>

      {/* Process: the heading and a picture of the land routes beside the four steps. */}
      <section className="surface-ivory section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-6">
            <SectionHeading title={partnerships.process.title} intro={partnerships.process.intro} tone="dark" />
            <Reveal delay={0.1} className="relative mt-10 aspect-[4/3] overflow-hidden rounded-xl bg-ivory-300 md:mt-12">
              <Still name="aerial-land" />
            </Reveal>
          </div>
          <ProcessSteps steps={partnerships.process.steps} className="lg:col-span-6 lg:col-start-7" />
        </div>
      </section>

      <CtaBand
        title={partnerships.cta.title}
        intro={partnerships.cta.intro}
        primary={{ label: partnerships.cta.primary, href: contactHref(locale, "partnership") }}
      />
    </>
  );
}
