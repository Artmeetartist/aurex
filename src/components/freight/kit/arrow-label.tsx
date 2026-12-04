import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";

/**
 * A link label with its arrow set inline after the last word, so the arrow
 * stays on the label's last line when a long label wraps in a narrow column
 * ("Zapytanie o / partnerstwo →") instead of floating to the column's edge:
 * the last word and the arrow never part. Put it inside the link (a whole-row
 * or whole-card link); the arrow is decorative. `className` goes on the label
 * (e.g. `fx-label block text-[0.75rem] text-fx-on-link`), `arrowClassName` on
 * the arrow (a colour, a hover nudge such as
 * `group-hover/row:translate-x-1 motion-reduce:transform-none`).
 */
export function FxArrowLabel({ text, className, arrowClassName }: { text: string; className?: string; arrowClassName?: string }) {
  const cut = text.lastIndexOf(" ");
  const head = cut > 0 ? text.slice(0, cut + 1) : "";
  const tail = cut > 0 ? text.slice(cut + 1) : text;
  return (
    <span className={className}>
      {head}
      <span className="whitespace-nowrap">
        {tail}
        <ArrowRight size={14} weight="bold" aria-hidden className={cn("ml-2 inline-block align-[-0.2em]", arrowClassName)} />
      </span>
    </span>
  );
}
