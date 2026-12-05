import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { GlobalReach } from "@/components/home/global-reach";
import { GreenTransition } from "@/components/home/green-transition";
import { Hero } from "@/components/home/hero";
import { Principles } from "@/components/home/principles";
import { TradeLines } from "@/components/home/trade-lines";
import { WhoWeAre } from "@/components/home/who-we-are";
import { WorkWithUs } from "@/components/home/work-with-us";
import { getContent } from "@/content/repository";
import { isLocale } from "@/i18n/config";
import { HERO_BG_COOKIE, heroBgFrom } from "@/lib/hero-bg";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/classic/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "home", await getContent(locale));
}

export default async function HomePage({ params }: PageProps<"/classic/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = await getContent(locale);
  const { reach } = content.home;
  // The visitor's hero background (theme menu), so the first paint is already right.
  const bg = heroBgFrom((await cookies()).get(HERO_BG_COOKIE)?.value);

  return (
    <>
      <Hero locale={locale} content={content} bg={bg} />
      <WhoWeAre locale={locale} content={content} />
      <GlobalReach
        locale={locale}
        content={content}
        heading={{ title: reach.title, intro: reach.intro }}
        footnote={reach.footnote}
        link={{ label: reach.link, route: "presence" }}
      />
      <TradeLines locale={locale} content={content} />
      <GreenTransition locale={locale} content={content} />
      <Principles locale={locale} content={content} />
      <WorkWithUs locale={locale} content={content} />
    </>
  );
}
