// Sintetizador de las músicas: instrumentos, ambientes, reverberación y bucle sin corte. Sin dependencias.
const SR = 44100, TAU = Math.PI * 2;
let seed = 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, noise = () => rnd() * 2 - 1;
const hz = m => 440 * 2 ** ((m - 69) / 12), buf = s => new Float32Array(Math.max(1, Math.round(s * SR)));
const NOTE = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const midi = n => { const m = /^([a-g])([#b]?)(\d)$/.exec(n); if (!m) throw new Error('nota ' + n); return NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1); };
const lp = (b, f) => { const k = 1 - Math.exp(-TAU * f / SR); let y = 0; for (let i = 0; i < b.length; i++) b[i] = y += k * (b[i] - y); return b; };
const hp = (b, f) => { const l = lp(b.slice(), f); for (let i = 0; i < b.length; i++) b[i] -= l[i]; return b; };
const fadeOut = (b, s) => { const n = Math.min(b.length, Math.round(s * SR)); for (let i = 0; i < n; i++) b[b.length - 1 - i] *= i / n; return b; };

// Cuerda pulsada (Karplus-Strong). t: segundos de caída; br: brillo; pick: punto de ataque; bend: subida inicial en semitonos; buzz: zumbido (sawari)
function pluck(m, d, { t = 2.5, br = .5, pick = .13, bend = 0, buzz = 0, body = 0, hit = 0, max = 4 }) {
  const f = hz(m), len = Math.min(max, d + t * .8), o = buf(len), P = SR / f, N = Math.ceil(P) + 4, line = new Float32Array(N);
  let e = buf(P / SR + .001); for (let i = 0; i < e.length; i++) e[i] = noise(); lp(e, 1500 + br * 9000); const e0 = e.slice(), k = Math.max(1, Math.round(e.length * pick)); for (let i = 0; i < e.length; i++) e[i] = e0[i] - e0[(i + k) % e.length];
  const loss = 10 ** (-3 / (f * t)), s = .5 - br * .42; let w = 0, y1 = 0, ap = 0;
  for (let i = 0; i < o.length; i++) {
    const b = bend ? 2 ** (bend * Math.exp(-i / SR / .05) / 12) : 1, D = P / b - s, di = Math.floor(D), fr = D - di;
    const r = j => line[((w - j) % N + N) % N]; let x = r(di) * (1 - fr) + r(di + 1) * fr;
    const y = ((1 - s) * x + s * y1) * loss; y1 = x; let v = y + (i < e.length ? e[i] : 0);
    if (buzz) v = v > .25 ? .25 + (v - .25) * (1 - buzz * .5) : v;
    line[w] = v; w = (w + 1) % N; o[i] = v;
  }
  if (body) { const l = lp(o.slice(), 420); for (let i = 0; i < o.length; i++) o[i] = o[i] * (1 - body * .4) + l[i] * body; }
  if (hit) for (let i = 0; i < SR * .03; i++) o[i] += noise() * hit * Math.exp(-i / SR / .006);
  return fadeOut(o, .08);
}
// Viento: armónicos + soplo, con ataque desde abajo y vibrato que crece
function wind(m, d, { h = [1, .35, .18, .06], breath = .12, vib = .25, vf = 5, scoop = .7, a = .07, r = .16 }) {
  const f = hz(m), o = buf(d + r), n = buf(d + r); let p = 0;
  for (let i = 0; i < n.length; i++) n[i] = noise(); hp(lp(n, f * 2.2), f * .7);
  for (let i = 0; i < o.length; i++) {
    const t = i / SR, vv = vib * Math.min(1, Math.max(0, (t - .25) / .5)), sm = -scoop * Math.exp(-t / .045) + vv * Math.sin(TAU * vf * t);
    p += TAU * f * 2 ** (sm / 12) / SR; let x = 0; for (let k = 0; k < h.length; k++) x += h[k] * Math.sin(p * (k + 1));
    const env = Math.min(1, t / a) * (t > d ? Math.max(0, 1 - (t - d) / r) : 1) * (1 + vv * .5 * Math.sin(TAU * vf * t));
    o[i] = env * (x * .6 + n[i] * breath * 4 * (1 + 2 * Math.exp(-t / .05)));
  }
  return o;
}
const additive = (parts, len, a = .002) => { const o = buf(len); for (const [f, g, t] of parts) { if (f > SR * .45) continue; const w = TAU * f / SR, ph = rnd() * TAU; for (let i = 0; i < o.length; i++) o[i] += g * Math.sin(w * i + ph) * Math.exp(-i / SR / t); } for (let i = 0; i < a * SR; i++) o[i] *= i / (a * SR); return fadeOut(o, .05); };
// Oscilador rico (cuerdas, bajo, solista de sintetizador)
function saws(m, d, { det = [0], a = .01, r = .2, cut = 2000, sq = 0, sub = 0, dec = 0, vib = 0 }) {
  const o = buf(d + r); for (const c of det) { const f = hz(m + c / 100), ph = rnd(); let p = ph; for (let i = 0; i < o.length; i++) { const dt = f / SR * (vib ? 1 + vib * .01 * Math.sin(TAU * 5.2 * i / SR) : 1); p += dt; if (p >= 1) p--; const bl = q => q < dt ? (q /= dt, q + q - q * q - 1) : q > 1 - dt ? (q = (q - 1) / dt, q * q + q + q + 1) : 0; const q2 = (p + .5) % 1; o[i] += sq ? (p < .5 ? 1 : -1) + bl(p) - bl(q2) : 2 * p - 1 - bl(p); } }
  if (sub) { const w = TAU * hz(m) / SR; for (let i = 0; i < o.length; i++) o[i] += sub * Math.sin(w * i); }
  lp(lp(o, cut), cut * 1.5);
  for (let i = 0; i < o.length; i++) { const t = i / SR; o[i] *= Math.min(1, t / a) * (t > d ? Math.max(0, 1 - (t - d) / r) : 1) * (dec ? .35 + .65 * Math.exp(-t / dec) : 1) / det.length; }
  return o;
}
function fm(m, d, { ratio = 14, idx = .5, idt = .25, t = 1.4, r = .3, trem = 0 }) {
  const f = hz(m), o = buf(d + r); for (let i = 0; i < o.length; i++) { const s = i / SR, env = Math.min(1, s / .003) * Math.exp(-s / t) * (s > d ? Math.max(0, 1 - (s - d) / r) : 1); o[i] = env * (Math.sin(TAU * f * s + idx * Math.exp(-s / idt) * Math.sin(TAU * f * ratio * s)) + .3 * Math.sin(TAU * f * s + .8 * Math.exp(-s / .5) * Math.sin(TAU * f * s))) * (trem ? 1 - trem * (.5 + .5 * Math.sin(TAU * 4.5 * s)) : 1); }
  return o;
}
const drum = (f0, f1, t, nz = .2, nt = .02, sweep = .04) => { const o = buf(t * 4); let p = 0; for (let i = 0; i < o.length; i++) { const s = i / SR; p += TAU * (f1 + (f0 - f1) * Math.exp(-s / sweep)) / SR; o[i] = Math.sin(p) * Math.exp(-s / t) + nz * noise() * Math.exp(-s / nt); } return fadeOut(o, .02); };
const hiss = (t, lo, hi, len = t * 5) => { const o = buf(len); for (let i = 0; i < o.length; i++) o[i] = noise() * Math.exp(-i / SR / t); return hp(lp(lp(o, hi), hi), lo); };
const mix2 = (a, b, g = 1) => { const o = a.length >= b.length ? a : (() => { const n = new Float32Array(b.length); n.set(a); return n; })(); for (let i = 0; i < b.length; i++) o[i] += b[i] * g; return o; };

const INST = {
  koto: (m, d) => pluck(m, d, { t: 3.2, br: .62, pick: .1, bend: .12, body: .35 }),
  kotob: (m, d) => pluck(m, d, { t: 2.8, br: .55, pick: .1, bend: 1.1, body: .35 }),
  shami: (m, d) => pluck(m, Math.min(d, .5), { t: .9, br: .8, pick: .05, bend: .2, buzz: .5, body: .5, hit: .5, max: 1.4 }),
  sanshin: (m, d) => pluck(m, Math.min(d, .7), { t: 1.1, br: .55, pick: .08, bend: .15, body: .6, hit: .25, max: 1.8 }),
  arpa: (m, d) => pluck(m, d, { t: 3.5, br: .35, pick: .3, body: .5 }),
  guit: (m, d) => pluck(m, Math.min(d, .25), { t: .7, br: .7, pick: .2, max: .6 }),
  shaku: (m, d) => wind(m, d, { breath: .2, vib: .35, vf: 4.6, scoop: 1.1, a: .09 }),
  fue: (m, d) => wind(m, d, { h: [1, .5, .12, .1], breath: .08, vib: .18, vf: 6, scoop: .5, a: .03, r: .07 }),
  flauta: (m, d) => wind(m, d, { h: [1, .3, .1], breath: .05, vib: .2, vf: 5.2, scoop: .2, a: .05 }),
  piano: (m, d) => { const f = hz(m), P = []; for (let k = 1; k <= 9; k++) { const q = f * k * Math.sqrt(1 + .0004 * k * k), t = 3.2 * (60 / m) ** 2 / (1 + k * .35); P.push([q, .5 / k ** 1.35, t], [q * 1.0007, .3 / k ** 1.35, t * 1.3]); } return fadeOut(additive(P, d + .7, .004), .5); },
  ep: (m, d) => fm(m, d, { idx: .35, trem: .25 }),
  celesta: (m, d) => { const f = hz(m); return additive([[f, .7, 1.2], [f * 2, .12, .6], [f * 4, .28, .35], [f * 6.8, .05, .08]], 2.6); },
  marimba: (m, d) => { const f = hz(m); return additive([[f, .9, .35], [f * 3.93, .25, .09], [f * 9.2, .08, .03]], 1.2, .001); },
  cuerdas: (m, d) => saws(m, d, { det: [-9, -3, 4, 10], a: .35, r: .7, cut: 1500, vib: .25 }),
  arcos: (m, d) => saws(m, d, { det: [-6, 5], a: .06, r: .2, cut: 2400, vib: .3 }),
  sho: (m, d) => { const o = saws(m, d, { det: [-2, 3], a: .9, r: 1.2, cut: 2600, sq: 1 }); return hp(o, 300); },
  bajo: (m, d) => saws(m, d * .9, { a: .006, r: .06, cut: 520, sub: 1.1, dec: .35 }),
  contra: (m, d) => pluck(m, d, { t: 1.8, br: .15, pick: .25, body: 1, max: 2.2 }),
  lead: (m, d) => saws(m, d * .92, { det: [-5, 5], a: .008, r: .1, cut: 3200, sq: 1, vib: .35 }),
  pulso: (m, d) => saws(m, d * .55, { a: .003, r: .05, cut: 2600, dec: .12 }),
  metal: (m, d) => saws(m, d * .9, { det: [-7, 0, 6], a: .03, r: .12, cut: 2300, dec: .5 }),
};
// Percusión: letra → sonido
const PERC = {
  O: () => drum(120, 62, .42, .5, .012), o: () => drum(170, 98, .22, .4, .01), k: () => mix2(drum(900, 780, .025, .6, .006), hiss(.02, 1500, 7000), .6),
  s: () => mix2(drum(420, 330, .07, .5, .012, .01), hiss(.03, 1200, 6000), .3), c: () => additive([[2350, .3, .16], [3720, .28, .12], [5480, .2, .08], [7100, .12, .05]], .7, .001),
  B: () => drum(150, 48, .16, .25, .005, .025), S: () => mix2(drum(230, 180, .07, .1), hiss(.09, 900, 8000), 1.6), h: () => hiss(.025, 6500, 14000, .1), H: () => hiss(.12, 6500, 14000, .45),
  p: () => { const o = hiss(.045, 900, 3500, .25), q = buf(.3); [0, .011, .023].forEach((t, j) => { for (let i = 0; i < o.length; i++) q[i + Math.round(t * SR)] += o[i] * (j === 2 ? 1 : .6); }); return q; },
  x: () => hiss(.03, 3500, 9000, .12), t: () => drum(1900, 1700, .012, .15, .003), W: () => mix2(drum(700, 520, .05, .3, .008), drum(330, 300, .09, 0), .8),
  G: () => additive([[88, .7, 5], [176.5, .5, 4], [212, .4, 3.2], [298, .3, 2.2], [415, .2, 1.4], [560, .14, .9], [745, .1, .5]], 9, .004), r: () => additive([[2093, .4, 1.1], [4186.5, .16, .7], [5790, .12, .4], [8800, .06, .2]], 2.2, .001),
};
// Ambientes: se calculan sobre la duración exacta del bucle para que también empalmen
function ambient(kind, L) {
  const n = Math.round(L * SR), l = new Float32Array(n), r = new Float32Array(n), cyc = k => i => Math.sin(TAU * k * i / n);
  const nz = (lo, hi) => { const b = new Float32Array(n + SR); for (let i = 0; i < b.length; i++) b[i] = noise(); lp(b, hi); hp(b, lo); const o = b.subarray(0, n).slice(); for (let i = 0; i < SR; i++) { const k = i / SR; o[i] = b[i] * Math.sqrt(k) + b[n + i] * Math.sqrt(1 - k); } return o; };
  const bird = (t0, f, k, pan) => { for (let j = 0; j < k; j++) { let p = 0; for (let i = 0; i < SR * .09; i++) { const s = i / SR, q = (Math.round((t0 + j * .15) * SR) + i) % n; p += TAU * (f + 900 * Math.sin(s * 38 + j)) / SR; const v = Math.sin(p) * Math.sin(Math.PI * s / .09) * .16; l[q] += v * (1 - pan); r[q] += v * pan; } } };
  if (kind === 'olas') { const a = nz(120, 1100), b = nz(150, 1300), K = Math.round(L / 8), e = cyc(K), e2 = cyc(K + 1); for (let i = 0; i < n; i++) { const g = .12 + .88 * ((e(i) + 1) / 2) ** 2.5, h = .12 + .88 * ((e2(i) + 1) / 2) ** 2.5; l[i] = a[i] * g; r[i] = b[i] * h; } }
  if (kind === 'agua') { const a = nz(500, 3200), b = nz(600, 3600), e = cyc(Math.round(L / 3)); for (let i = 0; i < n; i++) { l[i] = a[i] * (.4 + .06 * e(i)); r[i] = b[i] * (.4 - .06 * e(i)); } }
  if (kind === 'viento') { const a = nz(200, 700), b = nz(220, 800), e = cyc(Math.round(L / 9)), e2 = cyc(Math.round(L / 13)); for (let i = 0; i < n; i++) { l[i] = a[i] * (.5 + .4 * e(i)); r[i] = b[i] * (.5 + .4 * e2(i)); } }
  if (kind === 'pajaros' || kind === 'bosque') { for (let t = 1; t < L - 1; t += 2.2 + rnd() * 3.5) bird(t, 2900 + rnd() * 1700, 2 + Math.floor(rnd() * 4), .15 + rnd() * .7); if (kind === 'bosque') { const a = ambient('agua', L); for (let i = 0; i < n; i++) { l[i] += a[0][i] * .5; r[i] += a[1][i] * .5; } } }
  if (kind === 'cigarras') { const K = Math.round(L / 7), e = cyc(K), e2 = cyc(K + 1), a = nz(3800, 5200), b = nz(3900, 5400); for (let i = 0; i < n; i++) { const m = .6 + .4 * Math.sin(TAU * Math.round(17 * L) * i / n); l[i] = a[i] * m * (.3 + .3 * e(i)); r[i] = b[i] * m * (.3 + .3 * e2(i)); } }
  if (kind === 'tren') { const a = nz(60, 380), b = nz(60, 420); for (let i = 0; i < n; i++) { l[i] = a[i] * .9; r[i] = b[i] * .9; } }
  return [l, r];
}
// Reverberación (Schroeder/Freeverb)
function reverb(inp, size, damp) {
  const run = off => { const o = new Float32Array(inp.length); for (const c of [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617]) { const N = c + off, b = new Float32Array(N); let w = 0, f = 0; for (let i = 0; i < inp.length; i++) { const y = b[w]; f = y * (1 - damp) + f * damp; b[w] = inp[i] + f * size; w = w + 1 === N ? 0 : w + 1; o[i] += y; } }
    for (const c of [556, 441, 341, 225]) { const N = c + off, b = new Float32Array(N); let w = 0; for (let i = 0; i < o.length; i++) { const y = b[w]; b[w] = o[i] + y * .5; o[i] = y - o[i]; w = w + 1 === N ? 0 : w + 1; } } return o; };
  return [run(0), run(23)];
}
// ---- partitura: «nota:duración» en corcheas; la duración se hereda; «|» comprueba el compás; acordes con comas; r = silencio
function parse(s, bar) {
  let t = 0, d = 1; const out = [];
  for (const k of s.trim().split(/\s+/)) { if (k === '|') { if (Math.abs(t % bar) > 1e-6) throw new Error(`compás ${t / bar} en: ${s.slice(0, 60)}`); continue; } const [n, x] = k.split(':'); if (x) d = +x; if (n !== 'r') out.push({ t, d, m: n.split(',').map(midi) }); t += d; }
  if (Math.abs(t % bar) > 1e-6) throw new Error('compás final ' + t + ' ' + s.slice(0, 60)); return { ev: out, len: t };
}
const QUAL = { '': [0, 4, 7], m: [0, 3, 7], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10], 7: [0, 4, 7, 10], sus: [0, 5, 7], 5: [0, 7, 12] };
const chord = c => { const m = /^([A-G])([#b]?)(.*)$/.exec(c); return { root: midi(m[1].toLowerCase() + m[2] + '2'), q: QUAL[m[3]] }; };
// Acompañamiento: pat = índices de nota del acorde por paso («.» silencio, «-» alarga); step en corcheas
function comp(chords, bar, pat, { step = 1, oct = 1 } = {}) {
  const ev = [], P = pat.split(' ');
  chords.trim().split(/\s+/).forEach((c, b) => { const { root, q } = chord(c); for (let i = 0; i * step < bar; i++) { const k = P[i % P.length]; if (k === '.' || k === '-') continue; let n = 1; while ((i + n) * step < bar && P[(i + n) % P.length] === '-') n++; ev.push({ t: b * bar + i * step, d: n * step, m: k === '*' ? q.map(x => root + x + 12 * oct) : k.split(',').map(z => root + q[z % q.length] + 12 * (oct + Math.floor(z / q.length))) }); } });
  return { ev, len: chords.trim().split(/\s+/).length * bar };
}
// Mezcla por papeles: cada pista se lleva a un volumen percibido fijo (en dB respecto a la melodía), sin ajustar a ojo
const ROLE = { bajo: -7, contra: -7, cuerdas: -12, arcos: -11, sho: -17, guit: -13, pulso: -12, O: -7, o: -9, B: -6, S: -9, s: -13, c: -21, h: -20, x: -21, t: -18, k: -17, r: -21, G: -8, W: -13, p: -15 };
function loud(b) { // sonoridad: graves profundos fuera, agudos realzados; media de los tramos de 50 ms que suenan
  const x = hp(b.slice(), 60), y = hp(x.slice(), 1500), H = Math.round(SR * .05), r = []; for (let i = 0; i + H < x.length; i += H) { let q = 0; for (let j = i; j < i + H; j++) q += (x[j] + .6 * y[j]) ** 2; r.push(q / H); }
  const mx = Math.max(...r), on = r.filter(v => v > mx / 16); return Math.sqrt(on.reduce((a, v) => a + v, 0) / on.length);
}
function render(song) {
  const { bpm, bar = 8, bars, parts, amb = [], rev = .84, damp = .35, tail = 6, level = .15 } = song, e = 30 / bpm, L = bars * bar * e, n = Math.round(L * SR), N = n + Math.round(tail * SR);
  const l = new Float32Array(N), r = new Float32Array(N), w = new Float32Array(N), cache = {}, seen = new Set();
  let hits = []; const put = (s, t, g, pan, rv) => hits.push([s, t, g, pan, rv]);
  const flush = db => { const m = new Float32Array(N); for (const [s, t, g] of hits) { const i0 = Math.max(0, Math.round(t * SR)); for (let i = 0; i < s.length && i0 + i < N; i++) m[i0 + i] += s[i] * g; } const k = .1 * 10 ** (db / 20) / loud(m); for (const [s, t, g, pan, rv] of hits) add(s, t, g * k, pan, rv); hits = []; };
  const add = (s, t, g, pan, rv) => { const i0 = Math.max(0, Math.round(t * SR)), a = g * Math.cos(pan * Math.PI / 2), b = g * Math.sin(pan * Math.PI / 2); for (let i = 0; i < s.length && i0 + i < N; i++) { l[i0 + i] += s[i] * a; r[i0 + i] += s[i] * b; w[i0 + i] += s[i] * g * rv; } };
  for (const p of parts) {
    const { i, db = 0, pan = .5, rv = .25, at = 0, tr = 0, hum = .008, swing = 0 } = p, base = at * bar * e;
    if (p.perc) { const st = p.step || 1, reps = p.bars || bars - at, P = p.perc.replace(/[\s|]/g, ''), one = {}; for (let q = 0; q * st < reps * bar; q++) { const c = P[q % P.length]; if (c === '.') continue; const s = one[c] = one[c] || PERC[c](); put(s, base + q * st * e + (st < 1 && q % 2 ? swing * st * e : 0) + rnd() * .004, (.85 + .15 * rnd()) * (q * st % (bar / 2) ? .82 : 1), pan, rv); } flush(ROLE[P.replace(/\./g, '')[0]] + db); continue; }
    const S = typeof p.s === 'string' ? parse(p.s, bar) : p.s;
    if ((at * bar + S.len) > bars * bar + 1e-6) throw new Error('se pasa ' + i);
    for (const x of S.ev) x.m.forEach((m, j) => { const key = i + (m + tr) + '/' + x.d; const s = cache[key] = cache[key] || INST[i](m + tr, x.d * e); put(s, base + x.t * e + rnd() * hum + j * (p.roll || 0), (.86 + .14 * rnd()) * (x.t % (bar / 2) ? .9 : 1), pan, rv); });
    const mel = typeof p.s === 'string'; flush((mel ? (seen.has(at) ? -5 : 0) : ROLE[i] ?? -9) + db); if (mel) seen.add(at);
  }
  const [wl, wr] = reverb(w, rev, damp); for (let i = 0; i < N; i++) { l[i] += wl[i] * .03; r[i] += wr[i] * .03; }
  for (let i = n; i < N; i++) { l[i - n] += l[i]; r[i - n] += r[i]; }           // la cola suena sobre el principio: bucle sin corte
  let a = l.subarray(0, n), b = r.subarray(0, n), sq = 0; for (let i = 0; i < n; i++) sq += (a[i] * a[i] + b[i] * b[i]) / 2; const g = level / Math.sqrt(sq / n);
  for (let i = 0; i < n; i++) { a[i] *= g; b[i] *= g; }
  for (const [k, v] of amb) { const [x, y] = ambient(k, L); let s = 0; for (let i = 0; i < n; i++) s += x[i] * x[i]; const q = v * level / Math.sqrt(s / n); for (let i = 0; i < n; i++) { a[i] += x[i] * q; b[i] += y[i] * q; } }
  let pk = 0; for (let i = 0; i < n; i++) { a[i] = Math.tanh(a[i] * 1.05); b[i] = Math.tanh(b[i] * 1.05); pk = Math.max(pk, Math.abs(a[i]), Math.abs(b[i])); }
  if (![...a.subarray(0, 1000)].every(Number.isFinite) || !(pk > .05)) throw new Error('audio no válido');
  return { l: a, r: b, L: n / SR, pk };
}
module.exports = { SR, parse, comp, render, INST, setSeed: s => seed = s };
