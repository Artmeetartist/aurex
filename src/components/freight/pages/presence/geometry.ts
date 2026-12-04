import type { MarketId } from "@/content/types";

/**
 * The drawn map of the markets of focus. A schematic, not a survey: the
 * markets sit roughly where they lie (Europe north-west, the Gulf east of it,
 * India further east, Africa south), Europe is the hub, and every road is one
 * of the illustrative corridors in facts.ts. Two layouts: landscape (from md)
 * and portrait (phones). Coordinates are in the layout's viewBox units.
 */

export type Pt = readonly [number, number];

/** Where a label sits relative to its marker. */
export type LabelSide = "left" | "right" | "above" | "below";

export type MapLayout = {
  width: number;
  height: number;
  /** Rings drawn around Europe, the core (radii). */
  rings: number[];
  nodes: Record<MarketId, { at: Pt; side: LabelSide }>;
  /** One cubic curve per corridor, keyed "from-to" as in facts.corridors (from = the Europe side). */
  roads: Record<string, { c1: Pt; c2: Pt; truck: number }>;
};

export const LANDSCAPE: MapLayout = {
  width: 1000,
  height: 620,
  rings: [110, 230, 370, 520, 680, 850],
  nodes: {
    eu: { at: [220, 235], side: "left" },
    pl: { at: [380, 170], side: "right" },
    ae: { at: [660, 335], side: "right" },
    in: { at: [885, 405], side: "below" },
    af: { at: [420, 505], side: "below" },
  },
  roads: {
    // Europe to India runs north, over the top, so no two corridors cross.
    "eu-in": { c1: [320, 40], c2: [920, 80], truck: 0.55 },
    "eu-ae": { c1: [380, 265], c2: [520, 335], truck: 0.55 },
    "eu-af": { c1: [220, 420], c2: [300, 505], truck: 0.5 },
    "pl-ae": { c1: [400, 250], c2: [570, 255], truck: 0.45 },
    "ae-in": { c1: [680, 445], c2: [805, 415], truck: 0.5 },
    "ae-af": { c1: [640, 455], c2: [540, 515], truck: 0.5 },
  },
};

export const PORTRAIT: MapLayout = {
  width: 400,
  height: 580,
  rings: [70, 160, 260, 370, 490, 620],
  nodes: {
    eu: { at: [90, 140], side: "above" },
    pl: { at: [200, 210], side: "right" },
    ae: { at: [200, 330], side: "right" },
    in: { at: [320, 450], side: "below" },
    af: { at: [80, 500], side: "below" },
  },
  roads: {
    "eu-in": { c1: [260, 120], c2: [420, 200], truck: 0.5 },
    "eu-ae": { c1: [110, 230], c2: [160, 300], truck: 0.5 },
    "eu-af": { c1: [30, 280], c2: [30, 420], truck: 0.5 },
    "pl-ae": { c1: [200, 250], c2: [200, 290], truck: 0.5 },
    "ae-in": { c1: [250, 390], c2: [270, 450], truck: 0.5 },
    "ae-af": { c1: [160, 400], c2: [120, 470], truck: 0.5 },
  },
};

const cubic = (a: number, b: number, c: number, d: number, t: number) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};
const cubicSlope = (a: number, b: number, c: number, d: number, t: number) => {
  const u = 1 - t;
  return 3 * u * u * (b - a) + 6 * u * t * (c - b) + 3 * t * t * (d - c);
};

export type Road = { key: string; from: MarketId; to: MarketId; d: string; truck: { x: number; y: number; angle: number } };

/** The roads of a layout as SVG paths, with a parked truck on each (position and heading, away from Europe). */
export function roadsOf(layout: MapLayout, corridors: readonly (readonly [MarketId, MarketId])[]): Road[] {
  return corridors.flatMap(([from, to]) => {
    const key = `${from}-${to}`;
    const road = layout.roads[key];
    if (!road) return [];
    const p0 = layout.nodes[from].at;
    const p3 = layout.nodes[to].at;
    const { c1, c2 } = road;
    const t = road.truck;
    const x = cubic(p0[0], c1[0], c2[0], p3[0], t);
    const y = cubic(p0[1], c1[1], c2[1], p3[1], t);
    const angle = (Math.atan2(cubicSlope(p0[1], c1[1], c2[1], p3[1], t), cubicSlope(p0[0], c1[0], c2[0], p3[0], t)) * 180) / Math.PI;
    const r = (n: number) => Math.round(n * 10) / 10;
    return [
      {
        key,
        from,
        to,
        d: `M${p0[0]} ${p0[1]} C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p3[0]} ${p3[1]}`,
        truck: { x: r(x), y: r(y), angle: r(angle) },
      },
    ];
  });
}

/** The markets each market is linked to by a corridor, in the order of `order`. */
export function linksOf(id: MarketId, corridors: readonly (readonly [MarketId, MarketId])[], order: readonly MarketId[]): MarketId[] {
  const linked = new Set(corridors.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : [])));
  return order.filter((m) => linked.has(m));
}
