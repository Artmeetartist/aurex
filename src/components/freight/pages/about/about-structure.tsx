import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { LogoMark } from "@/components/brand/logo";
import { FxHeading, FxSection, Reveal, RevealGroup, RevealItem } from "@/components/freight/kit";
import { cn } from "@/lib/cn";

export type StructureDivision = { id: string; title: string; summary: string; scope: string[]; href: string };
export type StructureLine = {
  id: string;
  name: string;
  href: string;
  image: { src: string; width: number; height: number; cutout?: boolean };
  green?: boolean;
};

/**
 * The group's structure, drawn in the home's road vocabulary. The group (the
 * holding) sits on top in the brand colour; a road leaves it and runs across
 * the page, and each of the four business areas branches off it to an accent
 * marker, with its summary, its scope and a link to it on the trade page.
 * Under them, the trade lines and Coalliancex Green, each opening its page.
 * Phones and tablets: the road runs down the left and the areas branch off it,
 * as the corridor list does on the home.
 */
export function AboutStructure({
  title,
  accent,
  intro,
  group,
  divisions,
  readMore,
  lines,
}: {
  title: string;
  accent?: string[];
  intro?: string;
  group: { label: string; text: string };
  divisions: StructureDivision[];
  readMore: string;
  lines: { heading: string; note: string; items: StructureLine[] };
}) {
  return (
    <FxSection tone="paper" id="structure" labelledBy="about-structure-title">
      <FxHeading id="about-structure-title" title={title} accent={accent} intro={intro} layout="split" />

      <div className="mt-[clamp(3rem,6vw,4.5rem)]">
        {/* The holding: the top of the structure. */}
        <Reveal>
          <div className="fx-dark relative z-[1] grid gap-3 rounded-[14px] bg-fx-brand px-6 py-6 text-white md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-8 md:px-8 md:py-7">
            <h3 className="flex min-w-0 items-center gap-4">
              <LogoMark className="h-9 w-9 shrink-0 md:h-10 md:w-10" />
              <span className="fx-wide min-w-0 text-[clamp(1.25rem,2.2vw,1.9rem)] [overflow-wrap:break-word]">{group.label}</span>
            </h3>
            <p className="text-[1rem] leading-relaxed text-fx-mute-dark md:justify-self-end md:text-right">{group.text}</p>
          </div>
        </Reveal>

        {/* Desktop: the road leaves the holding and runs across the page. */}
        <div aria-hidden className="hidden lg:block">
          <span className="mx-auto block h-10 w-[14px] bg-fx-road" />
          <span className="relative block h-7 bg-fx-road">
            <span className="fx-lane-x absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2" />
          </span>
        </div>

        <div className="relative">
          {/* Phones and tablets: the road runs down the left from the holding. */}
          <span aria-hidden className="absolute bottom-0 left-0 top-0 w-9 overflow-hidden bg-fx-road lg:hidden">
            <span className="fx-lane absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 [background-size:2px_1.6rem]" />
          </span>
          <RevealGroup as="ul" stagger={0.08} className="grid grid-cols-[minmax(0,1fr)] gap-12 py-10 pl-[4.25rem] lg:grid-cols-4 lg:gap-x-8 lg:gap-y-0 lg:py-0 lg:pl-0">
            {divisions.map((d) => (
              <RevealItem as="li" key={d.id} y={14} className="relative min-w-0 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:pt-14">
                {/* The branch road from the main road to the marker. */}
                <span aria-hidden className="absolute left-[-2rem] top-[0.55rem] h-2 w-[0.9rem] bg-fx-road lg:hidden" />
                <span aria-hidden className="absolute left-px top-0 hidden h-10 w-[14px] bg-fx-road lg:block" />
                <span
                  aria-hidden
                  className="absolute left-[-1.45rem] top-[0.35rem] h-4 w-4 rounded-full bg-fx-accent ring-4 ring-fx-paper lg:left-0 lg:top-9"
                />
                <h3 className="fx-wide text-[clamp(1.2rem,1.5vw,1.5rem)] text-fx-ink [overflow-wrap:break-word] [hyphens:auto] lg:mt-3">{d.title}</h3>
                <p className="mt-4 max-w-[26rem] text-[0.9875rem] leading-relaxed text-fx-mute">{d.summary}</p>
                <ul className="mt-5 max-w-[26rem] self-start border-t border-fx-line">
                  {d.scope.map((s) => (
                    <li key={s} className="flex gap-3 border-b border-fx-line py-2.5 text-[0.875rem] leading-snug text-fx-ink">
                      <span aria-hidden className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-fx-brand" />
                      {s}
                    </li>
                  ))}
                </ul>
                <Link
                  href={d.href}
                  className="group/d fx-label mt-5 inline-flex min-h-11 items-center gap-2 self-end justify-self-start text-[0.75rem] text-fx-brand"
                >
                  {readMore}
                  <span className="sr-only">: {d.title}</span>
                  <ArrowRight
                    size={14}
                    weight="bold"
                    aria-hidden
                    className="transition-transform duration-200 ease-[var(--ease-out)] group-hover/d:translate-x-1 motion-reduce:transform-none"
                  />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        {/* The trade lines and Coalliancex Green. */}
        <div className="mt-[clamp(3.5rem,7vw,5.5rem)] border-t border-fx-line pt-[clamp(2rem,4vw,3rem)]">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-12 lg:items-end lg:gap-10">
            <Reveal className="lg:col-span-5">
              <h3 className="fx-wide text-[clamp(1.5rem,2.4vw,2.25rem)] text-fx-ink [overflow-wrap:break-word]">{lines.heading}</h3>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-7">
              <p className="max-w-[40rem] text-[0.9375rem] leading-relaxed text-fx-mute lg:ml-auto">{lines.note}</p>
            </Reveal>
          </div>
          <RevealGroup as="ul" stagger={0.06} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {lines.items.map((line) => (
              <RevealItem as="li" key={line.id} y={12} className={cn("flex min-w-0", line.green && "col-span-2 fx-green sm:col-span-1")}>
                <Link href={line.href} className="fx-card fx-card-link group/l w-full overflow-hidden">
                  <span className="relative block aspect-[4/3]">
                    <Image
                      src={line.image.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 46vw"
                      className={cn("object-contain object-bottom", line.image.cutout ? "p-[9%] pb-[4%]" : "fx-multiply")}
                    />
                    <ArrowUpRight
                      size={14}
                      weight="bold"
                      aria-hidden
                      className="absolute right-3 top-3 text-fx-brand transition-transform duration-200 ease-[var(--ease-out)] group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5 motion-reduce:transform-none md:right-4 md:top-4"
                    />
                  </span>
                  <span className="block px-3 pb-4 pt-3 sm:px-4 md:px-5 md:pb-5">
                    <span className="fx-label block text-[0.75rem] text-fx-ink [hyphens:auto] sm:text-[0.8125rem]">{line.name}</span>
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </FxSection>
  );
}
