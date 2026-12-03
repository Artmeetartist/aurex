import { ArrowRight, ArrowsLeftRight, Buildings, TrendUp } from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";
import Link from "next/link";
import type { ComponentType } from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

type Discipline = { title: string; text: string; href: string };

/** Trading, Holdings, Investment, in content order. */
const ICONS: ComponentType<IconProps>[] = [ArrowsLeftRight, Buildings, TrendUp];

/**
 * Who we are, on the cobalt band that carries the group's line: the statement,
 * then the three disciplines that line names, as ruled columns (the reference's
 * icon band), each opening its page. The link reuses the hero's "Discover the
 * group" label, so every destination keeps one label.
 */
export function FxWho({
  heading,
  statement,
  disciplines,
  link,
}: {
  heading: string;
  statement: string;
  disciplines: Discipline[];
  link: { label: string; href: string };
}) {
  return (
    <section aria-labelledby="fx-who-title" data-journey="land" className="fx-dark bg-[var(--fx-brand)] text-white">
      <div className="fx-container pb-[clamp(4.5rem,9vw,7.5rem)]">
        <h2 id="fx-who-title" className="sr-only">
          {heading}
        </h2>
        <div className="grid gap-10 border-t border-[var(--fx-line-dark)] pt-[clamp(3rem,6vw,5rem)] lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="max-w-[34ch] text-[clamp(1.5rem,2.5vw,2.4rem)] font-medium leading-[1.22] tracking-[-0.018em] text-white [text-wrap:pretty]">
              {statement}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:justify-self-end">
            <Link href={link.href} className="fx-pill fx-pill-line text-white">
              {link.label}
              <ArrowRight size={15} weight="bold" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <RevealGroup as="ul" stagger={0.08} className="mt-[clamp(3rem,6vw,4.5rem)] grid gap-y-10 md:grid-cols-3">
          {disciplines.map((d, i) => {
            const Glyph = ICONS[i] ?? ArrowsLeftRight;
            return (
              <RevealItem as="li" key={d.title} y={14} className="md:border-l md:border-[var(--fx-line-dark)] md:px-8 md:first:border-l-0 md:first:pl-0">
                <Link href={d.href} className="group/d flex h-full flex-col rounded-[6px] py-2">
                  <Glyph size={44} weight="light" aria-hidden className="text-[var(--fx-accent)] transition-transform duration-300 ease-[var(--ease-out)] group-hover/d:-translate-y-1 motion-reduce:transform-none" />
                  <span className="fx-label mt-6 flex items-center gap-2 text-[1.125rem] text-white">
                    {d.title}
                    <ArrowRight
                      size={16}
                      weight="bold"
                      aria-hidden
                      className="text-white/60 transition-[translate,color] duration-200 ease-[var(--ease-out)] group-hover/d:translate-x-1 group-hover/d:text-white motion-reduce:transform-none"
                    />
                  </span>
                  <span className="mt-3 block max-w-[24rem] text-[1rem] leading-relaxed text-white/80">{d.text}</span>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
