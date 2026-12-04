"use client";

import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type Entry = { id: string; title: string };

/**
 * A legal document's contents. From lg it is a sticky list beside the text
 * that marks the section being read (a short accent rule grows beside it);
 * below lg it is a disclosure above the text. The first section is marked on
 * the server and on hydration, the reading position takes over right after,
 * so the markup never differs between server and client.
 */
export function FxLegalContents({ label, entries }: { label: string; entries: Entry[] }) {
  const [active, setActive] = useState(entries[0]?.id);
  const ids = entries.map((e) => e.id).join(" ");

  useEffect(() => {
    const sections = ids
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;
    let frame = 0;
    // The section being read: the last one whose top has passed a line a third of the way down.
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const line = window.innerHeight * 0.32;
        let current = sections[0].id;
        for (const el of sections) if (el.getBoundingClientRect().top <= line) current = el.id;
        setActive(current);
      });
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [ids]);

  const list = (withState: boolean) => (
    <ol className="mt-4 border-t border-fx-line">
      {entries.map((e, i) => {
        const on = withState && e.id === active;
        return (
          <li key={e.id} className="border-b border-fx-line">
            <a
              href={`#${e.id}`}
              aria-current={on ? "location" : undefined}
              className={cn(
                "group/c grid min-h-11 grid-cols-[1.75rem_minmax(0,1fr)] items-baseline gap-x-2 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-200",
                on ? "text-fx-ink" : "text-fx-mute hover:text-fx-ink",
              )}
            >
              <span className="relative tabular-nums">
                {/* The reading marker: a short rule that grows in front of the number. */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute -left-5 top-1/2 h-[2px] -translate-y-1/2 bg-fx-accent-ink transition-[width] duration-300 ease-[var(--ease-out)] motion-reduce:transition-none",
                    on ? "w-3" : "w-0",
                  )}
                />
                {i + 1}
              </span>
              <span className={cn("min-w-0 [overflow-wrap:break-word]", on && "font-medium")}>{e.title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      {/* Phones and tablets: a disclosure above the text. */}
      <details className="group/d rounded-[14px] bg-fx-soft px-5 lg:hidden">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <span className="fx-label text-[0.75rem] text-fx-ink">{label}</span>
          <CaretDown size={16} weight="bold" aria-hidden className="shrink-0 text-fx-ink transition-transform duration-200 group-open/d:rotate-180 motion-reduce:transition-none" />
        </summary>
        <nav aria-label={label} className="pb-4">
          {list(false)}
        </nav>
      </details>

      {/* Desktop: a sticky list beside the text. */}
      <nav aria-label={label} className="hidden pl-5 lg:block">
        <p className="fx-label text-[0.75rem] text-fx-mute">{label}</p>
        {list(true)}
      </nav>
    </>
  );
}
