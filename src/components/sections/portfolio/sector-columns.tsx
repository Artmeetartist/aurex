import Link from "next/link";
import { Photo } from "@/components/media/photo";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ArrowRight } from "@/components/ui/icons";
import { photos, type Photo as PhotoData } from "@/content/media";
import { sectors } from "@/content/facts";
import type { SectorId, SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { contactHref, href, tradeHref } from "@/lib/routes";

/** A photograph of each sector's world (never Coalliancex's own operations). */
const sectorPhoto: Record<SectorId, PhotoData> = {
  food: photos.foodProduce,
  property: photos.property,
  medical: photos.medical,
  electronics: photos.electronics,
  sustainability: photos.sustainability,
  larp: photos.larp,
};

/** Where each sector leads: its trade-line page, Coalliancex Green, or an investment inquiry. */
function sectorLink(locale: Locale, content: SiteContent, id: SectorId): { href: string; label: string } {
  switch (id) {
    case "food":
    case "medical":
    case "electronics":
    case "larp":
      return { href: tradeHref(locale, id), label: content.home.green.explore };
    case "sustainability":
      return { href: href(locale, "sustainability"), label: content.home.green.primaryCta };
    case "property":
      return { href: contactHref(locale, "investment"), label: content.portfolio.cta.primary };
  }
}

/**
 * Sectors of interest as photo cards on a dark surface, each linking to its
 * trade line, Coalliancex Green or an investment inquiry. Every sector is a
 * strategic focus; the page states that once, beside the heading.
 */
export function SectorColumns({ locale, content }: { locale: Locale; content: SiteContent }) {
  return (
    <RevealGroup as="ul" stagger={0.05} className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {sectors.map((s) => {
        const sector = content.sectors[s.id];
        const link = sectorLink(locale, content, s.id);
        return (
          <RevealItem as="li" key={s.id} y={10}>
            <Link
              href={link.href}
              className="group/s flex h-full flex-col overflow-hidden rounded-xl bg-ink-850 transition-colors duration-300 hover:bg-ink-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {/* `sizes` allows for the 3:2 crop of a 16:9 photo, so the source stays sharp. */}
              <div className="relative aspect-[3/2] overflow-hidden bg-ink-800">
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover/s:scale-[1.03] motion-reduce:transform-none">
                  <Photo photo={sectorPhoto[s.id]} sizes="(min-width: 1024px) 45vw, (min-width: 640px) 64vw, 133vw" />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-7 md:p-8">
                <h3 className="t-display-sm text-ivory">{sector.name}</h3>
                <p className="t-body mt-3 text-ivory/85">{sector.summary}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[1rem] font-medium text-ivory">
                  {link.label}
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300 group-hover/s:translate-x-1 motion-reduce:transform-none"
                  />
                </span>
              </div>
            </Link>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
