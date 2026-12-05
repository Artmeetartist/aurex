import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionProvider } from "@/components/providers/motion-provider";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { JsonLd } from "@/components/seo/json-ld";
import { getContent } from "@/content/repository";
import { isLocale, localeMeta } from "@/i18n/config";
import { ContentPreview } from "@/components/content-preview/content-preview";
import { logoScript } from "@/lib/logo-choice";
import { DEFAULT_PALETTE, paletteScript, swatchCss } from "@/lib/palette";
import { href, tradeHref, tradeIds } from "@/lib/routes";
import { siteUrl } from "@/lib/seo";
import { sans } from "../../fonts";
import { serif } from "../fonts";
import "../../globals.css";

/**
 * CLASSIC: the first Coalliancex website, kept on purpose next to Freight.
 * Do not migrate these pages to the Freight kit; they deliberately use the
 * original design's components (src/components/layout, home, page, sections,
 * trade, ui …). src/proxy.ts serves this tree at the normal URLs to a
 * visitor whose cookie cx_design=classic (set by the theme menu in the header
 * or a ?design=classic link); everyone else gets the Freight pages.
 *
 * Rendered per request: the response is private and never stored by a shared
 * cache, so it can never be served to someone who did not choose it.
 */
export const dynamic = "force-dynamic";

/**
 * Search engine ownership tokens (meta-tag method). Optional: verifying the
 * domain with a DNS TXT record in Google Search Console needs neither.
 */
const searchVerification: Metadata["verification"] = {
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
  ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
    ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
    : {}),
};

export async function generateMetadata({ params }: LayoutProps<"/classic/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = await getContent(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `${meta.siteName} — ${meta.pages.home.title}`, template: `%s — ${meta.siteName}` },
    description: meta.description,
    applicationName: meta.siteName,
    formatDetection: { telephone: false, email: false, address: false },
    // A visitor's choice: never indexed (search engines always get the Freight pages).
    robots: { index: false, follow: false },
    verification: searchVerification,
  };
}

export const viewport: Viewport = {
  themeColor: "#051616",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/classic/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = await getContent(locale);

  return (
    // data-palette: the colour theme. The head script swaps it for the visitor's saved choice
    // before first paint, hence suppressHydrationWarning.
    <html
      lang={localeMeta[locale].htmlLang}
      className={`${sans.variable} ${serif.variable}`}
      data-palette={DEFAULT_PALETTE}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: paletteScript }} />
        <script dangerouslySetInnerHTML={{ __html: logoScript }} />
        {/* The theme menu's current swatch, per colour theme. */}
        <style dangerouslySetInnerHTML={{ __html: swatchCss }} />
        {/* Without JavaScript, scroll reveals never run: show everything. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}[style*="translateY(1"]{transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="grain">
        <ContentPreview />
        <a
          href="#main"
          className="t-eyebrow fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-gold px-5 py-3 text-ink transition-transform focus:translate-y-0 focus:transition-none"
        >
          {content.nav.skipToContent}
        </a>
        <MotionProvider>
          <SmoothScroll>
            <ScrollProgress />
            <SiteHeader
              locale={locale}
              nav={{
                labels: content.nav.labels,
                cta: content.nav.cta,
                menu: content.nav.menu,
                close: content.nav.close,
                language: content.nav.language,
                primaryLabel: content.nav.primaryLabel,
                theme: content.nav.theme,
                trade: {
                  label: content.nav.labels.trade,
                  hubHref: href(locale, "trade"),
                  allLabel: content.tradePage.allTrade,
                  items: tradeIds.map((id) => ({
                    id,
                    name: content.trades[id].name,
                    title: content.trades[id].title,
                    href: tradeHref(locale, id),
                  })),
                  green: {
                    eyebrow: content.home.green.eyebrow,
                    title: content.home.trade.greenLabel,
                    href: href(locale, "sustainability"),
                  },
                },
                pages: content.meta.pages,
                readMore: content.common.readMore,
              }}
            />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <SiteFooter locale={locale} content={content} />
          </SmoothScroll>
        </MotionProvider>
        <JsonLd locale={locale} content={content} />
      </body>
    </html>
  );
}
