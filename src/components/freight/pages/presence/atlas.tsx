"use client";

import { type CSSProperties, useRef, useState } from "react";
import type { MarketId } from "@/content/types";
import { cn } from "@/lib/cn";
import { type ArrivalPhase, useArrival } from "./arrival";
import { LANDSCAPE, type LabelSide, linksOf, type MapLayout, PORTRAIT, roadsOf } from "./geometry";
import { TruckShape } from "./truck";

type Market = { id: MarketId; name: string; role: string; detail: string };

/** Europe, the core: the hub of the map. */
const HUB: MarketId = "eu";

/** Marker sizes in viewBox units: halo and dot (the hub is a brand disc with an accent centre). */
const MARK = {
  landscape: { road: 14, halo: 13, dot: 8.5, hubHalo: 25, hub: 20, hubDot: 7.5, truck: 0.32, gap: "2.2%", hubGap: "3.2%" },
  portrait: { road: 15, halo: 14, dot: 9, hubHalo: 22, hub: 17.5, hubDot: 6.5, truck: 0.34, gap: "4.5%", hubGap: "6.5%" },
} as const;

/**
 * Markets of focus as a drawn map: Europe at the core (rings radiate from
 * it), the illustrative corridors as roads with the group's trucks on them,
 * each market a marker. Beside it (under it below lg), the register of markets
 * with each one's role, detail and corridors, which carries everything the map
 * shows as text. Pointing at a market (on the map or in the register) lights
 * its corridors and dims the rest. The roads extend outward from Europe once,
 * as the map comes into view; reduced motion shows the finished map.
 */
export function PresenceAtlas({
  markets,
  corridors,
  legend,
  mapLabel,
  corridorsLabel,
}: {
  markets: Market[];
  corridors: readonly (readonly [MarketId, MarketId])[];
  legend: { focus: string; corridor: string };
  mapLabel: string;
  corridorsLabel: string;
}) {
  const [active, setActive] = useState<MarketId | null>(null);
  const plate = useRef<HTMLDivElement>(null);
  const phase = useArrival(plate);
  const order = markets.map((m) => m.id);
  const names = Object.fromEntries(markets.map((m) => [m.id, m.name])) as Record<MarketId, string>;
  const lit = active ? new Set<MarketId>([active, ...linksOf(active, corridors, order)]) : null;

  const point = (id: MarketId | null) => ({
    onPointerEnter: () => setActive(id),
    onPointerLeave: () => setActive(null),
  });

  return (
    <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 md:mt-16 lg:grid-cols-12 lg:gap-12">
      <figure className="lg:sticky lg:top-24 lg:col-span-8 lg:self-start">
        <div ref={plate} className="relative overflow-hidden rounded-[14px] bg-fx-soft">
          <MapCanvas layout={LANDSCAPE} size="landscape" markets={markets} corridors={corridors} lit={lit} active={active} phase={phase} label={mapLabel} point={point} className="hidden md:block" />
          <MapCanvas layout={PORTRAIT} size="portrait" markets={markets} corridors={corridors} lit={lit} active={active} phase={phase} label={mapLabel} point={point} className="md:hidden" />
        </div>
        <figcaption className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3 text-[0.875rem] text-fx-mute">
          <span className="inline-flex items-center gap-3">
            <span aria-hidden className="h-3.5 w-3.5 rounded-full bg-fx-accent ring-[3px] ring-fx-paper outline outline-1 outline-fx-line" />
            {legend.focus}
          </span>
          <span className="inline-flex items-center gap-3">
            <span aria-hidden className="relative h-3 w-10 rounded-[2px] bg-fx-road">
              <span className="fx-lane-x absolute inset-x-1 top-1/2 h-px -translate-y-1/2 [background-size:0.5rem_1px]" />
            </span>
            {legend.corridor}
          </span>
        </figcaption>
      </figure>

      {/* The register: every market with its role, what it is to the group, and its corridors. */}
      <ul className="grid grid-cols-[minmax(0,1fr)] border-t border-fx-line sm:grid-cols-2 lg:col-span-4 lg:grid-cols-[minmax(0,1fr)]">
        {markets.map((m) => {
          const links = linksOf(m.id, corridors, order);
          const on = active === m.id;
          const dim = lit !== null && !lit.has(m.id);
          return (
            <li
              key={m.id}
              {...point(m.id)}
              className={cn(
                "relative min-w-0 border-b border-fx-line py-6 transition-opacity duration-300 sm:max-lg:odd:pr-6 sm:max-lg:even:pl-6 lg:first:pt-1",
                dim && "opacity-45",
              )}
            >
              {/* The accent rule over the market being pointed at (the map lights the same one). */}
              <span
                aria-hidden
                className={cn(
                  "absolute bottom-[-1px] left-0 h-[3px] w-full origin-left bg-fx-accent transition-transform duration-500 ease-[var(--ease-out)] motion-reduce:transition-none",
                  on ? "scale-x-100" : "scale-x-0",
                )}
              />
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <h3 className="fx-label min-w-0 text-[1rem] text-fx-ink [overflow-wrap:break-word]">{m.name}</h3>
                <span
                  className={cn(
                    "fx-label inline-flex min-h-7 items-center rounded-[4px] px-2.5 text-[0.6875rem]",
                    m.id === HUB ? "bg-fx-brand text-white" : "bg-fx-soft text-fx-ink",
                  )}
                >
                  {m.role}
                </span>
              </div>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fx-mute">{m.detail}</p>
              {links.length > 0 && (
                <p className="mt-3 text-[0.875rem] leading-relaxed text-fx-ink">
                  <span className="fx-label mr-2 text-[0.6875rem] text-fx-mute">{corridorsLabel}</span>
                  {links.map((id) => names[id]).join(" · ")}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const SIDE: Record<LabelSide, string> = {
  left: "-translate-x-full -translate-y-1/2 pr-[var(--gap)] text-right",
  right: "-translate-y-1/2 pl-[var(--gap)] text-left",
  above: "-translate-x-1/2 -translate-y-full pb-[var(--gap)] text-center",
  below: "-translate-x-1/2 pt-[var(--gap)] text-center",
};

/** Order in which the markers arrive after the roads: Europe first, then outward. */
const ARRIVE: Record<MarketId, number> = { eu: 0, pl: 1, ae: 2, af: 3, in: 4 };

function MapCanvas({
  layout,
  size,
  markets,
  corridors,
  lit,
  active,
  phase,
  label,
  point,
  className,
}: {
  layout: MapLayout;
  size: keyof typeof MARK;
  markets: Market[];
  corridors: readonly (readonly [MarketId, MarketId])[];
  lit: Set<MarketId> | null;
  active: MarketId | null;
  phase: ArrivalPhase;
  label: string;
  point: (id: MarketId | null) => { onPointerEnter: () => void; onPointerLeave: () => void };
  className?: string;
}) {
  const { width: W, height: H } = layout;
  const k = MARK[size];
  const roads = roadsOf(layout, corridors);
  const hub = layout.nodes[HUB].at;
  const viewBox = `0 0 ${W} ${H}`;
  const landscape = size === "landscape";
  const armed = phase === "armed";
  const go = phase === "go";
  const delay = (id: MarketId, base: number) => ({ transitionDelay: go ? `${base + ARRIVE[id] * 110}ms` : "0ms" });

  return (
    <div role="img" aria-label={label} className={cn("relative", className)} style={{ aspectRatio: `${W} / ${H}` }}>
      {/* Range rings round Europe: the core, and the reach beyond it. */}
      <svg viewBox={viewBox} aria-hidden className="absolute inset-0 h-full w-full">
        {layout.rings.map((r) => (
          <circle key={r} cx={hub[0]} cy={hub[1]} r={r} fill="none" strokeWidth={1} strokeDasharray="2 6" className="stroke-fx-ink/20" />
        ))}
      </svg>

      {/* Roads and trucks: they extend outward from Europe on arrival (a wipe, left to right or top to bottom). */}
      <svg
        viewBox={viewBox}
        aria-hidden
        className={cn(
          "absolute inset-0 h-full w-full",
          armed && (landscape ? "[clip-path:inset(0_100%_0_0)]" : "[clip-path:inset(0_0_100%_0)]"),
          go && "[clip-path:inset(0_0_0_0)] transition-[clip-path] duration-[1500ms] ease-[var(--ease-out)]",
        )}
      >
        {roads.map((road) => {
          const dim = active !== null && road.from !== active && road.to !== active;
          return (
            <g key={road.key} className={cn("transition-opacity duration-300", dim && "opacity-15")}>
              <path d={road.d} fill="none" strokeWidth={k.road} strokeLinecap="round" className="stroke-fx-road" />
              <path d={road.d} fill="none" strokeWidth={1.4} strokeDasharray="8 10" className="stroke-white/55" />
              <TruckShape transform={`translate(${road.truck.x} ${road.truck.y}) rotate(${road.truck.angle}) scale(${k.truck})`} />
            </g>
          );
        })}
      </svg>

      {/* Markers: the hub is a brand disc with an accent centre, every other market an accent dot on a white halo. */}
      <svg viewBox={viewBox} aria-hidden className="absolute inset-0 h-full w-full">
        {markets.map((m) => {
          const [x, y] = layout.nodes[m.id].at;
          const dim = lit !== null && !lit.has(m.id);
          const isHub = m.id === HUB;
          return (
            <g
              key={m.id}
              style={{ transformOrigin: `${x}px ${y}px`, ...delay(m.id, 300) }}
              className={cn(
                "transition-[opacity,scale] duration-500 ease-[var(--ease-out)]",
                armed && "scale-50 opacity-0",
                dim && "opacity-35",
                active === m.id && "scale-110",
              )}
            >
              <circle cx={x} cy={y} r={isHub ? k.hubHalo : k.halo} className="fill-fx-paper" />
              {isHub ? (
                <>
                  <circle cx={x} cy={y} r={k.hub} className="fill-fx-brand" />
                  <circle cx={x} cy={y} r={k.hubDot} className="fill-fx-accent" />
                </>
              ) : (
                <circle cx={x} cy={y} r={k.dot} className="fill-fx-accent" />
              )}
            </g>
          );
        })}
      </svg>

      {/* Labels (HTML, so long names wrap in every language). */}
      {markets.map((m) => {
        const node = layout.nodes[m.id];
        const dim = lit !== null && !lit.has(m.id);
        return (
          <span
            key={m.id}
            {...point(m.id)}
            className={cn(
              "absolute block w-max transition-opacity duration-500",
              landscape ? (node.side === "left" || node.side === "right" ? "max-w-[9.5rem]" : "max-w-[13rem]") : "max-w-[6.5rem]",
              SIDE[node.side],
              armed && "opacity-0",
              dim && "opacity-35",
            )}
            style={
              {
                left: `${(node.at[0] / W) * 100}%`,
                top: `${(node.at[1] / H) * 100}%`,
                "--gap": m.id === HUB ? k.hubGap : k.gap,
                ...delay(m.id, 450),
              } as CSSProperties
            }
          >
            <span className={cn("fx-label block text-fx-ink", landscape ? "text-[clamp(0.75rem,1.05vw,0.9375rem)]" : "text-[0.6875rem] leading-[1.2]")}>{m.name}</span>
            {landscape && <span className="mt-1 hidden text-[0.875rem] text-fx-mute lg:block">{m.role}</span>}
          </span>
        );
      })}
    </div>
  );
}
