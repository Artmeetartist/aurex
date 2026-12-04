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
 * The home, in the Freight design, with the Day hero. Statically rendered per
 * locale: no cookies or search params here. A visitor who picked Night or
 * Motion in the theme menu gets ./hero/[hero] at this same address instead
 * (src/proxy.ts).
 */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = await getContent(locale);
  return <FreightHome locale={locale} content={content} />;
}
