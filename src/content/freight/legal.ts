import type { Locale } from "@/i18n/config";

/**
 * Interface labels for the Freight legal documents and the 404 page, in every
 * locale. The documents' own text, titles and dates stay in the content model
 * (content.legal / privacy / terms / cookies, content.notFound); these are only
 * the functional labels the Freight layouts add around them.
 */

export type FxLegalCopy = {
  /** Accessible name of the bar that switches between the four legal documents. */
  documents: string;
  /** Title of a document's list of sections (sticky on desktop, a disclosure on phones). */
  contents: string;
  /** Label of the link to the following legal document, at the end of each one. */
  nextDocument: string;
};

export type FxNotFoundCopy = {
  /** Words of content.notFound.title set in the accent colour (matched without case or punctuation). */
  accent: string[];
  /** Accessible name of the list of ways on from the 404 (home, trade, contact). */
  routes: string;
};

export const fxLegal: Record<Locale, FxLegalCopy> = {
  en: {
    documents: "Legal documents",
    contents: "Contents",
    nextDocument: "Next document",
  },
  pl: {
    documents: "Dokumenty prawne",
    contents: "Spis treści",
    nextDocument: "Następny dokument",
  },
  nl: {
    documents: "Juridische documenten",
    contents: "Inhoud",
    nextDocument: "Volgend document",
  },
  fr: {
    documents: "Documents juridiques",
    contents: "Sommaire",
    nextDocument: "Document suivant",
  },
};

export const fxNotFound: Record<Locale, FxNotFoundCopy> = {
  // "This page has moved on."
  en: { accent: ["moved", "on."], routes: "Where to go next" },
  // "Tej strony już tu nie ma."
  pl: { accent: ["nie", "ma."], routes: "Dokąd dalej" },
  // "Deze pagina is niet meer hier."
  nl: { accent: ["niet", "meer", "hier."], routes: "Waar u verder kunt" },
  // "Cette page a pris le large."
  fr: { accent: ["pris", "le", "large."], routes: "Où aller ensuite" },
};
