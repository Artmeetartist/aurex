/**
 * Fitting wide display titles to their column.
 *
 * The kit's big titles (`.fx-wide`: Archivo at width 125, weight 800, upper
 * case) are set large, and some Polish, Dutch and French words are wider than
 * a phone, or than a 7-of-12 column next to a picture ("PRZEKONANIEM.",
 * "LEVERANCIERSKWALIFICATIE", "CONFIDENTIALITÉ."). A word that does not fit
 * either breaks mid-letter or pushes the page sideways. So every kit title
 * caps its size at (column width / width of its widest word in em): titles
 * that fit keep the kit's size; only a too-long word shrinks its title.
 *
 * `longestWordEm(title)` gives that width from glyph advances measured in the
 * browser; the title then sets `font-size: min(<kit size>, calc(100cqi / em))`
 * inside an inline-size container (see FxFitTitle and FxPageHero).
 */

/**
 * Advance widths (em) of the wide display face as `.fx-wide` sets it
 * (uppercase, 125% stretch, weight 800, its tracking included), measured in
 * the browser. Accented capitals take their base letter's width; a glyph not
 * listed counts as 1em.
 */
const EM: Record<string, number> = {
  A: 0.921, B: 0.902, C: 0.93, D: 0.921, E: 0.851, F: 0.787, G: 1, H: 0.977, I: 0.361,
  J: 0.722, K: 0.939, L: 0.742, M: 1.136, N: 0.976, O: 1.001, P: 0.849, Q: 1.001, R: 0.92,
  S: 0.855, T: 0.836, U: 0.956, V: 0.892, W: 1.201, X: 0.928, Y: 0.906, Z: 0.845,
  Æ: 1.26, Œ: 1.52,
  ".": 0.338, ",": 0.338, ":": 0.338, ";": 0.338, "!": 0.37, "?": 0.8, "(": 0.37, ")": 0.37,
  "&": 0.989, "-": 0.404, "'": 0.266, "’": 0.293, " ": 0.3, "\u00a0": 0.3,
};

/** Letters NFD does not split into base + mark. */
const BASE: Record<string, string> = { Ł: "L", Ø: "O", Đ: "D" };

/** Width of `text` in em of the wide display face (one line, no wrapping). */
export function wordEm(text: string): number {
  return [...text.toUpperCase()].reduce((sum, ch) => {
    const base = BASE[ch] ?? ch.normalize("NFD").replace(/\p{M}/gu, "");
    return sum + (EM[base] ?? 1);
  }, 0);
}

/**
 * Whether word `i` is bound to the next one: a one-letter word (Polish "w",
 * "z", "i", "o", French "à", English "a") never ends a line on its own, so it
 * is joined to the word after it with a no-break space.
 */
export function bindsNext(words: string[], i: number) {
  return i < words.length - 1 && [...words[i]].length === 1;
}

/**
 * A title's unbreakable units, each a list of words: every word, with a bound
 * one-letter word joined to the word after it.
 */
export function titleUnits(title: string): string[][] {
  const words = title.split(" ").filter(Boolean);
  const units: string[][] = [];
  words.forEach((w, i) => {
    if (i > 0 && bindsNext(words, i - 1)) units[units.length - 1].push(w);
    else units.push([w]);
  });
  return units;
}

/**
 * Width, in em of the wide display face, of the widest piece of `title` that
 * cannot wrap (a bound pair counts as one; a soft hyphen is a break with a
 * hyphen), with 3% to spare for rounding and text shaping. Rounded up to two
 * decimals so server and client agree.
 */
export function longestWordEm(title: string): number {
  let widest = 0;
  for (const unit of titleUnits(title)) {
    const parts = unit.join(" ").split("\u00ad");
    parts.forEach((part, i) => {
      widest = Math.max(widest, wordEm(i < parts.length - 1 ? `${part}-` : part));
    });
  }
  return Math.ceil(Math.max(widest, 1) * 1.03 * 100) / 100;
}

/** Letters in a text's longest word (for the narrower label face, which has no measured table). */
export function longestWordLetters(text: string): number {
  return Math.max(1, ...text.split(/\s+/).map((w) => [...w].length));
}
