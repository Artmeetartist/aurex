import { Reveal } from "@/components/motion/reveal";
import { StatusTag } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { offices } from "@/content/facts";
import type { SiteContent } from "@/content/types";

/**
 * Registered office and representation, as a real table (role · place ·
 * address) that stacks into one block per office on phones. Only confirmed
 * offices live in `facts.offices`; until then a compact note renders instead
 * of placeholders.
 */
export function OfficeRegister({ content }: { content: SiteContent }) {
  const copy = content.presence.offices;
  // Published only once offices are confirmed — no placeholder state on a public page.
  if (offices.length === 0) return null;

  return (
    <section aria-label={copy.title} className="section-y bg-ivory-200 text-ink">
      <div className="container-x">
        <SectionHeading title={copy.title} intro={copy.intro} tone="dark" />

        {offices.length === 0 ? (
          <Reveal delay={0.1} className="mt-14 max-w-3xl rounded-xl bg-ivory px-7 py-10 sm:px-10 md:mt-20">
            <p className="t-lead text-ink/85 [text-wrap:pretty]">{copy.empty}</p>
            <StatusTag tone="dark" className="mt-7">
              {content.common.comingSoon}
            </StatusTag>
          </Reveal>
        ) : (
          <Reveal className="mt-14 md:mt-20">
            <table aria-label={copy.title} className="w-full border-collapse border-t border-ink/15 text-left">
              <tbody>
                {offices.map((office) => (
                  <tr key={`${office.label}-${office.city}`} className="block border-b border-ink/15 py-6 md:table-row md:py-0">
                    <td className="t-body block font-medium text-gold-ink md:table-cell md:w-[26%] md:py-7 md:pr-6 md:pt-[2.15rem] md:align-top">
                      {office.label}
                    </td>
                    <th scope="row" className="t-display-sm mt-1.5 block font-normal text-ink md:mt-0 md:table-cell md:w-[34%] md:py-7 md:pr-6 md:align-top">
                      {office.city}, {office.country}
                    </th>
                    <td className="mt-3 block md:mt-0 md:table-cell md:py-7 md:pt-[2.15rem] md:align-top">
                      {office.address && <address className="t-body not-italic text-ink/85">{office.address}</address>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        )}
      </div>
    </section>
  );
}
