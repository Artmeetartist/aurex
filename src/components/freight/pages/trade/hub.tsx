import { ArrowUpRight, AirplaneTilt, Boat, ShareNetwork, Truck } from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import { FxButton, FxHeading, FxList, FxSection, Reveal } from "@/components/freight/kit";
import type { DivisionId } from "@/content/types";
import { cn } from "@/lib/cn";
import { CARGO, type RackBay } from "./cargo";
import { Beam } from "./rack";

/**
 * The trade hub's hero index: every trade line (and Coalliancex Green) with
 * its cargo on a white tile, opening its page. A rail across the foot of the
 * brand band (five across from lg, two on tablets, a list on phones).
 */
export function LineIndex({ label, bays }: { label: string; bays: RackBay[] }) {
  return (
    <nav aria-label={label} className="mt-[clamp(1rem,4vw,3rem)] border-t border-fx-line-dark pt-5">
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-5">
        {bays.map((bay) => (
          <li key={bay.id} className="min-w-0">
            <Link
              href={bay.href}
              className="group/row grid min-h-16 grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-3.5 rounded-[10px] p-2 transition-colors duration-200 hover:bg-white/[0.08] lg:-mx-2"
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-[6px] bg-fx-paper">
                <Image src={bay.cargo.src} alt="" fill sizes="64px" className={cn("object-contain", bay.cargo.cutout ? "p-[6%]" : "scale-[1.12]")} />
              </span>
              <span className="fx-label flex min-w-0 items-center gap-2 text-[0.8125rem] leading-snug text-white [overflow-wrap:anywhere]">
                {bay.id === "green" && <span aria-hidden className="fx-green h-2 w-2 shrink-0 rounded-full bg-fx-accent" />}
                {bay.name}
              </span>
              <ArrowUpRight
                size={15}
                weight="bold"
                aria-hidden
                className="text-white/60 transition-[translate,color] duration-200 ease-[var(--ease-out)] group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 group-hover/row:text-fx-accent motion-reduce:transform-none"
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

type Mode = "sea" | "air" | "land" | "connected";
const MODE_ICONS: Record<Mode, ComponentType<IconProps>> = {
  sea: Boat,
  air: AirplaneTilt,
  land: Truck,
  connected: ShareNetwork,
};

export type LedgerRow = {
  id: DivisionId;
  mode: Mode;
  modeLabel: string;
  name: string;
  summary: string;
  scope: string[];
};

/**
 * How Coalliancex trades: the four core business areas as a ledger on ink,
 * one ruled row each, led by the mode it moves by (sea, air, land, connected).
 * Each row keeps its division id as an anchor (/trade#logistics …).
 */
export function DivisionLedger({ rows, scopeLabel }: { rows: LedgerRow[]; scopeLabel: string }) {
  return (
    <div className="mt-[clamp(3rem,6vw,4.5rem)] border-b border-fx-line-dark">
      {rows.map((row) => {
        const Glyph = MODE_ICONS[row.mode];
        const titleId = `${row.id}-title`;
        return (
          <article
            key={row.id}
            id={row.id}
            aria-labelledby={titleId}
            className="grid scroll-mt-[4.5rem] grid-cols-[minmax(0,1fr)] gap-6 border-t border-fx-line-dark py-[clamp(2rem,4vw,3.25rem)] lg:grid-cols-12 lg:gap-10"
          >
            <Reveal y={10} className="flex items-center gap-4 lg:col-span-2 lg:flex-col lg:items-start lg:gap-5">
              <Glyph size={44} weight="light" aria-hidden className="shrink-0 text-fx-accent" />
              <p className="fx-label text-[0.75rem] text-fx-mute-dark">{row.modeLabel}</p>
            </Reveal>
            <Reveal y={10} delay={0.05} className="min-w-0 lg:col-span-6">
              <h3 id={titleId} className="fx-title text-[clamp(1.5rem,2.3vw,2.15rem)] text-white [overflow-wrap:break-word] [text-wrap:balance]">
                {row.name}
              </h3>
              <p className="mt-4 max-w-[34rem] text-[1rem] leading-relaxed text-fx-mute-dark">{row.summary}</p>
            </Reveal>
            <Reveal y={10} delay={0.1} className="min-w-0 lg:col-span-4">
              <h4 className="fx-label text-[0.75rem] text-fx-mute-dark">{scopeLabel}</h4>
              <ul className="mt-4 grid gap-2.5">
                {row.scope.map((item) => (
                  <li key={item} className="flex items-baseline gap-3 text-[1rem] leading-snug text-white">
                    <span aria-hidden className="h-2 w-2 shrink-0 translate-y-[-0.1em] rounded-[2px] bg-fx-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </article>
        );
      })}
    </div>
  );
}

/**
 * Coalliancex Green on the trade hub: the green scope's forest band (lime
 * accent in every theme) with its line, its pillars and the way in, beside
 * its cargo standing on a lime beam in a lit bay.
 */
export function GreenBand({
  title,
  accent,
  text,
  pillars,
  link,
}: {
  title: string;
  accent: string[];
  text: string;
  pillars: string[];
  link: { label: string; href: string };
}) {
  return (
    <FxSection tone="brand" green labelledBy="green-title">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="min-w-0 lg:col-span-6">
          <FxHeading id="green-title" title={title} accent={accent} intro={text} size="md" />
          {pillars.length > 0 && <FxList items={pillars} columns={2} className="mt-10" />}
          <Reveal delay={0.1} className="mt-10">
            <FxButton href={link.href} variant="accent" arrow="up-right">
              {link.label}
            </FxButton>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
          {/* A lit bay: the cargo on cream (multiply drops the studio white), standing on the lime beam. */}
          <div className="overflow-hidden rounded-[14px] bg-fx-soft">
            <div className="relative mx-auto aspect-[4/3] w-[88%] pt-[6%]">
              <Image src={CARGO.green.src} alt="" fill sizes="(min-width: 1024px) 36vw, 88vw" className="fx-multiply object-contain object-bottom" />
            </div>
            <Beam />
            <div aria-hidden className="h-8" />
          </div>
        </Reveal>
      </div>
    </FxSection>
  );
}
