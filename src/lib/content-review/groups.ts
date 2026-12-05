import { routes, tradeHref } from "@/lib/routes";

/**
 * Content review (/[locale]/review/content): the page where the client edits
 * the website's English text, previews it on the real pages and sends it to
 * us. Shared by the page, its editor and the API route that emails the edits.
 *
 * Every line of copy belongs to one group (a page of the website, or the
 * shared words), found by the first segment(s) of its content key. `path` is
 * where the group's text is seen, for its "Preview this page" link (English,
 * since the edits are English).
 */
export const CONTENT_GROUPS = [
  { id: "home", title: "Home page", prefixes: ["home"], path: `/en${routes.home}` },
  { id: "about", title: "About", prefixes: ["about", "leadership", "divisions", "freight.about"], path: `/en${routes.about}` },
  { id: "trade", title: "Trade overview", prefixes: ["tradeHub", "tradePage", "sectors"], path: `/en${routes.trade}` },
  { id: "trade-food", title: "Trade line: Food", prefixes: ["trades.food"], path: tradeHref("en", "food") },
  { id: "trade-medical", title: "Trade line: Medical", prefixes: ["trades.medical"], path: tradeHref("en", "medical") },
  { id: "trade-electronics", title: "Trade line: Electronic components", prefixes: ["trades.electronics"], path: tradeHref("en", "electronics") },
  { id: "trade-larp", title: "Trade line: LARP & historical goods", prefixes: ["trades.larp"], path: tradeHref("en", "larp") },
  { id: "sustainability", title: "Sustainability", prefixes: ["sustainability", "greenPillars", "freight.sustainability"], path: `/en${routes.sustainability}` },
  { id: "portfolio", title: "Portfolio", prefixes: ["portfolio", "freight.portfolio"], path: `/en${routes.portfolio}` },
  { id: "presence", title: "Global presence", prefixes: ["presence", "markets", "freight.presence"], path: `/en${routes.presence}` },
  { id: "partnerships", title: "Partnerships", prefixes: ["partnerships", "partnerModels"], path: `/en${routes.partnerships}` },
  { id: "contact", title: "Contact and enquiry form", prefixes: ["contact", "inquiry", "freight.contact"], path: `/en${routes.contact}` },
  { id: "site", title: "Menu, footer and shared words", prefixes: ["nav", "footer", "common", "notFound"], path: `/en${routes.home}` },
  { id: "seo", title: "Page titles and descriptions for Google", prefixes: ["meta"], path: `/en${routes.home}` },
  { id: "legal", title: "Legal pages", prefixes: ["legal", "privacy", "terms", "cookies", "freight.legal"], path: `/en${routes.legal}` },
] as const;

export type ContentGroupId = (typeof CONTENT_GROUPS)[number]["id"];

/** One editable line: content key, group, readable label, current English text. */
export type ContentRow = { k: string; g: ContentGroupId; l: string; t: string };

/** The editor's saved work, in the reviewer's browser (localStorage). */
export type ReviewDraft = {
  edits: Record<string, string>;
  notes: Partial<Record<ContentGroupId, string>>;
  name?: string;
  email?: string;
  sent?: { at: string; changes: number };
};

/** localStorage: the reviewer's draft. */
export const REVIEW_STORE = "cx-content-review-v1";

/**
 * localStorage: the edits as [was, now] pairs, for the live preview in the
 * site's other tabs (src/components/content-preview), which redraw on every
 * change through the storage event.
 */
export const LIVE_PREVIEW_STORE = "cx-content-live-v1";

/** The hash that turns a page into a live preview of the draft. */
export const LIVE_PREVIEW_HASH = "#cx-preview=live";

/** Where the edits are emailed (also the address shown if sending fails). */
export const REVIEW_RECIPIENT = "deepak@ownit24.com";

/** Limits shared by the editor and the API route. */
export const REVIEW_LIMITS = { line: 6000, note: 6000, name: 120, email: 200, message: 4000, body: 900_000 } as const;
