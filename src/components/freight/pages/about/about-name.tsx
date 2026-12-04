import { FxSection, FxStatement, RevealGroup, RevealItem } from "@/components/freight/kit";
import type { AboutFreightCopy } from "@/content/freight/about";
import { cn } from "@/lib/cn";

/**
 * The name, as the page's typographic moment: COALLIANCEX set across the full
 * measure and taken apart like a technical drawing. A dimension line under
 * each part (co-, alliance, the x of exchange) carries its one-word gloss; the
 * x takes the theme's accent. The statement that explains the name follows in
 * full. On phones the three parts stack, each on its own line.
 *
 * The word is sized to its container (container query units): `--fx-k` is the
 * word's advance in em (the whole name in one line from sm, "ALLIANCE" alone
 * when stacked), so it always fills the measure without overflowing.
 */
export function AboutName({ copy, statement }: { copy: AboutFreightCopy; statement: string }) {
  const last = copy.nameParts.length - 1;
  return (
    <FxSection tone="paper" labelledBy="about-name-title" className="overflow-x-clip">
      <h2 id="about-name-title" className="sr-only">
        {copy.nameHeading}
      </h2>
      <div className="[container-type:inline-size]">
        <RevealGroup
          as="dl"
          stagger={0.12}
          className="grid justify-items-start gap-y-7 text-[min(9.5rem,calc(100cqi/var(--fx-k)))] [--fx-k:6.5] sm:grid-flow-col sm:justify-start sm:gap-y-0 sm:[--fx-k:9.3]"
        >
          {copy.nameParts.map((p, i) => {
            const isX = i === last;
            return (
              <RevealItem key={p.part} y={18} className="min-w-0">
                <dt
                  className={cn(
                    "fx-wide block leading-[0.78] tracking-[-0.02em]",
                    isX ? "text-fx-accent-ink" : "text-fx-ink",
                  )}
                >
                  {p.part}
                </dt>
                <dd className="mt-[clamp(0.9rem,1.6vw,1.5rem)] text-base leading-none">
                  {/* Dimension line: a hairline between two end ticks, the width of the part above. */}
                  <span
                    aria-hidden
                    className={cn(
                      "relative block h-px w-full bg-current",
                      "before:absolute before:left-0 before:top-[-5px] before:h-[11px] before:w-px before:bg-current",
                      "after:absolute after:right-0 after:top-[-5px] after:h-[11px] after:w-px after:bg-current",
                      isX ? "text-fx-accent-ink" : "text-fx-brand",
                    )}
                  />
                  {/* The gloss takes no width of its own, so the line keeps the part's width; from sm the x's gloss ends at its line's end. */}
                  <span className={cn("mt-3.5 flex w-full", isX && "sm:justify-end")}>
                    <span className="w-0 whitespace-nowrap">
                      <span className={cn("fx-label inline-block text-[0.75rem] text-fx-mute", isX && "sm:-translate-x-full")}>{p.gloss}</span>
                    </span>
                  </span>
                </dd>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>

      <div className="mt-[clamp(3.5rem,8vw,6.5rem)] grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-5">
          <FxStatement text={statement} />
        </div>
      </div>
    </FxSection>
  );
}
