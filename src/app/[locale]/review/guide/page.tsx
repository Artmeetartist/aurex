import type { Metadata } from "next";
import { FxCtaBand, FxPageHero } from "@/components/freight/kit";
import { GuidePlayer } from "@/components/freight/pages/review/guide-video";
import { loadPage } from "@/lib/page";
import { href } from "@/lib/routes";

/**
 * The theme guide on its own page, to send to the client (Fahad): the guide
 * film (public/media/review/guide.mp4) plays here, in the website, with its
 * chapters beside it; the chapters' groups link to the design review page.
 * Unlisted: not in the navigation or the sitemap, and noindex. The proxy
 * serves it in Freight whichever design the visitor is trying out. English
 * only (the same copy at every locale's address).
 */
export const metadata: Metadata = {
  title: "Theme guide",
  robots: { index: false, follow: false },
};

export default async function GuidePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, content } = await loadPage(params);
  const { common } = content;
  const review = `/${locale}/review`;

  return (
    <>
      <FxPageHero
        variant="paper"
        breadcrumb={{
          label: common.breadcrumb,
          items: [
            { label: common.breadcrumbHome, href: href(locale, "home") },
            { label: "Design review", href: review },
            { label: "Theme guide" },
          ],
        }}
        title="Theme guide"
        accent={["guide"]}
        intro="Fahad, this short film shows how to switch every look of the new website from the Theme menu. Press play; each chapter plays on its own."
      >
        <div id="guide" className="mt-8 scroll-mt-[5.5rem]">
          <GuidePlayer reviewHref={review} />
        </div>
      </FxPageHero>

      <FxCtaBand
        title="Then choose your favourites"
        accent={["favourites"]}
        intro="The design review page has every option with a note on the idea behind it. Pick one in each group and send your picks to us."
        primary={{ label: "Go to the design review", href: review }}
      />
    </>
  );
}
