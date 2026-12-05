import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { LogoMark } from "@/components/brand/logo";
import { company } from "@/content/facts";
import type { SiteContent } from "@/content/types";
import { localeMeta, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { contactHref, href, legalRoutes, tradeHref, tradeIds, type RouteKey } from "@/lib/routes";
import { FxBackToTop } from "./back-to-top";

/**
 * The site footer, on every page, in the deep ink tone: the group's statement
 * and the contact action, the page links (group, trade lines, inquiry routes),
 * then the rights line, the legal documents, the languages, the signature and
 * back to top. Company details (legal name, mailbox) appear only once they are
 * confirmed in src/content/facts.ts; nothing is shown in their place.
 *
 * `data-journey="connected"` lets the home's journey rail count the footer as
 * its last stage; elsewhere it is inert.
 */
export function FxFooter({ locale, content }: { locale: Locale; content: SiteContent }) {
  const { footer, nav, meta, inquiry, trades, home, contact, common } = content;
  const year = new Date().getFullYear();

  const columns: { title: string; links: { label: string; href: string }[] }[] = [
    {
      title: footer.groups.group,
      links: (["about", "portfolio", "presence", "partnerships"] as RouteKey[]).map((r) => ({ label: nav.labels[r], href: href(locale, r) })),
    },
    {
      title: nav.labels.trade,
      links: [
        ...tradeIds.map((id) => ({ label: trades[id].name, href: tradeHref(locale, id) })),
        { label: home.green.eyebrow, href: href(locale, "sustainability") },
      ],
    },
    {
      title: footer.groups.contact,
      links: [
        ...(["partnership", "investment", "corporate"] as const).map((t) => ({ label: inquiry.types[t].label, href: contactHref(locale, t) })),
        { label: nav.labels.contact, href: href(locale, "contact") },
      ],
    },
  ];

  return (
    <footer data-journey="connected" className="fx-tone-ink">
      <div className="fx-container pb-10 pt-[clamp(4rem,8vw,6.5rem)]">
        <div className="grid gap-14 border-t border-fx-line-dark pt-[clamp(3rem,6vw,4.5rem)] lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Link href={href(locale, "home")} aria-label="Coalliancex" className="inline-flex items-center gap-3 text-white">
              <BrandLogo
                current={
                  <>
                    <LogoMark className="h-8 w-8" />
                    <span className="fx-wide text-[1.125rem] tracking-[0.02em]">Coalliancex</span>
                  </>
                }
                currentClassName="gap-3"
                height={36}
                maxWidth={240}
              />
            </Link>
            <p className="mt-7 max-w-[30rem] text-[1.0625rem] leading-relaxed text-white/80">{footer.statement}</p>
            <Link href={contactHref(locale)} className="fx-pill fx-pill-accent mt-8">
              {nav.cta}
              <ArrowRight size={15} weight="bold" aria-hidden />
            </Link>
            {(company.email || company.legalName) && (
              <div className="mt-8 space-y-1.5 text-[0.9375rem] text-fx-mute-dark">
                {company.legalName && <p>{company.legalName}</p>}
                {company.email && (
                  <p>
                    {contact.direct.emailLabel}{" "}
                    <a href={`mailto:${company.email}`} className="text-white underline decoration-white/35 underline-offset-4 hover:decoration-white">
                      {company.email}
                    </a>
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-7">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="fx-label text-[0.75rem] text-fx-accent">{col.title}</p>
                <ul className="mt-4">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="group/f inline-flex min-h-11 items-center gap-1.5 py-1 text-[0.9375rem] leading-snug text-white/80 transition-colors duration-200 hover:text-white"
                      >
                        {l.label}
                        <ArrowUpRight
                          size={12}
                          weight="bold"
                          aria-hidden
                          className="shrink-0 opacity-0 transition-opacity duration-200 group-hover/f:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-fx-line-dark pt-6 text-[0.8125rem] text-fx-mute-dark lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {year} {meta.siteName}. {footer.rights} <span className="text-white">{meta.signature}</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <nav aria-label={footer.legal}>
              <ul className="flex flex-wrap items-center gap-x-5">
                {legalRoutes.map((r) => (
                  <li key={r}>
                    <Link href={href(locale, r)} className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-white">
                      {nav.labels[r]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={footer.languages}>
              <ul className="flex items-center gap-x-1">
                {locales.map((l) => (
                  <li key={l}>
                    <Link
                      href={`/${l}`}
                      hrefLang={localeMeta[l].htmlLang}
                      lang={localeMeta[l].htmlLang}
                      aria-label={localeMeta[l].native}
                      aria-current={l === locale ? "true" : undefined}
                      className={cn(
                        "fx-label inline-flex min-h-11 min-w-11 items-center justify-center rounded-[6px] text-[0.6875rem] transition-colors duration-200",
                        l === locale ? "text-fx-accent" : "hover:bg-white/8 hover:text-white",
                      )}
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <FxBackToTop label={common.backToTop} />
          </div>
        </div>
      </div>
    </footer>
  );
}
