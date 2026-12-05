"use client";

import { useEffect, useState } from "react";
import { LIVE_PREVIEW_STORE } from "@/lib/content-review/groups";

/**
 * Content preview: shows proposed text changes on the real pages, for the
 * client reviewing the copy. Two sources:
 *
 *   Live    The website text editor (/[locale]/review/content, src/components/
 *           content-review) opens pages with `#cx-preview=live`. The edits are
 *           read from this browser's localStorage, where the editor keeps them,
 *           and redrawn whenever they change (the storage event), so the page
 *           follows along as the client types in the editor's tab.
 *   Link    `#cx-preview=<payload>`: the edited lines inside the link itself as
 *           [was, now] pairs, compressed (the earlier claude.ai editor,
 *           tools/content-editor).
 *
 * The choice is kept in this tab only (sessionStorage) and taken out of the
 * address bar, so the preview follows the visitor from page to page until
 * they end it. Nothing is sent anywhere and no one else sees it.
 *
 * Text is matched by its words (spaces ignored, since headlines are split into
 * lines and words) and swapped inside the existing text nodes, so React keeps
 * owning the elements; if it re-renders one, the swap is made again. A line
 * that appears only as part of a longer text is not matched. Every swap is
 * recorded, so a new set of edits starts from the page's own text.
 *
 * Dormant for everyone else: it reads the hash and sessionStorage once and
 * renders nothing.
 */
const KEY = "cx-content-preview";
const MARK = "cx-preview=";
const LIVE = "live";

type Pair = [was: string, now: string];
const squash = (s: string) => s.replace(/\s+/g, "");

function bytes(b64: string) {
  const s = atob(b64.replace(/-/g, "+").replace(/_/g, "/"));
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}

function validPairs(data: unknown): Pair[] | null {
  const e = (data as { e?: unknown } | null)?.e;
  if (!Array.isArray(e)) return null;
  return e.filter((p): p is Pair => Array.isArray(p) && typeof p[0] === "string" && typeof p[1] === "string" && p[0] !== p[1]);
}

async function decode(raw: string): Promise<Pair[] | null> {
  try {
    const body = bytes(raw.slice(2));
    const json =
      raw.startsWith("z.") && "DecompressionStream" in window
        ? await new Response(new Blob([body]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text()
        : new TextDecoder().decode(body);
    return validPairs(JSON.parse(json));
  } catch {
    return null;
  }
}

function livePairs(): Pair[] {
  try {
    return validPairs(JSON.parse(localStorage.getItem(LIVE_PREVIEW_STORE) ?? "null")) ?? [];
  } catch {
    return [];
  }
}

const fuzzy = (squashed: string) =>
  new RegExp(squashed.split("").map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\s*"));

/** What a swap changed, to put it back: text nodes and attributes, with the value set. */
type Swap = { texts: [node: Text, was: string, set: string][]; attrs: [name: string, was: string, set: string][] };
type Page = { map: Map<string, string>; nows: Set<string>; swaps: Map<Element, Swap>; title: { orig: string; set: string } };

function swapOf(page: Page, el: Element) {
  let s = page.swaps.get(el);
  if (!s) page.swaps.set(el, (s = { texts: [], attrs: [] }));
  return s;
}

/** Puts back every swap, so the page shows its own text again. */
function restore(page: Page) {
  for (const [el, { texts, attrs }] of page.swaps) {
    for (const [node, was, set] of texts) if (node.nodeValue === set) node.nodeValue = was;
    for (const [name, was, set] of attrs) if (el.getAttribute(name) === set) el.setAttribute(name, was);
    el.removeAttribute("data-cx-edit");
  }
  page.swaps.clear();
  if (page.title.set && document.title === page.title.set) document.title = page.title.orig;
  page.title.set = "";
}

/** Swaps every matched line on the page; returns how many elements show an edit. */
function apply(page: Page) {
  const { map, nows } = page;
  let shown = 0;
  for (const el of document.body.querySelectorAll<HTMLElement>("body *")) {
    if (el.closest("[data-cx-preview-ui], script, style, svg, noscript, textarea")) continue;
    const text = el.textContent ?? "";
    if (text.length > 4000) continue;
    const key = squash(text);
    if (!key) continue;
    if (el.hasAttribute("data-cx-edit") && nows.has(key)) {
      shown++;
      continue;
    }
    const now = map.get(key);
    if (now === undefined) {
      // Attributes the copy also lives in.
      for (const attr of ["placeholder", "aria-label", "title"]) {
        const v = el.getAttribute(attr);
        const swap = v ? map.get(squash(v)) : undefined;
        if (v && swap !== undefined) {
          swapOf(page, el).attrs.push([attr, v, swap]);
          el.setAttribute(attr, swap);
        }
      }
      continue;
    }
    // The deepest element that holds the whole line.
    if ([...el.children].some((c) => squash(c.textContent ?? "") === key)) continue;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) nodes.push(n as Text);
    const first = nodes.find((n) => n.nodeValue?.trim());
    if (!first) continue;
    const record = swapOf(page, el);
    for (const n of nodes) {
      const was = n.nodeValue ?? "";
      const set = n === first ? now : was.trim() ? "" : was;
      if (set === was) continue;
      record.texts.push([n, was, set]);
      n.nodeValue = set;
    }
    el.setAttribute("data-cx-edit", "");
    shown++;
  }
  // The browser tab's title: page titles only (12 letters or more, so a menu word such as "About"
  // never rewrites part of a title), once per title the site sets, so an edit never repeats.
  if (document.title !== page.title.set) {
    page.title.orig = document.title;
    let t = document.title;
    for (const [was, now] of map) if (was.length >= 12 && squash(t).includes(was)) t = t.replace(fuzzy(was), now);
    page.title.set = t;
    if (t !== document.title) document.title = t;
  }
  return shown;
}

const onEditorPage = () => /\/review\/content\/?$/.test(location.pathname);

export function ContentPreview() {
  const [state, setState] = useState<{ total: number; shown: number; marks: boolean; live: boolean } | null>(null);

  useEffect(() => {
    let stop = () => {};
    let cancelled = false;
    (async () => {
      let raw: string | null = null;
      try {
        const i = location.hash.indexOf(MARK);
        if (i > -1) {
          raw = decodeURIComponent(location.hash.slice(i + MARK.length));
          sessionStorage.setItem(KEY, raw);
          history.replaceState(history.state, "", location.pathname + location.search);
        } else raw = sessionStorage.getItem(KEY);
      } catch {
        return;
      }
      // The editor itself never shows a preview: its boxes hold the text being edited.
      if (!raw || onEditorPage()) return;
      const live = raw === LIVE;
      const first = live ? livePairs() : await decode(raw);
      if (!first || cancelled) return;

      const page: Page = { map: new Map(), nows: new Set(), swaps: new Map(), title: { orig: "", set: "" } };
      let total = 0;
      const load = (pairs: Pair[]) => {
        page.map = new Map(pairs.map(([was, now]) => [squash(was), now]));
        page.nows = new Set(pairs.map(([, now]) => squash(now)));
        total = pairs.length;
      };
      load(first);
      document.documentElement.classList.add("cx-preview-marks");
      let timer = 0;
      const run = () => {
        const shown = apply(page);
        setState((s) => ({ total, shown, marks: s?.marks ?? true, live }));
      };
      const observer = new MutationObserver(() => {
        clearTimeout(timer);
        timer = window.setTimeout(run, 120);
      });
      observer.observe(document.body, { childList: true, subtree: true, characterData: true });
      observer.observe(document.head, { childList: true, subtree: true, characterData: true });
      run();

      // Live: the editor changed the edits in another tab. Start again from the page's own text.
      // The storage event says so at once; a light check each second covers browsers and
      // embedded views that do not pass it between tabs.
      let seen = live ? localStorage.getItem(LIVE_PREVIEW_STORE) : null;
      const refresh = () => {
        const raw = localStorage.getItem(LIVE_PREVIEW_STORE);
        if (raw === seen) return;
        seen = raw;
        observer.disconnect();
        restore(page);
        load(livePairs());
        run();
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
        observer.observe(document.head, { childList: true, subtree: true, characterData: true });
      };
      const onStorage = (e: StorageEvent) => {
        if (e.key === LIVE_PREVIEW_STORE || e.key === null) refresh();
      };
      const poll = live ? window.setInterval(refresh, 1000) : 0;
      if (live) window.addEventListener("storage", onStorage);
      // Unmounting puts the page's own text back, so a fresh start (React may run this twice)
      // knows every swap it has to undo.
      stop = () => {
        observer.disconnect();
        clearTimeout(timer);
        clearInterval(poll);
        window.removeEventListener("storage", onStorage);
        restore(page);
      };
    })();
    // A preview link opened on a page that is already open: take it in and start afresh.
    const onHash = () => {
      if (!location.hash.includes(MARK)) return;
      try {
        sessionStorage.setItem(KEY, decodeURIComponent(location.hash.slice(location.hash.indexOf(MARK) + MARK.length)));
      } catch {
        return;
      }
      history.replaceState(history.state, "", location.pathname + location.search);
      location.reload();
    };
    window.addEventListener("hashchange", onHash);
    return () => {
      cancelled = true;
      stop();
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  if (!state) return null;

  const toggle = () => {
    document.documentElement.classList.toggle("cx-preview-marks", !state.marks);
    setState({ ...state, marks: !state.marks });
  };
  const end = () => {
    try {
      sessionStorage.removeItem(KEY);
    } catch {}
    location.reload();
  };

  return (
    <div
      data-cx-preview-ui
      role="status"
      className="fixed bottom-4 left-1/2 z-[100] flex w-[min(40rem,calc(100vw-2rem))] -translate-x-1/2 flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl bg-[#0f2a2a] px-5 py-3.5 text-[0.875rem] leading-snug text-[#eef2f1] shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)]"
    >
      <p className="m-0 min-w-0 flex-1 basis-60">
        {state.live && !state.total ? (
          <>
            <strong className="font-semibold">Live preview.</strong> No text changed yet: edit it in the website text tab and it shows here as you type.
          </>
        ) : (
          <>
            <strong className="font-semibold">{state.live ? "Live preview of your text changes." : "Preview of your text changes."}</strong> {state.shown} on this
            page, {state.total} in all.{state.live ? " It follows your edits as you type." : ""} Only you see this; the live site is unchanged.
          </>
        )}
      </p>
      <div className="flex gap-2">
        <button type="button" onClick={toggle} className="h-10 rounded-lg px-3 font-semibold ring-1 ring-white/25 transition-colors hover:bg-white/10">
          {state.marks ? "Hide highlights" : "Show highlights"}
        </button>
        <button type="button" onClick={end} className="h-10 rounded-lg bg-[#8dc63f] px-3 font-semibold text-[#0f2a2a] transition-colors hover:bg-[#a3d45a]">
          End preview
        </button>
      </div>
    </div>
  );
}
