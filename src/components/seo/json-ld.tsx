import { company } from "@/content/facts";
import type { SiteContent } from "@/content/types";
import { localeMeta, type Locale } from "@/i18n/config";
import { tradeIds } from "@/lib/routes";
import { siteUrl } from "@/lib/seo";

/**
 * Organization + WebSite structured data.
 *
 * Uses confirmed information only (see src/content/facts.ts and
 * docs/SOURCE_OF_TRUTH.md). Address, phone, founders, founding date and
 * social profiles are deliberately absent until Coalliancex confirms them;
 * `legalName` and `email` appear automatically once they are set in facts.ts
 * / NEXT_PUBLIC_CONTACT_EMAIL. `knowsAbout` lists the trade lines and the green
 * focus the site itself presents, nothing more.
 */
export function JsonLd({ locale, content }: { locale: Locale; content: SiteContent }) {
  const { meta } = content;
  const organizationId = `${siteUrl}/#organization`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: meta.siteName,
        ...(company.legalName ? { legalName: company.legalName } : {}),
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/apple-icon`,
          width: 180,
          height: 180,
        },
        description: meta.description,
        slogan: meta.tagline,
        knowsAbout: [...tradeIds.map((id) => content.trades[id].name), content.home.trade.greenLabel],
        ...(company.email ? { email: company.email } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/${locale}#website`,
        url: `${siteUrl}/${locale}`,
        name: meta.siteName,
        description: meta.description,
        inLanguage: localeMeta[locale].htmlLang,
        publisher: { "@id": organizationId },
      },
    ],
  };

  return <JsonLdScript data={data} />;
}

type Crumb = { name: string; href?: string };

/**
 * BreadcrumbList for an inner page, mirroring the visible breadcrumb. Hrefs
 * are site-relative ("/en/trade"); the last crumb is the current page and,
 * as Google allows, carries no URL.
 */
export function BreadcrumbJsonLd({ crumbs }: { crumbs: Crumb[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      ...(c.href && i < crumbs.length - 1 ? { item: `${siteUrl}${c.href}` } : {}),
    })),
  };
  return <JsonLdScript data={data} />;
}

function JsonLdScript({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so no string value can close the script element.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

