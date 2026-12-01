import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import type { TitledText } from "@/content/types";
import { cn } from "@/lib/cn";

/**
 * Leadership approach as three panels on a tone step of the paper surface:
 * title and text. Each panel runs title beside text from `md` up, and the
 * three sit side by side from `xl` (long compound titles need the width).
 */
export function ApproachColumns({ items, className }: { items: TitledText[]; className?: string }) {
  return (
    <RevealGroup as="ul" stagger={0.12} className={cn("grid gap-2 xl:grid-cols-3", className)}>
      {items.map((item) => (
        <RevealItem
          as="li"
          key={item.title}
          className="rounded-xl bg-ivory-200 p-7 md:grid md:grid-cols-2 md:gap-x-6 md:p-8 xl:block"
        >
          <h3 className="t-display-sm self-start text-ink">{item.title}</h3>
          <p className="t-body mt-4 max-w-sm text-ink/85 md:mt-0 md:pt-1 xl:mt-4 xl:pt-0">{item.text}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
