import type { Metadata } from "next";
import type { SiteContent } from "@/content/types";
import { defaultLocale, localeMeta, locales, type Locale } from "@/i18n/config";
import { routes, tradeSlugs, type RouteKey, type TradeSlugId } from "./routes";

/**
 * Canonical origin. Set NEXT_PUBLIC_SITE_URL in production; on Vercel the
 * production domain is used automatically when it is not set.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export function localizedUrl(locale: Locale, route: RouteKey) {
  return `${siteUrl}/${locale}${routes[route]}`;
}

/**
 * hreflang alternates for a route. The homepage's x-default is the bare domain:
 * "/" picks the visitor's language (cookie, then Accept-Language) and redirects,
 * which is the auto-redirecting homepage case x-default is meant for. Inner
 * pages fall back to English.
 */
export function languageAlternates(route: RouteKey) {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeMeta[l].htmlLang] = localizedUrl(l, route);
  languages["x-default"] = route === "home" ? `${siteUrl}/` : localizedUrl(defaultLocale, route);
  return languages;
}

/**
 * The per-locale share image (src/app/[locale]/opengraph-image.tsx). Inner
 * pages set their own `openGraph`, and metadata merging is shallow, so the
 * file-based image of the [locale] segment is not inherited: every page
 * names it explicitly.
 */
function shareImage(locale: Locale, content: SiteContent) {
  return { url: `${siteUrl}/${locale}/opengraph-image`, width: 1200, height: 630, alt: content.meta.siteName };
}

export function pageMetadata(locale: Locale, route: RouteKey, content: SiteContent): Metadata {
  const page = content.meta.pages[route];
  const url = localizedUrl(locale, route);
  const title = route === "home" ? `${content.meta.siteName} — ${page.title}` : page.title;

  return {
    title: route === "home" ? { absolute: title } : title,
    description: page.description,
    alternates: { canonical: url, languages: languageAlternates(route) },
    openGraph: {
      type: "website",
      url,
      siteName: content.meta.siteName,
      title: route === "home" ? title : `${page.title} — ${content.meta.siteName}`,
      description: page.description,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale),
      images: [shareImage(locale, content)],
    },
    twitter: {
      card: "summary_large_image",
      title: route === "home" ? title : `${page.title} — ${content.meta.siteName}`,
      description: page.description,
      images: [shareImage(locale, content)],
    },
  };
}

export function tradeUrl(locale: Locale, id: TradeSlugId) {
  return `${siteUrl}/${locale}${routes.trade}/${tradeSlugs[id]}`;
}

/** Metadata for a trade-line page (/trade/[slug]). */
export function tradeMetadata(locale: Locale, id: TradeSlugId, content: SiteContent): Metadata {
  const trade = content.trades[id];
  const url = tradeUrl(locale, id);
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeMeta[l].htmlLang] = tradeUrl(l, id);
  languages["x-default"] = tradeUrl(defaultLocale, id);
  const title = content.meta.tradeTitles[id];
  return {
    title,
    description: trade.intro,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      url,
      siteName: content.meta.siteName,
      title: `${title} — ${content.meta.siteName}`,
      description: trade.intro,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale),
      images: [shareImage(locale, content)],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${content.meta.siteName}`,
      description: trade.intro,
      images: [shareImage(locale, content)],
    },
  };
}
