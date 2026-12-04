import { ArrowDown, Buildings, ChatsCircle, Handshake, TrendUp } from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";
import Link from "next/link";
import type { ComponentType } from "react";
import { FxHeading, FxSection, RevealGroup, RevealItem } from "@/components/freight/kit";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { contactHref, inquiryTypes, type InquiryType } from "@/lib/routes";

const ICONS: Record<InquiryType, ComponentType<IconProps>> = {
  partnership: Handshake,
  investment: TrendUp,
  corporate: Buildings,
  general: ChatsCircle,
};

/**
 * The four inquiry routes on the brand band, as the home's disciplines band:
 * ruled columns, an accent icon, the route and who it is for. Each route is
 * one link to the form below with that route already chosen
 * (contactHref(locale, type): ?type=…#inquiry, read by the form).
 */
export function InquiryRoutes({
  locale,
  heading,
  types,
}: {
  locale: Locale;
  heading: SiteContent["contact"]["routes"];
  types: SiteContent["inquiry"]["types"];
}) {
  return (
    <FxSection tone="brand" labelledBy="routes-title">
      <FxHeading id="routes-title" title={heading.title} accent={heading.accent} intro={heading.intro} layout="split" />
      <RevealGroup as="ul" stagger={0.07} className="mt-12 grid grid-cols-[minmax(0,1fr)] border-t border-fx-line-dark sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
        {inquiryTypes.map((type) => {
          const Glyph = ICONS[type];
          return (
            <RevealItem
              as="li"
              key={type}
              y={14}
              className="min-w-0 border-b border-fx-line-dark sm:max-lg:odd:border-r lg:border-b-0 lg:border-l lg:first:border-l-0"
            >
              {/* Phones: one compact row (icon, route, arrow). From sm: a column, as the home's disciplines. */}
              <Link
                href={contactHref(locale, type)}
                className="group/route flex h-full items-start gap-4 rounded-[6px] py-6 transition-colors duration-200 hover:bg-white/[0.06] sm:min-h-[14rem] sm:flex-col sm:gap-0 sm:px-6 sm:py-8 lg:min-h-[17rem] lg:py-9"
              >
                <Glyph
                  size={44}
                  weight="light"
                  aria-hidden
                  className="h-9 w-9 shrink-0 text-fx-accent transition-transform duration-300 ease-[var(--ease-out)] group-hover/route:-translate-y-1 motion-reduce:transform-none sm:h-11 sm:w-11"
                />
                <span className="block min-w-0 flex-1 sm:mb-8 sm:mt-10 sm:flex-none">
                  <span className="fx-label block text-[1.0625rem] text-white [overflow-wrap:break-word] sm:text-[1.25rem]">{types[type].label}</span>
                  <span className="mt-2 block max-w-[22rem] text-[1rem] leading-relaxed text-fx-mute-dark sm:mt-3">{types[type].description}</span>
                </span>
                <span
                  aria-hidden
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-[6px] border border-white/45 text-white transition-[background-color,border-color,color] duration-200 group-hover/route:border-fx-accent group-hover/route:bg-fx-accent group-hover/route:text-fx-ink sm:mt-auto sm:self-start"
                >
                  <ArrowDown size={16} weight="bold" className="transition-transform duration-200 group-hover/route:translate-y-0.5 motion-reduce:transform-none" />
                </span>
              </Link>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </FxSection>
  );
}
