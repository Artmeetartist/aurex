import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import type { TitledText } from "@/content/types";
import { cn } from "@/lib/cn";

/**
 * Partnership process as an ordered list of tone-step tiles, read top to
 * bottom. The list itself carries the order, so no step numbers are drawn.
 * Every step's text stays visible. Built for `surface-ivory`.
 */
export function ProcessSteps({ steps, className }: { steps: TitledText[]; className?: string }) {
  return (
    <RevealGroup as="ol" stagger={0.06} className={cn("grid content-start gap-2", className)}>
      {steps.map((step) => (
        <RevealItem as="li" key={step.title} y={12} className="rounded-xl bg-ivory-200 p-7 md:p-8">
          <h3 className="t-display-sm text-ink">{step.title}</h3>
          <p className="mt-3 max-w-lg text-[1rem] leading-relaxed text-ink/85">{step.text}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
