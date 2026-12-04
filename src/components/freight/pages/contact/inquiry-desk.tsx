import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Suspense } from "react";
import { FxHeading, FxSection, Reveal } from "@/components/freight/kit";
import { AnchorOnLoad } from "@/components/inquiry/anchor-on-load";
import { InquiryForm } from "@/components/inquiry/inquiry-form";
import { company } from "@/content/facts";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

/**
 * The inquiry desk on the ink tone (it runs into the footer as one deep block,
 * like the home's close): the heading and the direct contact on the left (the
 * direct contact after the form on phones), the live inquiry form on the right
 * (re-toned for Freight by `.fx-form`). The section is the #inquiry anchor
 * every "contact" link lands on; the form reads ?type= itself (behind its own
 * Suspense), and the honeypot and /api/inquiry are the form's own.
 */
export function InquiryDesk({
  locale,
  heading,
  direct,
  inquiry,
}: {
  locale: Locale;
  heading: { title: string; accent: string[] };
  direct: SiteContent["contact"]["direct"];
  inquiry: SiteContent["inquiry"];
}) {
  return (
    <FxSection tone="ink" id="inquiry" labelledBy="desk-title">
      <AnchorOnLoad id="inquiry" />
      {/* One direct-contact block: after the form on phones, under the heading from lg (grid placement, not a copy). */}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-12">
        <FxHeading id="desk-title" title={heading.title} accent={heading.accent} size="md" className="lg:col-span-4 lg:col-start-1 lg:row-start-1" />

        <Reveal y={20} className="fx-form lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1 xl:col-span-7 xl:col-start-6">
          <Suspense fallback={null}>
            <InquiryForm locale={locale} inquiry={inquiry} surface="dark" />
          </Suspense>
        </Reveal>

        <DirectContact direct={direct} className="lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:self-start" />
      </div>
    </FxSection>
  );
}

/** Direct channel: the published mailbox once it is set in facts.ts, otherwise the pending note. */
function DirectContact({ direct, className }: { direct: SiteContent["contact"]["direct"]; className?: string }) {
  return (
    <div className={cn("border-t border-fx-line-dark pt-7", className)}>
      <h3 className="fx-label text-[0.875rem] text-white">{direct.title}</h3>
      {company.email ? (
        <p className="mt-5">
          <span className="block text-[0.875rem] text-fx-mute-dark">{direct.emailLabel}</span>
          <a
            href={`mailto:${company.email}`}
            className="group/mail mt-1 inline-flex min-h-11 items-center gap-2 break-all text-[1.125rem] text-white underline decoration-white/35 underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-fx-accent"
          >
            {company.email}
            <ArrowUpRight
              size={14}
              weight="bold"
              aria-hidden
              className="shrink-0 transition-transform duration-200 group-hover/mail:-translate-y-0.5 group-hover/mail:translate-x-0.5 motion-reduce:transform-none"
            />
          </a>
        </p>
      ) : (
        <p className="mt-5 max-w-[26rem] text-[1rem] leading-relaxed text-white/85">{direct.emailPending}</p>
      )}
      <p className="mt-4 max-w-[26rem] text-[0.9375rem] leading-relaxed text-fx-mute-dark">{direct.responseNote}</p>
    </div>
  );
}
