import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { cn } from "@/lib/cn";

export type FxCrumb = { label: string; href?: string };

/**
 * The breadcrumb trail of an inner page, with its BreadcrumbList structured
 * data. `items` run from home to the current page; the last one is the current
 * page (no link, aria-current). `label` is content.common.breadcrumb.
 * FxPageHero renders it; use it alone only on pages without a hero.
 */
export function FxBreadcrumb({ label, items, className }: { label: string; items: FxCrumb[]; className?: string }) {
  return (
    <nav aria-label={label} className={className}>
      <BreadcrumbJsonLd crumbs={items.map((c) => ({ name: c.label, href: c.href }))} />
      <ol className="flex flex-wrap items-center gap-x-1.5 text-[0.8125rem]">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${c.label}-${i}`} className="flex items-center gap-x-1.5">
              {last || !c.href ? (
                <span aria-current={last ? "page" : undefined} className={cn("fx-label text-[0.6875rem]", last ? "text-fx-on" : "text-fx-on-mute")}>
                  {c.label}
                </span>
              ) : (
                <Link href={c.href} className="fx-label inline-flex min-h-11 items-center text-[0.6875rem] text-fx-on-mute transition-colors duration-200 hover:text-fx-on">
                  {c.label}
                </Link>
              )}
              {!last && <CaretRight size={10} weight="bold" aria-hidden className="text-fx-on-mute" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
