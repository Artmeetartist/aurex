"use client";

import { useScroll } from "motion/react";
import { useRef } from "react";
import { LogoMark } from "@/components/brand/logo";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { EmblemScene, useViewportPresence, useWebGL } from "@/components/three/lazy";
import { TextLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { href } from "@/lib/routes";

/**
 * How the group works: one set of commitments beside the 3D emblem. Replaces
 * three home sections that each listed governance and long-horizon virtues
 * (capital, "why" and the leadership teaser), so the idea is said once.
 */
export function Principles({ locale, content }: { locale: Locale; content: SiteContent }) {
  const copy = content.home.why;
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { mounted, visible } = useViewportPresence(stage);
  const webgl = useWebGL();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });

  return (
    <section ref={section} className="surface-ink section-y relative overflow-hidden">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-x-10">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <div
            ref={stage}
            aria-hidden
            className="relative mx-auto aspect-square w-[60%] max-w-[30rem] sm:w-[50%] lg:w-full"
          >
            {/* The emblem's orbits are wider than they are tall, so the canvas is a wide band centred on the stage. */}
            {!webgl && (
              <LogoMark className="absolute left-1/2 top-1/2 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 text-ivory/85" />
            )}
            {mounted && (
              <EmblemScene
                scroll={scrollYProgress}
                active={visible}
                className="pointer-events-none absolute left-1/2 top-1/2 h-[80%] w-[140%] -translate-x-1/2 -translate-y-1/2"
              />
            )}
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6">
          <SectionHeading title={copy.title} intro={copy.intro} size="md" />
          <RevealGroup as="ul" stagger={0.06} className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {copy.pillars.map((p) => (
              <RevealItem as="li" key={p.title} y={10}>
                <h3 className="t-title text-ivory">{p.title}</h3>
                <p className="t-body mt-2 max-w-md text-ivory/80">{p.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal delay={0.1} className="mt-10">
            <TextLink href={href(locale, "about", "leadership")}>{content.home.leadership.link}</TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
