// Coalliancex Classic hero film: four aerial photographs (sea, air, land, connected) shot like a
// drone. Each photo has a depth map (Depth Anything V2 Small, made locally), so the camera can
// move through it with real parallax: ships glide over the water, the jet flies over the coast,
// the camera flies up the freight corridor. Chapters change with a zoom through cloud.
//
// Everything is a pure function of time t, so tools/classic-hero-film/render.sh can seek any
// frame (window.__seek). The film is periodic: frame LOOP equals frame 0, so it loops seamlessly.
// Chapter timing must match WINDOWS in src/components/home/hero.tsx.

const W = innerWidth;
const H = innerHeight;
const PORTRAIT = H > W;

export const LOOP = 12; // seconds
const SEG = 3; // one chapter every 3 s
const TR = 0.9; // transition length, at the end of each chapter

const deg = (d) => (d * Math.PI) / 180;

/*
 * Camera tracks per chapter, linear over the chapter's visible span (s from -TR to SEG):
 * zoom, pan (uv offset), cam (parallax direction; nearer pixels move more), roll (radians).
 * strength = parallax size, focus = depth that stays still.
 */
const CHAPTERS = [
  {
    id: "sea",
    land: { src: "sea", zoom: [1.15, 1.28], pan: [[-0.015, 0.005], [0.015, -0.01]], cam: [[-1, 0.4], [1, -0.4]], roll: [deg(-0.8), deg(0.4)], strength: 0.04, focus: 0.45 },
    port: { src: "sea", zoom: [1.06, 1.16], pan: [[0.0, 0.0], [0.03, -0.01]], cam: [[-1, 0.3], [1, -0.3]], roll: [deg(-0.6), deg(0.4)], strength: 0.04, focus: 0.45 },
  },
  {
    id: "air",
    land: { src: "air", zoom: [1.15, 1.24], pan: [[0.01, 0.0], [-0.01, 0.006]], cam: [[1, 0.25], [-1, -0.25]], roll: [deg(0.7), deg(-0.9)], strength: 0.045, focus: 0.4 },
    port: { src: "air", zoom: [1.06, 1.14], pan: [[-0.15, 0.0], [-0.2, 0.01]], cam: [[1, 0.25], [-1, -0.25]], roll: [deg(0.7), deg(-0.9)], strength: 0.05, focus: 0.4 },
  },
  {
    id: "land",
    land: { src: "land", zoom: [1.15, 1.42], pan: [[0.01, 0.025], [0.02, -0.03]], cam: [[0, -1], [0, 1]], roll: [0, 0], strength: 0.035, focus: 0.5 },
    port: { src: "land", zoom: [1.06, 1.3], pan: [[0.06, 0.02], [0.07, -0.025]], cam: [[0, -1], [0, 1]], roll: [0, 0], strength: 0.035, focus: 0.5 },
  },
  {
    id: "connected",
    land: { src: "connected", zoom: [1.3, 1.16], pan: [[0.02, -0.012], [0.0, 0.0]], cam: [[-0.6, 0.6], [0.6, -0.6]], roll: [deg(0.5), deg(-0.3)], strength: 0.045, focus: 0.45 },
    port: { src: "connected", zoom: [1.18, 1.06], pan: [[0.1, -0.01], [0.08, 0.0]], cam: [[-0.6, 0.6], [0.6, -0.6]], roll: [deg(0.5), deg(-0.3)], strength: 0.045, focus: 0.45 },
  },
];

/* Per transition (out of chapter i): how much cloud we fly through. */
const CLOUD = [1.0, 0.95, 0.45, 0.85];

/* ── WebGL ─────────────────────────────────────────────── */
const canvas = document.createElement("canvas");
canvas.width = W;
canvas.height = H;
document.body.appendChild(canvas);
const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true, antialias: false, premultipliedAlpha: false });

const VS = `attribute vec2 p; varying vec2 uv;
void main(){ uv = p * .5 + .5; uv.y = 1. - uv.y; gl_Position = vec4(p, 0., 1.); }`;

const FS = `precision highp float; varying vec2 uv;
uniform sampler2D imgA, depA, imgB, depB;
uniform float zoomA, zoomB, strA, strB, focA, focB, rollA, rollB, blurA, blurB, mixB, cloud, cloudT, seed, aspect;
uniform vec2 panA, panB, camA, camB, coverA, coverB;

vec2 frame(vec2 q, float zoom, float roll, vec2 pan, float k) {
  vec2 d = (q - .5) * vec2(aspect, 1.);
  float c = cos(roll), s = sin(roll);
  d = mat2(c, s, -s, c) * d;
  d /= vec2(aspect, 1.);
  return d / (zoom * (1. + k)) + .5 + pan;
}

// Parallax occlusion: march from the nearest depth to the farthest and take the first surface that
// lands on this pixel, so a near object (the jet) covers what is behind it and the background
// stretches where it is uncovered, instead of the near object's edge being drawn twice.
vec2 march(sampler2D dep, vec2 c, vec2 cam, float foc, float str) {
  float prev = 1.;
  for (int i = 0; i <= 40; i++) {
    float h = 1. - float(i) / 40.;
    vec2 p = c - cam * (h - foc) * str;
    if (texture2D(dep, p).r >= h) {
      float lo = h, hi = prev;
      for (int j = 0; j < 6; j++) {
        float m = (lo + hi) * .5;
        if (texture2D(dep, c - cam * (m - foc) * str).r >= m) lo = m; else hi = m;
      }
      return c - cam * (lo - foc) * str;
    }
    prev = h;
  }
  return c + cam * foc * str;
}

vec3 layer(sampler2D img, sampler2D dep, float zoom, float roll, vec2 pan, vec2 cam, float str, float foc, vec2 cover, float blur) {
  if (blur < .04) {
    vec2 c = (frame(uv, zoom, roll, pan, blur * .5) - .5) * cover + .5;
    return texture2D(img, clamp(march(dep, c, cam, foc, str), .0005, .9995)).rgb;
  }
  // deeper in a transition the zoom blur hides edges: a cheaper lookup per blur tap
  vec3 acc = vec3(0.); float ws = 0.;
  for (int i = 0; i < 14; i++) {
    float k = float(i) / 13.;
    vec2 u = frame(uv, zoom, roll, pan, blur * k);   // radial zoom blur: taps at growing zoom
    vec2 c = (u - .5) * cover + .5;
    float d = texture2D(dep, c).r;
    vec2 off = cam * (d - foc) * str;                 // nearer pixels move more than far ones
    float d2 = texture2D(dep, c - off).r; off = cam * (d2 - foc) * str;
    float d3 = texture2D(dep, c - off).r; off = cam * (d3 - foc) * str;
    float w = 1. - k * .6;
    acc += texture2D(img, clamp(c - off, .0005, .9995)).rgb * w; ws += w;
  }
  return acc / ws;
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0., a = .5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 7; i++) { v += a * noise(p); p = m * p; a *= .5; }
  return v;
}
// One sheet of cloud flying towards the camera: it grows from the centre as t runs.
vec4 sheet(vec2 q, float t, float s, float scale) {
  vec2 d = (q - .5) * vec2(aspect, 1.);
  float grow = mix(.55, 2.4, t);                      // passing through: the sheet expands
  vec2 p = d / grow * scale + vec2(s, s * 1.7);
  vec2 w = vec2(fbm(p + 3.1), fbm(p + 7.7));          // domain warp: billows, not blobs
  float n = fbm(p + 1.6 * w);
  float dens = smoothstep(.42, .78, n);
  float lit = smoothstep(.35, .95, fbm(p * 1.3 + w + vec2(.0, -.35)));
  vec3 col = mix(vec3(.74, .80, .86), vec3(.985, .99, 1.), lit);
  return vec4(col, dens);
}

void main(){
  vec3 a = layer(imgA, depA, zoomA, rollA, panA, camA, strA, focA, coverA, blurA);
  vec3 col = a;
  if (mixB > .0005) {
    vec3 b = layer(imgB, depB, zoomB, rollB, panB, camB, strB, focB, coverB, blurB);
    col = mix(a, b, mixB);
  }
  if (cloud > .001) {
    // two sheets at different depths, the nearer one later and larger
    vec4 c1 = sheet(uv, clamp(cloudT * 1.15, 0., 1.), seed, 2.2);
    vec4 c2 = sheet(uv, clamp(cloudT * 1.15 - .15, 0., 1.), seed + 11.3, 1.35);
    float env = sin(3.14159 * clamp(cloudT, 0., 1.));
    col = mix(col, vec3(.86, .9, .93), .22 * cloud * env);           // haze
    col = mix(col, c1.rgb, c1.a * cloud * env * .85);
    col = mix(col, c2.rgb, c2.a * cloud * smoothstep(.0, .6, env) * .9);
  }
  // gentle grade: a touch of contrast and a soft vignette
  col = (col - .5) * 1.04 + .5;
  float l = dot(col, vec3(.2126, .7152, .0722));
  col = mix(vec3(l), col, 1.05);
  float v = smoothstep(1.05, .35, distance(uv, vec2(.5)) * 1.1);
  col *= mix(1., v, .18);
  gl_FragColor = vec4(clamp(col, 0., 1.), 1.);
}`;

function shader(type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}
const prog = gl.createProgram();
gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS));
gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
gl.linkProgram(prog);
gl.useProgram(prog);
const buf = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, buf);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
const loc = gl.getAttribLocation(prog, "p");
gl.enableVertexAttribArray(loc);
gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
const U = (n) => gl.getUniformLocation(prog, n);

function texture(img) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  return t;
}
const load = (src) =>
  new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => rej(new Error("cannot load " + src));
    im.src = src;
  });

const plates = {};
async function prepare() {
  const names = [...new Set(CHAPTERS.flatMap((c) => [c.land.src, c.port.src]))];
  for (const n of names) {
    const [img, dep] = await Promise.all([load(`./plates/${n}.jpg`), load(`./plates/${n}.depth.png`)]);
    const ia = img.naturalWidth / img.naturalHeight;
    const ca = W / H;
    plates[n] = { img: texture(img), dep: texture(dep), cover: ia > ca ? [ca / ia, 1] : [1, ia / ca] };
  }
}

/* ── timeline ──────────────────────────────────────────── */
const lerp = (a, b, k) => a + (b - a) * k;
const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const smooth = (x) => x * x * (3 - 2 * x);
const clamp01 = (x) => Math.min(1, Math.max(0, x));

/* Camera state of chapter i at its local time s (-TR … SEG). */
function shot(i, s) {
  const c = PORTRAIT ? CHAPTERS[i].port : CHAPTERS[i].land;
  const k = (s + TR) / (SEG + TR);
  let zoom = lerp(c.zoom[0], c.zoom[1], k);
  let blur = 0;
  if (s > SEG - TR) {
    // leaving: punch in, faster and faster, with zoom blur
    const q = (s - (SEG - TR)) / TR;
    zoom *= 1 + 0.55 * q * q;
    blur = 0.32 * smooth(q);
  } else if (s < 0) {
    // arriving: start punched in and blurred, settle into the framing
    const q = (s + TR) / TR;
    zoom *= 1 + 0.22 * (1 - q) * (1 - q);
    blur = 0.32 * (1 - smooth(q));
  }
  return { p: plates[c.src], zoom, blur, pan: lerp2(c.pan[0], c.pan[1], k), cam: lerp2(c.cam[0], c.cam[1], k), roll: lerp(c.roll[0], c.roll[1], k), strength: c.strength, focus: c.focus };
}

function bind(unit, tex, name) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.uniform1i(U(name), unit);
}
function setLayer(L, st) {
  bind(L === "A" ? 0 : 2, st.p.img, "img" + L);
  bind(L === "A" ? 1 : 3, st.p.dep, "dep" + L);
  gl.uniform1f(U("zoom" + L), st.zoom);
  gl.uniform1f(U("blur" + L), st.blur);
  gl.uniform1f(U("roll" + L), st.roll);
  gl.uniform1f(U("str" + L), st.strength);
  gl.uniform1f(U("foc" + L), st.focus);
  gl.uniform2f(U("pan" + L), st.pan[0], st.pan[1]);
  gl.uniform2f(U("cam" + L), st.cam[0], st.cam[1]);
  gl.uniform2f(U("cover" + L), st.p.cover[0], st.p.cover[1]);
}

function render(t) {
  const n = CHAPTERS.length;
  const tt = ((t % LOOP) + LOOP) % LOOP;
  const i = Math.floor(tt / SEG) % n;
  const s = tt - i * SEG; // 0 … SEG
  setLayer("A", shot(i, s));
  let mixB = 0;
  let cloudT = 0;
  if (s > SEG - TR) {
    const q = (s - (SEG - TR)) / TR;
    setLayer("B", shot((i + 1) % n, s - SEG));
    mixB = smooth(clamp01((q - 0.32) / 0.36));
    cloudT = q;
    gl.uniform1f(U("cloud"), CLOUD[i]);
    gl.uniform1f(U("seed"), 4.7 + i * 9.13);
  } else {
    gl.uniform1f(U("cloud"), 0);
  }
  gl.uniform1f(U("mixB"), mixB);
  gl.uniform1f(U("cloudT"), cloudT);
  gl.uniform1f(U("aspect"), W / H);
  gl.viewport(0, 0, W, H);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

window.__errs = [];
addEventListener("error", (e) => window.__errs.push(String(e.message)));
window.__meta = () => ({ duration: LOOP, loop: LOOP });
window.__seek = (t) => {
  render(t);
  gl.finish();
};
prepare()
  .then(() => {
    render(Number(new URLSearchParams(location.search).get("t") || 1.2));
    window.__ready = true;
  })
  .catch((e) => {
    window.__errs.push(String(e.message));
    window.__ready = true;
  });
