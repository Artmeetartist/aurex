import { ImageResponse } from "next/og";

/**
 * Apple touch icon (180×180 PNG): the Coalliancex mark on the ink surface.
 * Full-bleed square, because iOS applies its own rounded mask.
 * Colours mirror the design tokens in globals.css (ink, ivory, gold accent).
 */

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const INK = "#051616";
const INK_DEEP = "#020c0c";
const TEAL_GLOW = "rgba(0, 153, 153, 0.35)";
const IVORY = "#F7FAF9";
const ACCENT = "#8DC63F";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: INK,
          backgroundImage: `radial-gradient(circle at 30% 20%, ${TEAL_GLOW}, ${INK} 60%, ${INK_DEEP} 100%)`,
        }}
      >
        {/* Same geometry as src/app/icon.svg (64-unit grid). */}
        <svg width="180" height="180" viewBox="0 0 64 64" fill="none">
          <path
            d="M15.75 14.5 L27.609 23.724 M36.391 30.554 L38.25 32 L15.75 49.5"
            stroke={IVORY}
            strokeWidth="4.2"
            strokeLinejoin="miter"
            strokeLinecap="square"
          />
          <path
            d="M48.25 14.5 L25.75 32 L27.609 33.446 M36.391 40.276 L48.25 49.5"
            stroke={ACCENT}
            strokeWidth="4.2"
            strokeLinejoin="miter"
            strokeLinecap="square"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
