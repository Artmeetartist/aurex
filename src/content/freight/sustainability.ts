import type { Locale } from "@/i18n/config";

/**
 * Page-only strings for the Freight Coalliancex Green page
 * (src/app/[locale]/sustainability). Everything else on the page comes from
 * the content model (content.sustainability, content.greenPillars,
 * content.home.green). These are presentation details only: the words of the
 * closing statement (content.home.green.statement) that take the accent
 * colour, in each language's own wording of "a changing world".
 */
export type GreenPageCopy = {
  /** Words of `home.green.statement` set in the accent colour. */
  statementAccent: string[];
};

export const greenPageCopy: Record<Locale, GreenPageCopy> = {
  en: { statementAccent: ["changing", "world."] },
  pl: { statementAccent: ["zmieniającego", "się", "świata."] },
  nl: { statementAccent: ["veranderende", "wereld."] },
  fr: { statementAccent: ["monde", "en", "mutation."] },
};
