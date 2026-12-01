import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Check } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/** What Coalliancex looks for in a partner: short statements spaced apart, for an ink surface. */
export function SeekList({ items, className }: { items: string[]; className?: string }) {
  return (
    <RevealGroup as="ul" className={cn("grid content-start gap-y-7 md:gap-y-9", className)}>
      {items.map((item) => (
        <RevealItem as="li" key={item}>
          {/* The mark sits inside the line, so the statement starts on the column's edge. */}
          <p className="t-display-sm flex items-start gap-5 text-ivory [text-wrap:pretty] md:gap-6">
            <Check size={18} className="mt-[0.45em] shrink-0 text-mist" />
            {item}
          </p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
