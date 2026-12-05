import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { FreightHome } from "@/components/freight/freight-home";
import { isHeroId } from "@/components/freight/hero-ids";
import { getContent } from "@/content/repository";
import { isLocale } from "@/i18n/config";
import { HERO_BG_COOKIE, heroBgFrom } from "@/lib/hero-bg";
import { pageMetadata } from "@/lib/seo";

/**
 * The home with a visitor's chosen hero (Night, Motion or Video; Video also
 * reads the saved hero background). Never linked and
 * never addressed directly: src/proxy.ts rewrites the home URL (/en, /pl …)
 * here when the cookie cx_fx_hero says so, and answers 404 to /<locale>/hero/...
 * Rendered per request, like Classic: a static page served under a rewrite
 * would hydrate with the wrong pathname (navigation state, language links).
 * Metadata is the home's own, so the canonical URL stays the home.
 */
export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return [{ hero: "night" }, { hero: "motion" }, { hero: "video" }];
}

export async function generateMetadata({ params }: PageProps<"/[locale]/hero/[hero]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "home", await getContent(locale));
}

export default async function HomeWithHero({ params }: PageProps<"/[locale]/hero/[hero]">) {
  const { locale, hero } = await params;
  if (!isLocale(locale) || !isHeroId(hero) || hero === "day") notFound();
  const content = await getContent(locale);
  const heroBg = hero === "video" ? heroBgFrom((await cookies()).get(HERO_BG_COOKIE)?.value) : undefined;
  return <FreightHome locale={locale} content={content} hero={hero} heroBg={heroBg} />;
}
