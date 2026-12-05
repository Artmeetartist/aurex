# Freight design system

Freight is the whole site's design: every page in every locale (en, pl, nl, fr),
inside one shell. Four colour themes change the **entire** look (bands,
surfaces, buttons, links, borders, the map, illustrations, the form and the
footer), never just text colour. This file and `src/components/freight/kit/`
are all a page builder needs.

- Tokens and themes: `src/app/freight.css` (Tailwind exposure in `src/app/globals.css`, `@theme inline`)
- Theme list (labels, swatches, browser colour, WebGL colours): `src/lib/palette.ts`
- Shell: `src/app/[locale]/layout.tsx` (FxNav with the theme menu, `<main id="main">`, FxFooter)
- Page kit: `src/components/freight/kit/` (import from `@/components/freight/kit`)
- Theme pictures: `src/components/freight/theme-media.ts`
- Home only: `src/components/freight/freight-home.tsx` and its scenes
- Which page uses which sections and components: section 11

## 1. The rules

1. **Never hard-code a colour.** No hex, `rgb()`, named colours or Tailwind
   palette colours (`bg-blue-600`, `text-zinc-500`) for anything themed. Use a
   token: a Tailwind `fx-*` utility (`bg-fx-brand`, `text-fx-mute`,
   `border-fx-line`), its opacity form (`bg-fx-ink-2/40`), or in CSS
   `var(--fx-brand)` / `color-mix(in oklab, var(--fx-ink) 35%, transparent)`.
   Pure white that must stay white in every theme (`text-white`, `bg-white/10`,
   `#fff`) is allowed. Shadows are tinted with ink:
   `shadow-[0_20px_40px_-24px_color-mix(in_oklab,var(--fx-ink)_45%,transparent)]`.
2. **All copy comes from `src/content`** (the content model, all four
   locales). No invented facts, figures, partners, logos, addresses or claims.
   A missing fact shows the content model's pending/empty text, never a
   placeholder value. A new UI label goes into `src/content/types.ts` and all
   four locale files with a faithful translation.
3. **Locale-aware links only**: `href(locale, "about")`, `tradeHref(locale, id)`,
   `contactHref(locale, type?)` from `@/lib/routes`. Never `/en/...`.
4. **Pages stay static.** No `cookies()`, `headers()` or `searchParams` in a
   page. Use `loadPage(params)` and `metadataFor(route)` from `@/lib/page`.
5. Every page has exactly one `h1` (FxPageHero), section headings `h2`, item
   titles `h3`.
6. Test every page in **all four themes** and at 390px and 1440px (section 9).

## 2. Tokens

Each theme sets these on `html.fx` (Original is the default block, the others
are `html.fx[data-palette="teal|cobalt|navy"]`).

| Token | Tailwind | What it is for |
| --- | --- | --- |
| `--fx-paper` | `fx-paper` | Page white. Light surfaces, text on brand buttons' tab. |
| `--fx-soft` | `fx-soft` | Pale tint of the brand: the soft tone, cards on paper, hover fills. |
| `--fx-ink` | `fx-ink` | Text on light surfaces; headings. Text on accent buttons. |
| `--fx-ink-2` | `fx-ink-2` | Deepest ink: the ink tone (footer, contact), night scenes, scrims, overlays. |
| `--fx-brand` | `fx-brand` | The theme's band colour: brand tone, brand buttons, links on light, ground strips, rules that carry the brand. |
| `--fx-brand-hover` | `fx-brand-hover` | Hover of brand fills; glows. |
| `--fx-grey` | `fx-grey` | Light neutral of the theme: second-level fills, the seam's written word. |
| `--fx-mute` | `fx-mute` | Muted text on paper/soft (AA). |
| `--fx-mute-dark` | `fx-mute-dark` | Muted text on brand/ink/sea (AA). |
| `--fx-sea` | `fx-sea` | The sea tone of the theme (bands, cards). Never tints a photograph. |
| `--fx-deep` | `fx-deep` | Derived: sea mixed into ink-2 (the Night hero's ground). |
| `--fx-ocean` | `fx-ocean` | Real open water, the SAME in every theme: the sea and sky stages' background, photo frames while loading. |
| `--fx-ocean-deep` | `fx-ocean-deep` | Real deepest water, the same in every theme: legibility scrims over the sea and sky photographs, the plane's shadow. |
| `--fx-accent` | `fx-accent` | The one bright accent: primary action on dark, icons, markers, accent words on dark. Never body text on white. |
| `--fx-accent-hover` | `fx-accent-hover` | Hover of accent fills. |
| `--fx-accent-ink` | `fx-accent-ink` | Accent words on white. **Large text only** (cobalt's is 3.8:1). |
| `--fx-road` | `fx-road` | Asphalt in the corridor map and other drawn ground. |
| `--fx-livery` | `fx-livery` | Container livery in drawn illustrations (stands out on road). |
| `--fx-line` | `fx-line` | Derived: hairline on light (ink 12%). |
| `--fx-line-dark` | `fx-line-dark` | Derived: hairline on dark (white 18%). |

**Tone-aware "on" colours.** These follow the surface an element sits on, so a
component reads on any tone without props:

| Token | Tailwind | On paper/soft | On brand/ink/sea |
| --- | --- | --- | --- |
| `--fx-on` | `text-fx-on` | ink | white |
| `--fx-on-mute` | `text-fx-on-mute` | mute | mute-dark |
| `--fx-on-accent` | `text-fx-on-accent` | accent-ink | accent |
| `--fx-on-line` | `border-fx-on-line` | line | line-dark |
| `--fx-on-link` | `text-fx-on-link` | brand | white |

Prefer the `on` utilities inside kit-style components. Use the raw tokens when
the surface is fixed (e.g. text on a brand button is always white).

**Theme values** (all checked for WCAG AA: white on brand, accent on brand
≥ 3:1 (UI/large), ink on accent, mute on white and soft, mute-dark on brand,
ink-2 and sea):

| Token | original | teal | cobalt | navy |
| --- | --- | --- | --- | --- |
| soft | #edf3f1 | #e6f4f2 | #eef3ff | #eef2f8 |
| ink | #051616 | #003a3a | #0b1d51 | #0b1529 |
| ink-2 | #020c0c | #002b2b | #071440 | #060c1a |
| brand | #0f2a2a | #006666 | #0b3cc1 | #172744 |
| accent | #8dc63f | #a3d45a | #ff7a1a | #f5b323 |
| accent-ink | #4a7a12 | #4a7a12 | #e0560b | #a86b00 |
| mute-dark | #a9c9c6 | #b5dcd8 | #c3d0f0 | #b5c1d6 |
| sea | #004d4d | #004c4c | #062a7a | #0f1f3d |

(Full list in `freight.css`.)

**Live tokens.** Inside `html.fx` the old design's tokens are re-pointed to
Freight's (`--color-ink*` = ink shades, `--color-ivory*` = paper/soft,
`--color-gold*` = accent, `--color-gold-ink` = brand, `--color-stone` = mute,
`--color-mist*` = mute-dark), so reused live components (inquiry form, legal
document, globe, trade components) and not-yet-rebuilt pages follow the theme.
New code uses `fx-*`, not `ink`/`ivory`/`gold`.

## 3. Themes and how to test them

Themes: `original` (default for every visitor: teal-black bands, lime),
`teal` (brand teal bands, bright lime), `cobalt` (cobalt and orange), `navy`
(deep navy and amber).

- Every visitor picks a theme in the header's **theme menu**
  (`src/components/freight/theme-menu.tsx`, section 8), saved in the cookie
  `cx_palette` for 180 days. A link with `?palette=original|teal|cobalt|navy`
  does the same. A first visit gets Original. A head script applies a saved
  theme before first paint (no flash).
- Switching cross-fades (View Transitions) and fires `cx:palette` so WebGL
  scenes recolour (`SCENE_COLORS` in palette.ts; read the theme with
  `usePalette()` from `@/lib/use-palette`).
- A theme is only "done" when nothing on the page stays in another theme's
  colours (except pictures with colours baked in; see section 6).

## 4. Typography and shape

| Class | Use |
| --- | --- |
| `fx-wide` | Archivo at width 125, weight 800, uppercase. Hero and section titles. |
| `fx-title` | Archivo bold, normal width, sentence case. Card and step titles. |
| `fx-label` | Small wide uppercase label (0.8125rem). Column titles, item names, breadcrumbs, functional labels. Not a decorative kicker. |
| body | Hanken Grotesk (`font-sans`, the default). Intros `clamp(1rem,1.15vw,1.125rem)`, `leading-relaxed`. |
| `fx-container` | Max 96rem, side padding `clamp(1rem,4vw,3.5rem)`. |
| `fx-section` / `fx-section-tight` | Vertical rhythm: 72 to 120px / 48 to 80px. |
| `fx-pill` + `fx-pill-brand` / `fx-pill-accent` / `fx-pill-line` | The one button shape (6px radius). `fx-pill-ink` is an alias of brand. `.fx-tab` is the arrow tab inside a pill. |
| `fx-card` (+ `fx-card-link`) | 14px radius card on a tone step; lifts on hover when it is a link. |
| `fx-multiply` | Studio photos on white sitting straight on paper. |
| `fx-dark` / `fx-light` | Flip the "on" colours for a custom dark (or light) block that is not an FxSection. |

Radii: buttons 6px, menus/panels 10 to 14px, cards 14px. Accent words in
titles come from the content model's `accent` arrays.

Freight loads two faces only (Archivo and Hanken Grotesk, `src/app/fonts.ts`).
The serif display face of the first website lives in `src/app/classic/fonts.ts`
and is loaded by the Classic layout alone; never use `font-serif` or the
`t-display-*` utilities in Freight (inside `.fx-form` the inquiry form's
success title is re-set in the wide face).

## 5. Tones and the green scope

`FxSection tone=`: `paper` (white), `soft` (pale tint), `brand` (the band),
`ink` (deepest ink), `sea` (deep water). Dark tones (brand, ink, sea) set white
text and flip the "on" colours. Tone classes (`fx-tone-*`) live in the
components layer, so a utility can still adjust one element.

Rhythm of a typical inner page: hero (band or paper) → paper → soft or brand →
paper → … → FxCtaBand (brand) → footer (ink, from the layout). Avoid two
neighbouring sections on the same tone unless a rule or picture separates
them.

**Coalliancex Green** (sustainability) is a sub-brand: forest surfaces and the
lime accent in every theme. Put `green` on FxSection / FxPageHero / FxCtaBand,
or the class `fx-green` on any element **together with its tone class** (e.g.
`fx-green fx-dark bg-fx-brand`). Inside it all `fx-*` tokens are the green
ones, and the live `--color-gold` is lime.

## 6. Pictures that change with the theme

Pictures with a theme's colours baked in are drawn from CSS variables, one per
picture, set per theme, so only the active theme's file downloads and the
markup never differs between themes (no hydration mismatch).

Registered in `THEME_IMAGES` (`src/components/freight/theme-media.ts`):

| id | files (original / teal / cobalt / navy) | where |
| --- | --- | --- |
| `stacker` | stacker-brand-original.jpg / -teal / stacker-brand.jpg / -navy | home Day hero, Portfolio approach plate |
| `stackerCut` | stacker-cut-original.webp / -teal / stacker-cut.webp / -navy | home Night hero |
| `truck` | truck-brand-original.jpg / -teal / truck-brand.jpg / -navy | home seam, About story road, Contact hero, 404 |
| `ship` | ship-cut.webp in every theme (real colours, not themed) | home sea, Global presence hero |
| `plane` | plane-original.webp / -teal / plane.webp / -navy | home air (and its shadow) |
| `posterWide` | motion-16x9-sky-original.jpg / -sky-teal / motion-16x9.jpg / -sky-navy | Motion hero poster (landscape) |
| `posterTall` | motion-9x16-sky-original.jpg / -sky-teal / motion-9x16.jpg / -sky-navy | Motion hero poster (portrait) |

Films (`THEME_FILMS`, not CSS): motion-16x9-sky-original.mp4 / -sky-teal / motion-16x9.mp4 /
-sky-navy, and the same for motion-9x16. In every theme the film's sky and ground stay the
rendered blue (a real sky); only its containers and machines change. Its scrim
(`.fx-scrim-film`) is the fixed `--fx-ocean-deep` and its placeholder the fixed `--fx-sky`.

All in `/media/freight/`. Every variant is recoloured from the cobalt original
(the rendered or photographed file, which cobalt keeps untouched) by
`scripts/recolor-livery.py`, in one of three profiles:

| profile | for | what changes |
| --- | --- | --- |
| `livery` (default) | stacker, stackerCut, truck, ship | soft hue masks: the blue containers take the theme's livery, the orange machines and containers its accent; shading, white logos and the white studio background are untouched |
| `plane` | plane | only the blue tail fin (and the faint blue of its glass) takes the livery; fuselage, shading and alpha kept |
| `film` | the two Motion posters and the two films | the blue world (sky, ground, haze) stays as rendered in every theme; navy and grey-blue containers (told apart from the sky by brightness: dark < 0.72, sky > 0.85) take the theme's deep livery, orange machines and salmon containers its accent; works on .jpg/.png/.webp and on .mp4 (every frame through one fixed colour table, re-encoded H.264 High, CRF 25 landscape / 26 portrait, +faststart, no audio) |

Theme looks: original = deep teal and lime, teal = brand teal and bright
lime, cobalt = the originals (cobalt and orange), navy = navy and amber.

Regenerate (writes `-original`, `-teal`, `-navy`; never overwrite a published
file, media is cached as immutable, so give a changed picture a new name and
update theme-media.ts):

```sh
python3 scripts/recolor-livery.py public/media/freight/truck-brand.jpg "public/media/freight/truck-brand-v2-{t}.jpg"
python3 scripts/recolor-livery.py --profile plane public/media/freight/plane.webp "public/media/freight/plane-v2-{t}.webp"
python3 scripts/recolor-livery.py --profile film public/media/freight/motion-16x9.mp4 "public/media/freight/motion-16x9-v2-{t}.mp4"
python3 scripts/recolor-livery.py --profile film public/media/freight/motion-16x9.jpg "public/media/freight/motion-16x9-v2-{t}.jpg"
```

Options: `--themes original,teal,navy`, `--crf N` (film). The film profile
needs a local ffmpeg (`$FFMPEG`, the PATH, Homebrew, or the copy used by
tools/hero-film/render.sh; nothing is downloaded). If the Motion film is
re-rendered with tools/hero-film/render.sh, re-run the film profile on the new
film and on both posters, under new file names, so poster and film keep the
same colours.

`src` in `THEME_IMAGES` is the DEFAULT theme's (original) file, the one every
visitor gets; `themes` holds the others. A first-screen picture preloads `src`
at high priority with `<FxThemeImagePreload image="…" />` next to it (the same
image-set URLs as the CSS), because as a CSS background the browser would find
its largest paint late (the home's Day hero, the Portfolio plate, the Global
presence ship, the Contact truck). FxThemeImagePreload is a client component
on purpose: a react-dom `preload()` called in a **server** component becomes a
hint in the page's RSC payload, and React applies it wherever that payload
arrives, including the prefetch of a linked page, so every page that links to
Contact would download the Contact truck at high priority. Never call
`preload()` for a themed picture from a server component. A visitor on
another theme than Original sees Chrome's "preloaded but not used" notice for
that file (harmless).

The Motion hero films are in `THEME_FILMS` (videos cannot come from CSS; the
Motion hero picks the film from `usePalette()`). `sea.jpg`, `sky.jpg` and the aerial stills
(`/media/photos/aerial-*.webp`) are natural photographs shown in their real
colours in every theme: water, sky and ships are never re-tinted (the scrims
over them use the fixed `--fx-ocean-deep`, see FxStill). They need no variants. The cargo photographs (`/media/freight/cargo-*.jpg`),
the LARP pictures and the Coalliancex Green stage renders carry no livery and
are the same in every theme. Not for reuse: `globe/poster.webp` (teal-black
and lime baked in, Classic only) and the unbranded legacy
`/media/freight/ship.jpg`, `stacker.jpg`, `truck.jpg` (use the ids above).

**Use one:** `<FxThemeImage image="truck" className="w-full fx-multiply" />`
(on the first screen, add `<FxThemeImagePreload image="truck" />` beside it).

Where each id is used today:

| id | used by |
| --- | --- |
| `stacker` | home Day hero (`hero.tsx`, preloaded), Portfolio approach plate (`portfolio/stacker-plate.tsx`, preloaded) |
| `stackerCut` | home Night hero (`hero-night.tsx`) |
| `truck` | home seam (`seam.tsx`), About story road (`about/about-story.tsx`), Contact hero (`contact/hero-truck.tsx`, preloaded), 404 (`errors/truck.tsx`) |
| `ship` | home ocean (`ocean.tsx`), Global presence hero (`presence/hero-plate.tsx`, preloaded) |
| `plane` | home sky (`sky.tsx`: the plane and its silhouette shadow) |
| `posterWide`, `posterTall` | Motion hero background (`hero-motion.tsx`, `--fx-img-poster-wide` / `--fx-img-poster-tall`) |
| `THEME_FILMS` | Motion hero film (`hero-motion.tsx`, picked from `usePalette()`) |

Drawn trucks on inner-page roads (FxTopTruck, presence/truck.tsx) are SVG in
`--fx-livery`, so they need no picture.

**Plug in a variant:** add the file to `public/media/freight/` (same pixel
size, a new name; never overwrite, media is cached as immutable), then set it
for its theme:

```ts
plane: { src: "/media/freight/plane-original.webp", width: 1198, height: 1176, themes: { cobalt: "/media/freight/plane.webp", navy: "/media/freight/plane-navy.webp" } },
```

(the `variants(name, ext)` helper in theme-media.ts builds this for the
`<name>-original|-teal|-navy` + cobalt `<name>` naming; every id above uses it.)

For a new picture add an entry (`id`, `src`, `width`, `height`, `themes: {}`).
The layout writes `--fx-img-<kebab-id>` for every entry into a `<style>` in the
head (`themeImageCss()`), as an `image-set()` through the Next image endpoint
(AVIF/WebP, 1080 and 1920 wide). Ordinary photographs that are not branded use
`next/image` as usual.

## 7. Kit reference

All in `@/components/freight/kit`. Server components unless noted; motion is
in small client pieces and honours reduced motion (nothing waits on a reveal).

### FxSection
```tsx
<FxSection tone="soft" labelledBy="principles-title" spacing="default">…</FxSection>
```
Props: `tone` (paper|soft|brand|ink|sea, default paper), `spacing`
(default|tight|none), `green`, `container` (wrap in fx-container, default
true), `id`, `labelledBy`, `label` (aria-label when no heading), `className`,
`innerClassName`.

### FxPageHero
```tsx
<FxPageHero
  breadcrumb={{ label: content.common.breadcrumb, items: [
    { label: content.common.breadcrumbHome, href: href(locale, "home") },
    { label: nav.labels.about } ] }}
  title={about.hero.title}
  accent={about.hero.accent}
  intro={about.hero.intro}
  actions={<FxActions><FxButton href={contactHref(locale)} variant="accent" arrow="right">{nav.cta}</FxButton></FxActions>}
  media={<FxMedia ratio="4 / 3"><Image src="/media/photos/aerial-portland.webp" alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" /></FxMedia>}
/>
```
Props: `variant` (band = brand band, white type; paper = white with a brand
ground strip), `breadcrumb` {label, items: {label, href?}[]} (last item = the
current page; emits BreadcrumbList JSON-LD), `label` (optional functional
label above the title, in `fx-on-mute` with a short accent rule beside it:
small text never takes the accent colour), `title`, `accent`, `intro`, `actions`, `media` (right
column from lg), `green`, `titleId` (default "page-title"), `fit`, `fitEm`, `children`.
It sits under the fixed 4.5rem header (it adds the top padding itself).

The title always fits (see "Fitting titles" below): its size is
`min(kit size, column width / widest word)`. `fit="column"` (default) measures
the text column, which is 7 of 12 columns from lg when there is `media`, so a
long word never runs under the picture; `fit="container"` measures the whole
container and lets the title run across the media column from lg, for media
that sits low under the title (Contact's truck). The title is at most 16ch
wide but never narrower than its widest word, so a long unit ("A
CONVERSATION.", "ROZPOCZNIJMY") never breaks mid-word. `fitEm`
replaces the measured word width, so a set of pages can share one size (the
four legal documents pass the widest word of all four titles). A one-letter
word rises in the same mask as the next word (it never ends a line alone).

### FxHeading
```tsx
<FxHeading id="trade-title" title={t.title} accent={t.accent} intro={t.intro} layout="split"
  action={<FxButton href={href(locale, "trade")} variant="line" arrow="up-right">{t.link}</FxButton>} />
```
Props: `label`, `title`, `accent`, `intro`, `action`, `id`, `as`
(h1|h2|h3, default h2), `size` (lg|md), `layout` (stack|split), `align`
(start|center, stack only), `className`. Tone-aware. The title is an
FxFitTitle, so it fits its column in every language.

### FxFitTitle
```tsx
<FxFitTitle id="story-title" title={about.story.title} accent={about.story.accent} size="lg" />
<FxFitTitle as="h3" title={pillar.name} size="md" className="mt-6 max-w-[14ch]" />
```
A wide uppercase title (accent words tone-aware) that fits its column: the
heading is an inline-size container and its text is capped at the width its
widest word needs. Use it for a title in a layout of your own (FxHeading and
FxCtaBand use it). Props: `as` (h1|h2|h3|p, default h2), `id`, `title`,
`accent`, `size` (xl|lg|md|cta, or any CSS length; `FX_TITLE_SIZE` has the
values), `className` (on the heading: margins, a `max-w-[..ch]`, sticky),
`innerClassName` (on the text inside). Do not wrap a kit title in a sizing
wrapper of your own; it already fits.

### FxButton / FxActions
```tsx
<FxActions>
  <FxButton href={contactHref(locale)} variant="accent" arrow="right">{nav.cta}</FxButton>
  <FxButton href={href(locale, "trade")} variant="line">{cta.secondary}</FxButton>
</FxActions>
```
`variant`: brand (light tones), accent (primary on dark; one per view on
light), line (any tone). Never `brand` on a brand band. `arrow`: "right" |
"up-right" | false. `external` opens in a new tab. Below sm a label longer than
the screen wraps inside the button (built in: `max-w-full whitespace-normal
py-2.5 sm:whitespace-nowrap sm:py-0`; no need to add it). Plain classes for
other elements: `fx-pill fx-pill-brand` etc. (add the same wrap classes when
the label can be long).

### FxCard / FxMedia
```tsx
<FxCard as="li" href={tradeHref(locale, id)} cta={common.readMore}
  media={<FxMedia className="rounded-none"><Image … fill className="object-cover" /></FxMedia>}
  label={trades[id].name} title={trades[id].title} text={trades[id].intro} />
```
FxCard props: `href` (whole card is one link), `media`, `label`, `title`,
`text`, `cta` (arrow line, links only; an FxArrowLabel), `children`, `as` (div|li|article),
`titleAs` (h2|h3|h4), `className`. Inside a card use `FxMedia` with
`className="rounded-none"`. FxMedia props: `ratio` (CSS aspect-ratio, default
"4 / 3"), `className`; put a `next/image fill` or `<FxThemeImage fill>` inside.

### FxItems
```tsx
<FxItems columns={4} items={about.principles.items.map((i) => ({ title: i.title, text: i.text }))} />
<FxItems variant="cards" columns={3} cta={common.readMore} items={[{ title, text, href, icon: <SealCheck size={40} weight="light" /> }]} />
```
Props: `items` ({title, text?, icon?, href?, label?}[]), `columns` (2|3|4),
`variant` (ruled = open hairline columns | cards), `cta`, `titleAs`.
Ruled items: each item measures its own width and the titles share the size
at which the longest title word fits (1.0625rem down to the 0.8125rem label
size, then they hyphenate); long words in the text hyphenate only from 16
letters. Columns: 2 = two-up from md; 3 = two-up from md, three from lg; 4 =
two-up from sm and four-up only from xl, and it stays two-up when a title word
is longer than 18 letters (nl LEVERANCIERSKWALIFICATIE). The item that starts
a row never has a hairline on its left.

### FxSteps
```tsx
<FxSteps steps={partnerships.process.steps} />
```
An ordered process; numbered (the order is content). Horizontal from lg.

### FxList
```tsx
<FxList items={portfolio.criteria.items} columns={2} />
```
Ruled statements with accent markers.

### FxFacts
```tsx
<FxFacts items={[{ term: legal.operator.legalName, detail: company.legalName ?? legal.operator.pending }]} />
```
Two-column definition list (term label left, detail right), ruled.

### FxSplit
```tsx
<FxSplit media={<FxMedia ratio="4 / 3">…</FxMedia>} reverse ratio="wide-content">
  <FxHeading … /> …
</FxSplit>
```
Props: `media`, `children`, `reverse` (media left from lg), `ratio`
(even | wide-content), `align` (start|center).

### FxStatement / FxNote
```tsx
<FxStatement text={about.statement} />
<FxNote>{common.marketsFootnote}</FxNote>
<FxNote variant="empty">{portfolio.holdings.empty}</FxNote>
```

### FxCtaBand
```tsx
<FxCtaBand title={about.cta.title} accent={about.cta.accent}
  primary={{ label: about.cta.primary, href: href(locale, "trade") }}
  secondary={{ label: nav.cta, href: contactHref(locale) }} />
```
Props: `title`, `accent`, `intro`, `primary`, `secondary`, `tone`
(brand|ink|soft, default brand), `green`, `id`, `children`. End inner pages
with it (the footer follows on ink). The title fits its column (FxFitTitle,
size cta) and the grid has one shrinkable column below lg, so a long nl or fr
call never widens a phone.

### FxBreadcrumb
Used by FxPageHero; on its own only for pages without a hero. Props: `label`,
`items`.

### FxThemeImage
See section 6. Props: `image` (id), `label` (makes it an accessible image;
otherwise decorative), `fill`, `fit` (contain|cover), `position`,
`silhouette` (paints the shape in `currentColor`, for shadows), `className`,
`style`.

### FxArrowLabel
```tsx
<FxArrowLabel text={way.cta} className="fx-label mt-auto block pt-7 text-[0.75rem] text-fx-brand"
  arrowClassName="transition-transform duration-200 group-hover/way:translate-x-1 motion-reduce:transform-none" />
```
A link label (inside a whole-row or whole-card link) with its arrow inline
after the last word, so a label that wraps in a narrow column keeps the arrow
on its last line ("Zapytanie o / partnerstwo →") instead of floating to the
column's edge. Props: `text`, `className` (the label), `arrowClassName` (the
arrow: colour, hover nudge). Used by FxCard's `cta`, Partnerships' ways in and
Portfolio's sector register.

### FxThemeImagePreload
`<FxThemeImagePreload image="ship" />` preloads the default theme's file of a
themed picture at high priority, for a first-screen FxThemeImage. Client
component; renders nothing. See section 6 for why it must not be a server
`preload()`.

### FxAccent
`<FxAccent text={title} accent={accent} />` colours the accent words with
`--fx-on-accent` (titles only). `cleanWord()` normalises words for matching.
A one-letter word (pl "w", "z", "i", "o", fr "à") is joined to the next word
with a no-break space, so it never ends a line on its own. A hyphenated word
("real-world", "Midden-Oosten") never breaks at its hyphen; the fitted kit
titles size themselves to the whole word.

### FxStill
```tsx
<FxStill src="/media/photos/aerial-connected.webp" ratio="16 / 9" sizes="(min-width: 1024px) 55vw, 100vw" preload />
```
A natural photograph framed like FxMedia, in its real colours in every theme
(water, sky and ships are never re-tinted). Props: `src`, `ratio`, `sizes`,
`preload` (first-screen pictures), `position` (object-position), `className`,
`children` (layered on top). Decorative.
For pictures with the livery baked in use FxThemeImage.

### FxTopTruck
```tsx
<FxTopTruck />                                              {/* heading right, 112 x 34 */}
<FxTopTruck heading="down" className="h-[72px] w-[22px]" /> {/* down a road on phones */}
```
The group's container truck from above (container in `--fx-livery`, white
cab), as it drives the home's corridor map: for roads drawn on inner pages.
Decorative. Size it with `className`.

### Fitting titles (fit.ts)
`longestWordEm(title)` is the width, in em of the wide face, of a title's
widest unbreakable piece (glyph advances measured in the browser, accented
capitals as their base letter, a bound one-letter pair as one piece, a soft
hyphen as a break, 3% to spare). A wide title sized
`min(<size>, calc(100cqi / <em>))` inside an inline-size container always fits.
FxPageHero, FxHeading, FxCtaBand and FxFitTitle do this already; use the
helper only for wide type of your own (Portfolio's defined terms and sector
names, Global presence's route board place names). For a set of names that
should share one size, take the max over them and put the cap on each name's
own inline-size container:
`style={{ "--fx-fit": fit }}` on the container and
`text-[length:min(1em,calc(100cqi/var(--fx-fit)))]` on the text inside.
Prefer this to `hyphens:auto` on wide titles: with `text-wrap:balance`, Chrome
hyphenates words that would have fit ("HISTORI-SCHE").
`longestWordLetters()` counts letters for the narrower label face.
`titleUnits()` / `bindsNext()` give the one-letter binding.

### Motion
`Reveal`, `RevealGroup` + `RevealItem` (scroll into view, once), `FxRise`
(on arrival, for what is on screen at load), `FxRiseMask` (a line rising out of
its mask). All mark their hidden state with `data-reveal`, so reduced motion
and no-JS show the finished page. Do not animate layout properties; keep
durations 0.6 to 1.1s with the system ease. Scroll-linked scenes belong to the
home; inner pages stay calm.

## 8. Shell (already done, do not rebuild per page)

- `FxNav` (every page): logo → `/{locale}`, primary links from `navRoutes`
  with `aria-current="page"`, the theme menu, the language switcher (keeps
  the path and query, remembers the choice in `COALLIANCEX_LOCALE`) and the
  one call to action, "Start a conversation" (`fx-pill-accent`, short label
  "Contact" from xl to 2xl) to `contactHref(locale)`. Links show from xl
  (1280px); below that a full-screen dialog menu with a photograph at the end
  of each section's row and the trade lines as small cargo photos (it closes
  itself if the window grows past xl while open).
  **Mega menu** (`src/components/nav/mega.tsx`, shared with Classic): each
  link opens a full-width panel under the header with the section's name,
  its page description (`meta.pages[route].description`), "Read more" and the
  call to action, and a photograph captioned with the page title; Trade shows
  its four lines and Coalliancex Green as cargo photo tiles. A mouse opens a
  panel after a 120ms hover, panels swap at once while browsing, and the page
  under them dims. Trade's caret opens its panel for the keyboard and touch
  (the other panels repeat their link). Escape (focus returns to the caret),
  a click outside, a new page or scrolling close it. Photos: `NAV_PHOTOS` and
  `TRADE_PHOTOS` (the site's stills and cargo photos plus the Unsplash photos
  in `src/content/media.ts`); hidden panels load no images. From xl the theme
  and language buttons drop their labels and carets so the six links fit in
  every language (checked at 1280 to 1920px in en, pl, nl and fr).
  The header is fixed, 4.5rem tall, and hides on scroll down (it comes back
  whenever keyboard focus is inside it): give anchored sections
  `scroll-mt-[4.5rem]` (FxSection does). Smooth scrolling (Lenis,
  `src/components/providers/smooth-scroll.tsx`) honours that scroll margin, so
  the Freight layout passes `anchorOffset={0}` (Classic keeps -80).
- `FxFooter` (every page): statement, contact action, group / trade /
  inquiry links, rights line with the signature, legal links, languages, back
  to top. Company details appear only once set in `src/content/facts.ts`.
- `ThemeMenu` (`src/components/freight/theme-menu.tsx`), in the header of
  both designs, for every visitor: a button (the current theme's swatch, plus
  "Theme" where there is room; swatch only from xl, where the six links and
  the call to action need the space) opening a panel with three groups: **Design**
  (Freight, Classic), **Colour** (the four themes) and, on the Freight home
  only, **Home page** (the hero: Day, Night, Motion). Colour and hero apply at
  once and the panel stays open to compare; a design change reloads. On phones
  the panel spans the screen under the header. Copy: `nav.theme` in the
  content model. Escape and an outside click close it.
- The home's hero (Day default; Night, Motion): cookie `cx_fx_hero`, set by
  the menu (`src/components/freight/hero-store.ts`) or a `?hero=` link (the
  proxy saves it and redirects). The proxy serves a saved Night or Motion from
  `src/app/[locale]/hero/[hero]` at the home's URL (rendered per request, so
  the first paint is already the right hero); `/<locale>/hero/...` itself
  answers 404.

## 9. Responsive and accessibility

- Check 390px (phone) and 1440px; also 1280px in pl and fr (the longest nav
  labels), and 360px in pl and nl (the longest words). No horizontal scroll:
  every kit title fits its column by itself (section 7, "Fitting titles"); a
  wide title of your own uses FxFitTitle.
- Touch targets ≥ 44px (`min-h-11`); every interactive element has a visible
  focus ring. The global ring (freight.css, `@layer base`, so a component's
  own `focus-visible:outline-*` utility wins) takes `--fx-focus`, which every
  surface sets on its direct children: ink on light surfaces (paper, soft,
  accent fills, `fx-light`, `surface-ivory`), the accent on dark ones (brand,
  ink, sea, road, `fx-dark`, and the live design's `surface-ink*`, `bg-ink-*`,
  `bg-forest-*` that old inner pages still use). The nearest surface wins. A
  new dark surface that is not one of those classes adds `fx-dark`. (The live
  design's ivory focus rule in globals.css is in `@layer base` too, so it no
  longer overrides component utilities.)
- Text contrast AA: body text only in `fx-ink`/`fx-on`, `fx-mute`/`fx-on-mute`
  or white; `fx-accent-ink` and `fx-accent` only for large text, icons and UI.
- Decorative images `alt=""` / `aria-hidden`; meaningful ones get real alt text
  from content.
- Respect reduced motion (use the kit's motion pieces or `useReducedMotionSafe()`
  from `src/components/freight/use-media.ts`). Never branch markup on motion's
  `useReducedMotion()`: it is false on the server but true on the client's
  first render, so the page fails to hydrate for those readers.
- Single-column grids that hold big type use `grid-cols-[minmax(0,1fr)]` (an
  implicit auto track grows to the longest word and clips it); buttons with
  long labels wrap below sm (`whitespace-normal sm:whitespace-nowrap`).
- Screenshots: headless Chrome cannot go below 500px wide and does not advance
  some animations; use a CDP script with `Emulation.setDeviceMetricsOverride`
  and real waiting, or the browser pane.

## 10. Classic: the first website, kept behind the design switch

Freight is the default. The first Coalliancex website ("Classic") is kept,
complete and unchanged, and every visitor can switch to it in the theme menu.

- **Where:** `src/app/classic/[locale]/` is its own root layout (the original
  shell: SiteHeader, SiteFooter, Lenis, serif display face, the original
  palette overrides in globals.css) and the original pages, restored from git.
  They deliberately import the original design's components
  (`src/components/layout`, `home`, `page`, `sections`, `trade`, `ui`, `legal`,
  `media`, `motion` …). **Do not migrate these pages to the Freight kit, and do
  not delete those components while Classic exists.**
- **How it is served:** `src/proxy.ts` rewrites every locale URL to
  `/classic/<same path>` when the cookie `cx_design=classic` is set, so Classic
  shows at the normal addresses. The classic layout is `force-dynamic`, and the
  Freight pages stay static (prerendered).
- **Caching:** one URL answers in two designs, so no shared cache may store a
  page. Hostinger's CDN keys on the URL alone and caches anything with Next's
  default `s-maxage`, which handed the cached Freight page to visitors who
  chose Classic (seen live on 2026-12-04). The same goes for the home's hero. `next.config.ts` therefore sends
  `Cache-Control: private, no-cache, max-age=0, must-revalidate` on every
  locale page in production (the share images keep Next's caching). The
  server still answers from its prerender cache, and browsers revalidate by
  ETag. Never remove this header while Classic exists.
- **How to switch:** the Design group of the theme menu (`ThemeMenu` with
  `design="classic"` in Classic's SiteHeader; `setDesign` in
  `src/lib/design.ts` saves the cookie and reloads), or a link with
  `?design=classic` / `?design=freight`, or any `/classic/...` URL (the proxy
  sets the cookie and redirects to the real address). The colour theme
  (`cx_palette`) is shared: Classic uses its own original palette overrides
  for the same four theme ids. Classic has no hero choice.
- **SEO:** search engines never send the cookie, so they only ever get
  Freight. Classic pages are additionally `noindex`, and `/classic/...` URLs
  only redirect. The sitemap lists Freight URLs only.

## 11. Page map

Every route is static (SSG for en, pl, nl, fr), takes its copy from
`loadPage(params)` and its metadata from `metadataFor(route)` (trade lines:
`tradeMetadata`), and ends on the layout's footer (ink). Page-local pieces
live in `src/components/freight/pages/<page>/`; the few page-only strings the
content model lacks live in `src/content/freight/<page>.ts` (all four locales).

| Route | Sections, top to bottom (tone) | Kit | Page-local components |
| --- | --- | --- | --- |
| `/` home | Day/Night/Motion heroes, seam (truck), who, trade dock, corridors, ocean (ship), sky (plane), contact, journey | FxThemeImage | `src/components/freight/*` scenes (freight-home.tsx); the home does not use the page kit |
| `/about` | hero (brand) with the coast still · the name (paper) · our story (soft) ending on the road with the themed truck · principles ledger (brand) · group structure with divisions and trade lines (paper, `#structure`) · leadership and governance (ink, `#leadership`) · CTA (brand) | FxPageHero, FxFitTitle, FxHeading, FxItems, FxFacts, FxStatement, FxThemeImage (truck), FxCtaBand | about-name, about-story (+ truck-arrival), about-principles, about-structure, about-leadership; copy in content/freight/about.ts |
| `/trade` | hero (brand) with the line index · trade rack (paper, `#lines`) · four business areas ledger (ink, division anchors) · the model road (paper) · Coalliancex Green (green) · CTA (soft) | FxPageHero, FxHeading, FxNote, FxList, FxButton, FxCtaBand, FxTopTruck | hub (LineIndex, DivisionLedger, GreenBand), rack (TradeRack, Upright, Beam), route (RouteDiagram), cargo.ts |
| `/trade/[slug]` (food, medical, electronic-components, larp-historical-goods) | hero (paper) with the cargo on the ground strip · overview (brand; LARP adds the mail weave) · approach (brand) · LARP only: mail showcase (soft, `#in-focus`) · categories manifest (paper, `#categories`) · how goods move + markets (soft) · standards register (paper) · counterparts (ink) · other trade lines rack (paper) · CTA (brand) | FxPageHero, FxHeading, FxItems (columns 4), FxCtaBand, FxTopTruck | line (PalletStage, OverviewBand, ApproachBand, CategoryManifest, StandardsRegister, MarketsRow, StatusLine), mail-showcase, mail-weave, icons, rack, route |
| `/sustainability` (Coalliancex Green) | hero (green band) with the green cargo plate · intro and pillar index (paper) · the model chain (brand) · ecosystem road (soft) · pillars ledger + note (green ink, `#pillars`) · principles with a field photo (paper) · close (green band) | FxPageHero `green`, FxFitTitle, FxHeading, FxNote, FxButton, FxTopTruck | intro, model-chain, ecosystem-route, pillar-ledger, principles (+ remote-photo, Unsplash with local fallback, real colours), closing, hero-plate, shared (stills, pillar glyphs); copy in content/freight/sustainability.ts |
| `/partnerships` | hero (brand) · four partner models as an interchange off the main road (paper, `#models`) with the corridors still · what we bring / what we look for (sea) · process (soft) · route board CTA (brand, `#routes`) | FxPageHero, FxFitTitle, FxStill, FxSteps, FxTopTruck, FxButton, FxArrowLabel | routes-in, exchange, route-board, inquiry.ts |
| `/portfolio` | hero (brand) · investment approach as defined terms under the themed stacker plate (paper) · criteria checklist beside the port still (soft) · sectors register (ink) · holdings register (paper, only when facts.ts lists a holding) · CTA (brand) | FxPageHero, FxFitTitle, FxStill, FxThemeImage + FxThemeImagePreload (stacker), FxCtaBand, FxArrowLabel, longestWordEm | terms, stacker-plate, criteria-list, sector-register (fitted names), holdings-register; labels in content/freight/portfolio.ts |
| `/global-presence` | hero (brand) with the ship on the sea, both in real colours · markets of focus map + register + footnote (paper, `#markets`) · strategic corridors route board (ink, `#corridors`; place names fitted) · office register (only when facts.ts lists an office) · CTA (brand) | FxPageHero, FxHeading, FxNote, FxThemeImage + FxThemeImagePreload (ship), FxCtaBand, longestWordEm | hero-plate, atlas (+ geometry, arrival, truck), route-board, office-register; copy in content/freight/presence.ts |
| `/contact` | hero (paper, `fit="container"`: the title runs across, the truck stands low) with the themed truck on the ground strip · inquiry routes (brand) · inquiry desk with the form (ink, `#inquiry`) | FxPageHero, FxHeading, FxThemeImage + FxThemeImagePreload (truck) | hero-truck, inquiry-routes, inquiry-desk (live InquiryForm re-toned by `.fx-form`); copy in content/freight/contact.ts |
| `/legal`, `/privacy`, `/terms`, `/cookies` | hero (paper; the four share one title size per language via `fitEm`) · document tabs (brand) · numbered text with sticky contents (paper) · next document (brand) | FxPageHero, FxButton, FxRise, Reveal, longestWordEm | legal-document, contents, register (operator facts, cookie table); labels in content/freight/legal.ts |
| unknown path (404) | yard with the giant 404 and the departing themed truck · localized message and three links (brand) | FxThemeImage (truck) | errors/not-found-view, errors/truck. `src/proxy.ts` rewrites every address it does not know (`knownPaths`: the routes and trade lines per locale) to the static `[locale]/page-not-found` page with status 404, so the branded 404 is in the server HTML in the visitor's language at the address they typed. `[locale]/not-found.tsx` (via the `[...rest]` catch-all) stays as the fallback for what the proxy does not see. A new page route must be added to `routes` in `src/lib/routes.ts`, or the proxy answers 404 for it. |
| `/[locale]/opengraph-image` | 1200 x 630 share image (Original theme colours, the only file allowed hex values) | none | `src/app/[locale]/opengraph-image.tsx`; every page names it in its metadata (`src/lib/seo.ts`). The proxy lets `/<locale>/opengraph-image` through untouched (`shareImagePaths`), in both designs. |

The old design's components (`src/components/page`, `sections`, `home`,
`trade`, `green`, `three`, `ui/section-heading`, `ui/eyebrow`,
`ui/card-arrow`, `motion/scroll-text`, `media`, `legal`, `layout/site-*`,
`layout/back-to-top`, `layout/scroll-progress` …) are
used only by Classic (section 10). `ui/interactive-card.tsx` is imported by
nothing at all. Freight still
shares a few live pieces: the inquiry form (`src/components/inquiry`, with
`ui/button` and `ui/icons`), `motion/reveal` (behind the kit's Reveal),
`brand/logo`, `seo/json-ld`, the language-switcher hooks and the trade icons
in the nav, and the providers.

