import type { SVGProps } from "react";
import type { GreenPillarId } from "@/content/types";

/**
 * Shared pieces of the Freight Coalliancex Green page: the maquette stills,
 * which pillar each ecosystem stage belongs to, and the drawn line icons
 * (pillars and the Source, Trade, Distribute, Invest model). Server-safe.
 */

/** The seven ecosystem stages, in chain order (Solar energy … Global distribution). */
export const STAGE_COUNT = 7;

/** Still of each ecosystem stage (0 to 6), rendered from the Coalliancex Green maquette (1600 x 1000). */
export const stageStill = (stage: number) => `/media/green/stage-${stage}.webp`;

/** Wide still of the port at the end of the chain (2400 x 1000). */
export const WIDE_STILL = "/media/green/stage-6-wide.webp";

/** The pillar each ecosystem stage belongs to. */
export const STAGE_PILLAR: GreenPillarId[] = ["energy", "energy", "materials", "commerce", "energy", "logistics", "logistics"];

/** The order the pillars are presented in. */
export const PILLAR_ORDER: GreenPillarId[] = ["materials", "energy", "commerce", "logistics"];

/** The stage still that best shows each pillar, and where to centre its crop. */
export const PILLAR_STAGE: Record<GreenPillarId, { stage: number; focus: string }> = {
  materials: { stage: 2, focus: "38% 55%" },
  energy: { stage: 0, focus: "34% 55%" },
  commerce: { stage: 3, focus: "62% 58%" },
  logistics: { stage: 5, focus: "52% 55%" },
};

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Glyph({ size = 48, children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

/** Line icons for the four pillars, on a 48-unit grid with hairline strokes. */
const pillarPaths: Record<GreenPillarId, React.ReactNode> = {
  // Green Materials: a compressed block of material on a circular loop.
  materials: (
    <>
      <path d="M24 13.5 33.5 18.5 24 23.5 14.5 18.5Z" />
      <path d="M14.5 18.5v9L24 32.5l9.5-5v-9M24 23.5v9M14.5 23 24 28l9.5-5" />
      <path d="M40.5 27.5A17 17 0 0 1 12.2 37" />
      <path d="M7.5 20.5A17 17 0 0 1 35.8 11" />
      <path d="m12.6 33.2-.4 3.8 3.8.4M35.4 14.8l.4-3.8-3.8-.4" />
    </>
  ),
  // Clean Energy: a photovoltaic module on its mount.
  energy: (
    <>
      <path d="M8.5 31.5h26l5-13h-26Z" />
      <path d="M17.2 31.5l5-13M25.8 31.5l5-13M11 25h26.5" />
      <path d="M24 31.5V39M18 39h12" />
      <circle cx="38.5" cy="9.5" r="3" />
    </>
  ),
  // Sustainable Commerce: a sealed carton, the unit of everyday trade.
  commerce: (
    <>
      <path d="M24 8.5 38 15.5 24 22.5 10 15.5Z" />
      <path d="M10 15.5v16L24 38.5l14-7v-16M24 22.5v16" />
      <path d="m17 12 14 7v5.5" />
      <path d="M13.5 29.5l4 2" />
    </>
  ),
  // Green Logistics: a container moving along a route, under a global arc.
  logistics: (
    <>
      <path d="M13 18h22v11H13Z" />
      <path d="M18.5 18v11M24 18v11M29.5 18v11" />
      <circle cx="7.5" cy="35" r="2.5" />
      <circle cx="40.5" cy="35" r="2.5" />
      <path d="M10 35h28" />
      <path d="M9 12.5C15 5.5 33 5.5 39 12.5" strokeDasharray="2 2.5" />
      <path d="m35.6 11.7 3.4.8.3-3.4" />
    </>
  ),
};

export function PillarGlyph({ id, ...props }: IconProps & { id: GreenPillarId }) {
  return <Glyph {...props}>{pillarPaths[id]}</Glyph>;
}

/** Line icons for Source, Trade, Distribute, Invest, drawn like the pillar icons. */
const modelPaths: React.ReactNode[] = [
  // Source: a point of origin, located and verified.
  <>
    <path d="M24 39.5s-10.5-9.6-10.5-18a10.5 10.5 0 0 1 21 0c0 8.4-10.5 18-10.5 18Z" />
    <circle cx="24" cy="21.5" r="3.75" />
    <path d="M10 39.5h28" />
  </>,
  // Trade: two counterparts, one exchange.
  <>
    <path d="M9 18h27.5M31.5 12.5 37 18l-5.5 5.5" />
    <path d="M39 30H11.5M16.5 24.5 11 30l5.5 5.5" />
  </>,
  // Distribute: one flow branching to several markets.
  <>
    <circle cx="10.5" cy="24" r="3" />
    <path d="M13.5 24h8M21.5 24c5 0 5-11 12-11M21.5 24h12M21.5 24c5 0 5 11 12 11" />
    <circle cx="37" cy="13" r="2.5" />
    <circle cx="37" cy="24" r="2.5" />
    <circle cx="37" cy="35" r="2.5" />
  </>,
  // Invest: capital built up over time.
  <>
    <path d="M9 39.5h30" />
    <path d="M12.5 39.5v-8h6v8M21 39.5V24.5h6v15M29.5 39.5V16h6v23.5" />
    <path d="M12 20.5 21.5 12l5 4 9-8.5M31 7.5h4.5V12" />
  </>,
];

export function ModelGlyph({ index, ...props }: IconProps & { index: number }) {
  return <Glyph {...props}>{modelPaths[index % modelPaths.length]}</Glyph>;
}
