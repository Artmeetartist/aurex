import type { Locale } from "@/i18n/config";

/**
 * Interface labels for the Freight Global presence page that the shared
 * content model does not carry. Everything factual (markets, corridors, the
 * footnote) still comes from src/content/locales and src/content/facts.ts.
 */
export type PresenceCopy = {
  /** Accessible name of the drawn map of markets and corridors. */
  mapLabel: string;
  /** Label before the markets a market is linked to by an illustrative corridor. */
  corridors: string;
};

export const presenceCopy: Record<Locale, PresenceCopy> = {
  en: {
    mapLabel: "Diagram of the five markets of focus and the illustrative corridors between them.",
    corridors: "Corridors",
  },
  pl: {
    mapLabel: "Schemat pięciu rynków priorytetowych i poglądowych korytarzy, które je łączą.",
    corridors: "Korytarze",
  },
  nl: {
    mapLabel: "Schema van de vijf focusmarkten en de illustratieve corridors die ze verbinden.",
    corridors: "Corridors",
  },
  fr: {
    mapLabel: "Schéma des cinq marchés prioritaires et des corridors indicatifs qui les relient.",
    corridors: "Corridors",
  },
};
