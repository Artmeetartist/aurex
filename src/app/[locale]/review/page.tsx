import type { Metadata } from "next";
import { FxActions, FxButton, FxHeading, FxPageHero, FxSection, FxSteps } from "@/components/freight/kit";
import { DesignReview } from "@/components/freight/pages/review/design-review";
import { GuideVideo } from "@/components/freight/pages/review/guide-video";
import { loadPage } from "@/lib/page";
import { href } from "@/lib/routes";

/**
 * Design review: a private working page for the client (Fahad) that gathers
 * every design option in one place, the seven logo ideas, the two website
 * designs, the four colour themes, the four home page openings and the seven
 * hero backgrounds, with a guide film on how to switch them, lets him
 * try each on the live site, pick one per group and copy his picks to send
 * back. Unlisted: not in the navigation or the sitemap, and noindex. The proxy
 * serves it in Freight whichever design the visitor is trying out. English
 * only (the same copy at every locale's address).
 */
export const metadata: Metadata = {
  title: "Design review",
  robots: { index: false, follow: false },
};

export default async function ReviewPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, content } = await loadPage(params);
  const { common, nav } = content;

  return (
    <>
      <FxPageHero
        variant="paper"
        breadcrumb={{ label: common.breadcrumb, items: [{ label: common.breadcrumbHome, href: href(locale, "home") }, { label: "Design review" }] }}
        title="Choose the direction for Coalliancex"
        accent={["direction"]}
        intro="Fahad, this page gathers every design option in one place: seven logo ideas, two website designs, four colour themes, four home page openings and seven hero backgrounds. Watch the short guide, try them on the real site, pick a favourite in each group, then send your picks to us. We will take the website forward in the direction you choose."
        actions={
          <FxActions>
            <FxButton href="#guide" variant="brand" arrow="right">
              Watch the guide
            </FxButton>
            <FxButton href="#picks" variant="line">
              Go to your picks
            </FxButton>
          </FxActions>
        }
      />

      <GuideVideo />

      <FxSection tone="brand" labelledBy="how-title">
        <FxHeading id="how-title" title="How to review" size="md" />
        <FxSteps
          className="mt-12"
          steps={[
            {
              title: "Look at each option",
              text: "Every option comes with a short note on the idea behind it, its strengths and what to keep in mind.",
            },
            {
              title: "Try them on the real site",
              text: "The links open the live website in each design and home page opening; a colour repaints this page at once.",
            },
            {
              title: "Send us your picks",
              text: "Choose one favourite in each group, add notes if you like, then email your picks to us or copy them into a message.",
            },
          ]}
        />
      </FxSection>

      <DesignReview locale={locale} labels={{ designs: nav.theme.designs, palettes: nav.theme.palettes, heroes: nav.theme.heroes, backgrounds: nav.theme.backgrounds }} />
    </>
  );
}
