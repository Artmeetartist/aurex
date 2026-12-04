import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, locales } from "@/i18n/config";
import { CLASSIC_PREFIX, DESIGN_COOKIE, isDesignId } from "@/lib/design";
import { PREVIEW_COOKIE } from "@/lib/palette";
import { routes, tradeSlugs } from "@/lib/routes";

function preferredLocale(request: NextRequest) {
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(cookie)) return cookie;

  const headers = { "accept-language": request.headers.get("accept-language") ?? "" };
  const languages = new Negotiator({ headers }).languages();
  try {
    return match(languages, locales as unknown as string[], defaultLocale);
  } catch {
    return defaultLocale;
  }
}

const cookieOptions = { path: "/", maxAge: 60 * 60 * 24 * 180, sameSite: "lax" } as const;

/** The localized 404 page (src/app/[locale]/page-not-found), static per locale. */
const NOT_FOUND_PAGE = "/page-not-found";

/**
 * Every Freight page address, per locale (pages and trade lines). The 404
 * page's own address is left out on purpose, so it too answers 404.
 */
const knownPaths = new Set(
  locales.flatMap((l) => [
    ...Object.values(routes).map((r) => `/${l}${r}`),
    ...Object.values(tradeSlugs).map((slug) => `/${l}${routes.trade}/${slug}`),
  ]),
);

/**
 * The per-locale share images (/en/opengraph-image …). The matcher below only
 * skips metadata routes at the root, so these reach the proxy and must not be
 * taken for unknown addresses.
 */
const shareImagePaths = new Set(locales.map((l) => `/${l}/opengraph-image`));

/** Saves a design choice (and marks the visitor as a previewer) on a redirect response. */
function withDesign(response: NextResponse, design: "freight" | "classic") {
  if (design === "classic") response.cookies.set(DESIGN_COOKIE, "classic", cookieOptions);
  else response.cookies.delete(DESIGN_COOKIE);
  response.cookies.set(PREVIEW_COOKIE, "1", cookieOptions);
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // A design link (?design=classic or ?design=freight): save the choice, then load the clean URL.
  const asked = searchParams.get("design");
  if (isDesignId(asked)) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("design");
    return withDesign(NextResponse.redirect(url), asked);
  }

  // The classic tree is internal: a direct /classic/... URL switches to Classic and opens the real address.
  if (pathname === CLASSIC_PREFIX || pathname.startsWith(`${CLASSIC_PREFIX}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(CLASSIC_PREFIX.length) || "/";
    return withDesign(NextResponse.redirect(url), "classic");
  }

  // The per-locale share image (src/app/[locale]/opengraph-image.tsx) is served as it is, in every design.
  if (shareImagePaths.has(pathname)) return;

  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (!hasLocale) {
    const url = request.nextUrl.clone();
    url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  // A previewer who chose Classic gets the first website at the same URL. Its
  // pages render per request (private, never stored by a shared cache), so
  // everyone else keeps getting the static Freight page.
  if (request.cookies.get(DESIGN_COOKIE)?.value === "classic") {
    const url = request.nextUrl.clone();
    url.pathname = `${CLASSIC_PREFIX}${pathname}`;
    return NextResponse.rewrite(url);
  }

  // An unknown address: the localized 404 page, server-rendered, with status 404, at the address typed.
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (!knownPaths.has(path)) {
    const locale = path.split("/")[1];
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}${NOT_FOUND_PAGE}`;
    url.search = "";
    return NextResponse.rewrite(url, { status: 404 });
  }
}

export const config = {
  // Skip API routes, Next internals, metadata routes and any file with an extension.
  // (/preview URLs never reach the proxy: next.config redirects run first and send them to /.)
  matcher: ["/((?!api|_next|media|data|favicon|icon|apple-icon|opengraph-image|robots.txt|sitemap.xml|manifest.webmanifest|.*\\..*).*)"],
};
