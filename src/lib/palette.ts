/**
 * Colour themes for the live design. Each theme is a set of token overrides in
 * globals.css (`html[data-palette="…"]`); "original" is the @theme default.
 * A previewer picks one with the design switch (cookie `cx_palette`) or a link
 * with `?palette=cobalt`; everyone else sees DEFAULT_PALETTE.
 *
 * Plain module (no "use client") so server layouts can import the values.
 */
export const PALETTES = [
  {
    id: "original",
    label: "Original",
    note: "Teal black and lime",
    swatch: { surface: "#051616", accent: "#8dc63f" },
    themeColor: "#051616",
  },
  {
    id: "teal",
    label: "Teal",
    note: "Brand teal and lime, brighter",
    swatch: { surface: "#004c4c", accent: "#8dc63f" },
    themeColor: "#003a3a",
  },
  {
    id: "cobalt",
    label: "Cobalt",
    note: "Cobalt blue and orange",
    swatch: { surface: "#0f2a8f", accent: "#ff7a1a" },
    themeColor: "#0a1b55",
  },
  {
    id: "navy",
    label: "Navy",
    note: "Deep navy and amber",
    swatch: { surface: "#172744", accent: "#f5b323" },
    themeColor: "#0b1529",
  },
] as const;

export type PaletteId = (typeof PALETTES)[number]["id"];

export const DEFAULT_PALETTE: PaletteId = "original";
export const PALETTE_COOKIE = "cx_palette";
/** Fired on window when the palette changes, so WebGL scenes can recolour. */
export const PALETTE_EVENT = "cx:palette";

const IDS = PALETTES.map((p) => p.id) as readonly string[];
export const isPaletteId = (value: unknown): value is PaletteId => typeof value === "string" && IDS.includes(value);

/** Colours for the WebGL scenes (globe, emblem), tuned per theme. */
export const SCENE_COLORS: Record<
  PaletteId,
  { accent: string; bright: string; lit: string; land: string; base: string; glow: string; line: string; metal: string; envBg: string; envCool: string }
> = {
  original: {
    accent: "#8dc63f",
    bright: "#99cc00",
    lit: "#dbf59e",
    land: "#6b9491",
    base: "#012121",
    glow: "#009999",
    line: "#33b3b3",
    metal: "#023b3b",
    envBg: "#011e1e",
    envCool: "#bfeee6",
  },
  teal: {
    accent: "#8dc63f",
    bright: "#a3d45a",
    lit: "#e0f7b0",
    land: "#7fb3ae",
    base: "#013a3a",
    glow: "#00b3b3",
    line: "#33c4c4",
    metal: "#024a4a",
    envBg: "#012a2a",
    envCool: "#c4f2ea",
  },
  cobalt: {
    accent: "#ff7a1a",
    bright: "#ff9a4d",
    lit: "#ffd2ad",
    land: "#7d93cf",
    base: "#071c62",
    glow: "#2f6bff",
    line: "#5b8cff",
    metal: "#0b2a7a",
    envBg: "#04113a",
    envCool: "#c9d8ff",
  },
  navy: {
    accent: "#f5b323",
    bright: "#ffc547",
    lit: "#ffe7a8",
    land: "#7e93b5",
    base: "#0c1b35",
    glow: "#3a86e0",
    line: "#5f9be0",
    metal: "#11284a",
    envBg: "#081224",
    envCool: "#cfdcf0",
  },
};

/**
 * Runs in <head> before first paint: applies the saved palette (or a
 * `?palette=` link, which is also saved and marks the visitor as a previewer)
 * so the page never flashes the default colours.
 */
export const paletteScript = `(function(){try{var ids=${JSON.stringify(IDS)};var d=document.documentElement;var q=new URLSearchParams(location.search).get("palette");var age="; path=/; max-age=15552000; samesite=lax";if(ids.indexOf(q)>-1){document.cookie="${PALETTE_COOKIE}="+q+age;document.cookie="cx_preview=1"+age}var m=document.cookie.match(/(?:^|; )${PALETTE_COOKIE}=([^;]+)/);var p=m&&ids.indexOf(m[1])>-1?m[1]:null;if(p){d.setAttribute("data-palette",p);var t=${JSON.stringify(Object.fromEntries(PALETTES.map((p) => [p.id, p.themeColor])))}[p];var mt=document.querySelector('meta[name="theme-color"]');if(mt&&t)mt.setAttribute("content",t)}}catch(e){}})();`;
