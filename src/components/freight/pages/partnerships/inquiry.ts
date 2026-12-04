import type { PartnerModelId, SiteContent } from "@/content/types";
import type { InquiryType } from "@/lib/routes";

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
