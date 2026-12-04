import { PALETTES, type PaletteId } from "@/lib/palette";

/**
 * Pictures with a theme's colours baked in (the livery of the containers, the
 * machines). Each one can have a variant per theme without a hydration
 * mismatch and without downloading every variant:
 *
 * - `themeImageCss()` writes one CSS custom property per image and theme
 *   (`--fx-img-stacker`, …) into a <style> in the layout's <head>. The rule for
 *   the active theme is the only one that applies, so the browser fetches only
 *   that file. The markup is the same in every theme.
 * - `FxThemeImage` (kit) paints the property as a background image.
 *
 * `src` is the DEFAULT theme's picture (what every visitor gets, and what the
 * Day hero preloads); `themes` holds the other themes' files. The variants are
 * recoloured from the cobalt originals with scripts/recolor-livery.py (blue
 * containers take the theme's livery, orange machines take its accent):
 * original = deep teal and lime, teal = brand teal and bright lime, cobalt =
 * the originals, navy = navy and amber. The ship is NOT themed: water, sky
 * and the ship keep their real colours in every theme. The plane (`--profile plane`: only its
 * tail fin changes) and the Motion posters and films (`--profile film`: the
 * containers and machines change, the blue sky and ground stay as rendered)
 * use the same script.
 *
 * To plug in a variant: put the file in public/media/freight/ (same pixel size
 * as the original, a new file name, never overwrite: media is cached as
 * immutable) and set it for that theme below. A theme without an entry uses `src`.
 */
const variants = (name: string, ext: string) => ({
  src: `/media/freight/${name}-original.${ext}`,
  themes: {
    teal: `/media/freight/${name}-teal.${ext}`,
    cobalt: `/media/freight/${name}.${ext}`,
    navy: `/media/freight/${name}-navy.${ext}`,
  },
});

/** The Motion yard: cobalt is the rendered original; the others are "<name>-sky-<theme>" (real sky kept). */
const skyVariants = (name: string, ext: string) => ({
  src: `/media/freight/${name}-sky-original.${ext}`,
  themes: {
    teal: `/media/freight/${name}-sky-teal.${ext}`,
    cobalt: `/media/freight/${name}.${ext}`,
    navy: `/media/freight/${name}-sky-navy.${ext}`,
  },
});

export const THEME_IMAGES = {
  /** Day hero: the branded reach stacker lifting a container (white studio background, multiply). */
  stacker: { ...variants("stacker-brand", "jpg"), width: 1536, height: 1024 },
  /** Night hero: the same stacker cut out (transparent WebP). */
  stackerCut: { ...variants("stacker-cut", "webp"), width: 1445, height: 910 },
  /** The seam: the branded container truck (white studio background, multiply). */
  truck: { ...variants("truck-brand", "jpg"), width: 1536, height: 1024 },
  /**
   * Sea: the container ship from above, cut from the photograph with a patch of
   * its own water (transparent WebP). Real colours: the same file in every theme.
   */
  ship: { src: "/media/freight/ship-cut.webp", themes: {}, width: 730, height: 941 },
  /**
   * Motion hero posters: the yard's containers and machines in the theme's colours under the
   * real blue sky (the films themselves are in THEME_FILMS).
   */
  posterWide: { ...skyVariants("motion-16x9", "jpg"), width: 1920, height: 1080 },
  posterTall: { ...skyVariants("motion-9x16", "jpg"), width: 720, height: 1280 },
  /** Air: the freighter from above (white, its tail fin in the theme's livery; transparent WebP). */
  plane: { ...variants("plane", "webp"), width: 1198, height: 1176 },
} satisfies Record<string, ThemeImage>;

export type ThemeImageId = keyof typeof THEME_IMAGES;

type ThemeImage = {
  src: string;
  width: number;
  height: number;
  /** Per-theme replacement files; a missing theme falls back to `src`. */
  themes: Partial<Record<PaletteId, string>>;
};

/**
 * The Motion hero film per theme (the cobalt yard is the rendered original; the
 * others are recoloured frame by frame with `scripts/recolor-livery.py --profile film`,
 * matching the posters above: containers and machines in the theme's colours, the
 * blue sky and ground as rendered). A video cannot come from CSS, so the hero picks
 * the source on the client from the active theme (usePalette).
 */
const film = (suffix: string) => ({
  wide: `/media/freight/motion-16x9${suffix}.mp4`,
  tall: `/media/freight/motion-9x16${suffix}.mp4`,
});
export const THEME_FILMS: Record<PaletteId, { wide: string; tall: string }> = {
  original: film("-sky-original"),
  teal: film("-sky-teal"),
  cobalt: film(""),
  navy: film("-sky-navy"),
};

/** CSS variable name for an image. */
export const themeImageVar = (id: ThemeImageId) => `--fx-img-${id.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;

/**
 * An optimised background value: the Next.js image endpoint at two widths
 * (it serves AVIF/WebP to browsers that accept them), never larger than the file.
 */
function imageSet(src: string, width: number) {
  return `image-set(${imageCandidates(src, width)
    .map((c) => `url("${c.url}") ${c.density}x`)
    .join(", ")})`;
}

/** The optimised URLs behind imageSet(): widths in Next's default deviceSizes (640, 750, 828, 1080, 1200, 1920, …). */
function imageCandidates(src: string, width: number) {
  const at = (w: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;
  return width > 1080
    ? [
        { url: at(1080), density: 1 },
        { url: at(1920), density: 2 },
      ]
    : [{ url: at(width > 750 ? 1080 : 750), density: 1 }];
}

/**
 * Preload hints for the default theme's picture, matching the CSS image-set
 * exactly (same URLs, same densities), for react-dom's preload(): the Day
 * hero's machine is the home's largest paint, and as a CSS background the
 * browser would otherwise find it late and fetch it at low priority.
 */
export function themeImagePreload(id: ThemeImageId) {
  const { src, width } = THEME_IMAGES[id];
  const candidates = imageCandidates(src, width);
  return {
    href: candidates[0].url,
    imageSrcSet: candidates.map((c) => `${c.url} ${c.density}x`).join(", "),
  };
}

/** The <style> body: every image's variable on html.fx, then the per-theme overrides. */
export function themeImageCss() {
  const entries = Object.entries(THEME_IMAGES) as [ThemeImageId, ThemeImage][];
  const base = entries.map(([id, img]) => `${themeImageVar(id)}:${imageSet(img.src, img.width)}`).join(";");
  const themed = PALETTES.map(({ id: theme }) => {
    const decls = entries
      .filter(([, img]) => img.themes[theme])
      .map(([id, img]) => `${themeImageVar(id)}:${imageSet(img.themes[theme] as string, img.width)}`);
    return decls.length ? `html.fx[data-palette="${theme}"]{${decls.join(";")}}` : "";
  }).join("");
  return `html.fx{${base}}${themed}`;
}
