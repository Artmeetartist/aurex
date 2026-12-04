import { GlobalReach } from "@/components/home/global-reach";
import { CtaBand } from "@/components/page/cta-band";
import { PageHero } from "@/components/page/page-hero";
import { CorridorGrid } from "@/components/sections/presence/corridor-grid";
import { OfficeRegister } from "@/components/sections/presence/office-register";
import { SectionHeading } from "@/components/ui/section-heading";
import { loadPage, metadataFor } from "@/lib/page";
import { contactHref, href } from "@/lib/routes";

export const generateMetadata = metadataFor("presence");

export default async function GlobalPresencePage({ params }: PageProps<"/classic/[locale]/global-presence">) {
  const { locale, content } = await loadPage(params);
  const { presence, nav, common } = content;

  return (
    <>
      <PageHero
        hero={presence.hero}
        breadcrumb={{ home: common.breadcrumbHome, homeHref: href(locale, "home"), current: nav.labels.presence }}
      />

      {/* Markets of focus */}
      <GlobalReach
        locale={locale}
        content={content}
        heading={{ title: presence.map.title, intro: presence.map.intro }}
        footnote={presence.map.footnote}
        size="lg"
      />

      {/* Strategic corridors */}
      <section className="surface-ivory section-y">
        <div className="container-x">
          <SectionHeading title={presence.corridors.title} intro={presence.corridors.intro} tone="dark" />
          <CorridorGrid items={presence.corridors.items} className="mt-14 md:mt-20" />
        </div>
      </section>

      {/* Registered office & representation — rendered only once confirmed */}
      <OfficeRegister content={content} />

      <CtaBand
        title={presence.cta.title}
        intro={presence.cta.intro}
        primary={{ label: presence.cta.primary, href: contactHref(locale) }}
      />
    </>
  );
}
