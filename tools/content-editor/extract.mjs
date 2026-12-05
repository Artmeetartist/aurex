// Flattens the site's English copy into content.json for the content editor page
// (src/content/locales/en.ts and the Freight page copy in src/content/freight/*.ts).
//   node tools/content-editor/extract.mjs > /path/content.json
import { createJiti } from "jiti";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const jiti = createJiti(import.meta.url, { alias: { "@": path.join(root, "src") } });

const en = (await jiti.import(path.join(root, "src/content/locales/en.ts"))).en ?? (await jiti.import(path.join(root, "src/content/locales/en.ts"))).default;
const freight = {};
for (const f of ["about", "contact", "legal", "portfolio", "presence", "sustainability"]) {
  const mod = await jiti.import(path.join(root, `src/content/freight/${f}.ts`));
  for (const [k, v] of Object.entries(mod)) if (v && typeof v === "object" && v.en) freight[`freight.${f}.${k}`] = v.en;
}

// Keys that hold addresses, ids or settings, not copy.
const SKIP_KEY = /^(id|href|src|image|icon|slug|route|tint|mode|key|email|phone|url|code|lang|htmlLang|locale|ogImage|fallback|alt_src|type|kind|status)$/i;
const out = [];
const walk = (v, p) => {
  if (typeof v === "string") {
    const last = p.split(".").pop().replace(/\[\d+\]$/, "");
    if (SKIP_KEY.test(last)) return;
    if (/^(\/|https?:|#|mailto:|tel:)/.test(v) || !/[A-Za-z]/.test(v)) return;
    out.push({ key: p, text: v });
  } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${p}[${i}]`));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, p ? `${p}.${k}` : k);
};
walk(en, "");
walk(freight, "");
process.stdout.write(JSON.stringify(out, null, 1));
