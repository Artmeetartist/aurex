import { company, partnerModels } from "@/content/facts";
import type { SiteContent } from "@/content/types";
import { href, tradeHref } from "@/lib/routes";
import { FxContact, FxFooter } from "./close";
import { FxCorridors } from "./corridors";
import type { HeroId } from "./hero-ids";
import { FxHeroes } from "./heroes";
import { FxJourney } from "./journey";
import { FxNav } from "./nav";
import { FxOcean } from "./ocean";
import { FxSeam } from "./seam";
import { FxSky } from "./sky";
import { FxTradeDock, type TradeLine } from "./trade-dock";
import { FxWho } from "./who";

const L = "en" as const;

/**
 * "Freight" homepage preview, built from a ChatGPT reference
 * (docs/design/references/freight-chatgpt-a.png) of the Details.so Pinterest
 * concept, in vibrant cobalt and orange. The page is one journey: the port
 * (hero), then land (the branded truck writes the trade lines, then drives the
 * corridor map), sea (the ship sails through the commitments), air (the
 * freighter climbs through the clouds) and the close, with a rail tracking
 * Land, Sea, Air, Connected. All copy comes from the live content model; the
 * journey's labels and chapters are the site's own "sea, air and land" content.
 */
export function FreightHome({ content, hero }: { content: SiteContent; hero: HeroId }) {
  const { home, nav, trades, markets } = content;
  const [lead, rest] = splitAtLastComma(home.hero.title);
  const [reachLead, reachRest] = splitSentences(home.reach.title);
  const chapter = (d: "distribution" | "trade" | "logistics" | "holdings") => home.motion.chapters.find((c) => c.division === d);
  const stages = [
    { id: "land", label: home.hero.modes.land, chapter: chapter("distribution")?.title ?? "" },
    { id: "sea", label: home.hero.modes.sea, chapter: chapter("trade")?.title ?? "" },
    { id: "air", label: home.hero.modes.air, chapter: chapter("logistics")?.title ?? "" },
    { id: "connected", label: home.hero.modes.connected, chapter: chapter("holdings")?.title ?? "" },
  ] as const;
  const air = chapter("logistics");
  const cargo = (file: string) => ({ src: `/media/freight/${file}`, width: 1440, height: 1080 });
  const tradeLine = (id: "food" | "medical" | "electronics" | "larp", image: TradeLine["image"]): TradeLine => ({
    id,
    name: trades[id].name,
    title: trades[id].title,
    tags: trades[id].categories.slice(0, 3).map((c) => c.title),
    href: tradeHref(L, id),
    image,
  });
  const lines: TradeLine[] = [
    tradeLine("food", cargo("cargo-food.jpg")),
    tradeLine("medical", cargo("cargo-medical.jpg")),
    tradeLine("electronics", cargo("cargo-electronics.jpg")),
    // The real product: Coalliancex's own mail armour set.
    tradeLine("larp", { src: "/media/larp/chainmail-set.webp", width: 1280, height: 1120, cutout: true }),
    {
      id: "green",
      name: home.green.eyebrow,
      title: home.green.title,
      tags: content.greenPillars ? Object.values(content.greenPillars).slice(0, 3).map((p) => p.name) : [],
      href: href(L, "sustainability"),
      image: cargo("cargo-green.jpg"),
    },
  ];
  // The form is on this page, so "contact" actions scroll to it.
  const contactHref = "#contact";

  return (
    <>
      <FxNav
        homeHref="/preview/freight"
        label={nav.primaryLabel}
        cta={{ label: nav.cta, short: nav.labels.contact, href: contactHref }}
        menuLabel={nav.menu}
        closeLabel={nav.close}
        links={(["about", "trade", "sustainability", "portfolio", "presence", "partnerships"] as const).map((k) => ({
          label: nav.labels[k],
          href: href(L, k),
        }))}
      />
      <main id="main">
        <FxHeroes
          initial={hero}
          title={home.hero.signature}
          accent={home.hero.accent}
          intro={home.hero.intro}
          pauseLabel={home.hero.pause}
          playLabel={home.hero.play}
          primary={{ label: home.hero.primaryCta, href: href(L, "about") }}
          secondary={{ label: nav.labels.contact, href: contactHref }}
        />
        {/* The giant word is the opening of the trade section title ("Trade lines of strategic focus."). */}
        <FxSeam
          word={home.trade.title.split(" of ")[0]}
          headline={lead}
          accent={rest}
          cargo={lines.map((l) => ({ name: l.name, title: l.title }))}
        />
        {/* Trading, Holdings, Investment: Trading opens the trade lines, the other two the portfolio (as on the live home). */}
        <FxWho
          heading={home.who.eyebrow}
          statement={home.who.statement}
          disciplines={home.who.pillars.map((p, i) => ({ ...p, href: href(L, i === 0 ? "trade" : "portfolio") }))}
          link={{ label: home.hero.primaryCta, href: href(L, "about") }}
        />
        <FxTradeDock
          title={home.trade.title}
          accent={home.trade.accent ?? []}
          intro={home.trade.intro ?? ""}
          link={{ label: home.trade.link, href: href(L, "trade") }}
          readMore={content.common.readMore}
          lines={lines}
        />
        <FxCorridors
          title={reachLead}
          accent={reachRest}
          intro={home.reach.intro ?? ""}
          footnote={home.reach.footnote}
          link={{ label: home.reach.link, href: href(L, "presence") }}
          markets={(["eu", "pl", "ae", "in", "af"] as const).map((id) => ({ id, ...markets[id] }))}
        />
        <FxOcean title={home.why.title} pillars={home.why.pillars} link={{ label: home.leadership.link, href: href(L, "about", "leadership") }} />
        <FxSky title={home.motion.title} accent={home.motion.accent} chapter={{ title: air?.title ?? "", text: air?.text ?? "" }} />
        <FxContact
          locale={L}
          inquiry={content.inquiry}
          title={home.contact.title}
          accent={home.contact.accent ?? []}
          intro={home.contact.intro ?? ""}
          partners={{
            heading: home.partnerships.eyebrow,
            names: partnerModels.map((id) => content.partnerModels[id].name),
            link: { label: home.partnerships.cta, href: href(L, "partnerships") },
          }}
          email={company.email}
          direct={home.contact.direct}
          note={content.contact.direct.responseNote}
        />
      </main>
      <FxJourney label={home.motion.eyebrow} stages={[...stages]} />
      <FxFooter
        signature={content.meta.signature}
        rights={`© ${new Date().getFullYear()} ${content.meta.siteName}. ${content.footer.rights}`}
        legal={(["legal", "privacy", "terms", "cookies"] as const).map((k) => ({ label: nav.labels[k], href: href(L, k) }))}
      />
    </>
  );
}

/** "International trade, holdings and investment, rooted in Europe." → ["…investment,", "rooted in Europe."] */
function splitAtLastComma(text: string): [string, string] {
  const i = text.lastIndexOf(",");
  return i > 0 ? [text.slice(0, i + 1), text.slice(i + 1).trim()] : [text, ""];
}

/** "Europe at the core. Corridors beyond." → ["Europe at the core.", "Corridors beyond."] */
function splitSentences(text: string): [string, string] {
  const i = text.indexOf(". ");
  return i > 0 ? [text.slice(0, i + 1), text.slice(i + 2)] : [text, ""];
}
