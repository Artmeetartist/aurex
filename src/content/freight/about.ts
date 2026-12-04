import type { Locale } from "@/i18n/config";

/**
 * About page (Freight) labels that the shared content model does not hold.
 * Every string restates what the page already says in `about.statement`; no
 * new facts. The name moment breaks "Coalliancex" into its three parts (co-,
 * alliance, the x of exchange) with a one-word gloss under each, then shows
 * the full statement in the locale's own words.
 */
export type AboutFreightCopy = {
  /** Visually hidden heading of the name section (the giant word is its visual title). */
  nameHeading: string;
  /** The three parts of the name, in order, as they spell COALLIANCEX. */
  nameParts: { part: string; gloss: string }[];
};

export const aboutFreight: Record<Locale, AboutFreightCopy> = {
  en: {
    nameHeading: "The name",
    nameParts: [
      { part: "Co", gloss: "Together" },
      { part: "Alliance", gloss: "Partners" },
      { part: "X", gloss: "Exchange" },
    ],
  },
  pl: {
    nameHeading: "Nazwa",
    nameParts: [
      { part: "Co", gloss: "Wspólnie" },
      { part: "Alliance", gloss: "Sojusz" },
      { part: "X", gloss: "Wymiana" },
    ],
  },
  nl: {
    nameHeading: "De naam",
    nameParts: [
      { part: "Co", gloss: "Samen" },
      { part: "Alliance", gloss: "Bondgenootschap" },
      { part: "X", gloss: "Uitwisseling" },
    ],
  },
  fr: {
    nameHeading: "Le nom",
    nameParts: [
      { part: "Co", gloss: "Ensemble" },
      { part: "Alliance", gloss: "Partenaires" },
      { part: "X", gloss: "Échange" },
    ],
  },
};
