import Image from "next/image";
import { locale as rootLocale } from "next/root-params";
import { MaskText, Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { getContent } from "@/content/repository";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";
import { contactHref, href } from "@/lib/routes";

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
  const { notFound, nav } = await getContent(locale);

  return (
    <section className="surface-ink relative isolate flex min-h-[100svh] items-end overflow-hidden">
      {/* Ships leaving port behind a legibility scrim. */}
      <div aria-hidden className="absolute inset-2 -z-10 overflow-hidden rounded-xl bg-ink-850 md:inset-3">
        <Image
          src="/media/hero/film-16x9.webp"
          alt=""
          fill
          unoptimized
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />
        <div className="scrim-up absolute inset-0" />
        <div className="scrim-right absolute inset-0" />
        <div className="scrim-down absolute inset-x-0 top-0 h-48 opacity-80" />
      </div>

      <div className="container-x pb-20 pt-[calc(var(--header-h)+7rem)] md:pb-28">
        <MaskText as="h1" text={notFound.title} delay={0.1} className="t-display-xl max-w-[13ch] text-ivory" />

        <Reveal delay={0.35} y={16} className="mt-8 max-w-xl">
          <p className="t-lead text-ivory/90">{notFound.text}</p>
        </Reveal>

        <Reveal delay={0.5} y={16} className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={href(locale, "home")} size="lg">
            {notFound.cta}
          </ButtonLink>
          <ButtonLink href={contactHref(locale)} size="lg" variant="outline-light">
            {nav.cta}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
