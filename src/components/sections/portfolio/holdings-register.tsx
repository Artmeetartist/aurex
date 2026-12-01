import { Reveal } from "@/components/motion/reveal";
import { TextLink } from "@/components/ui/button";
import { StatusTag } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { holdings } from "@/content/facts";
import type { SiteContent } from "@/content/types";
import { cn } from "@/lib/cn";

/**
 * Public register of portfolio holdings, for an ivory surface: a real table
 * (holding · sector · summary · since) that stacks into one block per holding
 * on phones. Only holdings that are formalised and cleared for disclosure live
 * in `facts.holdings`; until then the register renders a neutral empty state,
 * never placeholder rows.
 */
export function HoldingsRegister({ content }: { content: SiteContent }) {
  const copy = content.portfolio.holdings;
  const empty = holdings.length === 0;
  // Published only once holdings are formalised and cleared — no placeholder state.
  if (empty) return null;

  return (
    <div className={cn("container-x", empty && "grid gap-12 lg:grid-cols-2 lg:items-end lg:gap-x-6")}>
      <SectionHeading title={copy.title} intro={copy.intro} tone="dark" />

      {empty ? (
        <Reveal delay={0.1} className="rounded-xl bg-ivory-200 px-7 py-12 sm:px-10 md:px-14 md:py-16">
          <p className="t-display-sm max-w-xl text-ink [text-wrap:pretty]">{copy.empty}</p>
          <StatusTag tone="dark" className="mt-10">
            {content.common.comingSoon}
          </StatusTag>
        </Reveal>
      ) : (
        <Reveal className="mt-14 md:mt-20">
          <table aria-label={copy.title} className="w-full border-collapse border-t border-ink/15 text-left">
            <tbody>
              {holdings.map((h) => (
                <tr key={h.name} className="block border-b border-ink/15 py-6 md:table-row md:py-0">
                  <th scope="row" className="t-display-sm block font-normal text-ink md:table-cell md:w-[30%] md:py-8 md:pr-6 md:align-top">
                    {h.name}
                  </th>
                  <td className="t-body mt-1.5 block font-medium text-gold-ink md:mt-0 md:table-cell md:w-[22%] md:py-8 md:pr-6 md:pt-[2.35rem] md:align-top">
                    {content.sectors[h.sector].name}
                  </td>
                  <td className="mt-3 block md:mt-0 md:table-cell md:py-8 md:pr-6 md:pt-[2.35rem] md:align-top">
                    <p className="t-body text-ink/85">{h.summary}</p>
                    {h.url && (
                      <TextLink href={h.url} tone="dark" target="_blank" rel="noopener noreferrer" className="mt-4 min-h-11">
                        {content.common.readMore}
                      </TextLink>
                    )}
                  </td>
                  <td className="t-body mt-3 block tabular-nums text-ink/85 md:mt-0 md:table-cell md:w-[8%] md:py-8 md:pt-[2.35rem] md:text-right md:align-top">
                    {h.since}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      )}
    </div>
  );
}
