// Izgara tabanlı dünya: oda oyma, çarpışma, ışın izleme, ışık pişirme, mesh üretimi
import * as THREE from 'three';
import { G, clamp, lerp, fbm } from './g.js';
import { TEX, texNames } from './textures.js';
export const CS = 2, N = 64;
const fl = new Float32Array(N * N), ce = new Float32Array(N * N), open = new Uint8Array(N * N), sky = new Uint8Array(N * N), mats = [];
const buckets = Array.from({ length: N * N }, () => []);
export const boxes = [], dyn = [], lights = [], lamps = [];
export const W = { fl, ce, open, sky };
export const ci = (x, z) => { const a = Math.floor(x / CS), b = Math.floor(z / CS); return a < 0 || b < 0 || a >= N || b >= N ? -1 : b * N + a; };
// Odayı oyar. Koordinatlar hücre cinsindendir (uçlar dahil)
export function carve(x0, z0, x1, z1, f, c, w = 'wall', fm = 'tile', cm = 'ceil', isSky = false) {
  for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) { const i = z * N + x; open[i] = 1; fl[i] = typeof f === 'function' ? f(x, z) : f; ce[i] = c; mats[i] = [w, fm, cm]; sky[i] = isSky ? 1 : 0; }
}
export const solidify = (x, z) => { open[z * N + x] = 0; };
// Kutu: merkez x,z ve taban y, metre cinsinden
export function box(x, y, z, w, h, d, mat, o = {}) { const b = { x0: x - w / 2, y0: y, z0: z - d / 2, x1: x + w / 2, y1: y + h, z1: z + d / 2, mat, solid: !o.ghost, cast: !o.nocast && !o.ghost, on: true, ...o }; boxes.push(b); return b; }
export function dynBox(x, y, z, w, h, d, o = {}) { const b = { x0: x - w / 2, y0: y, z0: z - d / 2, x1: x + w / 2, y1: y + h, z1: z + d / 2, solid: true, on: true, dyn: true, ...o }; dyn.push(b); return b; }
export function bucketize() { buckets.forEach(b => b.length = 0); for (const b of boxes) if (b.solid || b.cast) for (let z = Math.floor(b.z0 / CS); z <= Math.floor((b.z1 - 1e-4) / CS); z++) for (let x = Math.floor(b.x0 / CS); x <= Math.floor((b.x1 - 1e-4) / CS); x++) if (x >= 0 && z >= 0 && x < N && z < N) buckets[z * N + x].push(b); }

/* ---------- çarpışma ---------- */
const hitB = (b, x, y, z, r, h) => b.on && b.solid && x + r > b.x0 && x - r < b.x1 && z + r > b.z0 && z - r < b.z1 && y + h > b.y0 && y < b.y1;
export function blocked(x, y, z, r, h, self) {
  const x0 = Math.floor((x - r) / CS), x1 = Math.floor((x + r) / CS), z0 = Math.floor((z - r) / CS), z1 = Math.floor((z + r) / CS);
  for (let c = z0; c <= z1; c++) for (let a = x0; a <= x1; a++) {
    if (a < 0 || c < 0 || a >= N || c >= N) return true; const i = c * N + a;
    if (!open[i] || fl[i] > y + .002 || ce[i] < y + h - .002) return true;
    for (const b of buckets[i]) if (hitB(b, x, y + .002, z, r, h - .004)) return true;
  }
  for (const b of dyn) if (b !== self && hitB(b, x, y + .002, z, r, h - .004)) return true;
  return false;
}
// y'nin altındaki en yüksek destek
export function support(x, y, z, r, self) {
  let best = -1e3; const t = y + .01, x0 = Math.floor((x - r) / CS), x1 = Math.floor((x + r) / CS), z0 = Math.floor((z - r) / CS), z1 = Math.floor((z + r) / CS);
  G.lastSupport = null;
  for (let c = z0; c <= z1; c++) for (let a = x0; a <= x1; a++) { if (a < 0 || c < 0 || a >= N || c >= N) continue; const i = c * N + a; if (!open[i]) continue; if (fl[i] <= t && fl[i] > best) best = fl[i]; for (const b of buckets[i]) if (b.solid && b.y1 <= t && b.y1 > best && x + r > b.x0 && x - r < b.x1 && z + r > b.z0 && z - r < b.z1) best = b.y1; }
  for (const b of dyn) if (b !== self && b.on && b.solid && b.y1 <= t && b.y1 >= best && x + r > b.x0 && x - r < b.x1 && z + r > b.z0 && z - r < b.z1) { best = b.y1; G.lastSupport = b; }
  return best;
}
export function moveBody(b, dx, dy, dz, step = .55) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dz)) / (b.r * .8))); dx /= n; dz /= n; b.hitWall = false;
  const was = b.ground;
  for (let i = 0; i < n; i++) for (const ax of ['x', 'z']) {
    const d = ax === 'x' ? dx : dz; if (!d) continue; const nx = ax === 'x' ? b.x + d : b.x, nz = ax === 'z' ? b.z + d : b.z;
    if (!blocked(nx, b.y, nz, b.r, b.h, b.box)) { b.x = nx; b.z = nz; continue; }
    if (was && step && !blocked(b.x, b.y + step, b.z, b.r, b.h, b.box) && !blocked(nx, b.y + step, nz, b.r, b.h, b.box)) { b.x = nx; b.z = nz; const s = support(b.x, b.y + step, b.z, b.r, b.box); if (s > b.y) b.y = s; continue; }
    b.hitWall = true; if (ax === 'x') b.vx *= .1; else b.vz *= .1;
  }
  b.ground = false; const s = support(b.x, b.y, b.z, b.r, b.box), ny = b.y + dy;
  if (dy <= 0 && ny <= s) { b.land = -b.vy; b.y = s; b.vy = 0; b.ground = true; b.on_ = G.lastSupport; }
  else if (dy <= 0 && was && step && b.y - s < step && b.vy <= 0) { b.y = s; b.vy = 0; b.ground = true; b.land = 0; b.on_ = G.lastSupport; }
  else if (dy > 0 && blocked(b.x, ny, b.z, b.r, b.h, b.box)) b.vy = 0;
  else b.y = ny;
}

/* ---------- ışın ---------- */
export const hit = { t: 0, nx: 0, ny: 0, nz: 0, box: null, mat: '' };
function slab(b, ox, oy, oz, ix, iy, iz, max) {
  let t0 = 0, t1 = max, ax = -1, a, c, q;
  a = (b.x0 - ox) * ix; c = (b.x1 - ox) * ix; if (a > c) { q = a; a = c; c = q; } if (a > t0) { t0 = a; ax = 0; } if (c < t1) t1 = c; if (t0 > t1) return -1;
  a = (b.y0 - oy) * iy; c = (b.y1 - oy) * iy; if (a > c) { q = a; a = c; c = q; } if (a > t0) { t0 = a; ax = 1; } if (c < t1) t1 = c; if (t0 > t1) return -1;
  a = (b.z0 - oz) * iz; c = (b.z1 - oz) * iz; if (a > c) { q = a; a = c; c = q; } if (a > t0) { t0 = a; ax = 2; } if (c < t1) t1 = c; if (t0 > t1 || ax < 0) return -1;
  slab.ax = ax; return t0;
}
// true: bir şeye çarptı (ayrıntı `hit` içinde). bake: yalnızca durağan ve gölge düşüren kutular
export function ray(ox, oy, oz, dx, dy, dz, max, bake = false, ignore = null) {
  if (Math.abs(dx) < 1e-7) dx = 1e-7; if (Math.abs(dy) < 1e-7) dy = 1e-7; if (Math.abs(dz) < 1e-7) dz = 1e-7;
  const ix = 1 / dx, iy = 1 / dy, iz = 1 / dz; let cx = Math.floor(ox / CS), cz = Math.floor(oz / CS); const sx = dx > 0 ? 1 : -1, sz = dz > 0 ? 1 : -1;
  let tx = ((cx + (dx > 0 ? 1 : 0)) * CS - ox) * ix, tz = ((cz + (dz > 0 ? 1 : 0)) * CS - oz) * iz; const ddx = CS * Math.abs(ix), ddz = CS * Math.abs(iz);
  hit.box = null; hit.t = max; let found = false, t = 0, dyT = max;
  if (!bake) for (const b of dyn) if (b.on && b !== ignore && !b.noray) { const q = slab(b, ox, oy, oz, ix, iy, iz, hit.t); if (q >= 0 && q < hit.t) { hit.t = q; hit.box = b; hit.nx = slab.ax === 0 ? -sx : 0; hit.ny = slab.ax === 1 ? -Math.sign(dy) : 0; hit.nz = slab.ax === 2 ? -sz : 0; hit.mat = b.mat || 'metal'; found = true; } }
  for (let g = 0; g < 200; g++) {
    if (t >= hit.t) return found; if (cx < 0 || cz < 0 || cx >= N || cz >= N) { return found; }
    const i = cz * N + cx; if (!open[i]) return found;
    for (const b of buckets[i]) { if (bake && !b.cast) continue; if (!bake && !b.solid) continue; const q = slab(b, ox, oy, oz, ix, iy, iz, hit.t); if (q >= 0 && q < hit.t) { hit.t = q; hit.box = b; hit.nx = slab.ax === 0 ? -sx : 0; hit.ny = slab.ax === 1 ? -Math.sign(dy) : 0; hit.nz = slab.ax === 2 ? -sz : 0; hit.mat = b.mat; found = true; } }
    const te = Math.min(tx, tz, hit.t);
    if (dy < 0) { const q = (fl[i] - oy) * iy; if (q >= t - 1e-4 && q <= te) { hit.t = Math.max(0, q); hit.box = null; hit.nx = hit.nz = 0; hit.ny = 1; hit.mat = mats[i][1]; return true; } }
    else if (!sky[i]) { const q = (ce[i] - oy) * iy; if (q >= t - 1e-4 && q <= te) { hit.t = Math.max(0, q); hit.box = null; hit.nx = hit.nz = 0; hit.ny = -1; hit.mat = mats[i][2]; return true; } }
    if (te >= hit.t) return found;
    const xs = tx < tz, ya = oy + dy * te; if (xs) { cx += sx; tx += ddx; } else { cz += sz; tz += ddz; }
    const j = cz * N + cx;
    if (cx < 0 || cz < 0 || cx >= N || cz >= N || !open[j] || ya < fl[j] - 1e-3 || (!sky[j] && ya > ce[j] + 1e-3)) { if (sky[i]) return found; hit.t = te; hit.box = null; hit.nx = xs ? -sx : 0; hit.nz = xs ? 0 : -sz; hit.ny = 0; hit.mat = mats[i][0]; return true; }
    t = te;
  }
  return found;
}
export function los(ax, ay, az, bx, by, bz) { const dx = bx - ax, dy = by - ay, dz = bz - az, d = Math.hypot(dx, dy, dz) || 1e-3; return !ray(ax, ay, az, dx / d, dy / d, dz / d, d - .05); }

/* ---------- malzeme ---------- */
export const U = { mixA: { value: 1 }, mixB: { value: 0 } };
const SPEC = { tile: .55, metal: .5, plate: .5, teal: .5, white: .4, salt: .35, saltf: .3, crust: .25, wall: .16, conc: .08, dark: .3, screen: .5 };
const inject = (m, baked, ref) => {
  m.customProgramCacheKey = () => baked ? 'baked' : 'dynlit';
  m.onBeforeCompile = s => {
    s.uniforms.uMA = U.mixA; s.uniforms.uMB = U.mixB; s.uniforms.uSp = { value: m.userData.sp ?? .3 }; if (!baked) { s.uniforms.uBk = ref; }
    if (baked) {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 bA,dA,bB,dB; uniform float uMA,uMB; varying vec3 vBk,vBd;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBk=bA*uMA+bB*uMB; float wa=dot(bA,vec3(.33))*uMA, wb=dot(bB,vec3(.33))*uMB; vBd=(dA*wa+dB*wb)/max(wa+wb,1e-4);');
    }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSp; ' + (baked ? 'varying vec3 vBk,vBd;' : 'uniform vec3 uBk;'))
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { ${baked ? 'vec3 bk=vBk; vec3 bd=vBd;' : 'vec3 bk=uBk; vec3 bd=vec3(.25,.55,.1);'} float kd=min(length(bd),1.); vec3 L=normalize((viewMatrix*vec4(bd+vec3(0.,1e-4,0.),0.)).xyz);
        ${baked ? 'float g0=max(dot(nonPerturbedNormal,L),.25); float f=(1.-kd)+kd*clamp(dot(normal,L)/g0,0.,2.2);' : 'float f=(1.-kd)+kd*(dot(normal,L)*.75+.45)*1.5;'}
        vec3 H=normalize(L+normalize(vViewPosition)); float sp=pow(max(dot(normal,H),0.),42.)*uSp*kd;
        totalEmissiveRadiance+=diffuseColor.rgb*bk*f+bk*sp*1.6; }`);
    if (!baked) s.fragmentShader = s.fragmentShader; m.userData.shader = s;
  };
  return m;
};
export const MAT = {};
export function makeMaterials() { for (const n of texNames) { const m = new THREE.MeshPhongMaterial({ ...TEX[n], shininess: 30, specular: new THREE.Color().setScalar((SPEC[n] || .2) * .35) }); m.userData.sp = SPEC[n] ?? .2; if (n === 'screen') { m.emissiveMap = TEX[n].map; m.emissive.set(0xffffff); m.emissiveIntensity = 1.3; } MAT[n] = inject(m, true); } }
export function dynMat(ref, p, sp = .3) { const m = new THREE.MeshPhongMaterial({ shininess: 40, specular: 0x222222, ...p }); m.userData.sp = sp; return inject(m, false, ref); }

/* ---------- ışık pişirme ---------- */
const prA = new Float32Array(N * N * 3), prB = new Float32Array(N * N * 3);
const L4 = (x, y, z, l) => { const d = Math.hypot(l.x - x, l.y - y, l.z - z); if (d > l.r) return 0; const q = d / l.r, w = 1 - q * q; return l.i * w * w / (1 + d * d * .16); };
export function addLight(x, y, z, r, i, col, set = 'A') { const c = new THREE.Color(col); lights.push({ x, y, z, r, i, c: [c.r, c.g, c.b], a: set !== 'B', b: set !== 'A' }); }
function probes() {
  const dA = new Float32Array(N * N * 3), dB = new Float32Array(N * N * 3);
  for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) {
    const i = z * N + x; if (!open[i]) continue; const wx = (x + .5) * CS, wz = (z + .5) * CS, wy = fl[i] + Math.min(1.5, (ce[i] - fl[i]) * .5);
    if (sky[i]) { dA.set([.95, .62, .6], i * 3); dB.set([.95, .62, .6], i * 3); continue; }
    for (const l of lights) { let q = L4(wx, wy, wz, l); if (q < .003) continue; const dx = l.x - wx, dy = l.y - wy, dz = l.z - wz, d = Math.hypot(dx, dy, dz); if (ray(wx, wy, wz, dx / d, dy / d, dz / d, d - .05, true)) q *= .1; q *= .42; for (let k = 0; k < 3; k++) { if (l.a) dA[i * 3 + k] += q * l.c[k]; if (l.b) dB[i * 3 + k] += q * l.c[k]; } }
  }
  for (const [d, p] of [[dA, prA], [dB, prB]]) { p.set(d); let cur = p, nx = new Float32Array(p.length); for (let it = 0; it < 14; it++) { for (let z = 1; z < N - 1; z++) for (let x = 1; x < N - 1; x++) { const i = z * N + x; if (!open[i]) continue; for (let k = 0; k < 3; k++) { let s = 0, n = 0; for (const j of [i - 1, i + 1, i - N, i + N]) if (open[j] && Math.min(ce[i], ce[j]) - Math.max(fl[i], fl[j]) > .3) { s += cur[j * 3 + k]; n++; } nx[i * 3 + k] = d[i * 3 + k] + .5 * (n ? s / n : 0); } } const t = cur; cur = nx; nx = t; } if (cur !== p) p.set(cur); }
}
const amb = (P, x, y, z, i, o) => { // yalnızca bağlı hücreler arasında çift doğrusal
  const gx = x / CS - .5, gz = z / CS - .5, x0 = Math.floor(gx), z0 = Math.floor(gz), fx = gx - x0, fz = gz - z0; let w = 0; o[0] = o[1] = o[2] = 0;
  for (let b = 0; b < 2; b++) for (let a = 0; a < 2; a++) { const X = x0 + a, Z = z0 + b; if (X < 0 || Z < 0 || X >= N || Z >= N) continue; const j = Z * N + X; if (!open[j] || Math.min(ce[i], ce[j]) - Math.max(fl[i], fl[j]) < .3) continue; const q = (a ? fx : 1 - fx) * (b ? fz : 1 - fz) + .001; w += q; for (let k = 0; k < 3; k++) o[k] += P[j * 3 + k] * q; }
  if (w) for (let k = 0; k < 3; k++) o[k] /= w; return o;
};
const _a = [0, 0, 0], _b = [0, 0, 0];
export function probe(x, y, z, out) { const i = ci(x, z); if (i < 0 || !open[i]) return out.setRGB(.2, .2, .2); amb(prA, x, y, z, i, _a); amb(prB, x, y, z, i, _b); const a = U.mixA.value, b = U.mixB.value; return out.setRGB(_a[0] * a + _b[0] * b + .015, _a[1] * a + _b[1] * b + .015, _a[2] * a + _b[2] * b + .02); }

const AOd = [[1, .5, 0], [-1, .5, 0], [0, .5, 1], [0, .5, -1]].map(([a, b, c]) => { const l = Math.hypot(a, b, c); return [a / l, b / l, c / l]; });
function shadeVert(g, x, y, z, nx, ny, nz, cell) {
  const px = x + nx * .06, py = y + ny * .06, pz = z + nz * .06; const A = [0, 0, 0], B = [0, 0, 0], dA = [0, 0, 0], dB = [0, 0, 0]; let sA = 0, sB = 0;
  if (sky[cell]) { const q = Math.max(0, nx * .25 + ny * .35 - nz * .9), c = [.62 + 1.1 * q, .46 + .62 * q, .56 + .4 * q]; g.bA.push(...c); g.bB.push(...c); g.dA.push(.2 * .6, .35 * .6, -.9 * .6); g.dB.push(.2 * .6, .35 * .6, -.9 * .6); return; }
  for (const l of lights) { const q = L4(px, py, pz, l); if (q < .004) continue; const dx = l.x - px, dy = l.y - py, dz = l.z - pz, d = Math.hypot(dx, dy, dz) || 1e-3, nl = (dx * nx + dy * ny + dz * nz) / d; if (nl <= 0) continue; if (ray(px, py, pz, dx / d, dy / d, dz / d, d - .05, true)) continue; const w = q * nl; if (l.a) { sA += w; for (let k = 0; k < 3; k++) A[k] += w * l.c[k]; dA[0] += dx / d * w; dA[1] += dy / d * w; dA[2] += dz / d * w; } if (l.b) { sB += w; for (let k = 0; k < 3; k++) B[k] += w * l.c[k]; dB[0] += dx / d * w; dB[1] += dy / d * w; dB[2] += dz / d * w; } }
  let ao = 0; for (const [a, b, c] of AOd) { let dx, dy, dz; if (ny) { dx = a; dy = b * ny; dz = c; } else if (nx) { dx = b * nx; dy = a; dz = c; } else { dx = c; dy = a; dz = b * nz; } if (ray(px, py, pz, dx, dy, dz, .9, true)) ao += 1 - hit.t / .9; } ao = 1 - ao * .24;
  amb(prA, x, y, z, cell, _a); amb(prB, x, y, z, cell, _b); const h = 1 / (1 + Math.max(0, y - fl[cell] - 6) * .05);
  for (const [T, am, D, s, bn, dn] of [[A, _a, dA, sA, 'bA', 'dA'], [B, _b, dB, sB, 'bB', 'dB']]) { const al = (am[0] + am[1] + am[2]) / 3 * ao, q = 1 / (s + al + 1e-4); g[bn].push((T[0] + am[0] * h) * ao + .004, (T[1] + am[1] * h) * ao + .004, (T[2] + am[2] * h) * ao + .006); g[dn].push(D[0] * q, D[1] * q, D[2] * q); }
}
const SALT = { salt: 1, saltf: 1 }, UVS = { salt: 6, saltf: 6, crust: 7, hazard: 2, crate: 0, white: 2, screen: 0, wood: 2 };
const jit = (x, y, z, o) => { o[0] = x + (fbm(z * .35 + y * .31 + 40, x * .2 + 7 + y * .1, 256, 3) - .5) * 1.0; o[2] = z + (fbm(x * .35 + y * .27 + 80, z * .2 + 3 + y * .14, 256, 3) - .5) * 1.0; o[1] = y; };
const groups = new Map();
function grp(mat, x, z, sk) { const k = mat + '|' + (x / 32 | 0) + '|' + (z / 32 | 0) + '|' + sk; let g = groups.get(k); if (!g) groups.set(k, g = { mat, sk, p: [], n: [], u: [], bA: [], dA: [], bB: [], dB: [], i: [] }); return g; }
// Yüzey yaması: o başlangıç, u ve v kenar vektörleri, n = u x v yönü
function patch(mat, ox, oy, oz, ux, uy, uz, vx, vy, vz, nx, ny, nz, cell, res, jitter) {
  const lu = Math.hypot(ux, uy, uz), lv = Math.hypot(vx, vy, vz); if (lu < 1e-3 || lv < 1e-3) return; const nu = clamp(Math.round(lu / res), 1, 24), nv = clamp(Math.round(lv / res), 1, 60), g = grp(mat, ox + ux / 2, oz + uz / 2, sky[cell]), base = g.p.length / 3, sc = UVS[mat] ?? 4, q = [0, 0, 0], q1 = [0, 0, 0], q2 = [0, 0, 0];
  for (let b = 0; b <= nv; b++) for (let a = 0; a <= nu; a++) {
    const s = a / nu, t = b / nv, x = ox + ux * s + vx * t, y = oy + uy * s + vy * t, z = oz + uz * s + vz * t; let X = nx, Y = ny, Z = nz;
    if (jitter) { jit(x, y, z, q); if (!ny) { const e = .3; jit(x + ux / lu * e, y, z + uz / lu * e, q1); jit(x, y + e, z, q2); const ax = q1[0] - q[0], ay = q1[1] - q[1], az = q1[2] - q[2], bx = q2[0] - q[0], by = q2[1] - q[1], bz = q2[2] - q[2]; X = ay * bz - az * by; Y = az * bx - ax * bz; Z = ax * by - ay * bx; const l = Math.hypot(X, Y, Z) * (X * nx + Z * nz < 0 ? -1 : 1); X /= l; Y /= l; Z /= l; } g.p.push(q[0], q[1], q[2]); } else g.p.push(x, y, z);
    g.n.push(X, Y, Z); if (!sc) g.u.push(s, t); else if (ny) g.u.push(x / sc, z / sc); else if (nx) g.u.push(-nx * z / sc, y / sc); else g.u.push(nz * x / sc, y / sc);
    shadeVert(g, clamp(x, Math.min(ox, ox + ux, ox + vx) + (nx || !jitter ? 0 : .02), 1e3), y, z, nx, ny, nz, cell);
  }
  for (let b = 0; b < nv; b++) for (let a = 0; a < nu; a++) { const i = base + b * (nu + 1) + a, j = i + nu + 1; g.i.push(i, i + 1, j + 1, i, j + 1, j); }
}
function wall(i, j, x, z, side) { // i açık hücre, j komşu
  if (sky[i]) return; const f = fl[i], c = ce[i], seg = [];
  if (j < 0 || !open[j]) seg.push([f, c]); else { if (fl[j] > f + .001) seg.push([f, Math.min(fl[j], c)]); if (ce[j] < c - .001 && !sky[j]) seg.push([Math.max(ce[j], f), c]); }
  for (let [a, b] of seg) {
    const parts = []; let mat = mats[i][0]; if (mat === 'wall') { const base = Math.round(f / 4) * 4; if (b > base + 4.01) { if (a < base + 4) parts.push([a, base + 4, 'wall']); parts.push([Math.max(a, base + 4), b, 'conc']); } else parts.push([a, b, 'wall']); } else parts.push([a, b, mat]);
    for (const [y0, y1, m] of parts) { const h = y1 - y0, res = h > 20 ? 1 : .5, jt = SALT[m]; const X = x * CS, Z = z * CS, E = CS;
      if (side === 0) patch(m, X, y0, Z + E, 0, 0, -E, 0, h, 0, 1, 0, 0, i, res, jt);
      if (side === 1) patch(m, X + E, y0, Z, 0, 0, E, 0, h, 0, -1, 0, 0, i, res, jt);
      if (side === 2) patch(m, X, y0, Z, E, 0, 0, 0, h, 0, 0, 0, 1, i, res, jt);
      if (side === 3) patch(m, X + E, y0, Z + E, -E, 0, 0, 0, h, 0, 0, 0, -1, i, res, jt); }
  }
}
export function* buildMesh(scene) {
  bucketize(); probes(); yield .1;
  for (let z = 0; z < N; z++) {
    for (let x = 0; x < N; x++) {
      const i = z * N + x; if (!open[i]) continue; const X = x * CS, Z = z * CS, m = mats[i];
      patch(m[1], X, fl[i], Z + CS, CS, 0, 0, 0, 0, -CS, 0, 1, 0, i, sky[i] ? 2 : .5, SALT[m[1]] && SALT[m[0]]);
      if (!sky[i]) patch(m[2], X, ce[i], Z, CS, 0, 0, 0, 0, CS, 0, -1, 0, i, .67, SALT[m[2]] && SALT[m[0]]);
      wall(i, x ? i - 1 : -1, x, z, 0); wall(i, x < N - 1 ? i + 1 : -1, x, z, 1); wall(i, z ? i - N : -1, x, z, 2); wall(i, z < N - 1 ? i + N : -1, x, z, 3);
    }
    if (z % 4 === 3) yield .1 + .6 * z / N;
  }
  let n = 0;
  for (const b of boxes) {
    if (!b.mat || b.hidden) continue; const c = ci((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2); if (c < 0 || !open[c]) continue; const w = b.x1 - b.x0, h = b.y1 - b.y0, d = b.z1 - b.z0, m = b.mat, tm = b.top || m, r = Math.max(.5, Math.max(w, d, h) / 10);
    patch(m, b.x0, b.y0, b.z0, 0, 0, d, 0, h, 0, -1, 0, 0, c, r); patch(m, b.x1, b.y0, b.z1, 0, 0, -d, 0, h, 0, 1, 0, 0, c, r);
    patch(b.front || m, b.x0, b.y0, b.z1, w, 0, 0, 0, h, 0, 0, 0, 1, c, r); patch(b.back || m, b.x1, b.y0, b.z0, -w, 0, 0, 0, h, 0, 0, 0, -1, c, r);
    patch(tm, b.x0, b.y1, b.z1, w, 0, 0, 0, 0, -d, 0, 1, 0, c, r); if (b.y0 > fl[c] + .05) patch(m, b.x0, b.y0, b.z0, w, 0, 0, 0, 0, d, 0, -1, 0, c, r);
    if (++n % 60 === 0) yield .7 + .28 * n / boxes.length;
  }
  for (const g of groups.values()) {
    const e = new THREE.BufferGeometry(); for (const [k, a, s] of [['position', g.p, 3], ['normal', g.n, 3], ['uv', g.u, 2], ['bA', g.bA, 3], ['dA', g.dA, 3], ['bB', g.bB, 3], ['dB', g.dB, 3]]) e.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), s)); e.setIndex(g.i);
    const o = new THREE.Mesh(e, MAT[g.mat]); o.receiveShadow = o.castShadow = true; o.matrixAutoUpdate = false; (g.sk ? G.surf : scene).add(o);
  }
  groups.clear(); G.tris = 0; yield 1;
}

/* ---------- yol bulma: oyuncudan yayılan mesafe alanı ---------- */
export const flow = new Int16Array(N * N); const navH = new Float32Array(N * N), navOK = new Uint8Array(N * N); let q = new Int32Array(N * N);
export function buildNav() { for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) { const i = z * N + x; if (!open[i]) continue; const wx = (x + .5) * CS, wz = (z + .5) * CS; let h = fl[i]; for (const b of buckets[i]) if (b.solid && wx > b.x0 - .3 && wx < b.x1 + .3 && wz > b.z0 - .3 && wz < b.z1 + .3 && b.y1 > h && b.y0 < h + 1.2) h = b.y1; navH[i] = h; navOK[i] = h - fl[i] < 2.1 ? 1 : 0; } }
export function updateFlow(px, pz, lim = 40, ign = false) {
  flow.fill(-1); const s = ci(px, pz); if (s < 0 || !open[s]) return; const shut = new Set(); if (!ign) for (const b of dyn) if (b.on && b.solid && b.nav) shut.add(ci((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2)).add(ci(b.x0 + .3, b.z0 + .1)).add(ci(b.x1 - .3, b.z1 - .1));
  let a = 0, e = 0; q[e++] = s; flow[s] = 0;
  while (a < e) { const i = q[a++], d = flow[i]; if (d > lim) break; for (const j of [i - 1, i + 1, i - N, i + N]) { if (j < 0 || j >= N * N || !open[j] || !navOK[j] || flow[j] >= 0 || shut.has(j)) continue; const dh = navH[i] - navH[j]; if (dh > 1.05 || dh < -4.2) continue; if (Math.min(ce[i], ce[j]) - Math.max(navH[i], navH[j]) < 1.6) continue; flow[j] = d + 1; q[e++] = j; } }
}
export function flowDir(x, z, o) { const i = ci(x, z); o.x = o.z = 0; if (i < 0 || flow[i] < 0) return false; let best = flow[i], bj = -1; const cx = i % N; for (const [j, ok] of [[i - 1, cx > 0], [i + 1, cx < N - 1], [i - N, 1], [i + N, 1]]) if (ok && j >= 0 && j < N * N && flow[j] >= 0 && flow[j] < best) { best = flow[j]; bj = j; } if (bj < 0) return false; const tx = (bj % N + .5) * CS - x, tz = ((bj / N | 0) + .5) * CS - z, l = Math.hypot(tx, tz) || 1; o.x = tx / l; o.z = tz / l; return true; }
export { MAT as M };
