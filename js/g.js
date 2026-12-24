// Paylaşılan durum ve küçük yardımcılar
export const G = { time: 0, power: 1, shake: 0, enemies: [], npcs: [], doors: [], items: [], uses: [], props: [], flags: {}, stage: 0, state: 'menu', diff: 1, settings: { sens: 1, vol: .8, quality: 'high', voice: true, invert: false, pad: false, fov: 78 } };
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const pick = a => a[Math.random() * a.length | 0];
export function rng(seed) { let s = seed >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const P = new Float32Array(65536); { const r = rng(7); for (let i = 0; i < 65536; i++) P[i] = r(); }
export function noise2(x, y, per = 256) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, m = v => ((v % per) + per) % per;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), a = m(xi), b = m(xi + 1), c = m(yi) * 256, d = m(yi + 1) * 256;
  return lerp(lerp(P[a + c], P[b + c], u), lerp(P[a + d], P[b + d], u), v);
}
export function fbm(x, y, per, oct = 4) { let s = 0, a = .5, n = 0; for (let i = 0; i < oct; i++) { s += a * noise2(x, y, per); n += a; a *= .5; x *= 2; y *= 2; per *= 2; if (per > 256) per = 256; } return s / n; }
