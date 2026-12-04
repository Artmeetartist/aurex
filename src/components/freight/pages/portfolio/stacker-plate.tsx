import { FxThemeImage, FxThemeImagePreload } from "@/components/freight/kit";
import { cn } from "@/lib/cn";

/**
 * The branded reach stacker lifting a Coalliancex container, as a studio plate:
 * the white studio photograph multiplied onto the theme's soft tint, so the
 * plate, the containers' livery and the machine all change with the theme.
 * Decorative. It rises into the first screen, so the default theme's picture
 * is preloaded (FxThemeImagePreload).
 */
export function StackerPlate({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "isolate overflow-hidden rounded-[14px] bg-fx-soft px-[5%] pb-[3%] pt-[6%] shadow-[0_30px_60px_-32px_color-mix(in_oklab,var(--fx-ink)_55%,transparent)]",
        className,
      )}
    >
      <FxThemeImagePreload image="stacker" />
      <FxThemeImage image="stacker" className="fx-multiply w-full" />
    </div>
  );
}
