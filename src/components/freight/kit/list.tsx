import { cn } from "@/lib/cn";
import { RevealGroup, RevealItem } from "./motion";

/**
 * A ruled list of short statements (criteria, what we seek, focus areas), each
 * with an accent marker. One or two columns. Tone-aware.
 */
export function FxList({ items, columns = 1, className }: { items: string[]; columns?: 1 | 2; className?: string }) {
  return (
    <RevealGroup as="ul" stagger={0.05} className={cn("grid border-t border-fx-on-line", columns === 2 && "md:grid-cols-2 md:gap-x-10", className)}>
      {items.map((item) => (
        <RevealItem as="li" key={item} y={8} className="flex gap-4 border-b border-fx-on-line py-4 text-[1rem] leading-relaxed text-fx-on">
          <span aria-hidden className="mt-[0.55em] h-2 w-2 shrink-0 rounded-[2px] bg-fx-accent" />
          {item}
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
