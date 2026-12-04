import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { MARK_ACCENT_D, MARK_BODY_D } from "@/components/brand/logo";
import { getContent } from "@/content/repository";
import { defaultLocale, isLocale, locales } from "@/i18n/config";

/**
 * Localized Open Graph image (1200×630), used by every page of the locale, in
 * the Freight look: the white yard with the master line set wide and
 * uppercase, the Coalliancex truck on the seam, the brand band below with the
 * signature and the lime accent.
 *
 * ImageResponse cannot read CSS variables, so the colours are the Original
 * theme's token values from src/app/freight.css (the theme every visitor
 * gets). It uses the default ImageResponse font only (no network fetches), so
 * the image renders offline at build time; the heavy weight is drawn with a
 * stroke in the text colour.
 */

export const alt = "Coalliancex";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/* Original theme tokens (src/app/freight.css, html.fx). */
const PAPER = "#ffffff";
const INK = "#051616";
const BRAND = "#0f2a2a";
const MUTE_DARK = "#a9c9c6";
const ACCENT = "#8dc63f";
const ACCENT_INK = "#4a7a12";
const LINE_DARK = "rgba(255, 255, 255, 0.18)";

/** Where the yard meets the brand band (the seam). */
const SEAM = 404;
/** The truck photo (1536×1024, white studio ground): the tyres touch the bottom of the truck at 74% of its height. */
const TRUCK_W = 660;
const TRUCK_H = Math.round((TRUCK_W * 1024) / 1536);
const TYRES = 0.74;

/** The Original theme's truck, read once from public/ (no network). */
const truck = readFile(join(process.cwd(), "public/media/freight/truck-brand-original.jpg")).then(
  (data) => `data:image/jpeg;base64,${data.toString("base64")}`,
);

/** The Coalliancex mark (see src/components/brand/logo.tsx), drawn on the 40-unit logo grid. */
function Mark({ width }: { width: number }) {
  return (
    <svg width={width} height={width} viewBox="0 0 40 40" fill="none">
      <path d={MARK_BODY_D} stroke={INK} strokeWidth={2.8} strokeLinejoin="miter" strokeLinecap="square" />
      <path d={MARK_ACCENT_D} stroke={ACCENT} strokeWidth={2.8} strokeLinejoin="miter" strokeLinecap="square" />
    </svg>
  );
}

const clean = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { meta, home } = await getContent(isLocale(locale) ? locale : defaultLocale);
  const truckSrc = await truck;

  // The master line, wide and heavy, its accent word(s) (the home hero's) in the accent ink.
  const accent = new Set(home.hero.accent.map(clean));
  const words = meta.tagline.split(" ");
  const titleSize = meta.tagline.length <= 15 ? 88 : meta.tagline.length <= 19 ? 80 : 66;
  // The English master line only adds something where the tagline is translated.
  const master = clean(home.hero.signature) === clean(meta.tagline) ? null : home.hero.signature;
  // Trading, Holdings, Investment: the group's three disciplines (the home's "who we are").
  const disciplines = home.who.pillars.map((p) => p.title.toUpperCase()).join("  ·  ");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", backgroundColor: PAPER }}>
        {/* The yard: lockup, master line, and the truck on the seam. */}
        <div style={{ position: "relative", display: "flex", flexDirection: "column", height: SEAM, overflow: "hidden", padding: "52px 72px 0" }}>
          <img
            src={truckSrc}
            alt=""
            width={TRUCK_W}
            height={TRUCK_H}
            style={{ position: "absolute", left: 560, top: SEAM - Math.round(TRUCK_H * TYRES) }}
          />
          <div style={{ display: "flex", alignItems: "center" }}>
            <Mark width={46} />
            <div style={{ marginLeft: 16, fontSize: 26, letterSpacing: 5, lineHeight: 1, color: INK, WebkitTextStroke: `1px ${INK}` }}>
              {meta.siteName.toUpperCase()}
            </div>
          </div>
          {/* Set wider than the face draws it, toward the site's wide display type. */}
          <div style={{ display: "flex", flexWrap: "wrap", width: 490, marginTop: 44, transform: "scaleX(1.12)", transformOrigin: "left top" }}>
            {words.map((w, i) => {
              const color = accent.has(clean(w)) ? ACCENT_INK : INK;
              return (
                <div
                  key={i}
                  style={{
                    marginRight: i < words.length - 1 ? titleSize * 0.22 : 0,
                    fontSize: titleSize,
                    lineHeight: 0.98,
                    letterSpacing: -1.5,
                    color,
                    WebkitTextStroke: `${titleSize > 80 ? 4 : 3.5}px ${color}`,
                  }}
                >
                  {w.toUpperCase()}
                </div>
              );
            })}
          </div>
        </div>

        {/* The brand band: the signature, the lime accent, the master line. */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flexGrow: 1, padding: "46px 72px 44px", backgroundColor: BRAND }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 44, height: 6, borderRadius: 2, backgroundColor: ACCENT, marginRight: 22 }} />
            <div style={{ fontSize: 40, lineHeight: 1.15, letterSpacing: -0.6, color: PAPER }}>{meta.signature}</div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: 22,
              borderTop: `1px solid ${LINE_DARK}`,
              fontSize: 17,
              letterSpacing: 4,
              color: MUTE_DARK,
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <div style={{ width: 9, height: 9, borderRadius: 9, backgroundColor: ACCENT, marginRight: 14 }} />
              {disciplines}
            </div>
            {master && <div style={{ display: "flex", color: PAPER }}>{master.toUpperCase()}</div>}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
