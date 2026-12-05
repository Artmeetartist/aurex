import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { FxFooter } from "@/components/freight/footer";
import { FxNav } from "@/components/freight/nav";
import { themeImageCss } from "@/components/freight/theme-media";
import { MotionProvider } from "@/components/providers/motion-provider";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { JsonLd } from "@/components/seo/json-ld";
import { getContent } from "@/content/repository";
import { isLocale, localeMeta, locales } from "@/i18n/config";
import { ContentPreview } from "@/components/content-preview/content-preview";
import { logoScript } from "@/lib/logo-choice";
import { DEFAULT_PALETTE, PALETTES, paletteScript, swatchCss } from "@/lib/palette";
import { contactHref, href, navRoutes, tradeHref, tradeIds } from "@/lib/routes";
import { siteUrl } from "@/lib/seo";
import { sans, wide } from "../fonts";
import "../globals.css";
import "../freight.css";

export const dynamicParams = false;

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

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = await getContent(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `${meta.siteName} — ${meta.pages.home.title}`, template: `%s — ${meta.siteName}` },
    description: meta.description,
    applicationName: meta.siteName,
    formatDetection: { telephone: false, email: false, address: false },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    verification: searchVerification,
  };
}

export const viewport: Viewport = {
  // The default theme's brand band; the head script swaps it for the visitor's saved theme.
  themeColor: PALETTES.find((p) => p.id === DEFAULT_PALETTE)?.themeColor,
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = await getContent(locale);

  return (
    // The whole site is the Freight design (html.fx, src/app/freight.css). data-palette is the
    // colour theme: the head script swaps it for the visitor's saved choice before first paint,
    // hence suppressHydrationWarning.
    <html
      lang={localeMeta[locale].htmlLang}
      className={`fx ${sans.variable} ${wide.variable}`}
      data-palette={DEFAULT_PALETTE}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: paletteScript }} />
        <script dangerouslySetInnerHTML={{ __html: logoScript }} />
        {/* Theme-specific pictures (src/components/freight/theme-media.ts): one CSS variable per image and theme. */}
        <style dangerouslySetInnerHTML={{ __html: themeImageCss() + swatchCss }} />
        {/* Without JavaScript, scroll reveals never run: show everything. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}[style*="translateY(1"]{transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <ContentPreview />
        <a
          href="#main"
          className="fx-pill fx-pill-accent fixed left-4 top-4 z-[300] -translate-y-24 focus:translate-y-0 focus:transition-none"
        >
          {content.nav.skipToContent}
        </a>
        <MotionProvider>
          <SmoothScroll anchorOffset={0}>
            <FxNav
              locale={locale}
              homeHref={href(locale, "home")}
              label={content.nav.primaryLabel}
              links={navRoutes.map((route) => ({
                route,
                label: content.nav.labels[route],
                href: href(locale, route),
                description: content.meta.pages[route].description,
                caption: content.meta.pages[route].title,
                trade: route === "trade",
              }))}
              readMore={content.common.readMore}
              trade={{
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
              }}
              cta={{ label: content.nav.cta, short: content.nav.labels.contact, href: contactHref(locale) }}
              menuLabel={content.nav.menu}
              closeLabel={content.nav.close}
              languageLabel={content.nav.language}
              theme={content.nav.theme}
            />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <FxFooter locale={locale} content={content} />
          </SmoothScroll>
        </MotionProvider>
        <JsonLd locale={locale} content={content} />
      </body>
    </html>
  );
}
