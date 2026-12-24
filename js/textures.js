// Tüm dokular kodla üretilir: dışarıdan hiçbir görsel kullanılmaz
import { tr } from './lang.js';
import * as THREE from 'three';
import { fbm, noise2, rng, clamp } from './g.js';
const S = 512, F = new Float32Array(S * S), Fine = new Float32Array(S * S), Crack = new Float32Array(S * S);
export function prepareNoise() {
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, u = x / S, v = y / S;
    F[i] = fbm(u * 4, v * 4, 4, 5); Fine[i] = fbm(u * 64, v * 64, 64, 2);
    const wx = u * 6 + F[i] * 1.6, wy = v * 6 + fbm(u * 4 + 9, v * 4 + 5, 4, 3) * 1.6;
    const w2 = fbm(u * 16 + 3, v * 16 + 1, 16, 3); Crack[i] = (1 - Math.min(1, Math.abs(noise2(wx * 2 + w2 * 1.3, wy * 2 + w2 * 1.3, 12) - .5) * 26)) * clamp((F[i] - .42) * 5, 0, 1);
  }
}
const at = (A, x, y) => A[((y | 0) & 511) * S + ((x | 0) & 511)];
function build(fn, bump) {
  const col = new Uint8ClampedArray(S * S * 4), H = new Float32Array(S * S), nor = new Uint8ClampedArray(S * S * 4), o = [0, 0, 0, 0];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x; fn(x, y, o, at(F, x, y), at(Fine, x, y), at(Crack, x, y)); col[i * 4] = o[0]; col[i * 4 + 1] = o[1]; col[i * 4 + 2] = o[2]; col[i * 4 + 3] = 255; H[i] = o[3]; }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, dx = (at(H, x - 1, y) - at(H, x + 1, y)) * bump, dy = (at(H, x, y - 1) - at(H, x, y + 1)) * bump, l = 1 / Math.hypot(dx, dy, 1);
    nor[i * 4] = (dx * l * .5 + .5) * 255; nor[i * 4 + 1] = (-dy * l * .5 + .5) * 255; nor[i * 4 + 2] = (l * .5 + .5) * 255; nor[i * 4 + 3] = 255;
  }
  const mk = (d, srgb) => { const c = document.createElement('canvas'); c.width = c.height = S; c.getContext('2d').putImageData(new ImageData(d, S, S), 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  return { map: mk(col, true), normalMap: mk(nor, false) };
}
const set = (o, r, g, b, h, k = 1) => { o[0] = r * k; o[1] = g * k; o[2] = b * k; o[3] = h; };
const edge = (v, per, w) => { const m = ((v % per) + per) % per; return Math.min(m, per - m) < w; };
// y=0 üst kenar. Duvarlar 4 m = 512 px.
const defs = {
  // Boyalı koridor duvarı: üst krem, alt gül kurusu, aradaki bant petrol yeşili
  wall: [(x, y, o, f, n, c) => {
    const m = 4 - y / 128; let r = 206, g = 204, b = 192, h = .5 + n * .06; // m = zeminden yükseklik
    if (m < 1.1) { r = 150; g = 96; b = 98; } if (m > 1.1 && m < 1.32) { r = 36; g = 96; b = 98; h = .56; } if (m < .16) { r = 52; g = 54; b = 58; h = .75; }
    if (edge(x, 256, 2)) { h -= .35; r *= .5; g *= .5; b *= .5; }
    const wear = clamp((f - .52) * 5, 0, 1) * (m < 1.4 ? .8 : .35), drip = clamp((at(F, x * 3, y / 6) - .58) * 5, 0, 1) * .25;
    const k = (.86 + n * .16) * (1 - drip) * (m < .5 ? .8 + m * .4 : 1); r += (150 - r) * wear * .5; g += (146 - g) * wear * .5; b += (140 - b) * wear * .5; h -= wear * .12;
    set(o, r, g, b, h, k);
  }, 3],
  conc: [(x, y, o, f, n, c) => { let k = .72 + f * .42 + (n - .5) * .22, h = .5 + n * .1 - c * .1; if (edge(x, 256, 2) || edge(y, 256, 2)) { k *= .6; h -= .3; } if (Math.hypot((x % 256) - 128, (y % 256) - 128) % 256 > 1e3) k = 0; const q = Math.hypot(((x + 40) % 256) - 40, ((y + 40) % 256) - 40); if (q < 9 && q > 0) { k *= .55; h -= .3; } set(o, 142, 144, 146, h, k * (1 - c * .18)); }, 4],
  tile: [(x, y, o, f, n, c) => { const g = edge(x, 128, 2) || edge(y, 128, 2), chk = ((x >> 7) + (y >> 7)) & 1; let k = (chk ? 1 : .82) * (.84 + n * .1 + f * .16); const dirt = clamp((f - .5) * 4, 0, 1) * .3; set(o, 150, 158, 156, g ? .3 : .5 + n * .02, g ? .42 : k * (1 - dirt)); }, 3],
  ceil: [(x, y, o, f, n) => { const g = edge(x, 256, 5) || edge(y, 256, 5); const hole = !g && noise2(x / 3, y / 3, 256) > .82; const st = clamp((f - .62) * 5, 0, 1) * .55; set(o, 196 - st * 40, 194 - st * 60, 186 - st * 80, g ? .7 : hole ? .3 : .5, g ? .6 : hole ? .6 : .9 + n * .08); }, 2],
  metal: [(x, y, o, f, n, c) => { const g = edge(x, 256, 3) || edge(y, 512, 3), rx = ((x + 128) % 256) - 128, ry = ((y + 64) % 128) - 64, rv = Math.hypot(Math.abs(rx) - 14, ry) < 5; const rust = clamp((at(F, x, y / 2 + 90) - .56) * 6, 0, .8); let k = .8 + at(Fine, x / 6, y) * .22 + f * .15; set(o, 96 + rust * 18, 106 - rust * 24, 110 - rust * 46, g ? .2 : rv ? .85 : .5 - rust * n * .2, g ? .4 : k); }, 4],
  plate: [(x, y, o, f, n) => { const cx = x % 64, cy = y % 64, a = ((x >> 6) + (y >> 6)) & 1, u = a ? cx - 32 + (cy - 32) : cx - 32 - (cy - 32), v = a ? cx - 32 - (cy - 32) : cx - 32 + (cy - 32), d = Math.abs(u) / 34 + Math.abs(v) / 9 < 1; const w = clamp((f - .45) * 3, 0, 1); set(o, 98 + w * 14, 104 + w * 6, 108, d ? .8 : .45, (d ? 1.08 : .78) * (.8 + n * .25)); }, 4],
  // Pembe tuz katmanları
  salt: [(x, y, o, f, n, c) => { const s = y / 512 * 22 + f * 5, L = Math.sin(s * Math.PI) * .5 + .5, sp = at(Fine, x * 2, y * 2) > .78 ? 1 : 0; const p = clamp(L * .75 + (f - .5), 0, 1); const h = f * 1.5 + at(F, x * 4, y * 4) * .5 - c * .35 + n * .1; set(o, 214 + p * 26, 176 + p * 48, 172 + p * 48, h, (.62 + f * .4 + n * .12 + sp * .18) * (1 - c * .28)); }, 6],
  saltf: [(x, y, o, f, n, c) => { const h = f + at(F, x * 4, y * 4) * .5 - c * .25; const sp = at(Fine, x * 2 + 11, y * 2) > .8 ? .22 : 0; set(o, 222, 200, 196, h, (.56 + f * .46 + n * .14 + sp) * (1 - c * .2)); }, 5],
  // Tuz Gölü yüzeyi: altıgenimsi kabuk
  crust: [(x, y, o, f, n, c) => { set(o, 238, 222, 222, .5 + c * .5 + n * .1, .82 + n * .12 + c * .1); }, 4],
  hazard: [(x, y, o, f, n) => { const s = ((x + y) % 128) < 64, w = clamp((f - .5) * 5, 0, 1) * .5; set(o, s ? 214 : 34, s ? 168 : 36, s ? 60 : 40, .5 - w * .2, (.75 + n * .25) * (1 - w * .5)); }, 2],
  crate: [(x, y, o, f, n) => { const b = x < 46 || x > 466 || y < 46 || y > 466, d = Math.abs(x - y) < 26; const gr = at(Fine, x / 8, y * 1.5); const line = !b && !d && edge(x, 84, 2); set(o, 158, 122, 84, b || d ? .85 : line ? .1 : .4 + gr * .1, (b || d ? 1 : .74) * (.65 + gr * .5) * (line ? .4 : 1)); }, 4],
  dark: [(x, y, o, f, n) => { set(o, 58, 64, 70, .5 + n * .15, .8 + n * .3 + f * .15); }, 2],
  white: [(x, y, o, f, n) => { const e = edge(x, 512, 5) || edge(y, 512, 5); set(o, 206, 212, 210, e ? .2 : .5, e ? .5 : .9 + n * .08 - clamp((f - .55) * 3, 0, 1) * .2); }, 2],
  wood: [(x, y, o, f, n) => { const g = at(F, x / 5, y * 2); set(o, 132, 104, 84, .5 + g * .1, .65 + g * .6); }, 2],
  teal: [(x, y, o, f, n) => { const e = edge(x, 256, 4) || edge(y, 512, 4), vent = (x % 256) > 60 && (x % 256) < 196 && y > 60 && y < 130 && (y % 16) < 7; set(o, 44, 110, 112, e || vent ? .15 : .5, (e || vent ? .4 : .85) + n * .15 - clamp((f - .55) * 4, 0, 1) * .3); }, 3],
  screen: [(x, y, o, f, n) => { const l = y % 32, row = y >> 5, w = 60 + P(row) * 380; const on = l > 8 && l < 20 && x > 30 && x < w && ((x >> 3) * 7 + row * 13) % 5 > 0; const wave = Math.abs(y - 380 - Math.sin(x / 26) * 50 * Math.sin(x / 163)) < 4; set(o, on ? 90 : wave ? 255 : 8, on ? 200 : wave ? 120 : 30, on ? 190 : wave ? 170 : 34, .5); }, 0]
};
const rr = rng(3), RR = Array.from({ length: 32 }, rr), P = i => RR[i & 31];
export const TEX = {};
export const texNames = Object.keys(defs);
export function makeTexture(n) { TEX[n] = build(...defs[n]); }
export function labelTexture(lines, { w = 512, h = 128, bg = '#1d4f52', fg = '#f4ece6', size = 54, align = 'center' } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.textBaseline = 'middle'; g.textAlign = align;
  lines = [].concat(lines).map(tr); lines.forEach((t, i) => { g.font = `700 ${i ? size * .6 : size}px Saira, "Arial Narrow", sans-serif`; g.fillText(t, align === 'center' ? w / 2 : 24, h * (i + .5) / lines.length + 3, w - 30); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export function glowTexture() { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.2, 'rgba(255,255,255,.45)'); r.addColorStop(.5, 'rgba(255,255,255,.1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }
