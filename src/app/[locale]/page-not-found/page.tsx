import type { Metadata } from "next";
import { FxNotFound } from "@/components/freight/pages/errors/not-found-view";
import { getContent } from "@/content/repository";
import { isLocale } from "@/i18n/config";
import { loadPage } from "@/lib/page";

/**
 * The localized 404, as a static page (one per locale, server-rendered).
 *
 * src/proxy.ts rewrites every unknown Freight URL (/en/does-not-exist,
 * /fr/trade/nope) to this page with status 404, so the visitor keeps the
 * address they typed and gets the branded page in their language, already
 * in the HTML. (A notFound() thrown by a page under the dynamic [locale] root
 * layout makes Next 16 answer with an empty error shell that only the
 * browser fills in, so [locale]/not-found.tsx stays as the fallback for
 * what the proxy does not see, such as paths with a file extension.)
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { notFound } = await getContent(locale);
  // The layout's template adds " — Coalliancex".
  return { title: notFound.title, robots: { index: false, follow: true } };
}

export default async function PageNotFound({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, content } = await loadPage(params);
  return <FxNotFound locale={locale} content={content} />;
}
