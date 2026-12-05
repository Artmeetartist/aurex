import { cn } from "@/lib/cn";

/**
 * Coalliancex mark — two chevrons, one from each side, whose points pass each
 * other and lock into an X around a shared diamond core: co + alliance + x.
 * The crossings are woven (accent over at the top, body over at the bottom),
 * so the mark is 180° symmetric with the colours swapped. The weave is cut
 * into the strokes rather than masked, so it works on any background.
 *
 * Geometry lives on the 40-unit grid with a 2.6 stroke. The same paths are
 * reused by the favicon (src/app/icon.svg), the touch icon, the Open Graph
 * image and the 3D emblem (src/components/three/emblem-scene.tsx).
 */
export const MARK_BODY_D = "M7 6 L17.237 13.962 M22.763 18.26 L25 20 L7 34";
export const MARK_ACCENT_D = "M33 6 L15 20 L17.237 21.74 M22.763 26.038 L33 34";

export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-7 w-7", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="none"
    >
      <path d={MARK_BODY_D} stroke="currentColor" strokeWidth="2.6" strokeLinejoin="miter" strokeLinecap="square" />
      <path d={MARK_ACCENT_D} stroke="var(--logo-accent, var(--color-gold))" strokeWidth="2.6" strokeLinejoin="miter" strokeLinecap="square" />
    </svg>
  );
}

export function Logo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className={markClassName} />
      <span className="text-[0.95rem] font-medium tracking-[0.22em] uppercase leading-none">Coalliancex</span>
    </span>
  );
}
