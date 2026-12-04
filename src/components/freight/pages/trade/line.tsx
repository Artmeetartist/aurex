import Image from "next/image";
import Link from "next/link";
import { FxHeading, FxItems, FxSection, Reveal, RevealGroup, RevealItem } from "@/components/freight/kit";
import type { SiteContent, TradeId } from "@/content/types";
import { cn } from "@/lib/cn";
import type { Cargo } from "./cargo";
import { lineIcons } from "./icons";
import { MailWeave } from "./mail-weave";

type Trade = SiteContent["trades"][TradeId];
type Labels = SiteContent["tradePage"];

/**
 * The line's cargo in the paper hero (its `children`, after the actions),
 * standing on the hero's brand ground strip and so on the brand band that
 * follows: it reaches down through the hero's bottom padding by exactly that
 * padding. From xl it moves up beside the intro, on the right, so the title
 * keeps the full width (a long word never meets the picture) and the hero
 * stays within one screen.
 */
export function PalletStage({ cargo, alt }: { cargo: Cargo; alt: string }) {
  return (
    <div
      className={cn(
        "-mb-[clamp(3.5rem,8vw,6.5rem)] sm:ml-auto",
        // The mail set is taller than a pallet (1280 × 1120 against 4:3), so it takes a narrower column.
        cargo.cutout
          ? "sm:w-[62%] lg:w-[44%] xl:-mt-[16rem] xl:w-[32%] xl:max-w-[30rem]"
          : "sm:w-[72%] lg:w-[54%] xl:-mt-[19rem] xl:w-[40%] xl:max-w-[38rem]",
      )}
    >
      <div className="relative w-full" style={{ aspectRatio: `${cargo.width} / ${cargo.height}` }}>
        <Image
          src={cargo.src}
          alt={alt}
          fill
          preload
          sizes="(min-width: 1280px) 38vw, (min-width: 1024px) 54vw, (min-width: 640px) 72vw, 92vw"
          className={cn("object-contain object-bottom", cargo.cutout ? undefined : "fx-multiply translate-y-[1%]")}
        />
      </div>
    </div>
  );
}

/** The line's status (every trade line is a strategic focus), as a quiet functional label. */
export function StatusLine({ label, className }: { label: string; className?: string }) {
  return (
    <p className={cn("fx-label flex items-center gap-2.5 text-[0.75rem] text-fx-on-mute", className)}>
      <span aria-hidden className="h-2 w-2 rounded-full bg-fx-accent" />
      {label}
    </p>
  );
}

/**
 * The overview on the brand band: its first sentence as the statement, the rest
 * beside it. LARP & Historical Goods lays its mail weave into the band.
 */
export function OverviewBand({ trade, labels, weave }: { trade: Trade; labels: Labels; weave?: boolean }) {
  const cut = trade.overview.indexOf(". ");
  const statement = cut > 0 ? trade.overview.slice(0, cut + 1) : trade.overview;
  const rest = cut > 0 ? trade.overview.slice(cut + 2) : "";
  return (
    <FxSection tone="brand" labelledBy="overview-title" className="overflow-hidden pb-[clamp(3.5rem,7vw,5.5rem)]">
      {weave && (
        <MailWeave
          id="fx-overview-weave"
          className="absolute inset-0 text-white/[0.08] [mask-image:linear-gradient(to_bottom,white_35%,transparent)]"
        />
      )}
      <h2 id="overview-title" className="sr-only">
        {labels.overview}
      </h2>
      <div className="relative grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <Reveal className="lg:col-span-7">
          <p className="max-w-[30ch] text-[clamp(1.5rem,2.6vw,2.5rem)] font-medium leading-[1.2] tracking-[-0.018em] text-white [text-wrap:pretty]">
            {statement}
          </p>
        </Reveal>
        {rest && (
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-1">
            <p className="max-w-[34rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-mute-dark">{rest}</p>
          </Reveal>
        )}
      </div>
    </FxSection>
  );
}

/** How Coalliancex approaches the line: the brand band continues under a hairline, four ruled columns. */
export function ApproachBand({ trade, labels }: { trade: Trade; labels: Labels }) {
  return (
    <FxSection tone="brand" labelledBy="approach-title" className="pt-0">
      <div className="border-t border-fx-line-dark pt-[clamp(3rem,6vw,4.5rem)]">
        <FxHeading id="approach-title" title={labels.approachTitle} size="md" />
        <FxItems
          items={trade.approach.map((a) => ({ title: a.title, text: a.text }))}
          columns={4}
          className="mt-12"
        />
      </div>
    </FxSection>
  );
}

/**
 * What the line covers, as a manifest: the heading and the line's mark hold
 * the left column (pinned from lg) while the six categories run down the
 * right, each with its scope and its example goods as tags.
 */
export function CategoryManifest({ id, trade, labels }: { id: TradeId; trade: Trade; labels: Labels }) {
  const Mark = lineIcons[id];
  return (
    <FxSection tone="paper" id="categories" labelledBy="categories-title">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal y={10}>
              <Mark size={64} className="text-fx-accent-ink" />
            </Reveal>
            <FxHeading id="categories-title" title={labels.categoriesTitle} size="md" className="mt-6" />
          </div>
        </div>
        <RevealGroup as="ul" stagger={0.05} className="grid border-b border-fx-line lg:col-span-8">
          {trade.categories.map((c) => (
            <RevealItem
              as="li"
              key={c.title}
              y={10}
              className="grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-3 border-t border-fx-line py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:py-8"
            >
              <h3 className="fx-title text-[clamp(1.2rem,1.6vw,1.45rem)] text-fx-ink [overflow-wrap:break-word]">{c.title}</h3>
              <div className="min-w-0">
                <p className="text-[1rem] leading-relaxed text-fx-mute">{c.text}</p>
                <ul aria-label={labels.examplesLabel} className="mt-4 flex flex-wrap gap-2">
                  {c.items.map((item) => (
                    <li key={item} className="inline-flex min-h-9 items-center gap-2 rounded-[6px] bg-fx-soft px-3 text-[0.9375rem] text-fx-ink">
                      <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-[1px] bg-fx-accent-ink" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </FxSection>
  );
}

/**
 * The rules the line answers to: a real table (framework, reference, scope),
 * ruled like a register, with the note that this is not a statement of
 * certification beside the heading. Rows stack into blocks below md.
 */
export function StandardsRegister({ trade, labels }: { trade: Trade; labels: Labels }) {
  return (
    <FxSection tone="paper" labelledBy="standards-title">
      <FxHeading id="standards-title" title={labels.standardsTitle} intro={labels.standardsNote} layout="split" size="md" />
      <Reveal className="mt-12 md:mt-16">
        <table aria-labelledby="standards-title" className="w-full border-collapse border-t-[3px] border-fx-brand text-left">
          <tbody>
            {trade.standards.map((s) => (
              <tr key={s.title} className="block border-b border-fx-line py-6 md:table-row md:py-0">
                <th scope="row" className="fx-title block text-[1.15rem] font-bold text-fx-ink md:table-cell md:w-[32%] md:py-7 md:pr-8 md:align-top">
                  {s.title}
                </th>
                <td className="mt-2 block md:mt-0 md:table-cell md:w-[28%] md:py-7 md:pr-8 md:align-top">
                  <span className="inline-block rounded-[4px] bg-fx-soft px-2.5 py-1 text-[0.9375rem] font-medium tabular-nums text-fx-brand">
                    {s.ref}
                  </span>
                </td>
                <td className="mt-3 block text-[1rem] leading-relaxed text-fx-mute md:mt-0 md:table-cell md:py-7 md:align-top">{s.text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </FxSection>
  );
}

/** Markets of focus as links to the presence page, with the footnote that they are not offices. */
export function MarketsRow({ heading, markets, href, footnote }: { heading: string; markets: string[]; href: string; footnote: string }) {
  return (
    <Reveal className="mt-[clamp(3.5rem,7vw,5.5rem)] border-t border-fx-line pt-10">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
        <h3 className="fx-label pt-3 text-[0.875rem] text-fx-ink lg:col-span-3">{heading}</h3>
        <div className="min-w-0 lg:col-span-9">
          <ul className="flex flex-wrap gap-2">
            {markets.map((name) => (
              <li key={name}>
                <Link
                  href={href}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-[6px] border border-fx-line bg-fx-paper px-4 text-[1rem] text-fx-ink transition-colors duration-200 hover:border-fx-brand"
                >
                  <span aria-hidden className="h-2 w-2 rounded-full bg-fx-accent" />
                  {name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-[40rem] text-[0.875rem] leading-relaxed text-fx-mute">{footnote}</p>
        </div>
      </div>
    </Reveal>
  );
}
