import type { CSSProperties } from "react";
import { longestWordEm } from "@/components/freight/kit";
import type { TitledText } from "@/content/types";
import { cn } from "@/lib/cn";
import { Arrival } from "./arrival";
import { TruckEast } from "./truck";

/** "Europe — Gulf" → ["Europe", "Gulf"]: every locale writes a corridor as origin — destination. */
function ends(title: string): [string, string | null] {
  const [from, ...rest] = title.split(/\s+[—–-]\s+/);
  return [from, rest.length ? rest.join(" — ") : null];
}

/** Where each corridor's truck has got to (a share of the road), so the board reads as traffic, not a pattern. */
const PARKED = ["62%", "34%", "48%", "22%"];

/**
 * The strategic corridors as a route board on the ink tone: each corridor one
 * ruled row, its origin and destination joined by a stretch of road with the
 * group's truck on it, and what the corridor connects. The road reads like the
 * map above it. On arrival the trucks drive out from the origin to where they
 * are parked, one after another; at rest (no JavaScript, reduced motion,
 * already on screen) they are simply parked. Each row's heading is the
 * corridor's full title for assistive technology; the drawn row is decorative.
 *
 * The place names share one size, capped so the widest word of any of them
 * fits its column (nl "GOLFREGIO" in the 0.8fr origin column at 1024px).
 */
export function RouteBoard({ items }: { items: TitledText[] }) {
  const fit = Math.max(...items.flatMap((item) => ends(item.title).filter((e): e is string => !!e).map((e) => longestWordEm(e))));
  const place = (text: string, className: string) => (
    <span className="block min-w-0 text-[clamp(1.3rem,1.75vw,1.55rem)] [container-type:inline-size]" style={{ "--fx-fit": fit } as CSSProperties}>
      <span className={cn("fx-wide block text-[length:min(1em,calc(100cqi/var(--fx-fit)))] [overflow-wrap:break-word] [text-wrap:balance]", className)}>{text}</span>
    </span>
  );
  return (
    <Arrival as="ol" className="group/arrival mt-12 border-t border-fx-line-dark md:mt-16">
      {items.map((item, i) => {
        const [from, to] = ends(item.title);
        return (
          <li key={item.title} className="grid grid-cols-[minmax(0,1fr)] gap-5 border-b border-fx-line-dark py-8 md:py-10 lg:grid-cols-12 lg:items-center lg:gap-10">
            <h3 className="sr-only">{item.title}</h3>
            <div aria-hidden className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-[minmax(0,0.8fr)_minmax(5rem,1fr)_minmax(0,1.1fr)] md:items-center md:gap-6 lg:col-span-8">
              {place(from, "text-white md:text-right")}
              <span className="relative block h-5 rounded-[3px] bg-fx-road">
                <span className="fx-lane-x absolute inset-x-3 top-1/2 h-[2px] -translate-y-1/2 [background-size:1.2rem_2px]" />
                <span className="absolute -left-1 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-fx-accent ring-[3px] ring-fx-ink-2" />
                {to && <span className="absolute -right-1 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-fx-accent ring-[3px] ring-fx-ink-2" />}
                {/* The truck's lane, clipped to the road: the lane slides by a share of its own width. */}
                <span className="absolute inset-0 overflow-hidden">
                  <span
                    className={cn(
                      "absolute inset-y-0 left-4 right-16 transition-[translate] duration-[1400ms] ease-[var(--ease-out)] motion-reduce:transition-none",
                      "group-data-[arrival=armed]/arrival:!translate-x-0 group-data-[arrival=armed]/arrival:transition-none",
                    )}
                    style={{ translate: PARKED[i % PARKED.length], transitionDelay: `${200 + i * 140}ms` }}
                  >
                    <TruckEast className="absolute left-0 top-1/2 h-[0.875rem] w-auto -translate-y-1/2" />
                  </span>
                </span>
              </span>
              {to && place(to, "text-fx-accent max-md:text-right")}
            </div>
            <p className="max-w-[34rem] text-[1rem] leading-relaxed text-fx-mute-dark lg:col-span-4">{item.text}</p>
          </li>
        );
      })}
    </Arrival>
  );
}
