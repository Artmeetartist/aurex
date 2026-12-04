import { cn } from "@/lib/cn";
import { Reveal } from "./motion";

/** A large statement paragraph (a page's thesis, the home's "who we are" line). Tone-aware. */
export function FxStatement({ text, className }: { text: string; className?: string }) {
  return (
    <Reveal>
      <p className={cn("max-w-[34ch] text-[clamp(1.5rem,2.5vw,2.4rem)] font-medium leading-[1.22] tracking-[-0.018em] text-fx-on [text-wrap:pretty]", className)}>
        {text}
      </p>
    </Reveal>
  );
}

/**
 * A small note: footnotes ("Markets of focus indicate…"), disclaimers and empty
 * states ("To be published"). variant "note" is quiet text with an accent rule;
 * "empty" is a dashed panel for a register with nothing confirmed yet.
 */
export function FxNote({ children, variant = "note", className }: { children: React.ReactNode; variant?: "note" | "empty"; className?: string }) {
  return (
    <p
      className={cn(
        "text-[0.875rem] leading-relaxed text-fx-on-mute",
        variant === "note" ? "max-w-[40rem] border-l-2 border-fx-accent pl-4" : "rounded-[14px] border border-dashed border-fx-on-line px-6 py-8 text-center text-[1rem]",
        className,
      )}
    >
      {children}
    </p>
  );
}
