import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { FxMedia } from "./card";

/**
 * A natural photograph (an aerial still of the corridors, a port, the sea)
 * framed like FxMedia, in its real colours in every theme: water, sky and
 * ships are never re-tinted. Decorative (alt=""). For pictures with the
 * group's livery baked in, use FxThemeImage instead.
 *
 * `src` (e.g. "/media/photos/aerial-connected.webp"), `ratio` (CSS
 * aspect-ratio), `sizes` (next/image), `preload` for a first-screen picture,
 * `position` (object-position). `children` are layered on top (markers, a
 * cut-out).
 */
export function FxStill({
  src,
  ratio = "4 / 3",
  sizes,
  preload = false,
  position = "center",
  className,
  children,
}: {
  src: string;
  ratio?: string;
  sizes: string;
  preload?: boolean;
  position?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <FxMedia ratio={ratio} className={cn("isolate bg-fx-ocean", className)}>
      <Image src={src} alt="" fill sizes={sizes} preload={preload} className="object-cover" style={{ objectPosition: position }} />
      {children}
    </FxMedia>
  );
}
