import Image from "next/image";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import type { TitledText } from "@/content/types";
import { cn } from "@/lib/cn";

/** A still of trade in motion for each corridor, in content order (sea, coast, land, connected). */
const stills = [
  "/media/photos/aerial-sea",
  "/media/photos/aerial-coast",
  "/media/photos/aerial-land",
  "/media/photos/aerial-connected",
];

/**
 * Strategic corridors as panels for an ivory surface: a picture of the world
 * the corridor runs through, then the route and its text. Two by two on
 * tablets, one row of four from `xl`.
 */
export function CorridorGrid({ items, className }: { items: TitledText[]; className?: string }) {
  return (
    <RevealGroup as="ul" stagger={0.06} className={cn("grid gap-2 sm:grid-cols-2 xl:grid-cols-4", className)}>
      {items.map((item, i) => (
        <RevealItem as="li" key={item.title} y={12} className="flex flex-col overflow-hidden rounded-xl bg-ivory-200">
          {/* `sizes` allows for the 4:3 crop of a 16:9 still, so the source stays sharp. */}
          <div className="relative aspect-[4/3] bg-ivory-300">
            <Image
              src={`${stills[i % stills.length]}.webp`}
              alt=""
              fill
              sizes="(min-width: 1280px) 32vw, (min-width: 640px) 64vw, 133vw"
              className="object-cover"
            />
          </div>
          <div className="p-7 md:p-8">
            <h3 className="t-display-sm text-ink">{item.title}</h3>
            <p className="t-body mt-3 text-ink/85">{item.text}</p>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
