import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import type { TitledText } from "@/content/types";
import { cn } from "@/lib/cn";

/** What Coalliancex brings: four tone-step panels in a row, on the 12-column gutter, for an ink surface. */
export function OfferGrid({ items, className }: { items: TitledText[]; className?: string }) {
  return (
    <RevealGroup as="ul" stagger={0.06} className={cn("grid gap-6 sm:grid-cols-2 xl:grid-cols-4", className)}>
      {items.map((item) => (
        <RevealItem as="li" key={item.title} y={10} className="rounded-xl bg-ink-850 p-7 md:p-8">
          <h3 className="t-display-sm text-ivory">{item.title}</h3>
          <p className="mt-4 max-w-sm text-[1rem] leading-relaxed text-ivory/85">{item.text}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
