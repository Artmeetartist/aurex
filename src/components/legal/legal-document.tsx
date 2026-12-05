import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageHero } from "@/components/page/page-hero";
import type { LegalDocument as LegalDocumentContent, SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { href, legalRoutes, type LegalRouteKey } from "@/lib/routes";

const sectionId = (i: number) => `section-${i + 1}`;

/**
 * Shared layout for the legal pages: the date, a sticky index of sections and
 * the sibling documents beside the sections. Sections that name a `slot`
 * render the matching node from `slots` after their paragraphs.
 */
export function LegalDocument<Slot extends string = never>({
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
  const { nav, common, footer } = content;

  return (
    <>
      <PageHero
        hero={doc.hero}
        backdrop={
          <Image
            src="/media/photos/aerial-sea.webp"
            alt=""
            fill
            unoptimized
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        }
        breadcrumb={{ home: common.breadcrumbHome, homeHref: href(locale, "home"), current: nav.labels[route] }}
      />

      <section className="surface-ivory section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="text-[1rem] text-ink/85">{doc.updated}</p>

              {/* Section index for quick scanning on wide screens. */}
              <ol className="mt-8 hidden lg:block">
                {doc.sections.map((s, i) => (
                  <li key={s.title}>
                    <a
                      href={`#${sectionId(i)}`}
                      className="inline-flex min-h-11 items-center text-[1rem] text-ink/75 transition-colors hover:text-ink"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>

              <nav aria-label={footer.legal} className="mt-8 hidden rounded-xl bg-ivory-200 px-6 py-4 lg:block">
                <ul className="flex flex-wrap gap-x-6">
                  {legalRoutes.map((r) => (
                    <li key={r}>
                      <Link
                        href={href(locale, r)}
                        aria-current={r === route ? "page" : undefined}
                        className={cn(
                          "inline-flex min-h-11 items-center text-[1rem] transition-colors",
                          r === route ? "font-medium text-ink underline underline-offset-4" : "text-ink/75 hover:text-ink",
                        )}
                      >
                        {nav.labels[r]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <div className="grid gap-14 md:gap-16 lg:col-span-7 lg:col-start-6">
            {doc.sections.map((s, i) => (
              <section key={s.title} id={sectionId(i)} className="min-w-0 max-w-[65ch] scroll-mt-[calc(var(--header-h)+2rem)]">
                <h2 className="t-display-sm text-ink">{s.title}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)} className="t-body mt-5 text-ink/85">
                    {p}
                  </p>
                ))}
                {s.slot && slots?.[s.slot] && <div className="mt-8">{slots[s.slot]}</div>}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** Label/value register (the operator details, the cookie list on phones) on a tone-step panel. */
export function FactRegister({ rows, pending }: { rows: { label: string; value: ReactNode | null }[]; pending: string }) {
  return (
    <dl className="grid gap-5 rounded-xl bg-ivory-200 p-6 md:p-8">
      {rows.map((row) => (
        <div key={row.label} className="grid gap-1 sm:grid-cols-[12rem_1fr] sm:items-baseline sm:gap-6">
          <dt className="t-small font-medium text-ink/75">{row.label}</dt>
          <dd className={cn("text-[1rem]", row.value ? "text-ink" : "italic text-ink/75")}>{row.value ?? pending}</dd>
        </div>
      ))}
    </dl>
  );
}
