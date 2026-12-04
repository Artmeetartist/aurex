import { ArrowRight, Cookie, FileText, Scales, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { FxButton, FxPageHero, FxRise, longestWordEm, Reveal } from "@/components/freight/kit";
import { fxLegal } from "@/content/freight/legal";
import type { LegalDocument as LegalDocumentContent, SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { contactHref, href, legalRoutes, type LegalRouteKey } from "@/lib/routes";
import { FxLegalContents } from "./contents";

/** Section anchors, unchanged from the live design so existing #section-n links keep working. */
const sectionId = (i: number) => `section-${i + 1}`;

/** One drawn mark per document, in the tab bar. */
const ICONS: Record<LegalRouteKey, ComponentType<IconProps>> = {
  legal: Scales,
  privacy: ShieldCheck,
  terms: FileText,
  cookies: Cookie,
};

/**
 * A legal document in the Freight design (Read mode). The four documents are
 * one set, filed like a folder:
 *
 * 1. a quiet paper hero (breadcrumb, title, intro, the document's date) whose
 *    brand ground strip runs into; the four titles share one size in each
 *    language, fitted to the widest word of the set
 * 2. the document bar, a brand band of folder tabs, one per document; the
 *    open document's tab is paper and opens straight into
 * 3. the text: sections numbered as clauses, at a reading measure, with the
 *    contents beside it (sticky, marking the section being read) from lg and
 *    as a disclosure above it on smaller screens. Sections that name a `slot`
 *    render the matching node from `slots` after their paragraphs.
 * 4. the next document, on the brand band, with the way to contact.
 *
 * The documents' text is the content model's, exactly as written.
 */
export function FxLegalDocument<Slot extends string = never>({
  locale,
  route,
  doc,
  content,
  slots,
}: {
  locale: Locale;
  route: LegalRouteKey;
  doc: LegalDocumentContent<Slot>;
  content: SiteContent;
  slots?: Record<Slot, ReactNode>;
}) {
  const { nav, common } = content;
  const t = fxLegal[locale];
  const next = legalRoutes[(legalRoutes.indexOf(route) + 1) % legalRoutes.length];
  const nextHero = content[next].hero;
  // One title size for the whole set in this language, fitted to its widest word on phones.
  const fitEm = Math.max(...legalRoutes.map((r) => longestWordEm(content[r].hero.title)));

  return (
    <>
      <FxPageHero
        variant="paper"
        breadcrumb={{
          label: common.breadcrumb,
          items: [{ label: common.breadcrumbHome, href: href(locale, "home") }, { label: nav.labels[route] }],
        }}
        title={doc.hero.title}
        intro={doc.hero.intro}
        fitEm={fitEm}
      >
        <p className="flex items-center gap-3 text-[0.9375rem] text-fx-on-mute">
          <span aria-hidden className="h-[2px] w-6 shrink-0 bg-fx-on-accent" />
          {doc.updated}
        </p>
      </FxPageHero>

      {/* The document bar: the four documents as folder tabs on the brand band. */}
      <nav aria-label={t.documents} className="fx-tone-brand fx-dark">
        <FxRise delay={0.5} y={8} className="fx-container pt-3 md:pt-5">
          <ul className="grid grid-cols-2 gap-2 pb-3 md:flex md:gap-1.5 md:pb-0">
            {legalRoutes.map((r) => {
              const open = r === route;
              const Icon = ICONS[r];
              return (
                <li key={r} className="min-w-0 md:flex-1">
                  <Link
                    href={href(locale, r)}
                    aria-current={open ? "page" : undefined}
                    className={cn(
                      "flex h-full min-h-14 items-center gap-3 rounded-[10px] px-4 py-3 transition-colors duration-200 md:min-h-16 md:rounded-b-none md:px-5",
                      open ? "fx-light bg-fx-paper text-fx-ink" : "bg-white/[0.06] text-white/85 hover:bg-white/[0.12] hover:text-white",
                    )}
                  >
                    {/* Below sm the half-width tabs give the label all the room (Polish and French names are long). */}
                    <Icon size={22} weight="light" aria-hidden className={cn("hidden shrink-0 sm:block", open ? "text-fx-accent-ink" : "text-fx-accent")} />
                    <span className="fx-label min-w-0 text-[0.75rem] hyphens-auto [hyphenate-limit-chars:6_3_3] [overflow-wrap:break-word] md:text-[0.8125rem]">{nav.labels[r]}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </FxRise>
      </nav>

      {/* The text. */}
      <div className="fx-tone-paper">
        <div className="fx-container grid gap-10 pb-[clamp(4.5rem,9vw,7.5rem)] pt-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-12 lg:gap-x-10">
          <div className="min-w-0 lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-28">
              <FxLegalContents label={t.contents} entries={doc.sections.map((s, i) => ({ id: sectionId(i), title: s.title }))} />
            </div>
          </div>

          <article aria-labelledby="page-title" className="min-w-0 lg:col-span-8 xl:col-span-7 xl:col-start-5">
            <div className="max-w-[68ch]">
              {doc.sections.map((s, i) => (
                <section
                  key={s.title}
                  id={sectionId(i)}
                  aria-labelledby={`${sectionId(i)}-title`}
                  className={cn("scroll-mt-28", i > 0 && "mt-10 border-t border-fx-line pt-9 md:mt-12 md:pt-10")}
                >
                  <h2
                    id={`${sectionId(i)}-title`}
                    className="fx-title grid grid-cols-[2.25rem_minmax(0,1fr)] items-baseline gap-x-3 text-[clamp(1.375rem,1.9vw,1.75rem)] text-fx-ink [text-wrap:balance]"
                  >
                    <span className="tabular-nums text-fx-accent-ink">{i + 1}</span>
                    <span className="min-w-0 hyphens-auto [hyphenate-limit-chars:6_3_3] [overflow-wrap:break-word]">{s.title}</span>
                  </h2>
                  <div className="md:pl-12">
                    {s.paragraphs.map((p) => (
                      <p key={p.slice(0, 32)} className="mt-5 text-[1.0625rem] leading-[1.75] text-fx-ink [overflow-wrap:break-word] [text-wrap:pretty]">
                        {p}
                      </p>
                    ))}
                    {s.slot && slots?.[s.slot] && <div className="mt-8">{slots[s.slot]}</div>}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>

      {/* The next document in the set, and the way to ask a question about any of them. */}
      <nav aria-label={t.nextDocument} className="fx-tone-brand fx-dark">
        <div className="fx-container fx-section-tight grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-8">
            <Link href={href(locale, next)} className="group/n block rounded-[6px]">
              <span className="fx-label flex items-center gap-3 text-[0.75rem] text-fx-on-mute">
                <span aria-hidden className="h-[2px] w-6 shrink-0 bg-fx-accent" />
                {t.nextDocument}
              </span>
              <span className="mt-5 flex items-end gap-4">
                <span className="fx-wide min-w-0 text-[clamp(2rem,min(4.6vw,8vh),4.5rem)] text-white hyphens-auto [hyphenate-limit-chars:6_3_3] [overflow-wrap:break-word] [text-wrap:balance]">
                  {nextHero.title}
                </span>
                <span
                  aria-hidden
                  className="mb-[0.35em] grid h-11 w-11 shrink-0 place-items-center rounded-[6px] bg-fx-accent text-fx-ink transition-transform duration-200 ease-[var(--ease-out)] group-hover/n:translate-x-1 motion-reduce:transform-none md:h-14 md:w-14"
                >
                  <ArrowRight size={20} weight="bold" />
                </span>
              </span>
              <span className="mt-5 block max-w-[38rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-on-mute">{nextHero.intro}</span>
            </Link>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4 lg:justify-self-end">
            <FxButton href={contactHref(locale)} variant="line" arrow="up-right" className="whitespace-normal sm:whitespace-nowrap">
              {nav.cta}
            </FxButton>
          </Reveal>
        </div>
      </nav>
    </>
  );
}
