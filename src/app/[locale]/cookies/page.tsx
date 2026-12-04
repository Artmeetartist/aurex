import { FxLegalDocument } from "@/components/freight/pages/legal/legal-document";
import { FxCookieName, FxCookieTable } from "@/components/freight/pages/legal/register";
import { LOCALE_COOKIE } from "@/i18n/config";
import { loadPage, metadataFor } from "@/lib/page";

export const generateMetadata = metadataFor("cookies");

export default async function CookiesPage({ params }: PageProps<"/[locale]/cookies">) {
  const { locale, content } = await loadPage(params);
  const { register } = content.cookies;
  const cols = ["name", "purpose", "duration", "category"] as const;
  // The cookie name comes from config, so the policy cannot drift from what the site sets.
  const rows = [{ name: LOCALE_COOKIE, ...register.rows.locale }];

  // Stacked registers on phones, a table from `md` up.
  const table = (
    <FxCookieTable
      caption={register.caption}
      columns={cols.map((key) => ({ key, label: register.columns[key], fit: key === "name" || key === "duration" }))}
      rows={rows.map((row) => ({
        id: row.name,
        cells: { name: <FxCookieName>{row.name}</FxCookieName>, purpose: row.purpose, duration: row.duration, category: row.category },
      }))}
    />
  );

  return <FxLegalDocument locale={locale} route="cookies" doc={content.cookies} content={content} slots={{ register: table }} />;
}
