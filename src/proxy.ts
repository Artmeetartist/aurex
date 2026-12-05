import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, locales } from "@/i18n/config";
import { HERO_COOKIE, isHeroId } from "@/components/freight/hero-ids";
import { CLASSIC_PREFIX, DESIGN_COOKIE, isDesignId } from "@/lib/design";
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
 * The client's design review page (src/app/[locale]/review): unlisted (not in
 * the navigation or the sitemap, noindex) and always in Freight, whichever
 * design the visitor is trying out, since it is where they compare them.
 */
const REVIEW_PATH = "/review";

/** The client's website text editor (src/app/[locale]/review/content): the same rules as the design review. */
const CONTENT_REVIEW_PATH = "/content";

/** The theme guide film on its own page (src/app/[locale]/review/guide): the same rules as the design review. */
const GUIDE_REVIEW_PATH = "/guide";

/**
 * Every Freight page address, per locale (pages and trade lines). The 404
 * page's own address is left out on purpose, so it too answers 404.
 */
const knownPaths = new Set(
  locales.flatMap((l) => [
    ...Object.values(routes).map((r) => `/${l}${r}`),
    ...Object.values(tradeSlugs).map((slug) => `/${l}${routes.trade}/${slug}`),
    `/${l}${REVIEW_PATH}`,
    `/${l}${REVIEW_PATH}${CONTENT_REVIEW_PATH}`,
    `/${l}${REVIEW_PATH}${GUIDE_REVIEW_PATH}`,
  ]),
);

/**
 * The per-locale share images (/en/opengraph-image …). The matcher below only
 * skips metadata routes at the root, so these reach the proxy and must not be
 * taken for unknown addresses.
 */
const shareImagePaths = new Set(locales.map((l) => `/${l}/opengraph-image`));

/** Saves a design choice on a redirect response. Freight is the default, so it clears the cookie. */
function withDesign(response: NextResponse, design: "freight" | "classic") {
  if (design === "classic") response.cookies.set(DESIGN_COOKIE, "classic", cookieOptions);
  else response.cookies.delete(DESIGN_COOKIE);
  return response;
}

/** Internal route of the home with a chosen hero (src/app/[locale]/hero/[hero]). */
const HERO_ROUTE = "/hero";

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // A design link (?design=classic or ?design=freight): save the choice, then load the clean URL.
  const asked = searchParams.get("design");
  if (isDesignId(asked)) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("design");
    return withDesign(NextResponse.redirect(url), asked);
  }

  // A hero link (?hero=night, ?hero=motion, ?hero=day): save the choice, then load the clean URL.
  const hero = searchParams.get("hero");
  if (isHeroId(hero)) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("hero");
    const response = NextResponse.redirect(url);
    if (hero === "day") response.cookies.delete(HERO_COOKIE);
    else response.cookies.set(HERO_COOKIE, hero, cookieOptions);
    return response;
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

  // A visitor who chose Classic gets the first website at the same URL. Its
  // pages render per request; no page is stored by a shared cache (the
  // Cache-Control header in next.config.ts), so nobody gets another's design.
  const isReview = locales.some((l) =>
    [`/${l}${REVIEW_PATH}`, `/${l}${REVIEW_PATH}${CONTENT_REVIEW_PATH}`, `/${l}${REVIEW_PATH}${GUIDE_REVIEW_PATH}`].some((p) => pathname === p || pathname === `${p}/`),
  );
  if (request.cookies.get(DESIGN_COOKIE)?.value === "classic" && !isReview) {
    const url = request.nextUrl.clone();
    url.pathname = `${CLASSIC_PREFIX}${pathname}`;
    return NextResponse.rewrite(url);
  }

  // A visitor who chose the Night or Motion hero gets the home with it, at the home's URL.
  const homeLocale = locales.find((l) => pathname === `/${l}` || pathname === `/${l}/`);
  const savedHero = request.cookies.get(HERO_COOKIE)?.value;
  if (homeLocale && isHeroId(savedHero) && savedHero !== "day") {
    const url = request.nextUrl.clone();
    url.pathname = `/${homeLocale}${HERO_ROUTE}/${savedHero}`;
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
