import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { AnchorOnLoad } from "@/components/inquiry/anchor-on-load";
import { InquiryForm } from "@/components/inquiry/inquiry-form";
import { Photo } from "@/components/media/photo";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { PageHero } from "@/components/page/page-hero";
import { ArrowUpRight } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/content/facts";
import { photos, type Photo as PhotoData } from "@/content/media";
import type { SiteContent } from "@/content/types";
import { cn } from "@/lib/cn";
import { loadPage, metadataFor } from "@/lib/page";
import { contactHref, href, inquiryTypes, type InquiryType } from "@/lib/routes";

export const generateMetadata = metadataFor("contact");

/** A picture of the world each route belongs to (never Coalliancex's own office or people). */
const routePhotos: Record<InquiryType, PhotoData> = {
  partnership: photos.warehouse,
  investment: photos.energy,
  corporate: photos.containerShip,
  general: photos.property,
};

/** Direct channel: the published mailbox when confirmed, otherwise the pending note. */
function DirectContact({ direct, className }: { direct: SiteContent["contact"]["direct"]; className?: string }) {
  return (
    <div className={cn("rounded-xl bg-ivory-200 p-7 md:p-8", className)}>
      <h3 className="t-display-sm text-ink">{direct.title}</h3>
      {company.email ? (
        <p className="mt-5">
          <span className="t-small block text-ink/75">{direct.emailLabel}</span>
          <a
            href={`mailto:${company.email}`}
            className="group t-lead mt-1 inline-flex min-h-11 items-center gap-2 break-all text-ink transition-colors hover:text-gold-ink"
          >
            {company.email}
            <ArrowUpRight size={14} className="shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </p>
      ) : (
        <p className="mt-4 text-[1rem] leading-relaxed text-ink/85">{direct.emailPending}</p>
      )}
      <p className="mt-4 text-[1rem] leading-relaxed text-ink/85">{direct.responseNote}</p>
    </div>
  );
}

export default async function ContactPage({ params }: PageProps<"/classic/[locale]/contact">) {
  const { locale, content } = await loadPage(params);
  const { contact, inquiry, nav, common } = content;

  return (
    <>
      <PageHero
        hero={contact.hero}
        backdrop={
          <Image
            src="/media/photos/aerial-air.webp"
            alt=""
            fill
            unoptimized
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        }
        breadcrumb={{ home: common.breadcrumbHome, homeHref: href(locale, "home"), current: nav.labels.contact }}
      />

      {/* On phones the heading starts below the first screen instead of being cut by it. */}
      <section className="surface-ivory section-y max-md:pt-[max(4.5rem,calc(12svh+1rem))]">
        <AnchorOnLoad id="inquiry" />
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-5">
            <SectionHeading title={contact.routes.title} intro={contact.routes.intro} tone="dark" size="md" />

            {/* Each route opens the form with that route already chosen. */}
            <RevealGroup as="ul" stagger={0.06} className="mt-10 grid grid-cols-2 gap-2 md:mt-12">
              {inquiryTypes.map((type) => (
                <RevealItem as="li" key={type} y={10}>
                  <Link
                    href={contactHref(locale, type)}
                    className="group/r flex h-full flex-col overflow-hidden rounded-xl bg-ivory-200 transition-colors duration-300 hover:bg-ivory-300 focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <span className="relative block aspect-[4/3] overflow-hidden bg-ivory-300">
                      <Photo photo={routePhotos[type]} sizes="(min-width: 1024px) 24rem, 60vw" />
                    </span>
                    <span className="flex flex-1 flex-col p-4 sm:p-5 md:p-6">
                      <span className="hyphens-auto break-words text-[1rem] font-medium leading-snug text-ink sm:t-lead">
                        {inquiry.types[type].label}
                      </span>
                      <span className="mt-1.5 hidden text-[1rem] leading-snug text-ink/85 sm:block">
                        {inquiry.types[type].description}
                      </span>
                    </span>
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal delay={0.1} className="mt-8 hidden lg:block">
              <DirectContact direct={contact.direct} />
            </Reveal>
          </div>

          {/* The panel is the column itself, so the form's rows sit on its inner edges. */}
          <Reveal
            id="inquiry"
            y={20}
            className="scroll-mt-[calc(var(--header-h)+1.5rem)] rounded-xl bg-ink-850 p-6 text-ivory sm:p-9 md:p-12 lg:col-span-7 lg:col-start-6"
          >
            <Suspense fallback={null}>
              <InquiryForm locale={locale} inquiry={inquiry} surface="dark" />
            </Suspense>
          </Reveal>

          <DirectContact direct={contact.direct} className="lg:hidden" />
        </div>
      </section>
    </>
  );
}
