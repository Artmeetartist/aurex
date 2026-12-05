"""Builds src/components/brand/logo-options.tsx: the seven logo options (A to G) from the
logo canvas (claude.ai design canvas, boards Option A to G) as single SVGs, so the site can
switch its logo (theme menu, Logo). Marks are the canvas geometry; wordmarks are outlined
from the real fonts at the canvas settings, so no font has to load. Ink parts are
currentColor, accent parts var(--logo-accent, var(--color-gold)), so every logo follows the
surface it sits on and the colour theme.

    FONT_DIR=/path/to/fonts python3 tools/brand-logos/build.py

FONT_DIR holds the variable fonts from the Google Fonts repository (github.com/google/fonts):
    Archivo-VF.ttf  = ofl/archivo/Archivo[wdth,wght].ttf
    BSS-VF.ttf      = ofl/bigshouldersstencil/BigShouldersStencil[opsz,wght].ttf
    Hanken-VF.ttf   = ofl/hankengrotesk/HankenGrotesk[wght].ttf
"""
import math
import os
import sys

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

FONT_DIR = os.environ.get("FONT_DIR", "/tmp/brand-logo-fonts")
OUT = os.path.join(os.path.dirname(__file__), "..", "..", "src", "components", "brand", "logo-options.tsx")
FS = 100  # font size in SVG units


def font(file, **axes):
    return instancer.instantiateVariableFont(TTFont(os.path.join(FONT_DIR, file)), axes)


def r(v):
    return f"{v:.2f}".rstrip("0").rstrip(".")


def r1(v):
    """Glyph outlines: a tenth of a unit (a thousandth of the font size) is plenty."""
    return f"{v:.1f}".rstrip("0").rstrip(".")


def text(f, s, tracking, x0, baseline):
    """Outlines `s` at font size FS: CSS letter-spacing after every letter but the last."""
    upm = f["head"].unitsPerEm
    k = FS / upm
    gs, cmap, hmtx = f.getGlyphSet(), f.getBestCmap(), f["hmtx"]
    x, parts, bounds = x0, [], [math.inf, math.inf, -math.inf, -math.inf]
    for i, ch in enumerate(s):
        g = cmap[ord(ch)]
        t = (k, 0, 0, -k, x, baseline)
        pen = SVGPathPen(gs, ntos=r1)
        gs[g].draw(TransformPen(pen, t))
        parts.append(pen.getCommands())
        bp = BoundsPen(gs)
        gs[g].draw(TransformPen(bp, t))
        if bp.bounds:
            b = bp.bounds
            bounds = [min(bounds[0], b[0]), min(bounds[1], b[1]), max(bounds[2], b[2]), max(bounds[3], b[3])]
        x += hmtx[g][0] * k + (tracking * FS if i < len(s) - 1 else 0)
    return " ".join(parts), x, bounds


def cap(f):
    return f["OS/2"].sCapHeight / f["head"].unitsPerEm * FS


def clip(poly, a, b, c):
    """Keeps the part of a convex polygon where a*x + b*y + c >= 0 (Sutherland-Hodgman)."""
    out = []
    for i, p in enumerate(poly):
        q = poly[(i + 1) % len(poly)]
        sp, sq = a * p[0] + b * p[1] + c, a * q[0] + b * q[1] + c
        if sp >= 0:
            out.append(p)
        if (sp >= 0) != (sq >= 0):
            t = sp / (sp - sq)
            out.append((p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])))
    return out


def poly_d(pts):
    return "M" + " L".join(f"{r(x)} {r(y)}" for x, y in pts) + "Z"


# Each option: the mark's SVG (its own 48-unit grid), its size and gap in font sizes, the wordmark font and settings.
MARKS = {
    "a": dict(
        box=(0, 0, 48, 48),
        size=132 / 66,
        gap=34 / 66,
        body='<polygon points="3.11,0 44.89,0 24,20.89" fill={ACCENT} /><polygon points="48,3.11 48,44.89 27.11,24" /><polygon points="44.89,48 3.11,48 24,27.11" /><polygon points="0,44.89 0,3.11 20.89,24" />',
    ),
    "d": dict(
        box=(0, 0, 48, 48),
        size=140 / 58,
        gap=34 / 58,
        body='<rect x="2" y="4" width="3" height="42" rx="1.5" /><path fillRule="evenodd" d="M8 8H46L36 22H8Z M18.11 22L13 16.89V13H16.89L22 18.11L27.11 13H31V16.89L25.89 22Z" /><path fillRule="evenodd" fill={ACCENT} d="M8 22H36L46 36H8Z M25.89 22L31 27.11V31H27.11L22 25.89L16.89 31H13V27.11L18.11 22Z" />',
    ),
    "f": dict(
        box=(0, 0, 48, 48),
        size=136 / 76,
        gap=34 / 76,
        body='<path d="M13.55 29.68A12.5 12.5 0 1 1 21.52 30" fill="none" stroke="currentColor" strokeWidth={5.5} /><path d="M34.45 18.32A12.5 12.5 0 1 1 26.48 18" fill="none" stroke={ACCENT} strokeWidth={5.5} />',
    ),
    "g": dict(
        box=(0, 0, 48, 48),
        size=132 / 50,
        gap=34 / 50,
        body='<path d="M4 4H13L24 18.19L35 4H44L28.5 24H19.5Z" /><path fill={ACCENT} d="M17.95 26H30.05L34.31 31.5H25.31L24 29.81L22.69 31.5H13.69ZM12.14 33.5H21.14L17.65 38H8.65Z M26.86 33.5H35.86L39.35 38H30.35ZM7.1 40H16.1L13 44H4Z M31.9 40H40.9L44 44H35Z" />',
    ),
}


def container_mark():
    """Option B: a C stacked from five containers, the accent one lifted. The containers are
    solid, as on the canvas's app icon and 32 px and 16 px sizes: the site draws its logo at those
    sizes (header 30 px, footer 36 px, theme menu 22 px), where the canvas's faint corrugation
    lines would only read as stripes. The large lockup with its ribs is the canvas image on the
    design review page."""
    def box(x, y, accent=False):
        d = f"M{r(x + 1.2)} {r(y)}h19.1a1.2 1.2 0 0 1 1.2 1.2v10.6a1.2 1.2 0 0 1 -1.2 1.2h-19.1a1.2 1.2 0 0 1 -1.2 -1.2v-10.6a1.2 1.2 0 0 1 1.2 -1.2Z"
        return f'<path{" fill={ACCENT}" if accent else ""} d="{d}" />'

    return dict(
        box=(-2.5, -5, 53, 53),
        size=140 / 74,
        gap=34 / 74,
        body="".join([box(0, 0), box(26.5, -5, True), box(0, 17.5), box(0, 35), box(26.5, 35)]),
    )


MARKS["b"] = container_mark()

WORDMARKS = {
    "a": (("Archivo-VF.ttf", dict(wdth=125, wght=800)), "COALLIANCEX", 0.01),
    "b": (("Archivo-VF.ttf", dict(wdth=87, wght=800)), "COALLIANCEX", 0.06),
    "d": (("Archivo-VF.ttf", dict(wdth=100, wght=700)), "COALLIANCEX", 0.12),
    "f": (("Hanken-VF.ttf", dict(wght=600)), "coalliancex", -0.01),
    "g": (("Archivo-VF.ttf", dict(wdth=118, wght=500)), "COALLIANCEX", 0.24),
}

NAMES = {
    "a": "Quadrant",
    "b": "Container C",
    "c": "Rising X",
    "d": "House Flag",
    "e": "Check Digit",
    "f": "Links",
    "g": "Waterline",
}


def symbol_and_wordmark(oid):
    m = MARKS[oid]
    (file, axes), word, tracking = WORDMARKS[oid]
    f = font(file, **axes)
    size = m["size"] * FS
    bx, by, bw, bh = m["box"]
    s = size / bw
    x0 = size + m["gap"] * FS
    # The wordmark is centred on the mark: caps for capitals, the drawn letters for lowercase.
    d, x_end, b = text(f, word, tracking, x0, 0)
    mid = (b[1] + b[3]) / 2 if word.islower() else -cap(f) / 2
    baseline = size / 2 - mid
    d, x_end, b = text(f, word, tracking, x0, baseline)
    g = f'<g transform="translate(0 0) scale({r(s)}) translate({r(-bx)} {r(-by)})">{m["body"]}</g>'
    body = g + f'<path d="{d}" />'
    return (0, min(0, b[1]), max(x_end, b[2]), max(size, b[3]) - min(0, b[1])), body


def rising_x():
    """Option C: the name, with a custom X whose accent arm rises above the letters. The canvas
    separates the arms with a background-coloured stroke; here the gap is cut out of the ink arm."""
    f = font("Archivo-VF.ttf", wdth=112, wght=640)
    d, x, b = text(f, "COALLIANCE", 0.1, 0, 0)
    x += 0.1 * FS  # letter-spacing after the E
    u = 0.924 * FS / 66  # the X's own grid (viewBox -1 -16 52 66 at 0.924em tall, bottom on the baseline)
    pt = lambda px, py: (x + (px + 1) * u, -(50 - py) * u)
    ink = [(0, 0), (9.5, 0), (40, 50), (30.5, 50)]
    acc = [(0, 50), (9.5, 50), (49.76, -16), (40.26, -16)]
    # The accent arm is the band between two parallel lines; cut the ink arm 1.5 units clear of it.
    dx, dy = 40.26 - 0, -16 - 50
    n = math.hypot(dx, dy)
    a, bb = -dy / n, dx / n  # unit normal
    c1 = -(a * 0 + bb * 50)  # line through (0,50)
    width = a * 9.5 + bb * 50 + c1  # signed distance of the other edge
    if width < 0:
        a, bb, c1, width = -a, -bb, -c1, -width
    piece1 = clip(ink, -a, -bb, -(c1 + 1.5))  # a*x+b*y+c1 <= -1.5
    piece2 = clip(ink, a, bb, c1 - width - 1.5)  # a*x+b*y+c1 >= width+1.5
    arms = "".join(f'<path d="{poly_d([pt(*p) for p in poly])}" />' for poly in (piece1, piece2) if poly)
    arms += f'<path fill={{ACCENT}} d="{poly_d([pt(*p) for p in acc])}" />'
    top = pt(0, -16)[1]
    right = pt(49.76, 0)[0]
    return (0, top, right, -top), f'<path d="{d}" />{arms}'


def check_digit():
    """Option E: stencil lettering, the X in the check-digit box (a container number's last digit)."""
    f = font("BSS-VF.ttf", opsz=72, wght=800)
    upm = f["head"].unitsPerEm
    d, x, b = text(f, "COALLIANCE", 0.05, 0, 0)
    x += 0.05 * FS  # letter-spacing after the E
    em = FS
    asc, desc = f["hhea"].ascent / upm, -f["hhea"].descent / upm
    lead = (0.92 - (asc + desc)) / 2
    content_top = -(lead + asc) * em
    content_bottom = content_top + 0.92 * em
    bw = 0.055 * em
    left = x + 0.1 * em
    gx = left + bw + 0.12 * em
    dx_, x_end, bx = text(f, "X", 0, gx, 0)
    adv = f["hmtx"][f.getBestCmap()[ord("X")]][0] / upm * FS + 0.05 * em
    right = gx + adv + 0.08 * em + bw
    top = content_top - 0.04 * em - bw
    bottom = content_bottom + 0.02 * em + bw
    rect = f'<rect x="{r(left + bw / 2)}" y="{r(top + bw / 2)}" width="{r(right - left - bw)}" height="{r(bottom - top - bw)}" rx="{r(0.02 * em)}" fill="none" stroke={{ACCENT}} strokeWidth={{{r(bw)}}} />'
    return (0, top, right, bottom - top), f'<path d="{d} {dx_}" />{rect}'


def build():
    arts = {}
    for oid in "abcdefg":
        if oid == "c":
            box, body = rising_x()
        elif oid == "e":
            box, body = check_digit()
        else:
            box, body = symbol_and_wordmark(oid)
        arts[oid] = (box, body)

    lines = [
        "// Generated by tools/brand-logos/build.py from the logo canvas (options A to G). Do not edit by hand.",
        'import type { CSSProperties } from "react";',
        "",
        "export const LOGO_OPTION_IDS = [" + ", ".join(f'"{o}"' for o in "abcdefg") + "] as const;",
        "export type LogoOptionId = (typeof LOGO_OPTION_IDS)[number];",
        "",
        "/** The option names, as on the logo canvas and the design review page. */",
        "export const LOGO_OPTION_NAMES: Record<LogoOptionId, string> = {",
        *[f'  {o}: "{NAMES[o]}",' for o in "abcdefg"],
        "};",
        "",
        "/** Width over height of each logo, for sizing. */",
        "export const LOGO_ASPECT: Record<LogoOptionId, number> = {",
        *[f"  {o}: {r(arts[o][0][2] / arts[o][0][3])}," for o in "abcdefg"],
        "};",
        "",
        '/** Accent parts: the surface\'s own accent if it sets one (--logo-accent), else the theme accent. */',
        'const ACCENT = "var(--logo-accent, var(--color-gold))";',
        "",
        "/** One logo option as a single SVG: ink in currentColor, accent in the theme accent. */",
        "export function LogoArt({ id, className, style }: { id: LogoOptionId; className?: string; style?: CSSProperties }) {",
        "  switch (id) {",
    ]
    for o in "abcdefg":
        (x, y, w, h), body = arts[o]
        lines += [
            f'    case "{o}":',
            "      return (",
            f'        <svg viewBox="{r(x)} {r(y)} {r(w)} {r(h)}" fill="currentColor" aria-hidden className={{className}} style={{style}}>',
            f"          {body}",
            "        </svg>",
            "      );",
        ]
    lines += ["  }", "}", ""]
    with open(OUT, "w") as fh:
        fh.write("\n".join(lines))
    preview = os.environ.get("PREVIEW")
    if preview:
        # The same SVGs as plain HTML, on light and dark, to check them by eye.
        def html(body):
            return (body.replace("{ACCENT}", '"var(--accent)"').replace("fillRule", "fill-rule").replace("strokeWidth", "stroke-width")
                    .replace("={5.5}", '="5.5"').replace("={", '="').replace("} ", '" ').replace("} />", '" />'))
        rows = []
        for o in "abcdefg":
            (x, y, w, h), body = arts[o]
            svg = f'<svg viewBox="{r(x)} {r(y)} {r(w)} {r(h)}" fill="currentColor" style="height:44px">{html(body)}</svg>'
            rows.append(f'<div class="row"><b>{o.upper()}</b><div class="l">{svg}</div><div class="d">{svg}</div><div class="h">{svg}</div></div>')
        page = ('<!doctype html><meta charset=utf-8><style>body{margin:0;font:14px system-ui;--accent:#8dc63f}.row{display:grid;grid-template-columns:30px 1fr 1fr 1fr;align-items:center}'
                '.row>div{padding:22px 26px}.l{background:#fff;color:#0f2a2a}.d{background:#0f2a2a;color:#fff}.h{background:#eef2f1;color:#051616;--accent:#006666}'
                '.h svg{height:28px!important}</style>' + "".join(rows))
        with open(preview, "w") as fh:
            fh.write(page)
    print("wrote", os.path.relpath(OUT), {o: round(arts[o][0][2] / arts[o][0][3], 2) for o in "abcdefg"})


if __name__ == "__main__":
    sys.exit(build())
