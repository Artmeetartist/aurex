import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/freight/kit";
import type { Holding } from "@/content/facts";

/**
 * The public register of holdings, for the paper tone: a real table (holding,
 * sector, summary, since) that stacks into one block per holding on phones.
 * The page renders it only once a holding is formalised and cleared for
 * disclosure in facts.ts; it never shows placeholder rows.
 */
export function HoldingsRegister({
  caption,
  columns,
  rows,
  readMore,
}: {
  caption: string;
  columns: { holding: string; sector: string; summary: string; since: string };
  rows: (Omit<Holding, "sector"> & { sector: string })[];
  readMore: string;
}) {
  return (
    <Reveal>
      <table className="w-full border-collapse border-t-[3px] border-fx-brand text-left">
        <caption className="sr-only">{caption}</caption>
        <thead className="sr-only md:not-sr-only">
          <tr className="border-b border-fx-line">
            <th scope="col" className="fx-label py-4 pr-6 text-[0.6875rem] text-fx-mute md:w-[30%]">{columns.holding}</th>
            <th scope="col" className="fx-label py-4 pr-6 text-[0.6875rem] text-fx-mute md:w-[22%]">{columns.sector}</th>
            <th scope="col" className="fx-label py-4 pr-6 text-[0.6875rem] text-fx-mute">{columns.summary}</th>
            <th scope="col" className="fx-label py-4 text-right text-[0.6875rem] text-fx-mute md:w-[10%]">{columns.since}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((h) => (
            <tr key={h.name} className="block border-b border-fx-line py-6 md:table-row md:py-0">
              <th scope="row" className="fx-title block text-[clamp(1.2rem,1.6vw,1.45rem)] font-bold text-fx-ink md:table-cell md:py-7 md:pr-6 md:align-top">
                {h.name}
              </th>
              <td className="fx-label mt-2 block text-[0.75rem] text-fx-brand md:mt-0 md:table-cell md:py-7 md:pr-6 md:pt-[2.05rem] md:align-top">{h.sector}</td>
              <td className="mt-3 block md:mt-0 md:table-cell md:py-7 md:pr-6 md:align-top">
                <p className="text-[1rem] leading-relaxed text-fx-mute">{h.summary}</p>
                {h.url && (
                  <a
                    href={h.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fx-label mt-3 inline-flex min-h-11 items-center gap-2 text-[0.75rem] text-fx-brand"
                  >
                    {readMore}
                    <ArrowUpRight size={14} weight="bold" aria-hidden />
                  </a>
                )}
              </td>
              <td className="mt-3 block text-[1rem] tabular-nums text-fx-ink md:mt-0 md:table-cell md:py-7 md:text-right md:align-top">
                {h.since && (
                  <>
                    <span className="fx-label mr-2 text-[0.6875rem] text-fx-mute md:sr-only">{columns.since}</span>
                    {h.since}
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Reveal>
  );
}
