import { locale as rootLocale } from "next/root-params";
import { FxNotFound } from "@/components/freight/pages/errors/not-found-view";
import { getContent } from "@/content/repository";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";

/** not-found receives no params; the root param getter gives the locale, English is the fallback. */
async function resolveLocale(): Promise<Locale> {
  try {
    const value = await rootLocale();
    return isLocale(value) ? value : defaultLocale;
  } catch {
    return defaultLocale;
  }
}

export default async function NotFound() {
  const locale = await resolveLocale();
  const content = await getContent(locale);
  return <FxNotFound locale={locale} content={content} />;
}
