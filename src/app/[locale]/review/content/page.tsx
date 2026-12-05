import type { Metadata } from "next";
import { ContentEditor } from "@/components/content-review/content-editor";
import { FxActions, FxButton, FxPageHero } from "@/components/freight/kit";
import { getContentRows } from "@/lib/content-review/rows";
import { loadPage } from "@/lib/page";
import { href } from "@/lib/routes";

/**
 * Website text review: a private working page for the client (Fahad) with
 * every line of the site's English copy, page by page. He edits it here
 * (kept in his browser), sees it on the real pages with "Preview" (the
 * pages redraw as he types, src/components/content-preview), and sends it
 * to Deepak by email as a JSON file (/api/content-review). Unlisted: not in
 * the navigation or the sitemap, and noindex. The proxy serves it in
 * Freight whichever design the visitor is trying out. English only.
 */
export const metadata: Metadata = {
  title: "Website text",
  robots: { index: false, follow: false },
};

export default async function ContentReviewPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, content } = await loadPage(params);
  const rows = await getContentRows();
  const { common } = content;

  return (
    <>
      <FxPageHero
        variant="paper"
        breadcrumb={{
          label: common.breadcrumb,
          items: [
            { label: common.breadcrumbHome, href: href(locale, "home") },
            { label: "Design review", href: `/${locale}/review` },
            { label: "Website text" },
          ],
        }}
        title="Edit the website text"
        accent={["text"]}
        intro="Fahad, every line of text on the website is below, page by page. Change the wording in any box: your changes are kept in this browser as you type, and the original stays under each change. Press Preview to see them on the real page, outlined in green; it follows along as you type. When you are done, press Send to Deepak and he gets them by email, as a file. English only: we update the Polish, Dutch and French pages from yours."
        actions={
          <FxActions>
            <FxButton href="#editor" variant="brand" arrow="right">
              Start editing
            </FxButton>
          </FxActions>
        }
      />
      <ContentEditor rows={rows} />
    </>
  );
}
