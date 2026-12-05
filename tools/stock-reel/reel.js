// Coalliancex stock reel: eight free Pixabay clips (clips.json), two per chapter
// (sea, air, land, connected), cut into one seamless 20 s loop for the home hero.
// Each clip gets a slow camera move; clips in a chapter dissolve into each other,
// and every chapter change is a branded transition built from the Coalliancex
// mark: the two chevrons slide in, weave into the X, and the X zooms through to
// reveal the next chapter. The mark is white, so the reel suits every colour theme.
//
// A pure function of time t (window.__seek), rendered frame by frame by
// tools/stock-reel/render.sh. Chapter timing must match the reel's windows in
// src/components/hero-bg/backgrounds.ts.

const W = innerWidth;
const H = innerHeight;
const PORTRAIT = H > W;
const FPS = 30;
const SEG = 2.5;
const TR_CUT = 0.9; // chapter change: the mark transition
const TR_MIX = 0.5; // inside a chapter: a dissolve

const canvas = document.createElement("canvas");
canvas.width = W;
canvas.height = H;
document.body.appendChild(canvas);
const ctx = canvas.getContext("2d");
ctx.imageSmoothingQuality = "high";
const mask = document.createElement("canvas");
mask.width = W;
mask.height = H;
const mctx = mask.getContext("2d");
mctx.imageSmoothingQuality = "high";

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (x) => x * x * (3 - 2 * x);
const outCubic = (x) => 1 - Math.pow(1 - x, 3);
const inCubic = (x) => x * x * x;

let CLIPS = [];
let LOOP = 0;
const trOut = (i) => (i % 2 === 1 ? TR_CUT : TR_MIX); // odd clips close a chapter
const trIn = (i) => trOut((i - 1 + CLIPS.length) % CLIPS.length);

/* ── frames ───────────────────────────────────────────── */
const cache = new Map();
function frame(i, s) {
  const c = CLIPS[i];
  const n = Math.min(c.frames, Math.max(1, Math.round((s + trIn(i)) * FPS) + 1));
  const src = `../frames/${c.id}/${String(n).padStart(4, "0")}.jpg`;
  if (!cache.has(src)) {
    const im = new Image();
    im.src = src;
    cache.set(src, im.decode().then(() => im));
    if (cache.size > 12) cache.delete(cache.keys().next().value);
  }
  return cache.get(src);
}

/* Draws clip i at local time s (−trIn … SEG) with its slow camera move; extra zooms on top. */
async function drawClip(g, i, s, extra = 1, alpha = 1) {
  const im = await frame(i, s);
  const c = CLIPS[i];
  const k = (s + trIn(i)) / (SEG + trIn(i));
  const zoom = (1 + 0.05 * k) * extra;
  const sc = Math.max(W / im.naturalWidth, H / im.naturalHeight) * zoom;
  const dw = im.naturalWidth * sc;
  const dh = im.naturalHeight * sc;
  const fx = PORTRAIT ? c.focusX : 0.5;
  const drift = (i % 2 ? -1 : 1) * 0.012 * (k - 0.5) * dw;
  let x = W / 2 - fx * dw + (fx - 0.5) * 0 + drift;
  x = Math.min(0, Math.max(W - dw, x));
  const y = (H - dh) / 2;
  g.globalAlpha = alpha;
  g.drawImage(im, x, y, dw, dh);
  g.globalAlpha = 1;
}

/* ── the mark ─────────────────────────────────────────── */
// src/components/brand/logo.tsx, on its 40-unit grid: the body ">" and the accent "<",
// with the gaps that weave them; and the same strokes without gaps, for the reveal mask.
const BODY = new Path2D("M7 6 L17.237 13.962 M22.763 18.26 L25 20 L7 34");
const ACCENT = new Path2D("M33 6 L15 20 L17.237 21.74 M22.763 26.038 L33 34");
const BODY_FULL = new Path2D("M7 6 L25 20 L7 34");
const ACCENT_FULL = new Path2D("M33 6 L15 20 L33 34");
// The diamond the two chevrons enclose where they cross: filled in the mask, so zooming
// through the X never opens a window back onto the outgoing clip.
const CORE = new Path2D("M15 20 L20 16.11 L25 20 L20 23.89 Z");
const U = Math.min(W, H) / 28; // the mark is as tall as the screen's short side

function strokeMark(g, path, dx, scale, color, width = 2.6) {
  g.save();
  g.translate(W / 2 + dx, H / 2);
  g.scale(U * scale, U * scale);
  g.translate(-20, -20);
  g.lineWidth = width;
  g.lineJoin = "miter";
  g.miterLimit = 10;
  g.lineCap = "square";
  g.strokeStyle = color;
  g.stroke(path);
  g.restore();
}

function fillCore(g, scale, alpha) {
  if (alpha <= 0) return;
  g.save();
  g.translate(W / 2, H / 2);
  g.scale(U * scale, U * scale);
  g.translate(-20, -20);
  g.fillStyle = `rgba(255,255,255,${alpha})`;
  g.fill(CORE);
  g.restore();
}

/* ── one frame ────────────────────────────────────────── */
async function render(t) {
  const n = CLIPS.length;
  const tt = ((t % LOOP) + LOOP) % LOOP;
  const i = Math.floor(tt / SEG) % n;
  const s = tt - i * SEG;
  const tr = trOut(i);
  const j = (i + 1) % n;
  const q = s > SEG - tr ? (s - (SEG - tr)) / tr : -1;

  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, W, H);

  if (q < 0) {
    await drawClip(ctx, i, s);
  } else if (tr === TR_MIX) {
    // Dissolve: the outgoing clip pushes in a little while the next one fades up.
    await drawClip(ctx, i, s, 1 + 0.04 * q);
    await drawClip(ctx, j, s - SEG, 1.04 - 0.04 * q, smooth(q));
  } else {
    // The mark: chevrons slide in (to 0.45), then the woven X zooms through to the next chapter.
    await drawClip(ctx, i, s, 1 + 0.06 * q);
    if (q < 0.45) {
      const p = outCubic(q / 0.45);
      ctx.fillStyle = `rgba(0,0,0,${0.28 * p})`;
      ctx.fillRect(0, 0, W, H);
      const off = (W / 2 + 26 * U) * (1 - p);
      strokeMark(ctx, BODY, -off, 1, "#ffffff");
      strokeMark(ctx, ACCENT, off, 1, "rgba(255,255,255,0.92)");
    } else {
      const p = inCubic((q - 0.45) / 0.55);
      const scale = 1 + 22 * p;
      ctx.fillStyle = `rgba(0,0,0,${0.28 * (1 - p)})`;
      ctx.fillRect(0, 0, W, H);
      // The next chapter, seen through the X: the mark's shape (both strokes and the diamond
      // between them) is drawn first, then the picture is kept only inside it.
      mctx.globalCompositeOperation = "source-over";
      mctx.clearRect(0, 0, W, H);
      strokeMark(mctx, BODY_FULL, 0, scale, "#fff");
      strokeMark(mctx, ACCENT_FULL, 0, scale, "#fff");
      // The centre fills in just after the mark forms, so the woven X reads first.
      fillCore(mctx, scale, smooth(clamp01((q - 0.47) / 0.1)));
      mctx.globalCompositeOperation = "source-in";
      await drawClip(mctx, j, s - SEG, 1.12 - 0.12 * p);
      // White inside the strokes at first, fading to the picture as the X opens.
      const white = 1 - smooth(clamp01(p / 0.08));
      if (white > 0) {
        mctx.globalCompositeOperation = "source-atop";
        mctx.fillStyle = `rgba(255,255,255,${white})`;
        mctx.fillRect(0, 0, W, H);
      }
      mctx.globalCompositeOperation = "source-over";
      // A fine white rim on the opening edges (strokes a few pixels wider, under the picture), gone by the end.
      const rim = 0.9 * (1 - p);
      if (rim > 0.02) {
        const wide = 2.6 + 10 / (U * scale);
        strokeMark(ctx, BODY_FULL, 0, scale, `rgba(255,255,255,${rim})`, wide);
        strokeMark(ctx, ACCENT_FULL, 0, scale, `rgba(255,255,255,${rim})`, wide);
      }
      ctx.drawImage(mask, 0, 0);
    }
  }

  // A soft shared vignette ties the clips together.
  const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.hypot(W, H) * 0.62);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,0.22)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}

window.__errs = [];
addEventListener("error", (e) => window.__errs.push(String(e.message)));
addEventListener("unhandledrejection", (e) => window.__errs.push(String(e.reason)));
window.__meta = () => ({ duration: LOOP, loop: LOOP });
window.__seek = (t) => render(t);

fetch("./clips.json")
  .then((r) => r.json())
  .then(async (cfg) => {
    CLIPS = cfg.clips.map((c) => ({ ...c, frames: 102 }));
    LOOP = SEG * CLIPS.length;
    await render(Number(new URLSearchParams(location.search).get("t") || 1));
    window.__ready = true;
  })
  .catch((e) => {
    window.__errs.push(String(e));
    window.__ready = true;
  });
