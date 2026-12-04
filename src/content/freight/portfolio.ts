import type { Locale } from "@/i18n/config";

/**
 * Labels the Freight Portfolio page needs beyond the shared content model.
 * Column names of the holdings register (rendered only once a holding is
 * confirmed in facts.ts). Every locale is required.
 */
export type PortfolioFreightCopy = {
  register: { holding: string; sector: string; summary: string; since: string };
};

export const portfolioFreight: Record<Locale, PortfolioFreightCopy> = {
  en: { register: { holding: "Holding", sector: "Sector", summary: "Summary", since: "Since" } },
  pl: { register: { holding: "Inwestycja", sector: "Sektor", summary: "Opis", since: "Od" } },
  nl: { register: { holding: "Deelneming", sector: "Sector", summary: "Omschrijving", since: "Sinds" } },
  fr: { register: { holding: "Participation", sector: "Secteur", summary: "Description", since: "Depuis" } },
};
