import { Compass, Scales, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";
import Image from "next/image";
import type { ComponentType } from "react";
import { FxFacts, FxHeading, FxItems, FxSection, Reveal, RevealGroup, RevealItem } from "@/components/freight/kit";
import type { Leader } from "@/content/facts";
import type { TitledText } from "@/content/types";

/** Stewardship, Accountability, Long-term orientation, in content order. */
const ICONS: ComponentType<IconProps>[] = [ShieldCheck, Scales, Compass];

type Block = { title: string; accent?: string[]; intro?: string };

/**
 * Leadership and governance on the deep ink tone (the home's "Leadership &
 * governance" link lands here, #leadership). First how the group is led (three
 * ruled columns, accent icons), then the leadership team, only once profiles
 * are confirmed in facts.ts (no placeholder people, ever), then governance as
 * a register: each principle's name as the term, its meaning as the detail.
 */
export function AboutLeadership({
  approach,
  profiles,
  leaders,
  governance,
}: {
  approach: Block & { items: TitledText[] };
  profiles: Block;
  leaders: Leader[];
  governance: Block & { items: TitledText[] };
}) {
  return (
    <FxSection tone="ink" id="leadership" labelledBy="about-leadership-title">
      <FxHeading id="about-leadership-title" title={approach.title} accent={approach.accent} intro={approach.intro} />
      <FxItems
        columns={3}
        className="mt-[clamp(2.5rem,5vw,4rem)]"
        items={approach.items.map((item, i) => {
          const Icon = ICONS[i] ?? ShieldCheck;
          return { title: item.title, text: item.text, icon: <Icon size={40} weight="light" aria-hidden /> };
        })}
      />

      {leaders.length > 0 && (
        <div className="mt-[clamp(4.5rem,9vw,7rem)] border-t border-fx-on-line pt-[clamp(3rem,6vw,4.5rem)]">
          <FxHeading title={profiles.title} accent={profiles.accent} intro={profiles.intro} size="md" />
          <RevealGroup as="ul" className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {leaders.map((leader) => (
              <RevealItem as="li" key={leader.name}>
                <article>
                  {leader.portrait && (
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-fx-brand">
                      <Image
                        src={leader.portrait}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <h3 className={leader.portrait ? "fx-title mt-6 text-[1.375rem] text-fx-on" : "fx-title text-[1.375rem] text-fx-on"}>
                    {leader.name}
                  </h3>
                  <p className="fx-label mt-2 text-[0.75rem] text-fx-on-mute">{leader.role}</p>
                  {leader.bio && <p className="mt-4 max-w-sm text-[1rem] leading-relaxed text-fx-on-mute">{leader.bio}</p>}
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      )}

      <div className="mt-[clamp(4.5rem,9vw,7rem)] border-t border-fx-on-line pt-[clamp(3rem,6vw,4.5rem)]">
        <FxHeading title={governance.title} accent={governance.accent} intro={governance.intro} layout="split" size="md" />
        <Reveal delay={0.05} className="mt-[clamp(2rem,4vw,3rem)]">
          <FxFacts items={governance.items.map((item) => ({ term: item.title, detail: item.text }))} />
        </Reveal>
      </div>
    </FxSection>
  );
}
