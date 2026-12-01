import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Check } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/** What AUREX looks for in a partner: short statements spaced apart, for an ink surface. */
export function SeekList({ items, className }: { items: string[]; className?: string }) {
  return (
    <RevealGroup as="ul" className={cn("grid content-start gap-y-7 md:gap-y-9", className)}>
      {items.map((item) => (
        <RevealItem as="li" key={item} className="flex items-start gap-5 md:gap-6">
          <span aria-hidden className="mt-[0.45em] inline-flex shrink-0 text-mist">
            <Check size={18} />
          </span>
          <p className="t-display-sm text-ivory [text-wrap:pretty]">{item}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
