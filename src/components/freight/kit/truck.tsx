import type { CSSProperties } from "react";

/**
 * The Coalliancex container truck seen from above, as it drives the home's
 * corridor map: a ribbed container in the theme's livery (`--fx-livery`) and
 * a white cab, so it changes with every theme. Decorative.
 *
 * `heading` "right" (cab first, 112 by 34) for roads drawn across the page,
 * "down" (34 by 112) for roads running down it. Size it with `className`
 * (e.g. `h-[72px] w-[22px]`); without one it is drawn at its natural size.
 * For a truck inside an SVG of your own, see presence/truck.tsx (TruckShape).
 */
export function FxTopTruck({
  heading = "right",
  className,
  style,
}: {
  heading?: "right" | "down";
  className?: string;
  style?: CSSProperties;
}) {
  const right = heading === "right";
  return (
    <svg
      width={right ? 112 : 34}
      height={right ? 34 : 112}
      viewBox={right ? "0 0 112 34" : "0 0 34 112"}
      fill="none"
      aria-hidden
      focusable="false"
      className={className}
      style={style}
    >
      {/* Drawn heading right; turned a quarter clockwise to head down. */}
      <g transform={right ? undefined : "matrix(0 1 -1 0 34 0)"}>
        <rect x="0" y="3" width="80" height="28" rx="1.5" className="fill-fx-livery" />
        {Array.from({ length: 13 }, (_, i) => (
          <rect key={i} x={3.5 + i * 6} y="3" width="1" height="28" style={{ fill: "color-mix(in oklab, var(--fx-livery), white 18%)" }} />
        ))}
        <rect x="80" y="9" width="5" height="16" className="fill-fx-ink" />
        <rect x="85" y="4" width="25" height="26" rx="4" style={{ fill: "color-mix(in oklab, white 94%, var(--fx-ink))" }} />
        <rect x="101" y="7" width="6" height="20" rx="1.5" style={{ fill: "color-mix(in oklab, var(--fx-mute-dark), var(--fx-ink) 25%)" }} />
      </g>
    </svg>
  );
}
