import Link from "next/link";
import type { CSSProperties } from "react";
import { FxArrowLabel, longestWordEm, RevealGroup, RevealItem } from "@/components/freight/kit";

export type SectorRow = { id: string; name: string; summary: string; focus: string[]; href: string; link: string };

/**
 * The six sectors of interest as a register, for the ink tone: one ruled row
 * per sector with its name, the case for it, its three focus areas and where it
 * leads (its trade line, Coalliancex Green or an investment inquiry). Each row
 * is one link. Rows stack on phones. The names share one size, capped so the
 * widest word of any of them fits the name column (no hyphenation needed).
 */
export function SectorRegister({ rows }: { rows: SectorRow[] }) {
  const fit = Math.max(...rows.map((row) => longestWordEm(row.name)));
  return (
    <RevealGroup as="ul" stagger={0.06} className="border-t border-fx-line-dark">
      {rows.map((row) => (
        <RevealItem as="li" key={row.id} y={12}>
          <Link
            href={row.href}
            className="group/sector grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-4 border-b border-fx-line-dark py-7 md:py-8 lg:grid-cols-12"
          >
            <h3
              className="fx-wide min-w-0 text-[clamp(1.35rem,2vw,1.9rem)] text-white transition-colors duration-200 [container-type:inline-size] group-hover/sector:text-fx-accent lg:col-span-4"
              style={{ "--fx-fit": fit } as CSSProperties}
            >
              <span className="block text-[length:min(1em,calc(100cqi/var(--fx-fit)))] [overflow-wrap:break-word] [text-wrap:balance]">{row.name}</span>
            </h3>
            <span className="block min-w-0 lg:col-span-5">
              <span className="block max-w-[34rem] text-[1rem] leading-relaxed text-fx-mute-dark">{row.summary}</span>
              <FxArrowLabel
                text={row.link}
                className="fx-label mt-5 block text-[0.75rem] text-white"
                arrowClassName="text-fx-accent transition-transform duration-200 ease-[var(--ease-out)] group-hover/sector:translate-x-1 motion-reduce:transform-none"
              />
            </span>
            <ul className="grid content-start gap-2 lg:col-span-3 lg:pt-1">
              {row.focus.map((f) => (
                <li key={f} className="flex items-baseline gap-2.5 text-[0.9375rem] leading-snug text-white/85">
                  <span aria-hidden className="relative top-[-0.1em] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-fx-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
