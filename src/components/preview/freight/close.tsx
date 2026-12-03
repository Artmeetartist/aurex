import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Suspense } from "react";
import { LogoMark } from "@/components/brand/logo";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { InquiryForm } from "@/components/inquiry/inquiry-form";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";

type LinkItem = { label: string; href: string };

/**
 * Connected: the finale. The invitation and the counterparts the group works
 * with sit beside the inquiry form (the live site's form, re-toned for Freight
 * by `.fx-form` in freight.css), so a visitor can get in touch without leaving
 * the page. It runs straight into the footer as one deep cobalt-ink block.
 */
export function FxContact({
  locale,
  inquiry,
  title,
  accent,
  intro,
  partners,
  email,
  direct,
  note,
}: {
  locale: Locale;
  inquiry: SiteContent["inquiry"];
  title: string;
  accent: string[];
  intro: string;
  partners: { heading: string; names: string[]; link: LinkItem };
  email: string | null;
  direct: string;
  note: string;
}) {
  const accentSet = new Set(accent.map(clean));
  return (
    <section
      id="contact"
      aria-labelledby="fx-contact-title"
      data-journey="connected"
      className="fx-dark scroll-mt-20 bg-[var(--fx-ink-2)] text-white"
    >
      <div className="fx-container grid gap-14 pb-[clamp(4rem,8vw,6rem)] pt-[clamp(5rem,10vw,8rem)] lg:grid-cols-12 lg:gap-10">
        <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <Reveal>
            <h2
              id="fx-contact-title"
              className="fx-wide text-[clamp(1.6rem,7.4vw,2.75rem)] [overflow-wrap:break-word] [text-wrap:balance] lg:text-[clamp(2rem,3vw,3.4rem)]"
            >
              {title.split(" ").map((w, i) => (
                <span
                  key={i}
                  className={
                    accentSet.has(clean(w))
                      ? "text-[var(--fx-accent)]"
                      : undefined
                  }
                >
                  {w}{" "}
                </span>
              ))}
            </h2>
            <p className="mt-6 max-w-[30rem] text-[1.0625rem] leading-relaxed text-white/75">
              {intro}
            </p>
          </Reveal>

          <div className="mt-12 max-w-[28rem]">
            <h3 className="fx-label text-[0.875rem] text-white">
              {partners.heading}
            </h3>
            <RevealGroup
              as="ul"
              stagger={0.05}
              className="mt-4 border-t border-[var(--fx-line-dark)]"
            >
              {partners.names.map((name) => (
                <RevealItem
                  as="li"
                  key={name}
                  y={8}
                  className="border-b border-[var(--fx-line-dark)] py-3.5 text-[1rem] text-white/85"
                >
                  {name}
                </RevealItem>
              ))}
            </RevealGroup>
            <Link
              href={partners.link.href}
              className="fx-pill fx-pill-line mt-6 text-white"
            >
              {partners.link.label}
              <ArrowUpRight size={14} weight="bold" aria-hidden />
            </Link>
          </div>

          <div className="mt-10 max-w-[28rem] text-[0.875rem] leading-relaxed text-white/65">
            {email && (
              <p className="mb-3">
                {direct}{" "}
                <a
                  href={`mailto:${email}`}
                  className="text-white underline decoration-white/35 underline-offset-4 hover:decoration-white"
                >
                  {email}
                </a>
              </p>
            )}
            <p>{note}</p>
          </div>
        </div>

        <div className="fx-form lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
          <Suspense fallback={null}>
            <InquiryForm locale={locale} inquiry={inquiry} surface="dark" />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

/** Slim footer: logo, legal links, rights. */
export function FxFooter({
  signature,
  rights,
  legal,
}: {
  signature: string;
  rights: string;
  legal: LinkItem[];
}) {
  return (
    <footer
      data-journey="connected"
      className="fx-dark bg-[var(--fx-ink-2)] text-white"
    >
      <div className="fx-container pb-24 lg:pb-32">
        <div className="flex flex-col gap-6 border-t border-[var(--fx-line-dark)] pt-8 text-[0.8125rem] text-white/65 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 text-white">
            <LogoMark className="h-5 w-5" />
            <span className="fx-wide text-[0.875rem] tracking-[0.02em]">
              Coalliancex
            </span>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            {rights} {signature}
          </p>
        </div>
      </div>
    </footer>
  );
}

function clean(word: string) {
  return word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}
