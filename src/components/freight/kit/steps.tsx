import { cn } from "@/lib/cn";
import { RevealGroup, RevealItem } from "./motion";

/**
 * An ordered process (partnership process, a trade line's journey, the
 * connection sequence): a rail with an accent marker per step, the step's
 * position, title and text. The numbers state order, so they are real
 * content, not decoration. Horizontal from lg (up to 4 or 5 steps), vertical
 * below. Tone-aware.
 */
export function FxSteps({ steps, className }: { steps: { title: string; text: string }[]; className?: string }) {
  return (
    <RevealGroup as="ol" stagger={0.08} className={cn("grid gap-y-10 lg:auto-cols-fr lg:grid-flow-col lg:gap-x-8", className)}>
      {steps.map((step, i) => (
        <RevealItem as="li" key={step.title} y={14} className="group/step relative pl-10 lg:pl-0 lg:pt-10">
          {/* The rail: down the left on phones, across the top from lg. */}
          <span aria-hidden className="absolute bottom-[-2.5rem] left-[0.4375rem] top-0 w-px bg-fx-on-line group-last/step:hidden lg:bottom-auto lg:left-0 lg:right-[-2rem] lg:top-[0.4375rem] lg:h-px lg:w-auto" />
          <span aria-hidden className="absolute left-0 top-0 h-3.5 w-3.5 rounded-full bg-fx-accent" />
          <p className="fx-label text-[0.75rem] text-fx-on-mute">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="fx-title mt-2 text-[clamp(1.15rem,1.5vw,1.35rem)] text-fx-on">{step.title}</h3>
          <p className="mt-3 max-w-[24rem] text-[0.9875rem] leading-relaxed text-fx-on-mute">{step.text}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
