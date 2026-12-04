/**
 * European 4-in-1 mail drawn as an SVG pattern (after the live LARP hero's
 * mail weave), re-cut for Freight: the rings are drawn in currentColor, so the
 * weave is a quiet texture in whatever tone it sits on (set the colour and its
 * strength with a text utility, e.g. `text-white/[0.08]` on the brand band).
 */
const RINGS: [number, number, number][] = [
  [0, -4, -22],
  [6.4, -4, -22],
  [-3.2, 0, 22],
  [3.2, 0, 22],
  [9.6, 0, 22],
  [0, 4, -22],
  [6.4, 4, -22],
  [-3.2, 8, 22],
  [3.2, 8, 22],
  [9.6, 8, 22],
  [0, 12, -22],
  [6.4, 12, -22],
];

export function MailWeave({ scale = 6.5, id = "fx-mail-weave", className }: { scale?: number; id?: string; className?: string }) {
  return (
    <svg aria-hidden className={className} width="100%" height="100%" preserveAspectRatio="none">
      <defs>
        <pattern id={id} width="6.4" height="8" patternUnits="userSpaceOnUse" patternTransform={`scale(${scale}) rotate(-6)`}>
          <g fill="none" stroke="currentColor" strokeWidth={1.05}>
            {RINGS.map(([x, y, r]) => (
              <ellipse key={`${x}:${y}`} cx={x} cy={y} rx={4.6} ry={3.7} transform={`rotate(${r} ${x} ${y})`} />
            ))}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
