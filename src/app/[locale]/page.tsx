import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FreightHome } from "@/components/freight/freight-home";
import { getContent } from "@/content/repository";
import { isLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "home", await getContent(locale));
}

/**
 * The home, in the Freight design. Statically rendered per locale: no cookies or
 * search params here. The hero version (Day by default) is a previewer-only
 * choice applied on the client (see FxHeroes).
 */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = await getContent(locale);
  return <FreightHome locale={locale} content={content} />;
}
