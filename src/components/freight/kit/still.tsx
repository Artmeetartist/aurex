import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { FxMedia } from "./card";

/**
 * A natural photograph (an aerial still of the corridors, a port, the sea)
 * framed like FxMedia and re-tinted to the theme's water by `.fx-water-tint`:
 * the picture keeps its light and shade and takes the hue of --fx-sea, so it
 * changes with every theme. Decorative (alt=""). For pictures with the
 * group's livery baked in, use FxThemeImage instead.
 *
 * `src` (e.g. "/media/stills/still-connected.webp"), `ratio` (CSS
 * aspect-ratio), `sizes` (next/image), `preload` for a first-screen picture,
 * `position` (object-position), `tint` (default true). `children` are layered
 * on top (markers, a cut-out).
 */
export function FxStill({
  src,
  ratio = "4 / 3",
  sizes,
  preload = false,
  position = "center",
  tint = true,
  className,
  children,
}: {
  src: string;
  ratio?: string;
  sizes: string;
  preload?: boolean;
  position?: string;
  tint?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <FxMedia ratio={ratio} className={cn("isolate bg-fx-sea", className)}>
      <Image src={src} alt="" fill sizes={sizes} preload={preload} className="object-cover" style={{ objectPosition: position }} />
      {tint && <div aria-hidden className="fx-water-tint absolute inset-0" />}
      {children}
    </FxMedia>
  );
}
