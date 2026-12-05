/**
 * The logo switch (theme menu, Logo): the current woven-X logo or one of the
 * seven options on the logo canvas (A to G, src/components/brand/logo-options.tsx).
 * Every logo is in the page; `<html data-logo>` names the one shown, set before
 * paint by `logoScript` from the cookie (or a ?logo=b link, which also saves
 * it), so the page never flashes the wrong logo. CSS in globals.css (.cx-logo).
 *
 * Plain module (no "use client"): the root layouts import it.
 */
export const LOGO_IDS = ["current", "a", "b", "c", "d", "e", "f", "g"] as const;
export type LogoId = (typeof LOGO_IDS)[number];
export const DEFAULT_LOGO: LogoId = "current";
export const LOGO_COOKIE = "cx_logo";
/** Fired on window when the logo choice changes. */
export const LOGO_EVENT = "cx:logo";

export const isLogoId = (value: unknown): value is LogoId => typeof value === "string" && (LOGO_IDS as readonly string[]).includes(value);

/** Inline in <head>, before the body paints: applies the saved (or linked) logo. */
export const logoScript = `(function(){try{var ids=${JSON.stringify(LOGO_IDS)};var q=new URLSearchParams(location.search).get("logo");if(ids.indexOf(q)>-1){document.cookie="${LOGO_COOKIE}="+q+"; path=/; max-age=15552000; samesite=lax"}var m=document.cookie.match(/(?:^|; )${LOGO_COOKIE}=([^;]+)/);if(m&&ids.indexOf(m[1])>-1)document.documentElement.setAttribute("data-logo",m[1])}catch(e){}})();`;
