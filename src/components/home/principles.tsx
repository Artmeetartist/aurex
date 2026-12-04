"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { useViewportPresence } from "@/components/three/lazy";
import { TextLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { href } from "@/lib/routes";

/**
 * How the group works: one set of commitments beside a looping 3D film of a
 * glass and titanium structure, four beams locked into one form (the four
 * commitments, one group). Replaces three home sections that each listed
 * governance and long-horizon virtues (capital, "why" and the leadership
 * teaser), so the idea is said once.
 */
export function Principles({ locale, content }: { locale: Locale; content: SiteContent }) {
  const copy = content.home.why;

  return (
    <section className="surface-ink section-y relative overflow-hidden">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-x-10">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <BuiltOnFilm />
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

/**
 * The film: rendered on pure black and screened onto the ink surface, so the
 * black drops away in every colour theme and only the lit glass remains; a
 * soft radial mask melts its edges. It plays only while on screen, and with
 * reduced motion it stays on its first frame (the poster).
 */
function BuiltOnFilm() {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const { mounted, visible } = useViewportPresence(stage);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (visible && !still) v.play().catch(() => {});
    else v.pause();
  }, [visible, still, mounted]);

  return (
    <div
      ref={stage}
      aria-hidden
      // The mask isolates its contents, so the screen blend sits here, on the masked stage, not on the video.
      className="relative mx-auto aspect-square w-[72%] max-w-[30rem] mix-blend-screen sm:w-[56%] lg:w-full [mask-image:radial-gradient(closest-side,black_72%,transparent)]"
    >
      <video
        ref={video}
        muted
        loop
        playsInline
        // The film loads only once the section is near (setting src starts the load).
        src={mounted ? "/media/loops/built-on.mp4" : undefined}
        preload="auto"
        poster="/media/loops/built-on.jpg"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}
