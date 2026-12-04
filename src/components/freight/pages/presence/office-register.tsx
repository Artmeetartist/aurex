import { FxHeading, FxSection, Reveal } from "@/components/freight/kit";
import { offices } from "@/content/facts";
import type { SiteContent } from "@/content/types";

/**
 * Registered office and representation, as a real table (role, place,
 * address) that stacks into one block per office on phones. Only confirmed
 * offices live in `facts.offices`; until there is one, the section is not
 * rendered at all (no placeholder state on a public page).
 */
export function OfficeRegister({ copy }: { copy: SiteContent["presence"]["offices"] }) {
  if (offices.length === 0) return null;

  return (
    <FxSection tone="soft" labelledBy="offices-title">
      <FxHeading id="offices-title" title={copy.title} accent={copy.accent} intro={copy.intro} size="md" />
      <Reveal className="mt-12 md:mt-16">
        <table className="w-full border-collapse border-t border-fx-line text-left">
          <caption className="sr-only">{copy.title}</caption>
          <tbody>
            {offices.map((office) => (
              <tr key={`${office.label}-${office.city}`} className="block border-b border-fx-line py-6 md:table-row md:py-0">
                <td className="fx-label block text-[0.75rem] text-fx-mute md:table-cell md:w-[26%] md:py-7 md:pr-6 md:align-top">
                  {office.label}
                </td>
                <th scope="row" className="fx-title mt-2 block text-[clamp(1.2rem,1.6vw,1.45rem)] font-bold text-fx-ink md:mt-0 md:table-cell md:w-[34%] md:py-7 md:pr-6 md:align-top">
                  {office.city}, {office.country}
                </th>
                <td className="mt-3 block md:mt-0 md:table-cell md:py-7 md:align-top">
                  {office.address && <address className="text-[1rem] not-italic leading-relaxed text-fx-mute">{office.address}</address>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </FxSection>
  );
}
