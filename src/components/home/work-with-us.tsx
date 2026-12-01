import { Suspense } from "react";
import { InquiryForm } from "@/components/inquiry/inquiry-form";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { TextLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { company, partnerModels } from "@/content/facts";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { href } from "@/lib/routes";

/**
 * Closing section: the invitation and the counterparts the group works with,
 * beside the inquiry form. Replaces the separate partnership cards and contact
 * blocks, so the page ends on one action.
 */
export function WorkWithUs({ locale, content }: { locale: Locale; content: SiteContent }) {
  const copy = content.home.contact;
  const partners = content.home.partnerships;
  const { direct } = content.contact;

  return (
    <section id="contact" className="surface-ivory section-y relative scroll-mt-[var(--header-h)]">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <SectionHeading title={copy.title} intro={copy.intro} tone="dark" size="md" />

          <div className="mt-10 max-w-md">
            <h3 className="t-title text-ink">{partners.eyebrow}</h3>
            <RevealGroup as="ul" stagger={0.05} className="hairline mt-4 border-t">
              {partnerModels.map((id) => (
                <RevealItem as="li" key={id} y={8} className="hairline t-body border-b py-3.5 text-ink/85">
                  {content.partnerModels[id].name}
                </RevealItem>
              ))}
            </RevealGroup>
            <TextLink href={href(locale, "partnerships")} tone="dark" className="mt-3">
              {partners.cta}
            </TextLink>
          </div>

          <Reveal delay={0.15} className="mt-10 max-w-md">
            {company.email && (
              <p className="mb-5 flex flex-col gap-1">
                <span className="t-small text-stone">{copy.direct}</span>
                <a
                  href={`mailto:${company.email}`}
                  className="t-lead inline-flex min-h-11 items-center self-start text-ink underline decoration-ink/30 underline-offset-[6px] transition-[text-decoration-color] duration-200 hover:decoration-ink"
                >
                  {company.email}
                </a>
              </p>
            )}
            <p className="t-small text-stone">{direct.responseNote}</p>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
          <Suspense fallback={null}>
            <InquiryForm locale={locale} inquiry={content.inquiry} surface="light" />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
