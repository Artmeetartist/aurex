import Image from "next/image";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { LogoMark } from "@/components/brand/logo";
import { StatusTag } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { leaders } from "@/content/facts";
import type { SiteContent } from "@/content/types";
import { cn } from "@/lib/cn";

/**
 * Leadership team, for an ink surface. Profiles appear only once confirmed in
 * `facts.leaders`; until then a neutral note renders — never placeholder
 * people, silhouettes or names.
 */
export function LeaderProfiles({ content }: { content: SiteContent }) {
  const copy = content.leadership.profiles;
  const empty = leaders.length === 0;
  // Nothing is published until profiles are confirmed: no placeholder state on a public page.
  if (empty) return null;

  return (
    <div className={cn("container-x", empty && "grid gap-12 lg:grid-cols-2 lg:items-end lg:gap-x-6")}>
      <SectionHeading title={copy.title} intro={copy.intro} />

      {empty ? (
        <Reveal delay={0.1} className="relative isolate overflow-hidden rounded-xl bg-ink-850 px-7 py-12 sm:px-10 md:px-14 md:py-16">
          <LogoMark className="pointer-events-none absolute -bottom-10 -right-8 -z-10 h-56 w-56 text-ivory opacity-[0.05] md:h-72 md:w-72" />
          <p className="t-display-sm max-w-xl text-ivory [text-wrap:pretty]">{copy.empty}</p>
          <StatusTag className="mt-10">{content.common.comingSoon}</StatusTag>
        </Reveal>
      ) : (
        <RevealGroup as="ul" className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {leaders.map((leader) => (
            <RevealItem as="li" key={leader.name}>
              <article>
                {leader.portrait && (
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ink-850">
                    <Image
                      src={leader.portrait}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover saturate-[0.85]"
                    />
                  </div>
                )}
                <div className={cn(leader.portrait && "mt-7")}>
                  <h3 className="t-display-sm text-ivory">{leader.name}</h3>
                  <p className="t-body mt-2 font-medium text-ivory/85">{leader.role}</p>
                  {leader.bio && <p className="t-body mt-4 max-w-sm text-ivory/85">{leader.bio}</p>}
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      )}
    </div>
  );
}
