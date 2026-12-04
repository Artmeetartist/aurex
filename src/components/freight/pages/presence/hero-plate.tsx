import Image from "next/image";
import { FxMedia, FxThemeImage, FxThemeImagePreload } from "@/components/freight/kit";

/** The cut-out ship carries a patch of its own water: this fades it into the plate's. */
const SHIP_MASK = {
  maskImage: "radial-gradient(ellipse 40% 50% at 50% 50%, white 58%, transparent 100%)",
  WebkitMaskImage: "radial-gradient(ellipse 40% 50% at 50% 50%, white 58%, transparent 100%)",
} as const;

/**
 * The Global presence hero's picture: deep water in the theme's sea colour and
 * the group's container ship (in the theme's livery) seen from above, sailing
 * east, the way the corridors run from Europe. Ahead of the bow, the route
 * continues as a dashed lane to an accent marker. Decorative.
 */
export function PresenceHeroPlate() {
  return (
    <FxMedia ratio="5 / 4" className="bg-fx-sea">
      {/* The ship is a CSS background (it changes with the theme): fetch the default theme's file early. */}
      <FxThemeImagePreload image="ship" />
      <Image src="/media/freight/sea.jpg" alt="" fill preload sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
      {/* The photograph's water takes the theme's sea colour. */}
      <div aria-hidden className="fx-water-tint absolute inset-0" />
      {/* The route ahead: a dashed lane from the bow to a marker. */}
      <div aria-hidden className="absolute left-[71%] right-[9%] top-1/2 h-[2px] -translate-y-1/2">
        <div className="fx-lane-x absolute inset-0 [background-size:1.4rem_2px]" />
        <span className="absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 translate-x-1/2 rounded-full bg-fx-accent ring-4 ring-white/85" />
      </div>
      {/* The ship, bow to the east. */}
      <div aria-hidden className="absolute left-[38%] top-1/2 w-[50%] -translate-x-1/2 -translate-y-1/2 rotate-90">
        {/* The cut-out carries a patch of its own water: an elliptical mask lets it fade into the plate's. */}
        <FxThemeImage image="ship" className="w-full" style={SHIP_MASK} />
      </div>
    </FxMedia>
  );
}
