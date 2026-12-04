import type { SiteContent, TradeId } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { href, tradeHref, tradeIds } from "@/lib/routes";

/**
 * The cargo of each trade line, as the home's trade dock shows it: studio
 * pallets on white (multiplied onto the paper), and for LARP & Historical
 * Goods the line's own mail-armour set, a transparent cut-out.
 */
export type Cargo = {
  src: string;
  width: number;
  height: number;
  cutout?: boolean;
};

const pallet = (file: string): Cargo => ({
  src: `/media/freight/${file}`,
  width: 1440,
  height: 1080,
});

export const CARGO: Record<TradeId | "green", Cargo> = {
  food: pallet("cargo-food.jpg"),
  medical: pallet("cargo-medical.jpg"),
  electronics: pallet("cargo-electronics.jpg"),
  larp: {
    src: "/media/larp/chainmail-set.webp",
    width: 1280,
    height: 1120,
    cutout: true,
  },
  green: pallet("cargo-green.jpg"),
};

/** One bay of the trade rack: a line (or Coalliancex Green), its cargo and its page. */
export type RackBay = {
  id: TradeId | "green";
  name: string;
  title: string;
  tags: string[];
  href: string;
  cargo: Cargo;
};

/**
 * The trade lines as rack bays, in the site's order. `exclude` drops the
 * current line (a line page's "other trade lines"); `green` appends
 * Coalliancex Green, as the live index did on line pages.
 */
export function rackBays(locale: Locale, content: SiteContent, { exclude, green = false }: { exclude?: TradeId; green?: boolean } = {}): RackBay[] {
  const bays: RackBay[] = tradeIds
    .filter((id) => id !== exclude)
    .map((id) => ({
      id,
      name: content.trades[id].name,
      title: content.trades[id].title,
      tags: content.trades[id].categories.slice(0, 3).map((c) => c.title),
      href: tradeHref(locale, id),
      cargo: CARGO[id],
    }));
  if (green) {
    bays.push({
      id: "green",
      name: content.home.green.eyebrow,
      title: content.home.green.title,
      tags: content.greenPillars
        ? Object.values(content.greenPillars)
            .slice(0, 3)
            .map((p) => p.name)
        : [],
      href: href(locale, "sustainability"),
      cargo: CARGO.green,
    });
  }
  return bays;
}

/** Letters in a title's longest word: sizes wide type so that word always fits its column. */
export function longestWord(text: string) {
  return Math.max(...text.split(/\s+/).map((w) => [...w].length), 1);
}
