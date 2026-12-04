import Image from "next/image";

/**
 * The hero's picture: the Coalliancex Green cargo (solar modules, copper and
 * bamboo on a pallet, the home's Green trade line) on a white studio plate,
 * standing on a lime ground strip, the way the home sets its cargo on white.
 * Decorative: the title and intro carry the meaning.
 */
export function HeroPlate() {
  return (
    <div className="fx-light relative overflow-hidden rounded-[14px] bg-fx-paper shadow-[0_30px_60px_-34px_color-mix(in_oklab,var(--fx-ink-2)_80%,transparent)]">
      <div className="relative aspect-[4/3]">
        <Image
          src="/media/freight/cargo-green.jpg"
          alt=""
          fill
          preload
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="fx-multiply object-contain object-bottom p-[5%] pb-[3%]"
        />
      </div>
      {/* The ground the cargo stands on: the sub-brand's lime. */}
      <div aria-hidden className="h-1 bg-fx-accent" />
    </div>
  );
}
