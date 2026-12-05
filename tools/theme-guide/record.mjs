// Records the real Coalliancex site in time with the guide's voice timeline: real clicks in headless Chrome,
// every painted frame (CDP screencast, 2x), the cursor path and the boxes of the things the overlay points at.
//   node record.mjs <guideDir> [--until=SECONDS]
import fs from 'node:fs';
import path from 'node:path';
import { launch, sleep } from './cdp.mjs';

const G = process.argv[2];
const UNTIL = +(process.argv.find((a) => a.startsWith('--until='))?.split('=')[1] || 1e9);
const BASE = 'http://127.0.0.1:3160';
const TL = JSON.parse(fs.readFileSync(path.join(G, 'timeline.json'), 'utf8'));
const clip = (id) => TL.clips.find((c) => c.id === id);
const on = (id) => clip(id).on;
const word = (id, w, n = 0) => { const ws = clip(id).words.filter((x) => x[0].toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(w.toLowerCase())); if (!ws[n]) throw new Error(`no word ${w} in ${id}`); return ws[n][1]; };

// ---- targets: JS expressions evaluated in the page, each returns an element or null ----
const T = {
  themeBtn: `[...document.querySelectorAll('button[title="Theme"]')].find((b) => b.getBoundingClientRect().width > 0)`,
  panel: `document.querySelector('.cx-pop')`,
  group: (g) => `[...document.querySelectorAll('[role=group][aria-labelledby]')].find((x) => document.getElementById(x.getAttribute('aria-labelledby'))?.textContent.trim().toLowerCase() === ${JSON.stringify(g.toLowerCase())})`,
  opt: (g, text) => `(() => { const grp = ${T.group(g)}; return grp && [...grp.querySelectorAll('button,a')].find((b) => b.textContent.replace(/\\s+/g, ' ').trim().includes(${JSON.stringify(text)})); })()`,
  headerLogo: `(() => { const h = document.querySelector('header'); return h && h.querySelector('a[href$="/en"], a[href="/en/"], a[aria-label]'); })()`,
  navLink: (text) => `[...document.querySelectorAll('header a')].find((a) => a.textContent.trim().toLowerCase() === ${JSON.stringify(text.toLowerCase())} && a.getBoundingClientRect().width > 0)`,
  sel: (s) => `document.querySelector(${JSON.stringify(s)})`,
  byText: (tag, text) => `[...document.querySelectorAll(${JSON.stringify(tag)})].find((b) => b.textContent.replace(/\\s+/g, ' ').trim().includes(${JSON.stringify(text)}) && b.getBoundingClientRect().width > 0)`,
};

// ---- cue list (video time, seconds) ----
const cues = [];
const at = (t, fn, note) => cues.push({ t, fn, note });
const C = {
  move: (target, dur = 0.7, dx = 0, dy = 0) => async (p) => p.moveTo(target, dur, dx, dy),
  click: (target, dur = 0.7) => async (p) => { await p.moveTo(target, dur); await p.click(); },
  key: (k) => async (p) => p.key(k),
  scrollPanel: (to, dur = 0.7) => async (p) => p.smoothScroll(T.panel, to, dur),
  scrollPage: (to, dur = 1.0) => async (p) => p.smoothScroll(null, to, dur),
  nav: (url) => async (p) => p.navigate(url),
  mark: (...names) => async (p) => p.mark(names),
};
// Moves start `dur` before the cue so the click lands on the spoken word.
const clickAt = (t, target, dur = 0.65) => at(t - dur, C.click(target, dur));
const moveAt = (t, target, dur = 0.7, dx = 0, dy = 0) => at(t - dur, C.move(target, dur, dx, dy));

at(0.2, C.mark('themeBtn', 'headerLogo'));
// 02 Theme button
moveAt(word('cx-guide-02', 'theme') + 0.6, T.themeBtn, 1.1, -260, 160);
moveAt(word('cx-guide-02', 'square') + 0.05, T.themeBtn, 0.8);
at(word('cx-guide-02', 'square') + 0.1, C.mark('themeBtn'));
clickAt(word('cx-guide-02', 'click') + 0.08, T.themeBtn, 0.35);
at(word('cx-guide-02', 'click') + 0.7, C.mark('panel', 'g:Design', 'g:Colour', 'g:Logo', 'g:Home page', 'g:Hero background'));
moveAt(word('cx-guide-02', 'option') + 0.1, T.panel, 0.9, -40, -80);
// 04 design
moveAt(word('cx-guide-04', 'design') + 0.2, T.group('Design'), 0.7, 0, -20);
moveAt(word('cx-guide-04', 'freight') + 0.05, T.opt('Design', 'Freight'), 0.6);
moveAt(word('cx-guide-04', 'classic') + 0.05, T.opt('Design', 'Classic'), 0.6);
at(word('cx-guide-04', 'classic') + 0.2, C.mark('g:Design', 'o:Design:Freight', 'o:Design:Classic'));
// 05 switch to Classic and back
clickAt(word('cx-guide-05', 'classic') + 0.05, T.opt('Design', 'Classic'), 0.45);
at(word('cx-guide-05', 'same'), C.move(T.sel('h1'), 1.0, 0, 120));
at(word('cx-guide-05', 'design'), C.mark('themeBtn', 'headerLogo'));
clickAt(word('cx-guide-05', 'switching') + 0.2, T.themeBtn, 0.8);
at(word('cx-guide-05', 'switching') + 0.4, C.mark('panel', 'g:Design', 'o:Design:Freight')); // before the click: the page reloads after it
clickAt(word('cx-guide-05', 'freight') + 0.4, T.opt('Design', 'Freight'), 0.55);
// 06 colour
clickAt(on('cxg-06a') + 0.45, T.themeBtn, 0.7);
at(on('cxg-06a') + 1.2, C.mark('panel', 'g:Colour', 'o:Colour:Original', 'o:Colour:Teal', 'o:Colour:Cobalt', 'o:Colour:Navy'));
moveAt(on('cxg-06-original') + 0.05, T.opt('Colour', 'Original'), 0.9);
clickAt(on('cxg-06-teal') + 0.08, T.opt('Colour', 'Teal'), 0.4);
clickAt(on('cxg-06-cobalt') + 0.08, T.opt('Colour', 'Cobalt'), 0.4);
clickAt(on('cxg-06-navy') + 0.3, T.opt('Colour', 'Navy'), 0.4);
// 07 repaint, compare
clickAt(word('cx-guide-07', 'repaints') + 0.1, T.opt('Colour', 'Teal'), 0.5);
moveAt(word('cx-guide-07', 'panel') + 0.2, T.group('Colour'), 0.6, 0, 46);
clickAt(word('cx-guide-07', 'compare') + 0.1, T.opt('Colour', 'Navy'), 0.45);
clickAt(word('cx-guide-07', 'side', 1) + 0.1, T.opt('Colour', 'Cobalt'), 0.45);
// 08 logo
moveAt(word('cx-guide-08', 'logo') + 0.1, T.group('Logo'), 0.8, 0, -40);
at(word('cx-guide-08', 'logo') + 0.2, C.mark('g:Logo', 'headerLogo'));
moveAt(word('cx-guide-08', 'current') + 0.1, T.opt('Logo', 'Current'), 0.6);
clickAt(word('cx-guide-08', 'seven') + 0.05, T.opt('Logo', 'A ·'), 0.4);
clickAt(word('cx-guide-08', 'ideas') + 0.05, T.opt('Logo', 'C ·'), 0.4);
clickAt(word('cx-guide-08', 'from') + 0.1, T.opt('Logo', 'E ·'), 0.4);
clickAt(word('cx-guide-08', 'g') + 0.1, T.opt('Logo', 'G ·'), 0.4);
at(word('cx-guide-08', 'header'), C.mark('headerLogo'));
clickAt(clip('cx-guide-08').off + 0.6, T.opt('Logo', 'Current'), 0.6);
// 09 home page opening
moveAt(on('cxg-09a') + 2.4, T.group('Home page'), 0.9, 0, 10);
at(on('cxg-09a') + 2.5, C.mark('g:Home page', 'o:Home page:Day', 'o:Home page:Night', 'o:Home page:Motion', 'o:Home page:Video'));
clickAt(on('cxg-09-day') + 0.05, T.opt('Home page', 'Day'), 0.45);
clickAt(on('cxg-09-night') + 0.05, T.opt('Home page', 'Night'), 0.45);
clickAt(on('cxg-09-motion') + 0.05, T.opt('Home page', 'Motion'), 0.45);
clickAt(on('cxg-09-video') + 0.3, T.opt('Home page', 'Video'), 0.45);
// 10 hero background films
at(on('cxg-10a') + 0.2, C.scrollPanel(10000, 0.8));
at(on('cxg-10a') + 1.2, C.mark('g:Hero background', 'o:Hero background:3D film', 'o:Hero background:First film', 'o:Hero background:Stock reel',
  'o:Hero background:Ship at sea', 'o:Hero background:Container ship', 'o:Hero background:Harbour at dusk', 'o:Hero background:Cranes at dawn'));
moveAt(on('cxg-10a') + 2.3, T.opt('Hero background', '3D film'), 0.9);
clickAt(on('cxg-10-film') + 0.3, T.opt('Hero background', '3D film'), 0.3);
clickAt(on('cxg-10-first') + 0.15, T.opt('Hero background', 'First film'), 0.45);
clickAt(on('cxg-10-reel') + 0.3, T.opt('Hero background', 'Stock reel'), 0.45);
// 11 photos
clickAt(on('cxg-11-sea') + 0.1, T.opt('Hero background', 'Ship at sea'), 0.6);
clickAt(on('cxg-11-deck') + 0.25, T.opt('Hero background', 'Container ship'), 0.45);
clickAt(on('cxg-11-harbour') + 0.25, T.opt('Hero background', 'Harbour at dusk'), 0.45);
clickAt(on('cxg-11-cranes') + 0.3, T.opt('Hero background', 'Cranes at dawn'), 0.45);
// 12 every page
at(clip('cxg-11-cranes').off + 0.5, C.key('Escape'));
clickAt(word('cx-guide-12', 'follow') + 0.2, T.navLink('About'), 0.9);
at(word('cx-guide-12', 'every') + 0.2, C.scrollPage(520, 1.6));
// 13 review page
at(word('cx-guide-13', 'open') + 0.1, C.nav(BASE + '/en/review'));
at(word('cx-guide-13', 'page') + 0.2, C.mark('h1'));
at(word('cx-guide-13', 'pick') - 0.6, C.scrollPage('#logo', 1.0));
clickAt(word('cx-guide-13', 'group') + 0.15, T.byText('#logo [role=radiogroup] *', 'B · Container C'), 0.6);
at(word('cx-guide-13', 'add') - 0.75, C.scrollPage('#picks', 0.8));
moveAt(word('cx-guide-13', 'note') + 0.45, T.sel('#review-notes'), 0.55);
at(word('cx-guide-13', 'note') + 0.35, C.mark('#review-notes', 'copyBtn'));
moveAt(word('cx-guide-13', 'send') + 0.3, T.byText('a', 'Email my picks'), 0.55);
cues.sort((a, b) => a.t - b.t);

// ---- browser ----
const p = await launch({ w: 1600, h: 900, dpr: 2 });
for (const [name, value] of Object.entries({ cx_design: 'freight', cx_palette: 'original', cx_fx_hero: 'day', cx_hero_bg: 'film', cx_logo: 'current' }))
  await p.send('Network.setCookie', { name, value, url: BASE, path: '/' });
await p.send('Page.navigate', { url: BASE + '/en' });
await sleep(4000);
await p.evaluate('window.scrollTo(0, 0)');

const FR = path.join(G, 'frames'); fs.rmSync(FR, { recursive: true, force: true }); fs.mkdirSync(FR, { recursive: true });
const frames = []; const events = { cursor: [], clicks: [], marks: [], log: [] };
let t0 = 0; let n = 0; let pre = '';
p.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
  p.send('Page.screencastFrameAck', { sessionId });
  // Frames painted before the start become the opening frame (t = 0).
  if (!t0) { pre = data; return; }
  if (pre !== null) { fs.writeFileSync(path.join(FR, '00000.jpg'), Buffer.from(pre, 'base64')); frames.push(['00000.jpg', 0, 0]); n = 1; pre = null; }
  const t = metadata.timestamp - t0; const f = `${String(n++).padStart(5, '0')}.jpg`;
  frames.push([f, +t.toFixed(4), metadata.scrollOffsetY ?? 0]);
  fs.writeFile(path.join(FR, f), Buffer.from(data, 'base64'), () => {});
});
const now = () => Date.now() / 1000 - t0;
let mx = 1150, my = 640;
const rectOf = async (expr) => p.evaluate(`(async () => { for (let i = 0; i < 40; i++) { const el = ${expr}; if (el) { const b = el.getBoundingClientRect(); if (b.width) return [b.x, b.y, b.width, b.height].map((v) => Math.round(v * 10) / 10); } await new Promise((r) => setTimeout(r, 75)); } return null; })()`);
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
p.moveTo = async (expr, dur, dx = 0, dy = 0) => {
  const r = await rectOf(expr); if (!r) { events.log.push([now(), 'missing', expr.slice(0, 120)]); return; }
  const tx = r[0] + r[2] / 2 + dx, ty = r[1] + r[3] / 2 + dy; const sx = mx, sy = my; const s = now();
  const bend = Math.min(60, Math.hypot(tx - sx, ty - sy) * 0.12);
  for (;;) {
    const k = Math.min(1, (now() - s) / Math.max(0.05, dur)); const e = ease(k);
    // a slight arc, like a hand
    const nx = -(ty - sy), ny = tx - sx, len = Math.hypot(nx, ny) || 1, arc = Math.sin(Math.PI * e) * bend;
    mx = sx + (tx - sx) * e + (nx / len) * arc; my = sy + (ty - sy) * e + (ny / len) * arc;
    events.cursor.push([+now().toFixed(4), +mx.toFixed(1), +my.toFixed(1)]);
    await p.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: mx, y: my });
    if (k >= 1) break; await sleep(14);
  }
};
p.click = async () => {
  events.clicks.push([+now().toFixed(4), mx, my]);
  await p.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: mx, y: my, button: 'left', clickCount: 1 });
  await sleep(60);
  // The release may reload the page (a design switch): don't wait on its answer.
  await p.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: mx, y: my, button: 'left', clickCount: 1 }, 250);
};
p.key = async (k) => { await p.send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code: k, windowsVirtualKeyCode: 27 }); await p.send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code: k, windowsVirtualKeyCode: 27 }); };
p.smoothScroll = async (scroller, to, dur) => p.evaluate(`(async () => {
  const el = ${scroller ? scroller : 'null'};
  const cur = () => (el ? el.scrollTop : window.scrollY);
  const max = el ? el.scrollHeight - el.clientHeight : document.documentElement.scrollHeight - innerHeight;
  let target = ${JSON.stringify(to)};
  if (typeof target === 'string') { const t = document.querySelector(target); target = t ? t.getBoundingClientRect().top + scrollY - 72 : cur(); }
  target = Math.max(0, Math.min(max, target));
  const from = cur(), t0 = performance.now(), d = ${dur} * 1000;
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  await new Promise((done) => { const step = () => { const k = Math.min(1, (performance.now() - t0) / d); const y = from + (target - from) * ease(k);
    if (el) el.scrollTop = y; else { (window.lenis?.scrollTo ? window.lenis.scrollTo(y, { immediate: true }) : window.scrollTo(0, y)); }
    k < 1 ? requestAnimationFrame(step) : done(); }; step(); });
})()`);
p.navigate = async (url) => { await p.send('Page.navigate', { url }); };
p.mark = async (names) => {
  for (const nm of names) {
    let expr;
    if (nm === 'themeBtn') expr = T.themeBtn; else if (nm === 'panel') expr = T.panel; else if (nm === 'headerLogo') expr = T.headerLogo;
    else if (nm === 'copyBtn') expr = T.byText('a', 'Email my picks');
    else if (nm.startsWith('g:')) expr = T.group(nm.slice(2)); else if (nm.startsWith('o:')) { const [, g, o] = nm.split(':'); expr = T.opt(g, o); }
    else expr = T.sel(nm);
    events.marks.push([+now().toFixed(3), nm, await rectOf(expr)]);
  }
};

await p.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: 3200, maxHeight: 1800, everyNthFrame: 1 });
await sleep(300);
t0 = Date.now() / 1000;
for (const c of cues) {
  if (c.t > UNTIL) break;
  const wait = c.t - now(); if (wait > 0) await sleep(wait * 1000); else if (wait < -0.15) events.log.push([now(), 'late', +(-wait).toFixed(2), c.note || '']);
  try { await c.fn(p); } catch (e) { events.log.push([now(), 'error', String(e).slice(0, 200)]); }
  console.log(`cue ${c.t.toFixed(2)} done at ${now().toFixed(2)} frames ${n}`);
}
const end = Math.min(UNTIL, TL.end); if (end > now()) await sleep((end - now()) * 1000);
await p.send('Page.stopScreencast'); await sleep(500);
fs.writeFileSync(path.join(G, 'frames.json'), JSON.stringify(frames));
fs.writeFileSync(path.join(G, 'events.json'), JSON.stringify(events));
console.log(`frames ${frames.length} over ${now().toFixed(1)} s = ${(frames.length / now()).toFixed(1)} fps; marks ${events.marks.length}; log`, JSON.stringify(events.log));
p.kill(); process.exit(0);
