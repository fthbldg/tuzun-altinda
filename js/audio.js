// Bütün sesler WebAudio ile anlık üretilir
import { lang } from './lang.js';
import { G, clamp, rnd } from './g.js';
let ac, master, wet, noise, mus, on = false; const loops = {};
export const listener = { x: 0, y: 0, z: 0, yaw: 0 };
export function initAudio() {
  if (ac) { ac.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; master = ac.createGain(); master.gain.value = G.settings.vol; master.connect(comp).connect(ac.destination);
  noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const ir = ac.createBuffer(2, ac.sampleRate * 2.2, ac.sampleRate); for (let c = 0; c < 2; c++) { const e = ir.getChannelData(c); for (let i = 0; i < e.length; i++) e[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / e.length, 3.2); }
  const cv = ac.createConvolver(); cv.buffer = ir; wet = ac.createGain(); wet.gain.value = .22; wet.connect(cv).connect(master); mus = ac.createGain(); mus.gain.value = .5; mus.connect(master); mus.connect(wet); on = true;
}
export const setVol = v => { G.settings.vol = v; if (master) master.gain.setTargetAtTime(v, ac.currentTime, .05); };
export const suspend = s => { if (ac) s ? ac.suspend() : ac.resume(); };
export function setReverb(v) { if (wet) wet.gain.setTargetAtTime(v, ac.currentTime, .6); }
function out(pos, vol = 1) { const g = ac.createGain(); let pan = 0, v = vol; if (pos) { const dx = pos.x - listener.x, dy = (pos.y || 0) - listener.y, dz = pos.z - listener.z, d = Math.hypot(dx, dy, dz); v *= 1 / (1 + d * d * .025); if (d > .5) pan = clamp((dx * Math.cos(listener.yaw) - dz * Math.sin(listener.yaw)) / d, -1, 1) * .85; } g.gain.value = v; let n = g; if (ac.createStereoPanner) { n = ac.createStereoPanner(); n.pan.value = pan; g.connect(n); } n.connect(master); n.connect(wet); return g; }
const env = (p, t, a, d, v) => { p.setValueAtTime(.0001, t); p.linearRampToValueAtTime(v, t + a); p.exponentialRampToValueAtTime(.0001, t + a + d); };
function N_(o, t, dur, f0, f1, v, type = 'lowpass', Q = 1, a = .002) { const s = ac.createBufferSource(); s.buffer = noise; s.loop = true; const f = ac.createBiquadFilter(); f.type = type; f.Q.value = Q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); const g = ac.createGain(); env(g.gain, t, a, dur, v); s.connect(f).connect(g).connect(o); s.start(t, rnd(1.5)); s.stop(t + a + dur + .05); }
function T_(o, t, dur, f0, f1, v, type = 'sine', a = .002) { const s = ac.createOscillator(); s.type = type; s.frequency.setValueAtTime(f0, t); s.frequency.exponentialRampToValueAtTime(Math.max(10, f1), t + dur); const g = ac.createGain(); env(g.gain, t, a, dur, v); s.connect(g).connect(o); s.start(t); s.stop(t + a + dur + .05); }
const glass = (o, t, n, v, b = 1800) => { for (let i = 0; i < n; i++) { const f = rnd(b, b * 3); T_(o, t + rnd(.09), rnd(.1, .45), f, f * .98, v * rnd(.4, 1)); } };
const S = {
  hammer: (o, t) => N_(o, t, .16, 900, 300, .35, 'bandpass', 1.5, .04), hit: (o, t) => { N_(o, t, .08, 2600, 300, .8); T_(o, t, .1, 190, 70, .6); },
  clank: (o, t) => { for (const f of [523, 1370, 2210, 3320]) T_(o, t, rnd(.12, .4), f * rnd(.95, 1.05), f * .99, .14); N_(o, t, .05, 5000, 800, .4); },
  pistol: (o, t) => { N_(o, t, .16, 6500, 400, 1); T_(o, t, .12, 260, 55, .9); N_(o, t + .02, .45, 1100, 120, .22); },
  shotgun: (o, t) => { N_(o, t, .3, 4500, 180, 1.4); T_(o, t, .25, 150, 35, 1.3); N_(o, t + .03, .8, 700, 80, .4); N_(o, t + .38, .06, 2600, 1500, .4, 'bandpass', 3); N_(o, t + .54, .06, 1900, 1100, .45, 'bandpass', 3); },
  reso: (o, t) => { for (const f of [220, 330, 440]) T_(o, t, .5, f * 2, f, .28, 'sawtooth'); T_(o, t, .35, 1400, 90, .5); N_(o, t, .2, 3000, 300, .4); },
  push: (o, t) => { T_(o, t, .6, 60, 240, .9); N_(o, t, .6, 300, 3500, .5, 'bandpass', 1); },
  boom: (o, t) => { N_(o, t, 1.3, 2600, 40, 2); T_(o, t, .8, 110, 22, 1.8); }, reload: (o, t) => { N_(o, t, .05, 2200, 1500, .4, 'bandpass', 4); N_(o, t + .5, .05, 1500, 1000, .45, 'bandpass', 4); N_(o, t + .85, .05, 3000, 2000, .5, 'bandpass', 4); },
  shell: (o, t) => { N_(o, t, .05, 1700, 1100, .5, 'bandpass', 4); T_(o, t, .04, 300, 150, .2); }, empty: (o, t) => N_(o, t, .03, 3500, 2500, .3, 'bandpass', 5),
  step: (o, t) => { N_(o, t, .07, rnd(500, 750), 160, .26); T_(o, t, .05, 100, 60, .12); }, stepM: (o, t) => { N_(o, t, .05, 1800, 500, .2); T_(o, t, .16, rnd(280, 340), 260, .06, 'triangle'); }, stepS: (o, t) => N_(o, t, .1, rnd(2200, 3200), 900, .2, 'bandpass', .8), stepW: (o, t) => N_(o, t, .22, 900, 300, .4, 'bandpass', 1.2, .03),
  land: (o, t) => { N_(o, t, .14, 700, 90, .6); T_(o, t, .12, 110, 45, .5); }, pain: (o, t) => { T_(o, t, .2, 190, 105, .4, 'sawtooth'); N_(o, t, .16, 1100, 400, .3, 'bandpass', 2); }, zap: (o, t) => { for (let i = 0; i < 4; i++) N_(o, t + i * .05, .04, 5000, 2500, .5, 'highpass'); T_(o, t, .2, 100, 95, .3, 'square'); },
  pickup: (o, t) => { T_(o, t, .12, 660, 660, .2, 'triangle'); T_(o, t + .08, .2, 990, 990, .2, 'triangle'); }, weapon: (o, t) => { N_(o, t, .06, 2000, 1200, .5, 'bandpass', 3); [440, 660, 880].forEach((f, i) => T_(o, t + .07 * i, .25, f, f, .18, 'triangle')); },
  charge: (o, t) => { T_(o, t, .14, 520, 700, .14, 'square'); }, deny: (o, t) => { T_(o, t, .1, 180, 170, .25, 'square'); T_(o, t + .13, .16, 140, 130, .25, 'square'); }, beep: (o, t) => T_(o, t, .1, 1100, 1100, .18, 'square'), ok: (o, t) => { T_(o, t, .1, 700, 700, .2, 'triangle'); T_(o, t + .1, .2, 1050, 1050, .2, 'triangle'); },
  n0: (o, t) => { T_(o, t, 1.8, 220, 220, .5); T_(o, t, 1.4, 440, 440, .15); }, n1: (o, t) => { T_(o, t, 1.8, 330, 330, .5); T_(o, t, 1.4, 660, 660, .15); }, n2: (o, t) => { T_(o, t, 2.4, 440, 440, .5); T_(o, t, 1.8, 880, 880, .18); },
  door: (o, t) => { N_(o, t, .7, 500, 1300, .3, 'bandpass', 2, .06); N_(o, t + .7, .1, 900, 200, .5); }, lever: (o, t) => { N_(o, t, .1, 1200, 300, .8); T_(o, t, .12, 170, 80, .5); }, gen: (o, t) => { T_(o, t, 3.2, 24, 95, .9, 'sawtooth'); N_(o, t, 3, 100, 900, .4); },
  chirp: (o, t) => { for (let i = 0; i < 5; i++) { const f = rnd(1600, 3300); T_(o, t + i * .055, .05, f, f * rnd(.6, 1.5), .24, 'triangle'); } }, leap: (o, t) => { T_(o, t, .3, 700, 2600, .3, 'sawtooth'); glass(o, t, 5, .14); }, bite: (o, t) => { N_(o, t, .1, 4000, 800, .6); glass(o, t, 4, .15); },
  shatter: (o, t) => { glass(o, t, 16, .17); N_(o, t, .3, 8000, 2000, .5, 'highpass'); T_(o, t, .3, 380, 90, .3); }, chip: (o, t) => { glass(o, t, 4, .13, 2600); N_(o, t, .04, 6000, 2000, .3); },
  drone: (o, t) => { T_(o, t, .16, 1500, 260, .4, 'square'); N_(o, t, .08, 5000, 900, .3); }, dalert: (o, t) => { [880, 660, 880].forEach((f, i) => T_(o, t + i * .11, .09, f, f, .2, 'square')); },
  wail: (o, t) => { for (const f of [220, 331, 443]) { T_(o, t, 1.1, f * 1.6, f * .8, .22, 'sawtooth', .15); } N_(o, t, .9, 900, 2400, .2, 'bandpass', 5, .2); }, cast: (o, t) => { T_(o, t, .4, 300, 1300, .3, 'triangle', .05); glass(o, t, 4, .1); }, blink: (o, t) => { T_(o, t, .25, 2400, 200, .3); N_(o, t, .2, 6000, 600, .2, 'bandpass', 2); },
  boss: (o, t) => { for (const f of [55, 82.5, 110, 221]) T_(o, t, 2.6, f * 1.5, f, .4, 'sawtooth', .3); N_(o, t, 2, 300, 1500, .4, 'bandpass', 2, .4); }, spark: (o, t) => { for (let i = 0; i < 3; i++) N_(o, t + rnd(.12), .03, 7000, 4000, .3, 'highpass'); }, glassb: (o, t) => { glass(o, t, 26, .16, 1500); N_(o, t, .5, 9000, 2500, .8, 'highpass'); }, wood: (o, t) => { for (let i = 0; i < 4; i++) N_(o, t + i * .03, .08, rnd(700, 1500), 300, .6, 'bandpass', 2); }, radio: (o, t) => N_(o, t, .1, 2500, 2000, .16, 'bandpass', 2), rumble: (o, t) => { N_(o, t, 5, 90, 200, 1.6, 'lowpass', 1, 1); T_(o, t, 5, 34, 28, .9, 'sine', 1); }, thunk: (o, t) => { T_(o, t, .4, 90, 40, 1.2); N_(o, t, .2, 600, 100, .8); }
};
const last = {};
export function play(n, pos, vol = 1) { if (!on || ac.state !== 'running') return; const t = ac.currentTime; if (last[n] && t - last[n] < .03) return; last[n] = t; if (pos && Math.hypot(pos.x - listener.x, pos.z - listener.z) > 45) return; S[n](out(pos, vol), t + .001); }
export function loop(name, vol) { // hum, wind, alarm, lift, brine
  if (!on) return; let l = loops[name];
  if (!l) { const g = ac.createGain(); g.gain.value = 0; g.connect(master); if (name === 'hum') { for (const f of [50, 100.4, 149]) { const o = ac.createOscillator(); o.frequency.value = f; const q = ac.createGain(); q.gain.value = f < 60 ? .5 : .16; o.connect(q).connect(g); o.start(); } }
    else if (name === 'alarm') { const o = ac.createOscillator(), m = ac.createOscillator(), mg = ac.createGain(); o.type = 'triangle'; o.frequency.value = 480; m.type = 'square'; m.frequency.value = .8; mg.gain.value = 90; m.connect(mg).connect(o.frequency); o.connect(g); g.connect(wet); o.start(); m.start(); }
    else { const s = ac.createBufferSource(); s.buffer = noise; s.loop = true; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = { wind: 420, lift: 130, brine: 1300, cave: 180 }[name]; f.Q.value = { wind: .8, lift: 1.5, brine: 3, cave: 1.4 }[name]; const m = ac.createOscillator(), mg = ac.createGain(); m.frequency.value = name === 'lift' ? 7 : .17; mg.gain.value = f.frequency.value * .4; m.connect(mg).connect(f.frequency); m.start(); s.connect(f).connect(g); s.start(); }
    l = loops[name] = g; }
  l.gain.setTargetAtTime(vol, ac.currentTime, .4);
}
let beat = 0, nextT = 0, level = 0; const bass = [55, 55, 0, 55, 65.4, 0, 55, 82.4, 55, 55, 0, 73.4, 65.4, 0, 49, 0], arp = [220, 330, 440, 330, 261.6, 330, 440, 523];
export function music(target) { // target 0 sakin, 1 çatışma, 2 final
  if (!on || ac.state !== 'running') return; const t = ac.currentTime; level += (target - level) * .02; if (nextT < t - .5) nextT = t + .05;
  while (nextT < t + .15) { const s = beat++ % 16; if (level > .25) { const v = clamp(level, 0, 1) * .5; if (bass[s]) T_(mus, nextT, .16, bass[s], bass[s], v, 'sawtooth'); if (s % 4 === 0) T_(mus, nextT, .14, 130, 38, v * 1.6); if (s % 8 === 4) N_(mus, nextT, .12, 2600, 900, v * .7, 'bandpass', .8); N_(mus, nextT, .03, 9000, 7000, v * (s % 2 ? .1 : .2), 'highpass'); if (level > 1.2) T_(mus, nextT, .2, arp[beat % 8], arp[beat % 8], .16, 'square'); } else if (s === 0 && beat % 64 === 1) { const f = [55, 65.4, 49][Math.random() * 3 | 0]; T_(mus, nextT, 7, f, f, .3, 'triangle', 3); T_(mus, nextT + 1, 6, f * 3, f * 3.01, .07, 'sine', 3); } nextT += .125; }
}
export function say(text) { try { if (!G.settings.voice || !window.speechSynthesis) return; const v = speechSynthesis.getVoices().find(v => v.lang.startsWith(lang)); if (!v) return; const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = .95; u.pitch = .7; u.volume = G.settings.vol; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { } }
