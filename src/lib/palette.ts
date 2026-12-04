/**
 * Colour themes. Each theme is a full set of Freight tokens (`--fx-*`) in
 * src/app/freight.css (`html.fx[data-palette="…"]`); "original" is the default
 * block on `html.fx`. Every surface, band, button, border, map and illustration
 * reads those tokens, so switching re-colours the whole site, not just text.
 * Every visitor can pick one in the header's theme menu (cookie `cx_palette`),
 * or open a link with `?palette=cobalt`; a first visit gets DEFAULT_PALETTE.
 *
 * `swatch` is the theme's brand band and accent (shown in the theme menu);
 * `themeColor` is the browser UI colour (the brand band).
 *
 * Plain module (no "use client") so server layouts can import the values.
 */
export const PALETTES = [
  {
    id: "original",
    label: "Original",
    note: "Teal black bands and lime, the brand's own colours",
    swatch: { surface: "#0f2a2a", accent: "#8dc63f" },
    themeColor: "#0f2a2a",
  },
  {
    id: "teal",
    label: "Teal",
    note: "Brand teal bands and bright lime",
    swatch: { surface: "#006666", accent: "#a3d45a" },
    themeColor: "#006666",
  },
  {
    id: "cobalt",
    label: "Cobalt",
    note: "Cobalt blue bands and orange",
    swatch: { surface: "#0b3cc1", accent: "#ff7a1a" },
    themeColor: "#0b3cc1",
  },
  {
    id: "navy",
    label: "Navy",
    note: "Deep navy bands and amber",
    swatch: { surface: "#172744", accent: "#f5b323" },
    themeColor: "#172744",
  },
] as const;

export type PaletteId = (typeof PALETTES)[number]["id"];

export const DEFAULT_PALETTE: PaletteId = "original";
export const PALETTE_COOKIE = "cx_palette";
/** Fired on window when the palette changes, so WebGL scenes can recolour. */
export const PALETTE_EVENT = "cx:palette";

const IDS = PALETTES.map((p) => p.id) as readonly string[];
export const isPaletteId = (value: unknown): value is PaletteId => typeof value === "string" && IDS.includes(value);

/** Colours for the WebGL scenes (globe, emblem), tuned per theme to sit with its Freight tokens. */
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
    accent: "#a3d45a",
    bright: "#b5e06f",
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
 * `?palette=` link, which is also saved) so the page never flashes the
 * default colours.
 */
export const paletteScript = `(function(){try{var ids=${JSON.stringify(IDS)};var d=document.documentElement;var q=new URLSearchParams(location.search).get("palette");var age="; path=/; max-age=15552000; samesite=lax";if(ids.indexOf(q)>-1){document.cookie="${PALETTE_COOKIE}="+q+age}var m=document.cookie.match(/(?:^|; )${PALETTE_COOKIE}=([^;]+)/);var p=m&&ids.indexOf(m[1])>-1?m[1]:null;if(p){d.setAttribute("data-palette",p);var t=${JSON.stringify(Object.fromEntries(PALETTES.map((p) => [p.id, p.themeColor])))}[p];var mt=document.querySelector('meta[name="theme-color"]');if(mt&&t)mt.setAttribute("content",t)}}catch(e){}})();`;

/**
 * The theme menu's "current theme" swatch (`.cx-swatch-now`), coloured from
 * <html data-palette> in CSS, so it is right from the first paint, before any
 * script runs. Rendered in the <head> of both designs.
 */
export const swatchCss = PALETTES.map(
  (p) =>
    `html[data-palette="${p.id}"] .cx-swatch-now{background:linear-gradient(135deg,${p.swatch.surface} 55%,${p.swatch.accent} 55%)}`,
).join("");
