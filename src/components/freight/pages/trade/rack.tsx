import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { RevealGroup, RevealItem } from "@/components/freight/kit";
import { cn } from "@/lib/cn";
import { longestWord, type RackBay } from "./cargo";

/**
 * The trade lines as a pallet rack: each line is a bay, its cargo standing on
 * a beam between two perforated uprights, its placard under the beam. The
 * uprights are the theme's brand colour and the beams its accent (as a real
 * rack's frames and beams), so the whole rack changes with the theme; the
 * Coalliancex Green bay takes the green scope (a lime beam in every theme).
 * Four bays in a row from xl, two from md, one level per line on phones.
 * Every bay is one link to its page.
 */
export function TradeRack({ bays, readMore, className }: { bays: RackBay[]; readMore: string; className?: string }) {
  return (
    // The wrapper's right padding holds the closing upright; each bay draws the upright on its left.
    <div className={cn("relative pr-2.5", className)}>
      <RevealGroup as="ul" stagger={0.08} className="grid grid-cols-[minmax(0,1fr)] gap-x-2.5 pl-2.5 md:grid-cols-2 xl:grid-cols-4">
        {bays.map((bay) => (
          <RevealItem as="li" key={bay.id} y={14} className="relative flex min-w-0">
            <Upright className="-left-2.5" />
            <Bay bay={bay} readMore={readMore} />
          </RevealItem>
        ))}
      </RevealGroup>
      <Upright className="right-0" />
      {/* The floor the rack stands on. */}
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-fx-brand" />
    </div>
  );
}

function Bay({ bay, readMore }: { bay: RackBay; readMore: string }) {
  const green = bay.id === "green";
  return (
    <Link
      href={bay.href}
      // Green bays carry the Coalliancex Green scope (forest ink, lime beam); the uprights stay in the theme.
      className={cn("group/bay flex w-full min-w-0 flex-col pb-[3px]", green && "fx-green fx-light")}
    >
      {/* The pallet stands on the beam; it lifts a little on hover, as if a forklift took it.
          w-full: WebKit sizes an aspect-ratio flex item in a column from its content, 12px past a phone screen. */}
      <span className="relative block aspect-[5/4] w-full px-[7%] pt-[9%]">
        <span className="relative block h-full transition-transform duration-500 ease-[var(--ease-out)] group-hover/bay:-translate-y-2 motion-reduce:transform-none">
          <Image
            src={bay.cargo.src}
            alt=""
            fill
            sizes="(min-width: 1280px) 21rem, (min-width: 768px) 44vw, 88vw"
            className={cn("object-contain object-bottom", bay.cargo.cutout ? "p-[2%]" : "fx-multiply")}
          />
        </span>
      </span>
      <Beam />
      <span className="flex flex-1 flex-col px-[clamp(1rem,1.6vw,1.5rem)] pb-[clamp(2rem,3vw,2.75rem)] pt-6 [container-type:inline-size]">
        <span
          className="fx-wide block text-[min(clamp(1.35rem,1.7vw,1.75rem),calc(100cqi/(var(--fx-n)*0.95)))] text-fx-ink [overflow-wrap:anywhere]"
          style={{ "--fx-n": longestWord(bay.name) } as CSSProperties}
        >
          {bay.name}
        </span>
        <span className="mt-3 block text-[1.0625rem] font-medium leading-snug text-fx-ink">{bay.title}</span>
        {bay.tags.length > 0 && <span className="mt-2 block text-[0.875rem] leading-relaxed text-fx-mute">{bay.tags.join(" · ")}</span>}
        <span className="fx-label mt-auto inline-flex items-center gap-2 pt-6 text-[0.75rem] text-fx-brand">
          {readMore}
          <ArrowRight
            size={14}
            weight="bold"
            aria-hidden
            className="transition-transform duration-200 ease-[var(--ease-out)] group-hover/bay:translate-x-1 motion-reduce:transform-none"
          />
        </span>
      </span>
    </Link>
  );
}

/** A rack upright: the brand colour, punched with the slots beams hook into. */
export function Upright({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("absolute inset-y-0 w-2.5 bg-fx-brand", className)}
      style={{
        backgroundImage: "linear-gradient(to bottom, var(--fx-paper) 0 42%, transparent 42% 100%)",
        backgroundSize: "3px 14px",
        backgroundPosition: "center 6px",
        backgroundRepeat: "repeat-y",
      }}
    />
  );
}

/** A rack beam: the accent, with a shaded lower lip so it reads as a steel section. */
export function Beam({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative block h-3.5 shrink-0 bg-fx-accent shadow-[inset_0_-4px_0_color-mix(in_oklab,var(--fx-ink)_22%,transparent),inset_0_1px_0_color-mix(in_oklab,white_35%,transparent)]",
        className,
      )}
    />
  );
}
