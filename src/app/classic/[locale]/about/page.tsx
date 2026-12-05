import Image from "next/image";
import Link from "next/link";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ScrollText } from "@/components/motion/scroll-text";
import { CtaBand } from "@/components/page/cta-band";
import { PageHero } from "@/components/page/page-hero";
import { ApproachColumns } from "@/components/sections/leadership/approach-columns";
import { LeaderProfiles } from "@/components/sections/leadership/leader-profiles";
import { CardArrow } from "@/components/ui/card-arrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { divisions, leaders } from "@/content/facts";
import { loadPage, metadataFor } from "@/lib/page";
import { contactHref, href } from "@/lib/routes";

export const generateMetadata = metadataFor("about");

export default async function AboutPage({ params }: PageProps<"/classic/[locale]/about">) {
  const { locale, content } = await loadPage(params);
  const { about, leadership, nav, common } = content;

  return (
    <>
      <PageHero
        hero={about.hero}
        image="/media/photos/aerial-portland"
        breadcrumb={{ home: common.breadcrumbHome, homeHref: href(locale, "home"), current: nav.labels.about }}
      />

      {/* Name + story: the statement, then the heading and a picture beside the story */}
      <section className="surface-ivory section-y">
        <div className="container-x">
          <ScrollText text={about.statement} className="t-display-sm max-w-[60rem] text-ink" />

          <div className="mt-20 grid gap-12 md:mt-28 lg:grid-cols-12 lg:gap-x-6">
            <div className="lg:col-span-6">
              <SectionHeading title={about.story.title} tone="dark" />
              <Reveal delay={0.15} className="relative mt-10 aspect-[4/3] max-w-xl overflow-hidden rounded-xl bg-ivory-200">
                <Image
                  src="/media/photos/aerial-air.webp"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 48rem, 133vw"
                  className="object-cover"
                />
              </Reveal>
            </div>
            <RevealGroup className="space-y-8 lg:col-span-6 lg:col-start-7">
              {about.story.paragraphs.map((p) => (
                <RevealItem key={p.slice(0, 24)}>
                  <p className="t-lead max-w-[38rem] text-ink/85">{p}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="surface-ink section-y">
        <div className="container-x">
          <SectionHeading title={about.principles.title} />
          <RevealGroup as="ul" stagger={0.06} className="mt-14 grid gap-2 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
            {about.principles.items.map((item) => (
              <RevealItem as="li" key={item.title} y={10} className="rounded-xl bg-ink-850 p-7 md:p-8">
                <h3 className="t-display-sm text-ivory">{item.title}</h3>
                <p className="t-body mt-4 text-ivory/85">{item.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Group structure: the group in ink, its four business areas directly beneath */}
      <section className="surface-ivory section-y">
        <div className="container-x">
          <SectionHeading title={about.structure.title} intro={about.structure.intro} tone="dark" />

          <Reveal className="mt-14 flex flex-wrap items-baseline gap-x-6 gap-y-2 rounded-xl bg-ink px-7 py-7 text-ivory md:mt-20 md:px-8 md:py-8">
            <h3 className="t-display-sm text-ivory">{about.structure.groupLabel}</h3>
            <p className="t-body text-ivory/85">{about.structure.groupText}</p>
          </Reveal>
          <RevealGroup as="ul" stagger={0.06} className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {divisions.map((d) => (
              <RevealItem as="li" key={d.id} y={10}>
                <Link
                  href={href(locale, "trade", d.id)}
                  className="group/card flex h-full flex-col overflow-hidden rounded-xl bg-ivory-200 transition-colors duration-300 hover:bg-ivory-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-ivory-300">
                    <Image
                      src={`${d.image}.webp`}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 64vw, 133vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.03] motion-reduce:transform-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="t-display-sm text-ink">{content.divisions[d.id].short}</h3>
                      <CardArrow />
                    </div>
                    <p className="t-body mt-3 text-ink/85">{content.divisions[d.id].summary}</p>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Governance */}
      <section className="surface-ink-deep section-y">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-x-6">
            <SectionHeading title={about.governance.title} />
            <Reveal delay={0.1} y={12}>
              <p className="t-lead max-w-[38rem] text-ivory/85">{about.governance.intro}</p>
            </Reveal>
          </div>
          <RevealGroup as="ul" className="mt-14 grid gap-x-6 gap-y-12 md:mt-20 md:grid-cols-2">
            {about.governance.items.map((item) => (
              <RevealItem as="li" key={item.title}>
                <h3 className="t-display-sm text-ivory">{item.title}</h3>
                <p className="t-body mt-3 max-w-[34rem] text-ivory/85">{item.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Leadership — approach, and profiles once confirmed */}
      <section id="leadership" className="surface-ivory section-y scroll-mt-20">
        <div className="container-x">
          <SectionHeading
            title={leadership.approach.title}
            intro={leadership.approach.intro}
            tone="dark"
          />
          <ApproachColumns items={leadership.approach.items} className="mt-14 md:mt-20" />
        </div>
      </section>
      {leaders.length > 0 && (
        <section className="surface-ink section-y">
          <LeaderProfiles content={content} />
        </section>
      )}

      <CtaBand
        title={about.cta.title}
        primary={{ label: about.cta.primary, href: href(locale, "trade") }}
        secondary={{ label: about.cta.secondary, href: contactHref(locale) }}
      />
    </>
  );
}
