import { FxFitTitle, FxThemeImage, Reveal, RevealGroup, RevealItem } from "@/components/freight/kit";
import { TruckArrival } from "./truck-arrival";

/**
 * Our story on the soft tone: the heading holds the left column while the
 * three paragraphs read on the right (the first as the lead). The section ends
 * on the road: the group's truck, in the theme's livery, pulls forward along
 * an asphalt strip that runs the full width, so the story hands over to the
 * principles band below.
 *
 * Truck geometry: the picture is 1536 x 1024 and the wheels meet the ground at
 * 73.4% of its height, so the picture sinks by 26.6% of its height (17.7% of
 * its width) into the road.
 */
export function AboutStory({ title, accent, paragraphs }: { title: string; accent?: string[]; paragraphs: string[] }) {
  const [lead, ...rest] = paragraphs;
  return (
    <section aria-labelledby="about-story-title" className="fx-tone-soft relative overflow-x-clip">
      <div className="fx-container grid grid-cols-[minmax(0,1fr)] gap-10 pt-[clamp(4.5rem,9vw,7.5rem)] lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal className="lg:sticky lg:top-28">
            <FxFitTitle id="about-story-title" title={title} accent={accent} />
          </Reveal>
        </div>
        <RevealGroup stagger={0.1} className="space-y-6 lg:col-span-6 lg:pt-2">
          {lead && (
            <RevealItem>
              <p className="max-w-[40rem] text-[clamp(1.2rem,1.7vw,1.5rem)] font-medium leading-[1.4] tracking-[-0.01em] text-fx-ink [text-wrap:pretty]">
                {lead}
              </p>
            </RevealItem>
          )}
          {rest.map((p) => (
            <RevealItem key={p.slice(0, 32)}>
              <p className="max-w-[38rem] text-[clamp(1rem,1.15vw,1.125rem)] leading-relaxed text-fx-mute">{p}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      {/* The road the story hands over on. Decorative: the picture repeats nothing the text does not say. */}
      <div aria-hidden className="pointer-events-none relative mt-[clamp(1rem,3vw,2rem)]">
        <div className="fx-container flex justify-end">
          <TruckArrival className="fx-multiply relative z-[1] mb-[calc(-0.177*var(--w))] mt-[calc(-0.2*var(--w))] w-[var(--w)] [--w:min(100%,50rem)] sm:[--w:min(74%,50rem)]">
            <FxThemeImage image="truck" className="w-full" />
          </TruckArrival>
        </div>
        <div className="relative h-[clamp(2.75rem,5vw,4rem)] bg-fx-road">
          <div className="fx-lane-x absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2" />
        </div>
      </div>
    </section>
  );
}
