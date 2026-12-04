/**
 * The two designs of the site. Freight is the site everyone sees. Classic is
 * the first Coalliancex website, kept for comparison: a previewer switches to it
 * with the design switch or a `?design=classic` link, which sets the cookie
 * `cx_design=classic`; src/proxy.ts then serves every URL from the classic
 * route tree (src/app/classic/[locale]) at the same address.
 *
 * Plain module (no "use client"): the proxy imports the cookie name.
 */
export const DESIGNS = [
  { id: "freight", label: "Freight", note: "The new design" },
  { id: "classic", label: "Classic", note: "The first Coalliancex website" },
] as const;

export type DesignId = (typeof DESIGNS)[number]["id"];

export const DESIGN_COOKIE = "cx_design";
/** Internal path prefix of the classic route tree. Never shown in the address bar. */
export const CLASSIC_PREFIX = "/classic";

export const isDesignId = (value: unknown): value is DesignId => value === "freight" || value === "classic";

const AGE = 60 * 60 * 24 * 180;

/**
 * Switches design for this visitor (browser only): saves the choice, keeps the
 * visitor marked as a previewer, and reloads so the server sends the other
 * design for the same URL. A full reload is required: the designs have
 * different root layouts.
 */
export function setDesign(id: DesignId) {
  const cookie = id === "classic" ? `${DESIGN_COOKIE}=classic; path=/; max-age=${AGE}` : `${DESIGN_COOKIE}=; path=/; max-age=0`;
  document.cookie = `${cookie}; samesite=lax`;
  document.cookie = `cx_preview=1; path=/; max-age=${AGE}; samesite=lax`;
  window.location.reload();
}
