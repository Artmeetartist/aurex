import type { Locale } from "@/i18n/config";

/**
 * Interface labels for the Freight Contact page that the shared content model
 * does not carry. The inquiry routes, the form and the direct contact copy
 * still come from src/content/locales; the mailbox from src/content/facts.ts.
 */
export type ContactCopy = {
  /** Heading of the section that holds the inquiry form (an h2); `accent` lists words of it. */
  desk: { title: string; accent: string[] };
};

export const contactCopy: Record<Locale, ContactCopy> = {
  en: { desk: { title: "Share your mandate.", accent: ["mandate."] } },
  pl: { desk: { title: "Cel Państwa zapytania.", accent: ["zapytania."] } },
  nl: { desk: { title: "Deel uw mandaat.", accent: ["mandaat."] } },
  fr: { desk: { title: "Présentez votre mandat.", accent: ["mandat."] } },
};
