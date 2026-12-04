import type { NextConfig } from "next";

/**
 * Baseline security headers for every response.
 *
 * No Content-Security-Policy here on purpose: the site relies on inline
 * JSON-LD, Next.js inline bootstrap scripts and WebGL (three.js), and a CSP
 * needs nonces wired through the proxy before it can be enforced safely.
 * Add it via src/proxy.ts (report-only first) when that work is scheduled.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/**
 * public/media (video, frame sequences, stills) and public/data (globe data)
 * are cached for a year and treated as immutable in production. When a file's
 * content changes, publish it under a new name (see docs/DEPLOYMENT.md).
 * Development keeps Next.js defaults so regenerated media shows up at once.
 */
const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
const isProduction = process.env.NODE_ENV === "production";

/**
 * Pages (HTML and their RSC payloads) must not be stored by a shared cache.
 * The same URL answers in two designs: Freight, or Classic for a previewer
 * with the cookie cx_design=classic (src/proxy.ts). Hostinger's CDN keys its
 * cache on the URL alone, so with Next's default `s-maxage` for static pages
 * it handed the cached Freight page to Classic previewers. `private` keeps
 * the CDN out; the browser still keeps a copy and revalidates it by ETag.
 * The pages stay prerendered, so the server answers from its own cache.
 */
const pageCache = [{ key: "Cache-Control", value: "private, no-cache, max-age=0, must-revalidate" }];

/**
 * The canonical host (NEXT_PUBLIC_SITE_URL, e.g. https://coalliancex.com).
 * Requests for its www twin are sent there permanently, so search engines see
 * one site instead of two copies.
 */
const canonicalOrigin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const canonicalHost = canonicalOrigin ? new URL(canonicalOrigin).host : null;
const wwwRedirect =
  canonicalOrigin && canonicalHost && !canonicalHost.startsWith("www.")
    ? [
        {
          source: "/:path*",
          has: [{ type: "host" as const, value: `www.${canonicalHost}` }],
          destination: `${canonicalOrigin}/:path*`,
          permanent: true,
        },
      ]
    : [];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  /**
   * Hostinger's build machine reports dozens of CPUs but caps threads, so the
   * default worker count crashes static generation ("can't spawn worker
   * thread"). Four workers keep the build fast and inside the limit.
   */
  experimental: { cpus: 4 },
  images: {
    formats: ["image/avif", "image/webp"],
    // Free Unsplash photography (see src/content/media.ts).
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-**" }],
  },
  /** Consolidated pages and retired previews keep their old URLs working. */
  async redirects() {
    return [
      ...wwwRedirect,
      { source: "/:locale(en|pl|nl|fr)/businesses", destination: "/:locale/trade", permanent: true },
      { source: "/:locale(en|pl|nl|fr)/leadership", destination: "/:locale/about#leadership", permanent: true },
      { source: "/:locale(en|pl|nl|fr)/sectors", destination: "/:locale/trade", permanent: true },
      // The Freight design preview became the site: its old preview URLs open the home.
      { source: "/preview", destination: "/", permanent: true },
      { source: "/preview/:path*", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      ...(isProduction
        ? [
            { source: "/media/:path*", headers: immutable },
            { source: "/data/:path*", headers: immutable },
            // Every locale page; the per-locale share images keep Next's caching.
            { source: "/:locale(en|pl|nl|fr)", headers: pageCache },
            { source: "/:locale(en|pl|nl|fr)/:path((?!opengraph-image$).*)", headers: pageCache },
          ]
        : []),
    ];
  },
};

export default nextConfig;
