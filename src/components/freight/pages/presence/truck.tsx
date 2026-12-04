import type { SVGProps } from "react";

/**
 * A container truck seen from above, heading east (+x), centred on its own
 * origin: 112 by 34 units. The container takes the theme's livery, the cab is
 * white in every theme (the home's drawn truck, turned to drive the corridors).
 */
export function TruckShape(props: SVGProps<SVGGElement>) {
  return (
    <g {...props}>
      <g transform="translate(-56 -17)">
        <rect x="0" y="3" width="80" height="28" rx="1.5" className="fill-fx-livery" />
        {Array.from({ length: 13 }, (_, i) => (
          <rect key={i} x={4 + i * 6} y="3" width="1" height="28" className="fill-white/20" />
        ))}
        <rect x="80" y="9" width="5" height="16" className="fill-fx-ink" />
        <rect x="85" y="4" width="25" height="26" rx="4" className="fill-white" />
        <rect x="101" y="7" width="6" height="20" rx="1.5" className="fill-fx-mute-dark" />
      </g>
    </g>
  );
}

/** The same truck as a small standalone picture (for a road drawn in HTML). */
export function TruckEast({ className }: { className?: string }) {
  return (
    <svg viewBox="-56 -17 112 34" aria-hidden focusable="false" className={className}>
      <TruckShape />
    </svg>
  );
}
