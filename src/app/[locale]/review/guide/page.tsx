import type { Metadata } from "next";
import { FxBreadcrumb, FxCtaBand, FxRise } from "@/components/freight/kit";
import { GuidePlayer } from "@/components/freight/pages/review/guide-video";
import { loadPage } from "@/lib/page";
import { href } from "@/lib/routes";

/**
 * The theme guide on its own page, to send to the client (Fahad): the guide
 * film (public/media/review/guide.mp4) plays here, in the website, then a
 * link on to the design review page. A compact opener (title and intro side
 * by side) instead of the inner pages' large hero, so the film is the page:
 * on a laptop the whole film and its play button show without scrolling.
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
      <section aria-labelledby="page-title" className="fx-tone-paper relative pt-[4.5rem]">
        {/* One width for the opener and the film, so the intro ends where the film does. */}
        <div className="fx-container pb-[clamp(3.5rem,7vw,6rem)] pt-[clamp(1.5rem,3.5vw,2.5rem)]">
          <div className="max-w-[68rem]">
            <FxRise y={10}>
              <FxBreadcrumb
                label={common.breadcrumb}
                items={[
                  { label: common.breadcrumbHome, href: href(locale, "home") },
                  { label: "Design review", href: review },
                  { label: "Theme guide" },
                ]}
              />
            </FxRise>
            <div className="mt-6 grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-10">
              <FxRise delay={0.06} y={12} className="lg:col-span-7">
                <h1 id="page-title" className="fx-wide text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[0.95] text-fx-on">
                  Theme <span className="text-fx-on-accent">guide</span>
                </h1>
              </FxRise>
              <FxRise delay={0.12} y={12} className="lg:col-span-5">
                <p className="max-w-[34rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-on-mute">
                  Fahad, this short film shows how to switch every look of the new website from the Theme menu. Press play to watch it here.
                </p>
              </FxRise>
            </div>
            <FxRise delay={0.18} y={16} className="mt-8 lg:mt-10">
              <div id="guide" className="scroll-mt-[5.5rem]">
                <GuidePlayer />
              </div>
            </FxRise>
          </div>
        </div>
      </section>

      <FxCtaBand
        title="Then choose your favourites"
        accent={["favourites"]}
        intro="The design review page has every option with a note on the idea behind it. Pick one in each group and send your picks to us."
        primary={{ label: "Go to the design review", href: review }}
      />
    </>
  );
}
