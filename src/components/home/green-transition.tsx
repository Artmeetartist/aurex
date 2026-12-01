import { GreenStage } from "@/components/green/green-stage";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";

/**
 * Coalliancex Green on the home page: the pinned, scroll-driven maquette of the
 * sustainable commerce ecosystem, ending on its two actions. The pillars, the
 * Source → Trade → Distribute → Invest model and the closing statement live on
 * the Sustainability page, so the home page keeps only the tour.
 * Presented as a strategic area of development, not as operating businesses.
 */
export function GreenTransition({ locale, content }: { locale: Locale; content: SiteContent }) {
  return (
    <section id="green" aria-labelledby="green-title" className="relative bg-forest-950 text-cream">
      <GreenStage locale={locale} content={content} />
    </section>
  );
}
