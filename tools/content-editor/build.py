"""Builds the content editor page (a claude.ai artifact) from the site's English copy.

    node tools/content-editor/extract.mjs > content.json
    python3 tools/content-editor/build.py content.json out.html

Groups the copy by page, gives every line a readable label, leaves out the
"accent" lists (the highlighted words, which must repeat words of their heading)
and injects it all into editor.html."""
import json, re, sys, os

GROUPS = [
    ("home", "Home page", ["home"]),
    ("about", "About", ["about", "leadership", "divisions", "freight.about"]),
    ("trade", "Trade overview", ["tradeHub", "tradePage", "sectors"]),
    ("trade-food", "Trade line: Food", ["trades.food"]),
    ("trade-medical", "Trade line: Medical", ["trades.medical"]),
    ("trade-electronics", "Trade line: Electronic components", ["trades.electronics"]),
    ("trade-larp", "Trade line: LARP & historical goods", ["trades.larp"]),
    ("sustainability", "Sustainability", ["sustainability", "greenPillars", "freight.sustainability"]),
    ("portfolio", "Portfolio", ["portfolio", "freight.portfolio"]),
    ("presence", "Global presence", ["presence", "markets", "freight.presence"]),
    ("partnerships", "Partnerships", ["partnerships", "partnerModels"]),
    ("contact", "Contact and enquiry form", ["contact", "inquiry", "freight.contact"]),
    ("site", "Menu, footer and shared words", ["nav", "footer", "common", "notFound"]),
    ("seo", "Page titles and descriptions for Google", ["meta"]),
    ("legal", "Legal pages", ["legal", "privacy", "terms", "cookies", "freight.legal"]),
]


def words(seg):
    seg = re.sub(r"\[(\d+)\]", lambda m: f" {int(m.group(1)) + 1}", seg)
    seg = re.sub(r"([a-z])([A-Z])", r"\1 \2", seg)
    seg = re.sub(r"\bcta\b", "button", seg, flags=re.I)
    return seg.replace("_", " ").replace("-", " ").strip().capitalize()


def main(src, out):
    items = json.load(open(src))
    rows, unknown = [], set()
    for it in items:
        k = it["key"]
        if re.search(r"\.accent(\[\d+\])?$", k):
            continue
        g, rest = None, None
        for gid, _, prefixes in GROUPS:
            for p in sorted(prefixes, key=len, reverse=True):
                if k == p or k.startswith(p + ".") or k.startswith(p + "["):
                    g, rest = gid, k[len(p):].lstrip(".")
                    break
            if g:
                break
        if not g:
            unknown.add(k.split(".")[0])
            continue
        parts = [words(s) for s in re.split(r"\.(?![^\[]*\])", rest) if s] or ["Text"]
        rows.append({"k": k, "g": g, "l": " › ".join(parts), "t": it["text"]})
    if unknown:
        print("ungrouped:", sorted(unknown), file=sys.stderr)
    data = {"groups": [{"id": g, "title": t} for g, t, _ in GROUPS], "rows": rows}
    blob = json.dumps(data, ensure_ascii=False).replace("<", "\\u003c")
    tpl = open(os.path.join(os.path.dirname(__file__), "editor.html")).read()
    open(out, "w").write(tpl.replace("/*DATA*/{}", blob))
    print(len(rows), "lines,", len(GROUPS), "groups ->", out)


if __name__ == "__main__":
    main(*sys.argv[1:3])
