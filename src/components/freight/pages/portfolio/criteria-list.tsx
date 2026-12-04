import { Check } from "@phosphor-icons/react/dist/ssr";
import { RevealGroup, RevealItem } from "@/components/freight/kit";

/**
 * The investment criteria as a screening checklist: every statement ruled, each
 * ticked in a brand-colour box (the criteria an opportunity is measured
 * against). For light tones.
 */
export function CriteriaList({ items }: { items: string[] }) {
  return (
    <RevealGroup as="ul" stagger={0.06} className="border-t border-fx-line">
      {items.map((item) => (
        <RevealItem as="li" key={item} y={10} className="flex items-start gap-4 border-b border-fx-line py-5">
          <span aria-hidden className="mt-[0.1em] grid h-7 w-7 shrink-0 place-items-center rounded-[6px] bg-fx-brand text-white">
            <Check size={15} weight="bold" />
          </span>
          <span className="min-w-0 text-[clamp(1.0625rem,1.35vw,1.25rem)] font-medium leading-snug text-fx-ink [overflow-wrap:break-word] [text-wrap:pretty]">
            {item}
          </span>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
