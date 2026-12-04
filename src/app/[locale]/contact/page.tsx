import { FxPageHero } from "@/components/freight/kit";
import { ContactHeroTruck } from "@/components/freight/pages/contact/hero-truck";
import { InquiryDesk } from "@/components/freight/pages/contact/inquiry-desk";
import { InquiryRoutes } from "@/components/freight/pages/contact/inquiry-routes";
import { contactCopy } from "@/content/freight/contact";
import { loadPage, metadataFor } from "@/lib/page";
import { href } from "@/lib/routes";

export const generateMetadata = metadataFor("contact");

/**
 * Contact, in Freight: a quiet paper hero with the group's truck on the brand
 * ground strip; the four inquiry routes on the brand band, each opening the
 * form with its route chosen; and the inquiry desk on ink (the form and the
 * direct contact), the #inquiry anchor, running into the footer.
 */
export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale, content } = await loadPage(params);
  const { contact, inquiry, nav, common } = content;

  return (
    <>
      {/* The truck stands low, under the title's lines: the title may run across the whole container. */}
      <FxPageHero
        variant="paper"
        fit="container"
        breadcrumb={{
          label: common.breadcrumb,
          items: [{ label: common.breadcrumbHome, href: href(locale, "home") }, { label: nav.labels.contact }],
        }}
        title={contact.hero.title}
        accent={contact.hero.accent}
        intro={contact.hero.intro}
        media={<ContactHeroTruck />}
      />
      <InquiryRoutes locale={locale} heading={contact.routes} types={inquiry.types} />
      <InquiryDesk locale={locale} heading={contactCopy[locale].desk} direct={contact.direct} inquiry={inquiry} />
    </>
  );
}
