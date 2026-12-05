import "server-only";
import { getContent } from "@/content/repository";
import * as aboutCopy from "@/content/freight/about";
import * as contactCopy from "@/content/freight/contact";
import * as legalCopy from "@/content/freight/legal";
import * as portfolioCopy from "@/content/freight/portfolio";
import * as presenceCopy from "@/content/freight/presence";
import * as sustainabilityCopy from "@/content/freight/sustainability";
import { CONTENT_GROUPS, type ContentGroupId, type ContentRow } from "./groups";

/**
 * Every line of the website's English copy, as editable rows: the site
 * content (src/content/locales/en.ts) and the Freight page copy
 * (src/content/freight/*.ts, keyed freight.<file>.<export>). Addresses, ids
 * and settings are left out, and so are the "accent" lists (the highlighted
 * words of a heading, which must repeat its words: we keep them in step).
 * The same flattening as tools/content-editor, so keys match.
 */

// Keys that hold addresses, ids or settings, not copy.
const SKIP_KEY = /^(id|href|src|image|icon|slug|route|tint|mode|key|email|phone|url|code|lang|htmlLang|locale|ogImage|fallback|alt_src|type|kind|status)$/i;

const FREIGHT: Record<string, Record<string, unknown>> = {
  about: aboutCopy,
  contact: contactCopy,
  legal: legalCopy,
  portfolio: portfolioCopy,
  presence: presenceCopy,
  sustainability: sustainabilityCopy,
};

function flatten(value: unknown, path: string, out: { key: string; text: string }[]) {
  if (typeof value === "string") {
    const last = (path.split(".").pop() ?? "").replace(/\[\d+\]$/, "");
    if (SKIP_KEY.test(last)) return;
    if (/^(\/|https?:|#|mailto:|tel:)/.test(value) || !/[A-Za-z]/.test(value)) return;
    out.push({ key: path, text: value });
  } else if (Array.isArray(value)) value.forEach((v, i) => flatten(v, `${path}[${i}]`, out));
  else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) flatten(v, path ? `${path}.${k}` : k, out);
  }
}

/** "whoWeAre[2].cta" → "Who we are 3", "Button": a readable label per key segment. */
function words(segment: string) {
  return segment
    .replace(/\[(\d+)\]/g, (_, n: string) => ` ${Number(n) + 1}`)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\bcta\b/gi, "button")
    .replace(/[_-]/g, " ")
    .trim()
    .toLowerCase()
    .replace(/^./, (c) => c.toUpperCase());
}

function groupOf(key: string): { g: ContentGroupId; rest: string } | null {
  for (const group of CONTENT_GROUPS) {
    for (const p of [...group.prefixes].sort((a, b) => b.length - a.length)) {
      if (key === p || key.startsWith(`${p}.`) || key.startsWith(`${p}[`)) return { g: group.id, rest: key.slice(p.length).replace(/^\./, "") };
    }
  }
  return null;
}

let cached: Promise<ContentRow[]> | null = null;

/** The rows, in content order (computed once per server instance). */
export function getContentRows(): Promise<ContentRow[]> {
  cached ??= (async () => {
    const flat: { key: string; text: string }[] = [];
    flatten(await getContent("en"), "", flat);
    for (const [file, mod] of Object.entries(FREIGHT)) {
      for (const [name, copy] of Object.entries(mod)) {
        const en = copy && typeof copy === "object" ? (copy as { en?: unknown }).en : undefined;
        if (en) flatten(en, `freight.${file}.${name}`, flat);
      }
    }
    const rows: ContentRow[] = [];
    for (const { key, text } of flat) {
      if (/\.accent(\[\d+\])?$/.test(key)) continue;
      const found = groupOf(key);
      if (!found) continue;
      const parts = found.rest.split(/\.(?![^[]*\])/).filter(Boolean).map(words);
      rows.push({ k: key, g: found.g, l: (parts.length ? parts : ["Text"]).join(" › "), t: text });
    }
    return rows;
  })();
  return cached;
}
