"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { PillarIcon } from "@/components/green/icons";
import { PILLAR_ORDER } from "@/components/green/stages";
import { useRange } from "@/components/green/use-range";
import { MaskText, Reveal } from "@/components/motion/reveal";
import type { GreenPillarId, SiteContent } from "@/content/types";
import { PILLAR_STAGE, stageStill } from "./shared";

function Panel({ id, content }: { id: GreenPillarId; content: SiteContent }) {
  const pillar = content.greenPillars[id];
  const still = PILLAR_STAGE[id];

  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const shift = useRange(scrollYProgress, [0, 1], [-5, 5]);
  const imageY = useTransform(shift, (v: number) => `${v}%`);

  return (
    <li ref={ref} id={id} className="grid scroll-mt-24 gap-8 md:gap-10 lg:grid-cols-12 lg:gap-x-6">
      {/* A closer view of the stage of the maquette that shows the pillar: the still is
          drawn a fifth larger than its frame, which also leaves room for the drift. */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-forest-800 sm:aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[30rem]">
        <motion.div style={{ y: imageY }} className="absolute -inset-[10%] motion-reduce:!transform-none">
          <Image
            src={stageStill(still.stage)}
            alt=""
            fill
            sizes="(min-width: 1024px) 72vw, 150vw"
            className="object-cover"
            style={{ objectPosition: still.focus }}
          />
        </motion.div>
      </div>

      <div className="lg:col-span-5 lg:col-start-8">
        <Reveal y={12}>
          <PillarIcon id={id} size={44} className="text-brass-soft" />
          <h3 className="t-display-sm mt-6 text-cream">{pillar.name}</h3>
          <p className="t-lead mt-4 max-w-[32rem] text-cream">{pillar.summary}</p>
        </Reveal>
        <Reveal delay={0.1} y={12}>
          <p className="t-body mt-5 max-w-[32rem] text-cream/85">{pillar.detail}</p>
          <ul className="mt-8 grid gap-3">
            {pillar.focus.map((f) => (
              <li key={f} className="flex items-center gap-3 text-[1rem] text-cream">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                {f}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </li>
  );
}

/**
 * The four pillars, one row each: a close view of the maquette beside the
 * pillar's scope and focus areas, which start on the page's split line.
 */
export function PillarPanels({ content }: { content: SiteContent }) {
  const heading = content.sustainability.pillars;

  return (
    <section id="pillars" tabIndex={-1} className="relative bg-forest-900 text-cream outline-none">
      <div className="container-x section-y">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-6">
          <MaskText as="h2" text={heading.title} className="t-display-lg max-w-[20ch] text-cream lg:col-span-7" />
          {heading.intro && (
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="t-lead text-cream/85">{heading.intro}</p>
            </Reveal>
          )}
        </div>

        <ol className="mt-12 grid gap-16 md:mt-16 md:gap-24">
          {PILLAR_ORDER.map((id) => (
            <Panel key={id} id={id} content={content} />
          ))}
        </ol>
      </div>
    </section>
  );
}
