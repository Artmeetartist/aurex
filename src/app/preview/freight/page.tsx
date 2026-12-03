import type { Metadata } from "next";
import { cookies } from "next/headers";
import { DesignSwitch } from "@/components/preview/design-switch";
import { FreightHome } from "@/components/preview/freight/freight-home";
import { HERO_COOKIE, isHeroId } from "@/components/preview/freight/hero-ids";
import { getContent } from "@/content/repository";

export const metadata: Metadata = {
  title: "Freight · Coalliancex design preview",
  robots: { index: false, follow: false },
};

/**
 * Homepage preview in the "Freight" design (inspired by an industrial scroll-animation reference).
 * The hero version comes from ?hero= (for sharing a version), else the visitor's last choice.
 */
export default async function FreightPreview({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [content, params, jar] = await Promise.all([getContent("en"), searchParams, cookies()]);
  const asked = params.hero;
  const saved = jar.get(HERO_COOKIE)?.value;
  const hero = isHeroId(asked) ? asked : isHeroId(saved) ? saved : "day";
  return (
    <>
      <FreightHome content={content} hero={hero} />
      <DesignSwitch active="freight" always />
    </>
  );
}
