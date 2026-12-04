import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { FxRise, FxRiseMask, cleanWord } from "@/components/freight/kit";
import { fxNotFound } from "@/content/freight/legal";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { contactHref, href } from "@/lib/routes";
import { FxDepartingTruck } from "./truck";

/**
 * The 404 in the Freight world, built like the home's seam: on the white yard
 * the error code is written as a giant word, and the Coalliancex truck rolls
 * out of frame along the line where the yard meets the brand band. On the band:
 * the message (the page's h1, its last words in the accent) and the ways on,
 * set as a route board: home first (the accent tab), then the trade lines and
 * the contact page. Everything is localized from the content model.
 */
export function FxNotFound({ locale, content }: { locale: Locale; content: SiteContent }) {
  const { notFound, nav, tradePage } = content;
  const t = fxNotFound[locale];
  const accent = new Set(t.accent.map(cleanWord));
  const words = notFound.title.split(" ");
  const routes = [
    { label: notFound.cta, href: href(locale, "home"), primary: true },
    { label: tradePage.allTrade, href: href(locale, "trade"), primary: false },
    { label: nav.cta, href: contactHref(locale), primary: false },
  ];

  return (
    <section aria-labelledby="not-found-title" className="flex min-h-[100svh] flex-col">
      {/* The yard: the code as a giant word, and the truck leaving along the seam. */}
      <div className="fx-tone-paper relative h-[clamp(21rem,54svh,36rem)] shrink-0 overflow-hidden">
        <div className="fx-container relative h-full pt-[calc(4.5rem+clamp(1rem,3vh,2.5rem))]">
          <FxRise y={12}>
            <p aria-hidden className="fx-wide text-[clamp(7.5rem,min(25vw,38svh),24rem)] leading-[0.8] text-fx-grey">
              {notFound.eyebrow}
            </p>
          </FxRise>
        </div>
        <FxDepartingTruck className="absolute bottom-0 right-[-14vw] w-[clamp(20rem,88vw,30rem)] translate-y-[25%] sm:right-[-6vw] sm:w-[clamp(26rem,62vw,52rem)]" />
      </div>

      {/* The band: the message and the ways on. */}
      <div className="fx-tone-brand fx-dark flex-1">
        <div className="fx-container grid gap-12 pb-[clamp(3.5rem,7vw,5.5rem)] pt-[clamp(2.75rem,5vw,4.5rem)] lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <h1
              id="not-found-title"
              className="fx-wide max-w-[16ch] text-[clamp(2.25rem,min(5.2vw,9vh),5rem)] text-white hyphens-auto [overflow-wrap:break-word] [text-wrap:balance]"
            >
              {words.map((w, i) => (
                <span key={i}>
                  <FxRiseMask delay={0.2 + i * 0.04} className={cn("inline-block align-bottom", accent.has(cleanWord(w)) && "text-fx-accent")}>
                    {w}
                  </FxRiseMask>
                  {i < words.length - 1 && " "}
                </span>
              ))}
            </h1>
            <FxRise delay={0.45}>
              <p className="mt-6 max-w-[36rem] text-[clamp(1.0625rem,1.3vw,1.25rem)] leading-relaxed text-fx-mute-dark">{notFound.text}</p>
            </FxRise>
          </div>

          <FxRise delay={0.55} className="min-w-0 lg:col-span-5">
            <nav aria-label={t.routes}>
              <ul className="border-t border-fx-line-dark">
                {routes.map((r) => (
                  <li key={r.href} className="border-b border-fx-line-dark">
                    <Link
                      href={r.href}
                      className="group/r flex min-h-16 items-center justify-between gap-5 rounded-[6px] py-3 text-white transition-colors duration-200"
                    >
                      <span className="fx-label min-w-0 text-[0.9375rem] [overflow-wrap:break-word] md:text-[1rem]">{r.label}</span>
                      <span
                        aria-hidden
                        className={cn(
                          "grid h-10 w-10 shrink-0 place-items-center rounded-[6px] transition-[translate,background-color,color] duration-200 ease-[var(--ease-out)] group-hover/r:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover/r:translate-x-0",
                          r.primary ? "bg-fx-accent text-fx-ink group-hover/r:bg-fx-accent-hover" : "border border-fx-line-dark text-fx-accent group-hover/r:border-white/40",
                        )}
                      >
                        {r.primary ? <ArrowRight size={18} weight="bold" /> : <ArrowUpRight size={18} weight="bold" />}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </FxRise>
        </div>
      </div>
    </section>
  );
}
