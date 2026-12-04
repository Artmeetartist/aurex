import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * A definition list in two columns: the term as a small label on the left,
 * the detail on the right, each row ruled. For registers and key facts
 * (operator details, scope, standards, a market's role). Tone-aware.
 * `detail` may be any node (a link, a list). Missing facts: render the
 * content model's "pending" text, never a placeholder value.
 */
export function FxFacts({ items, className }: { items: { term: string; detail: ReactNode }[]; className?: string }) {
  return (
    <dl className={cn("border-t border-fx-on-line", className)}>
      {items.map((item) => (
        <div key={item.term} className="grid gap-1.5 border-b border-fx-on-line py-5 md:grid-cols-12 md:gap-6">
          <dt className="fx-label pt-1 text-[0.75rem] text-fx-on-mute md:col-span-4">{item.term}</dt>
          <dd className="text-[1rem] leading-relaxed text-fx-on md:col-span-8">{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
