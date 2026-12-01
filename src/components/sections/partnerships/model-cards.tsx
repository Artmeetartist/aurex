import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ArrowRight } from "@/components/ui/icons";
import { partnerModels } from "@/content/facts";
import type { PartnerModelId, SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { contactHref, type InquiryType } from "@/lib/routes";

/** The inquiry route each partner model opens on the contact form. */
export function inquiryFor(id: PartnerModelId): InquiryType {
  return id === "capital" ? "investment" : id === "corporate" ? "corporate" : "partnership";
}

/** Each route's call to action reuses the matching "Submit a … inquiry" copy. */
export function inquiryLabel(content: SiteContent, type: InquiryType): string {
  const labels: Record<InquiryType, string> = {
    partnership: content.partnerships.cta.primary,
    investment: content.portfolio.cta.primary,
    corporate: content.leadership.cta.primary,
    general: content.nav.cta,
  };
  return labels[type];
}

/**
 * The four partnership models as tone-step tiles: name, summary, typical
 * forms of cooperation and the matching inquiry link. The whole tile is the
 * link. `tone="dark"` for paper, `"light"` for ink.
 */
export function ModelCards({
  locale,
  content,
  tone = "dark",
  className,
}: {
  locale: Locale;
  content: SiteContent;
  tone?: "dark" | "light";
  className?: string;
}) {
  const onInk = tone === "light";
  return (
    <RevealGroup as="ul" stagger={0.06} className={cn("grid gap-6 md:grid-cols-2", className)}>
      {partnerModels.map((id) => {
        const model = content.partnerModels[id];
        const type = inquiryFor(id);
        return (
          <RevealItem as="li" key={id} y={12}>
            <Link
              href={contactHref(locale, type)}
              className={cn(
                "group/m flex h-full flex-col rounded-xl p-7 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 md:p-10",
                onInk
                  ? "bg-ink-850 text-ivory hover:bg-ink-800 focus-visible:outline-gold"
                  : "bg-ivory-200 text-ink hover:bg-ivory-300 focus-visible:outline-gold-ink",
              )}
            >
              <h3 className="t-display-sm">{model.name}</h3>
              <span className={cn("mt-4 block max-w-md text-[1rem] leading-relaxed", onInk ? "text-ivory/85" : "text-ink/85")}>
                {model.summary}
              </span>
              <span className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {model.examples.map((example) => (
                  <span key={example} className="flex items-center gap-2.5 text-[1rem]">
                    <span aria-hidden className={cn("h-1.5 w-1.5 shrink-0 rounded-full", onInk ? "bg-ivory/60" : "bg-gold-ink")} />
                    {example}
                  </span>
                ))}
              </span>
              <span className="mt-auto inline-flex items-center gap-2 pt-10 text-[1rem] font-medium">
                <span
                  className={cn(
                    "underline underline-offset-[0.3em] transition-[text-decoration-color] duration-300",
                    onInk ? "decoration-white/30 group-hover/m:decoration-ivory" : "decoration-ink/30 group-hover/m:decoration-ink",
                  )}
                >
                  {inquiryLabel(content, type)}
                </span>
                <ArrowRight size={14} className="transition-transform duration-300 group-hover/m:translate-x-1 motion-reduce:transform-none" />
              </span>
            </Link>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
