import { FxThemeImage, FxThemeImagePreload } from "@/components/freight/kit";

/**
 * The Contact hero's picture: the group's container truck (in the theme's
 * livery) standing on the hero's brand ground strip, as the stacker stands on
 * the home's. The studio white multiplies away on the paper. Decorative.
 *
 * Placement: the picture's wheels sit at 73.2% of its height (the white below
 * them is 17.84% of its width). The wrapper's negative bottom margin pulls the
 * picture down through the hero's bottom padding (clamp(3.5rem,8vw,6.5rem),
 * FxPageHero's) so the wheels land on the top of the 0.5rem strip. Percentage
 * margins resolve against the column's width, which is the picture's width.
 */
export function ContactHeroTruck() {
  return (
    // Stacked under the copy (below lg), the studio white above the truck (21.6% of its width) is taken back too.
    <div className="mb-[calc(-1*(clamp(3.5rem,8vw,6.5rem)-0.5rem+17.84%))] max-lg:-mt-[18%]">
      {/* A CSS background (it changes with the theme): fetch the default theme's file early. */}
      <FxThemeImagePreload image="truck" />
      <FxThemeImage image="truck" className="fx-multiply w-full" />
    </div>
  );
}
