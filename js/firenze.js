'use strict';
// ============================================================
//  FLORENCIA: edificios, objetos, plantas, gente y retos.
//  Se suma a lo de Roma (roma.js y escenario.js), que define el formato.
// ============================================================

// ---------- edificios ----------
// mármol blanco de Carrara con recuadros verdes de Prato y franjas rosas de Maremma
const marmo = (P, x, y, w, h, o = {}) => P.part().scan(x, y, x + w, y + h, (i, X, Y) => {
  const a = X - x, b = Y - y; if (a < 0 || b < 0 || a >= w || b >= h) return; const cw = w / Math.max(1, Math.round(w / (o.cw || 12))), ch = o.ch || 20, u = a % cw, v = b % ch; let r = 'plaster', l = T5(3) - (o.sh || 0);
  if (v < 2) { r = 'rosa'; l = T5(v < 1 ? 3 : 2) - (o.sh || 0); } else if ((u >= 2 && u < 3 || u >= cw - 3 && u < cw - 2) && v > 3 && v < ch - 2 || (v >= 4 && v < 5 || v >= ch - 3 && v < ch - 2) && u >= 2 && u < cw - 2) { r = 'copper'; l = T5(1) - (o.sh || 0) / 2; } else if (a < 1) l = T5(4); else if (a > w - 2) l = T5(1); P.put(i, RID[r], clamp(l, .02, .98)); });
const oculo = (P, x, y, r) => P.part().ell(x, y, r + 2, r + 2, 'plaster', { k: 0, b: .4 }).ell(x, y, r + 1, r + 1, 'copper', { k: 0, b: -.1 }).ell(x, y, r, r, 'glass', { k: 0, b: -.2 }).ell(x, y, r * .35, r * .35, 'glow', { k: 0, b: .1 }), rayos = (P, x, y, r) => { for (let k = 0; k < 8; k++) P.line(x, y, x + Math.cos(k * .785) * r, y + Math.sin(k * .785) * r, 'plaster', .7, .5); };
const portal = (P, x, w, h) => { fronton(P, x, w / 2 + 4, -h + 1, 13, 'plaster', 4); P.ell(x, -h - 4, 2.4, 2.4, 'blue', { k: 0 }); arch(P.part(), x - w / 2 - 2, 0, w + 4, h + 1, 'rosa', T5(2), 'plaster'); arch(P, x - w / 2, 0, w, h - 1, 'dark', T5(1)); P.rect(x - w / 2, -h + w / 2 + 2, w, h - w / 2 - 2, 'wood', (a, b) => T5(Math.abs(a - w / 2) < .7 ? 0 : b % 6 < 1 ? 1 : a % 4 < 1 ? 1 : 2)); P.ell(x, -h + w / 2 - 1, w / 2 - 2, 3.4, 'gold', { k: 0 }); };
Object.assign(ST, {
  // casa florentina: enlucido, planta baja almohadillada, ventanas de arco con piedra gris y alero muy volado
  casaf: { h: (W, o) => 26 + (o.n || 2) * 21 + (o.torre ? 34 : 16), m: 9, fn(P, W, D, o) {
    const n = o.n || 2, H = 26 + n * 21, d = o.door === undefined ? null : o.door * 16 + 8; P.rect(0, -H, W, H, o.col || 'crema', (x, y, X, Y) => T5(x < 1 ? 4 : x >= W - 3 ? 1 : h01(X >> 2, Y >> 1, 7) > .95 ? 2 : 3));
    P.rect(0, -25, W, 25, 'ruina', (x, y, X, Y) => { const f = Math.floor(y / 6), q = (x + (f & 1) * 6) % 12; return T5(y % 6 < 1 ? 4 : y % 6 >= 5 || q < 1 ? 1 : x >= W - 3 ? 1 : h01(X >> 3, f, 5) > .8 ? 2 : 3); }); P.rect(-1, -27, W + 2, 3, 'stone', (a, b) => T5(b < 1 ? 4 : b > 1.9 ? 1 : 3));
    for (let k = 0; k < n; k++) { const y = -H + 21 + k * 21; P.rect(0, y + 1, W, 2, 'stone', (a, b) => T5(b < 1 ? 3 : 1)); for (let x = 9; x < W - 12; x += 18) { const q = hash(x, k, W + n); arch(P.part(), x - 1, y, 10, 15, 'stone', T5(2), 'stone'); arch(P, x + 1, y, 6, 12, q % 5 === 0 ? 'glow' : 'glass', (a, b) => T5(a < 1 || b < 2 ? 0 : (a + b) % 7 < 1 ? 3 : 1)); P.rect(x + 3.5, y - 9, 1, 9, 'white', T5(3)); if (q % 4 === 1 && !o.awn) P.part().rect(x - 1, y - 3, 10, 3, 'leaf', (a, b) => T5(b < 1 ? 4 : 2)); } }
    for (let x = 8; x < W - 12; x += 18) if (d === null || Math.abs(x + 5 - d) > 14) { if (o.awn) P.part().rect(x - 2, -21, 14, 17, 'wood', T5(1)).rect(x - 1, -20, 12, 14, 'glow', (a, b) => T5((a + b) % 9 < 2 ? 4 : b > 9 ? 2 : 3)); else { P.part().rect(x, -20, 9, 9, 'stone', T5(2)).rect(x + 1, -19, 7, 7, 'black', (a, b) => T5(a % 2 < 1 || b % 3 < 1 ? 3 : 0)); } }
    if (d !== null) portone(P, d, 0, 13, 21, o.puerta || 'wood'); if (o.awn) toldo(P, 5, -30, W - 10, o.awn);
    if (o.txt) { const w = o.txt.length * 4 + 7, cx = W / 2; P.part().rect(cx - w / 2, -40, w, 9, 'dark', (a, b) => T5(b < 1 || a < 1 ? 3 : 1)); P.text(o.txt, cx, -35.5, 'glow', T5(4)); }
    P.part().rect(-6, -H - 1, W + 12, 4, 'wood', (a, b, X) => T5(b < 1 ? 2 : X % 5 < 2 ? 3 : 0)); P.light(0, -H + 3, W, 3, -.2); tejado(P, -7, -H - 13, W + 14, 13); if (o.torre) { P.part().rect(W - 30, -H - 24, 20, 12, o.col || 'crema', a => T5(a < 1 ? 4 : a > 17 ? 1 : 3)); [-27, -19].forEach(x => arch(P, W + x, -H - 13, 6, 9, 'dark', T5(1))); tejado(P, W - 33, -H - 31, 26, 8); }
  } },
  // Santa Maria del Fiore: fachada de mármol, cúpula de Brunelleschi y campanario de Giotto a la derecha
  duomo: { h: () => 212, m: 6, fn(P, W) {
    const F = 150, c = 74, dy = -110, R = 54; P.rect(c - 50, -132, 100, 60, 'plaster', (x, y) => T5(x < 14 ? 4 : x > 82 ? 1 : 3)); for (const [x, s] of [[c - 50, .02], [c - 18, 0], [c + 18, .14]]) marmo(P, x, -132, x === c - 18 ? 36 : 32, 26, { ch: 26, cw: 32, sh: s }); [c - 34, c, c + 34].forEach(x => oculo(P, x, -118, 5)); P.part().rect(c - 53, -135, 106, 4, 'plaster', (a, b) => T5(b < 1 ? 4 : b > 2 ? 1 : 3));
    P.part().scan(c - R, -196, c + R, -134, (i, x, y, X, Y) => { const v = (-134 - y) / 60, hw = 51 * Math.sqrt(Math.max(0, 1 - v ** 2.15)) + 1.5 * (1 - v), u = (x - c) / hw; if (Math.abs(u) > 1 || v < 0 || v > 1) return; let rib = 9; for (const q of [-.985, -.42, .42, .985]) rib = Math.min(rib, Math.abs(u - q) * hw); if (rib < 1.5) P.put(i, RID.plaster, T5(u < .5 ? 4 : 2)); else { const f = u < -.42 ? .72 : u < .42 ? .6 : .36; P.put(i, RID.teja, clamp(f + (Y % 3 === 0 ? -.13 : 0) + (X + (Y / 3 | 0) % 2 * 2) % 5 * .012 + v * .08, .03, .97)); } });
    P.part().rect(c - 8, -198, 16, 6, 'plaster', (a, b) => T5(b < 1 ? 4 : a > 12 ? 1 : 3)); P.rect(c - 5, -206, 10, 9, 'plaster', a => T5(a < 2 ? 4 : a % 3 < 1 ? 1 : a > 8 ? 1 : 3)); P.part().poly([[c - 6, -205], [c, -213], [c + 6, -205]], 'plaster', { l: x => T5(x < c ? 4 : 2) }).ell(c, -214, 2.2, 2.2, 'gold');
    marmo(P, 0, -66, F, 66, { cw: 13, ch: 22 }); marmo(P, 38, -104, 72, 40, { cw: 12, ch: 20 }); P.part().poly([[4, -66], [38, -88], [38, -66]], 'plaster', { l: T5(3) }).poly([[110, -88], [144, -66], [110, -66]], 'plaster', { l: T5(2) }); fronton(P, c, 38, -104, 17, 'plaster', 3); P.ell(c, -110, 4, 4, 'gold', { k: .3 });
    oculo(P, c, -84, 11); rayos(P, c, -84, 11); oculo(P, 20, -56, 5); oculo(P, 128, -56, 5); P.part().rect(38, -68, 72, 7, 'plaster', (a, b) => T5(b < 1 ? 4 : b > 5 ? 1 : 3)); for (let i = 0; i < 11; i++) P.part().cap(42 + i * 6.4, -62, 42 + i * 6.4, -65, 1.5, 1.2, 'white').ell(42 + i * 6.4, -67, 1.1, 1.2, 'white');
    [2, 38, 110, 146].forEach(x => { P.part().rect(x - 3, -92 + (x < 9 || x > 140 ? 24 : 0), 6, 92 - (x < 9 || x > 140 ? 24 : 0), 'plaster', (a, b) => T5(a < 1 ? 4 : a > 4 ? 1 : b % 14 < 2 ? 1 : 3)); P.poly([[x - 3, -92 + (x < 9 || x > 140 ? 24 : 0)], [x, -100 + (x < 9 || x > 140 ? 24 : 0)], [x + 3, -92 + (x < 9 || x > 140 ? 24 : 0)]], 'plaster', { l: T5(4) }); }); portal(P, c, 20, 38); portal(P, 20, 13, 28); portal(P, 128, 13, 28); P.part().rect(-2, -3, F + 4, 3, 'trav', (a, b) => T5(b < 1 ? 4 : 2));
    const t = 162, w = 38; marmo(P, t, -178, w, 178, { cw: 19, ch: 18 }); [[-178, 3, 30], [-134, 2, 26], [-98, 2, 24]].forEach(([y, k, h]) => { P.part().rect(t - 2, y - 2, w + 4, 4, 'plaster', (a, b) => T5(b < 1 ? 4 : b > 2 ? 1 : 3)); const q = k === 3 ? [4, 14, 24] : [6, 22]; q.forEach(x => { arch(P.part(), t + x, y + h + 7, 10, h, 'black', T5(1), 'plaster'); P.rect(t + x + 4.5, y + 14, 1, h - 7, 'plaster', T5(4)); }); }); P.part().rect(t - 4, -184, w + 8, 6, 'plaster', (a, b, X) => T5(b < 1 ? 4 : b > 3 ? (X % 4 < 2 ? 0 : 2) : 3)); [0, w - 5].forEach(x => P.part().rect(t + x, -178, 5, 178, 'plaster', (a, b) => T5(a < 1 ? 4 : a > 3 ? 1 : b % 18 < 2 ? 1 : 3))); arch(P.part(), t + 13, 0, 12, 20, 'wood', T5(1), 'plaster');
  } },
  // Baptisterio: octógono con tres caras a la vista y la Puerta del Paraíso
  battistero: { h: () => 92, m: 5, fn(P, W) {
    const c = W / 2, a = W * .24; marmo(P, 0, -52, a, 50, { ch: 24, cw: 12, sh: -.02 }); marmo(P, W - a, -52, a, 50, { ch: 24, cw: 12, sh: .2 }); marmo(P, a, -56, W - a * 2, 56, { ch: 26, cw: 17 }); [a, W - a].forEach(x => P.part().rect(x - 2, -57, 4, 57, 'copper', (q, b) => T5(b % 8 < 4 ? 1 : 3))); [c - 15, c + 5].forEach(x => arch(P.part(), x, -31, 10, 14, 'dark', T5(1), 'plaster')); arch(P.part(), 5, -31, 8, 13, 'dark', T5(1), 'plaster'); arch(P.part(), W - 13, -31, 8, 13, 'dark', T5(0), 'plaster');
    P.part().rect(c - 9, -25, 18, 25, 'plaster', T5(4)).rect(c - 7, -23, 14, 23, 'gold', (x, y) => T5(Math.abs(x - 7) < .6 ? 0 : x % 7 < 1 || y % 5 < 1 ? 1 : (x * 3 + y * 2 | 0) % 5 < 2 ? 4 : 3)); P.part().poly([[-3, -51], [a, -57], [W - a, -57], [W + 3, -51], [W + 2, -58], [W - a, -64], [a, -64], [-2, -58]], 'plaster', { l: (x, y, u, v) => T5(v < .3 ? 4 : v > .8 ? 1 : 3) });
    [[-1, a, c - 5, .72], [a, W - a, 0, .6], [W - a, W + 1, 0, .4]].forEach(([x0, x1, , l], i) => P.part().poly([[x0, i === 1 ? -63 : -58], [x1, i === 1 ? -63 : i ? -58 : -63], [c + 4, -82], [c - 4, -82]], 'trav', { l: (x, y, u, v, X, Y) => l + (Y % 4 === 0 ? -.12 : 0) })); P.part().rect(c - 4, -89, 8, 8, 'plaster', q => T5(q % 3 < 1 ? 1 : 4)).poly([[c - 5, -88], [c, -94], [c + 5, -88]], 'plaster', { l: T5(3) });
  } },
  // Palazzo Vecchio: piedra almohadillada, galería almenada y torre de Arnolfo
  vecchio: { h: () => 188, m: 6, fn(P, W) {
    const piedra = (x, y, w, h, sh = 0) => P.part().rect(x, y, w, h, 'ruina', (a, b, X, Y) => { const f = Math.floor(b / 6), q = (a + (f & 1) * 6) % 12; return T5(b % 6 < 1 ? 4 : b % 6 >= 5 || q < 1 ? 1 : h01(X >> 3, f, 5) > .75 ? 2 : 3) - sh - (a > w - 4 ? .2 : 0); }), merli = (x, y, w) => { for (let q = 0; q + 6 <= w; q += 10) { P.part().rect(x + q, y - 8, 7, 9, 'ruina', a => T5(a < 1 ? 4 : a > 5 ? 1 : 3)); P.cut(x + q + 2, y - 8, 3, 2); } }, mensole = (x, y, w) => { for (let q = 1; q + 6 < w; q += 8) arch(P.part(), x + q, y + 8, 7, 8, 'dark', T5(1), 'trav'); };
    piedra(0, -92, W, 92); [-70, -44].forEach(y => { P.part().rect(0, y + 15, W, 2, 'trav', (a, b) => T5(b < 1 ? 4 : 1)); for (let x = 9; x < W - 14; x += 23) { arch(P.part(), x, y + 14, 15, 19, 'trav', T5(3), 'trav'); arch(P, x + 1.5, y + 13, 5.5, 12, 'glass', T5(1)); arch(P, x + 8, y + 13, 5.5, 12, 'glass', T5(1)); P.ell(x + 7.5, y - 2, 1.4, 1.4, 'red', { k: 0 }); } });
    P.part().rect(-4, -110, W + 8, 18, 'ruina', (a, b) => T5(b < 1 ? 4 : b > 14 ? 1 : a > W + 4 ? 1 : 3)); mensole(-3, -100, W + 6); for (let i = 0; i < Math.floor(W / 17); i++) P.part().rect(3 + i * 17, -107, 7, 6, ['red', 'white', 'blue', 'gold', 'verm'][i % 5], (a, b) => T5(b > 4 ? 1 : a < 3.5 ? 3 : 4)); merli(-4, -110, W + 8);
    const t = W * .56, w = 25; piedra(t, -152, w, 44, -.03); P.part().ell(t + w / 2, -128, 7, 7, 'white', { k: 0, b: .3 }).ell(t + w / 2, -128, 5.6, 5.6, 'blue', { k: 0, b: -.1 }).line(t + w / 2, -128, t + w / 2, -132, 'gold', .8, .6).line(t + w / 2, -128, t + w / 2 + 3, -127, 'gold', .8, .6); P.part().rect(t - 4, -164, w + 8, 12, 'ruina', (a, b) => T5(b < 1 ? 4 : a > w + 4 ? 1 : 3)); mensole(t - 4, -158, w + 8); merli(t - 4, -164, w + 8);
    [t + 3, t + w - 3].forEach(x => columna(P, x, -163, 14, 4, 'ruina')); P.part().rect(t - 1, -181, w + 2, 5, 'ruina', (a, b) => T5(b < 1 ? 4 : 2)); P.part().poly([[t, -181], [t + w / 2, -190], [t + w, -181]], 'copper', { l: x => T5(x < t + w / 2 ? 3 : 1) }); P.rect(t + w / 2 - 3, -174, 6, 6, 'gold', T5(1));
    arch(P.part(), 48.5, 0, 15, 29, 'wood', (a, b) => T5(Math.abs(a - 7.5) < .6 ? 0 : b % 7 < 1 ? 1 : 2), 'trav'); P.part().ell(56, -36, 6, 4, 'blue', { k: .3 }).ell(56, -36, 2.4, 2.4, 'gold'); P.part().rect(-1, -3, W + 2, 3, 'trav', (a, b) => T5(b < 1 ? 4 : 2));
  } },
  // Loggia dei Lanzi: tres grandes arcos con estatuas
  loggia: { h: () => 82, m: 4, fn(P, W) {
    P.rect(0, -66, W, 66, 'ruina', (x, y) => T5(x < 1 ? 4 : x > W - 3 ? 1 : 3)); const a = (W - 8) / 3; for (let i = 0; i < 3; i++) { const x = 6 + i * a; arch(P.part(), x, -4, a - 5, 52, 'dark', (q, b) => T5(b < 12 ? 0 : 1), 'trav'); const s = x + (a - 5) / 2; P.part().rect(s - 4, -14, 8, 10, 'trav', q => T5(q < 1 ? 4 : q > 6 ? 1 : 3)); const r = i === 1 ? 'copper' : 'white'; P.part().cap(s - 1, -14, s, -25, 2.6, 2.8, r).cap(s + 2, -25, s + (i & 1 ? 7 : 5), -32, 1.3, 1, r).cap(s - 2, -24, s - 5, -18, 1.3, 1, r).ell(s, -30, 1.9, 2.2, r); if (i === 1) P.part().ell(s + 7, -34, 1.6, 1.8, r); }
    for (let i = 0; i < 4; i++) columna(P, 4 + i * a, -4, 38, 7, 'ruina'); P.part().rect(-2, -72, W + 4, 7, 'trav', (x, y, X) => T5(y < 1 ? 4 : y > 5 ? 0 : X % 6 < 3 ? 2 : 3)); P.part().rect(-1, -79, W + 2, 7, 'trav', (x, y) => T5(y < 1 ? 4 : x % 5 < 2 && y > 2 && y < 6 ? 0 : 3)); P.rect(-2, -4, W + 4, 4, 'stone', (x, y) => T5(y < 1 ? 4 : y > 2 ? 1 : 3));
  } },
  // Estación de Santa Maria Novella: racionalismo de piedra parda y cascada de cristal
  stazione: { h: () => 62, m: 5, fn(P, W, D, o) {
    P.rect(0, -44, W, 44, 'ruina', (x, y, X, Y) => T5(y < 1 ? 4 : x > W - 3 ? 1 : Y % 6 === 0 || (X + (Y / 6 | 0) % 2 * 7) % 14 === 0 ? 2 : 3)); const c = o.door * 16 + 8, g = 30; P.part().rect(c - g, -52, g * 2, 34, 'metal', T5(1)); for (let x = -g + 2; x < g - 2; x += 7) P.rect(c + x, -50, 6, 30, 'glass', (a, b) => T5(a < 1 ? 4 : (a + b) % 11 < 3 ? 4 : b < 6 ? 3 : 2)); P.part().rect(-3, -20, W + 6, 5, 'stone', (a, b) => T5(b < 1 ? 4 : b > 3 ? 0 : 3)); P.light(0, -15, W, 4, -.2);
    for (let x = 6; x < W - 14; x += 18) if (Math.abs(x + 6 - c) > 16) P.part().rect(x, -14, 13, 12, 'metal', T5(1)).rect(x + 1, -13, 11, 10, 'glow', (a, b) => T5(a % 5 < 1 ? 1 : b < 3 ? 4 : 3)); P.part().rect(c - 9, -15, 18, 15, 'metal', T5(1)).rect(c - 8, -14, 16, 14, 'glass', a => T5(Math.abs(a - 8) < .6 ? 0 : 2)); const t = 'S.M. NOVELLA', w = t.length * 4 + 8; P.part().rect(3, -36, w, 10, 'red', (a, b) => T5(b < 1 ? 3 : 1)); P.text(t, 3 + w / 2, -31, 'white', T5(4)); P.part().ell(W - 16, -31, 8, 8, 'white', { k: 0, b: .35 }).line(W - 16, -31, W - 16, -36, 'black', .1, .6).line(W - 16, -31, W - 12, -30, 'black', .1, .6);
  } },
  // casitas del Ponte Vecchio con el corredor de Vasari encima, y los arcos del puente
  orafi: { h: () => 84, m: 4, fn(P, W) {
    const C = ['ocra', 'crema', 'rosa', 'ocra', 'crema']; for (let i = 0; i * 32 < W; i++) { const x = i * 32, h = 46 + hash(i, 3, 1) % 3 * 5; P.part().rect(x, -h, 32, h, C[i % 5], a => T5(a < 1 ? 4 : a > 29 ? 1 : 3)); P.part().rect(x + 3, -24, 26, 20, 'wood', (a, b) => T5(a < 1 || b < 1 ? 3 : 1)).rect(x + 5, -21, 22, 11, 'glow', (a, b) => T5((a + b) % 9 < 2 ? 4 : 3)); for (let k = 0; k < 5; k++) P.ell(x + 8 + k * 4, -13, 1.3, 1.3, 'gold', { b: .15 }); P.rect(x + 5, -9, 22, 4, 'wood', (a, b) => T5(a % 5 < 1 ? 0 : 2)); P.part().poly([[x + 2, -25], [x + 30, -25], [x + 32, -30], [x, -30]], 'wood', { l: T5(3) }); [x + 7, x + 19].forEach(q => persiana(P, q, -h + 5, 5, 8, hash(q, 1, 2) & 1)); }
    P.part().rect(-1, -68, W + 2, 16, 'crema', (a, b) => T5(b > 13 ? 1 : a < 1 ? 4 : 3)); for (let x = 7; x < W - 6; x += 16) P.part().rect(x, -63, 6, 6, 'stone', T5(2)).rect(x + 1, -62, 4, 4, 'glass', T5(1)); tejado(P, -3, -80, W + 6, 12);
  } },
  arcate: { h: () => 34, m: 0, fn(P, W) { P.rect(0, -32, W, 32, 'ruina', (x, y, X, Y) => T5(y < 2 ? 4 : y < 4 ? 1 : (X + (Y >> 2) * 5) % 13 < 1 || Y % 4 === 0 ? 2 : 3)); const a = W / 3; for (let i = 0; i < 3; i++) { P.part().scan(i * a + 5, -24, (i + 1) * a - 5, 0, (q, x, y, X, Y) => { const u = (x - (i + .5) * a) / (a / 2 - 5); if (Math.abs(u) < 1 && y > -23 * Math.sqrt(1 - u * u)) P.put(q, RID.tevere, y > -4 ? T5((X + Y) % 7 < 2 ? 3 : 2) : T5(0) + (y + 23) / 90); }); } for (let i = 0; i <= 3; i++) P.part().poly([[i * a - 6, 0], [i * a, -13], [i * a + 6, 0]], 'ruina', { l: x => T5(x < i * a ? 4 : 2) }); } },
  // Santo Spirito: fachada lisa de curvas y óculo
  spirito: { h: () => 128, m: 6, fn(P, W, D, o) {
    const c = W / 2; P.part().rect(W - 26, -118, 20, 80, 'ruina', a => T5(a < 1 ? 4 : a > 17 ? 1 : 3)); [-112, -92].forEach(y => arch(P.part(), W - 20, y + 15, 8, 14, 'dark', T5(1), 'trav')); P.part().poly([[W - 28, -118], [W - 16, -128], [W - 4, -118]], 'teja', { l: x => T5(x < W - 16 ? 3 : 2) });
    P.part().scan(0, -96, W, 0, (i, x, y) => { const u = Math.abs(x - c) / c, top = u < .42 ? 92 - u * u * 26 : 87 - Math.sin(clamp((u - .42) / .42) * 1.57) * 34 - (u > .84 ? 2 : 0); if (-y < top) P.put(i, RID.crema, T5(-y > top - 2 ? 4 : x > W - 4 ? 1 : x > c + 20 ? 2.6 : 3)); }); P.part().ell(c, -64, 8, 8, 'stone', { k: 0, b: .1 }).ell(c, -64, 6, 6, 'glass', { k: 0, b: -.25 }); [[c, 14, 27], [c - 34, 10, 20], [c + 34, 10, 20]].forEach(([x, w, h]) => { P.part().rect(x - w / 2 - 2, -h - 2, w + 4, h + 2, 'stone', (a, b) => T5(b < 1 ? 4 : a > w + 1 ? 1 : 3)).rect(x - w / 2, -h, w, h, 'wood', (a, b) => T5(Math.abs(a - w / 2) < .6 ? 0 : b % 7 < 1 ? 1 : 2)); }); P.part().rect(-3, -4, W + 6, 4, 'stone', (a, b) => T5(b < 1 ? 4 : b > 2 ? 1 : 3));
  } },
});

// ---------- objetos ----------
Object.assign(PROP, {
  david: [26, 62, P => { P.rect(-9, -16, 18, 16, 'trav', (a, b) => T5(b < 1 ? 4 : a > 15 || b > 14 ? 1 : 3)); const w = 'white'; P.part().cap(-2, -17, -2.4, -30, 2, 2.6, w).cap(3.6, -17, 2, -30, 1.8, 2.5, w); P.part().cap(-.2, -31, .4, -41, 4.2, 5, w); P.part().cap(-5, -43, -6, -29, 1.7, 1.4, w).cap(5.4, -43, 8, -37, 1.6, 1.3, w).cap(8, -37, 5, -45, 1.3, 1.2, w); P.part().ell(1, -50, 3.4, 4, w).ell(.6, -53, 3.8, 2.4, w, { b: -.15, rag: .1 }); P.dot(2, -50, 'stone', .2); }],
  bici: [28, 20, P => { [-7, 7].forEach(x => P.ell(x, -5, 4.8, 4.8, 'black', { k: 0, b: -.1 }).ell(x, -5, 3.6, 3.6, 'stone', { k: 0, b: .1 })); P.line(-7, -5, -2, -11, 'verm', .6, 1).line(-2, -11, 5, -11, 'verm', .6, 1).line(-1, -5, 5, -11, 'verm', .5, 1).line(7, -5, 5, -14, 'verm', .5, 1).line(-7, -5, -1, -5, 'verm', .5, 1); P.part().rect(-5, -14, 5, 2, 'dark', T5(2)).rect(3, -15, 5, 1.4, 'metal', T5(3)); P.part().rect(8, -14, 6, 5, 'wood', (a, b) => T5(b < 1 ? 4 : a % 2 < 1 ? 1 : 3)); }],
  cavalletto: [20, 30, P => { P.line(-6, 0, 0, -26, 'wood', .4, 1).line(6, 0, 0, -26, 'wood', .4, 1).line(0, 0, 0, -26, 'wood', .3, 1); P.part().rect(-8, -23, 16, 13, 'white', T5(4)).rect(-7, -22, 14, 6, 'sky', T5(3)).rect(-7, -16, 14, 5, 'lawn', T5(2)); P.ell(0, -17, 3.5, 3.5, 'teja', { b: .1 }).rect(-8, -10, 16, 2, 'wood', T5(3)); }],
  porcellino: [26, 26, P => { P.rect(-9, -8, 18, 8, 'trav', (a, b) => T5(b < 1 ? 4 : a > 15 ? 1 : 3)); const r = 'copper'; P.part().ell(3, -13, 7, 5, r, { b: -.1 }).cap(-1, -13, -4, -19, 4.4, 3.8, r, { b: -.05 }).cap(-5, -19, -10, -18, 2.6, 1.6, r).poly([[-4, -22], [-2, -26], [0, -21]], r).cap(-3, -13, -4, -8, 1.6, 1.4, r).cap(8, -11, 8, -8, 1.8, 1.4, r); P.ell(-11, -18, 1.4, 1.4, 'gold').dot(-6, -20.5, 'white', .9); }],
});

// ---------- gente ----------
Object.assign(LOOKS, {
  capotreno: { hs: 'short', hair: '3a2c28', fit: 'casual', a: '2f3a5c', b: 'f0f0f4', c: '2a2f42', open: 1, hat: 'officer', hatc: '8c2420', beard: '3a2c28' },
  restaura: { hs: 'bun', hair: '8a3a22', fit: 'casual', a: 'eceef2', b: '7a9ab8', c: '4a4a5c', apron: 'c8b48c', f: 1 },
  stagista: { hs: 'spiky', hair: '241e22', fit: 'casual', a: '5a7a9c', b: 'f4efe8', c: '2f3340', open: 1, scarf: 'a8332a' },
  guida: { hs: 'bob', hair: 'c89038', fit: 'casual', a: '3a8a6c', b: 'f4efe8', c: 'e0d4bc', hat: 'straw', hatc: 'e8d090', f: 1 },
  nina: { hs: 'pony', hair: '2a2432', fit: 'casual', a: '7a4a9c', b: '2c2a34', c: '35405c', open: 1, pack: '4a4a58', f: 1 },
  dante: { hs: 'bob', hair: '2a2024', fit: 'casual', a: 'b02c2c', b: 'f4efe8', c: 'b02c2c', skirt: 1, hat: 'cap', hatc: 'c83830' },
  contadina: { hs: 'bun', hair: '8c8488', fit: 'casual', a: '6c7c3c', b: 'f0e8d0', c: '5a4632', skirt: 1, apron: 'd8c090', hat: 'straw', hatc: 'd8b860', f: 1 },
  giornalista: { hs: 'long', hair: '1e1a20', fit: 'casual', a: 'c8a878', b: 'f4f0e8', c: '2c2a34', open: 1, camera: 1, f: 1 },
  poeta: { hs: 'long', hair: '6c4a30', fit: 'casual', a: '3a3844', b: 'e8e0d0', c: '5a4a48', open: 1, scarf: 'c87830' },
  artigiano: { hs: 'short', hair: '7a7478', fit: 'casual', a: 'b0885c', b: 'f0e8d8', c: '4a3a30', apron: '6b4226', beard: '8a8488' },
  orafa: { hs: 'bun', hair: '201a20', fit: 'casual', a: '24524c', b: 'f0d890', c: '24343c', scarf: 'e0b040', f: 1 },
  ada: { hs: 'bob', hair: 'dcd8dc', fit: 'casual', a: 'a03c5c', b: 'f4efe8', c: '3a3444', skirt: 1, open: 1, scarf: '3a6c9c', f: 1, k: .95 },
});

// ---------- plantas ----------
Object.assign(PLANTAS, {
  // Estación al noroeste, el Duomo en el centro con el Baptisterio delante y Via dei Calzaiuoli hacia el sur
  duomo() {
    const m = new MB(46, 44, 'p'); m.b('casaf', 13, 1, 7, 4, { n: 3 }).b('casaf', 20, 1, 7, 4, { n: 2, col: 'ocra' }).b('casaf', 27, 1, 7, 4, { n: 3, col: 'crema', torre: 1 }).b('casaf', 34, 1, 6, 4, { n: 2, col: 'rosa' }).b('casaf', 40, 1, 6, 4, { n: 3, col: 'ocra' }).solid(0, 0, 46, 1);
    m.b('stazione', 1, 4, 11, 4, { door: 5, id: 'stazione' }).b('casaf', 0, 0, 7, 4, { n: 3, col: 'rosa' }).b('casaf', 7, 0, 6, 4, { n: 2, col: 'crema' }).solid(0, 0, 13, 4).r('c', 0, 8, 13, 3).r('a', 0, 11, 13, 2).r('x', 6, 11, 2, 2).r('c', 0, 13, 13, 3).b('metro', 1, 14, 3, 1, { door: 1, txt: 'TRAM', id: 'metro' }).p('farola', 4, 9, 9, 9, 11, 14).p('bici', 10, 14, 9, 14).p('banco', 2, 10);
    m.r('g', 14, 18, 17, 11).b('duomo', 16, 12, 13, 6).solid(15, 7, 15, 5).look('duomo', 20, 17, 25, 17).b('battistero', 19, 24, 6, 3).look('battistero', 21, 26, 22, 26).p('farola', 15, 22, 29, 22, 15, 28, 29, 28).p('cavalletto', 17, 21).p('bici', 30, 19);
    m.b('casaf', 0, 19, 6, 4, { n: 3, col: 'ocra', door: 2, txt: 'PENSIONE', id: 'pensione' }).b('casaf', 6, 19, 6, 4, { n: 2, col: 'crema', awn: 'leaf' }).b('casaf', 32, 9, 7, 4, { n: 2, col: 'crema', door: 3, txt: 'MUSEO', id: 'museo' }).b('casaf', 39, 9, 7, 4, { n: 3, col: 'rosa' }).b('casaf', 33, 20, 6, 4, { n: 3, col: 'ocra', torre: 1 }).b('casaf', 39, 20, 7, 4, { n: 2, col: 'crema', awn: 'verm', door: 3, txt: 'LIBRI', id: 'libreria' }).p('maceta', 0, 23, 5, 23, 32, 13, 38, 13);
    m.b('casaf', 0, 30, 6, 4, { n: 2, col: 'rosa' }).b('casaf', 6, 30, 7, 4, { n: 3, col: 'crema', awn: 'gold', txt: 'PASTICCERIA' }).b('casaf', 26, 30, 7, 4, { n: 2, col: 'ocra', awn: 'verm', txt: 'PELLE' }).b('casaf', 33, 30, 6, 4, { n: 3, col: 'crema' }).b('casaf', 39, 30, 7, 4, { n: 2, col: 'ocra' }).p('tavolo', 7, 35, 10, 35).p('farola', 14, 33, 25, 33);
    m.r('l', 0, 36, 14, 8).r('l', 26, 36, 20, 8).r('=', 0, 36, 14, 1).r('=', 26, 36, 20, 1).r(',', 2, 38, 9, 4).r(',', 29, 38, 12, 4).T('cipres', 12, 37, 26, 37, 12, 40, 26, 40).F('leaf cipres', 0, 42, 14, 2).F('leaf cipres', 26, 42, 20, 2).F('leaf', 43, 37, 3, 5).F('leaf', 0, 37, 2, 5).sign('giardino', 15, 37);
    return Object.assign(m, { npc: { capotreno: [8, 9, 'down'], nina: [5, 15, 'right'], restaura: [16, 22, 'right'], guida: [27, 21, 'left'], stagista: [35, 15, 'down'], pietro: [28, 35, 'down'], campanaro: [27, 18, 'down'] }, exits: [{ to: 'signoria', x: [16, 23], y: [43, 43], tx: 19, ty: 2 }], arrive: [6, 9] });
  },
  // Palazzo Vecchio con el David, la Loggia, el Porcellino y los Uffizi camino del Arno
  signoria() {
    const m = new MB(46, 42, 'p'); m.b('casaf', 0, 3, 8, 4, { n: 3, col: 'ocra' }).b('casaf', 8, 3, 7, 4, { n: 2, col: 'crema', awn: 'verm', door: 3, txt: 'OSTERIA', id: 'osteria' }).b('casaf', 24, 3, 7, 4, { n: 3, col: 'rosa' }).b('casaf', 31, 3, 8, 4, { n: 2, col: 'crema', torre: 1 }).b('casaf', 39, 3, 7, 4, { n: 3, col: 'ocra' }).solid(0, 0, 15, 3).solid(24, 0, 22, 3).p('tavolo', 8, 8, 14, 8);
    m.r('g', 14, 11, 26, 13).b('vecchio', 27, 13, 9, 5, { door: 3 }).solid(27, 8, 9, 5).door('comune', 30, 17).p('david', 28, 19).look('david', 28, 19).p('farola', 26, 19, 37, 19).b('loggia', 37, 15, 7, 3).look('loggia', 40, 17).b('fontana', 19, 13, 5, 2).look('nettuno', 21, 14).p('bici', 15, 11).p('banco', 16, 17, 24, 17);
    m.b('bancarella', 2, 14, 4, 1, { awn: 'gold', g: ['wood', 'red', 'dark', 'sand'] }).b('bancarella', 7, 14, 4, 1, { awn: 'leaf' }).b('bancarella', 2, 18, 4, 1, { awn: 'blue', g: ['white', 'sakura', 'rosa'] }).p('porcellino', 10, 18).look('porcellino', 10, 18).p('farola', 1, 20, 12, 12);
    m.b('casaf', 0, 24, 6, 4, { n: 2, col: 'crema', door: 2, txt: 'PENSIONE', id: 'pensione' }).b('casaf', 6, 24, 8, 4, { n: 3, col: 'ocra' }).b('casaf', 31, 25, 7, 4, { n: 3, col: 'crema' }).b('casaf', 38, 25, 8, 4, { n: 2, col: 'rosa' }).b('metro', 41, 9, 2, 1, { door: 1, txt: 'BUS', id: 'metro' }).p('maceta', 0, 28, 5, 28, 31, 29, 37, 29);
    m.r('l', 0, 31, 27, 11).r('=', 0, 31, 27, 1).r('=', 12, 31, 3, 9).r(',', 2, 33, 9, 6).r(',', 16, 33, 9, 6).T('cipres', 10, 39, 15, 39, 0, 33, 25, 33).F('leaf cipres', 0, 40, 27, 2).F('leaf', 0, 36, 2, 4).F('leaf', 25, 36, 2, 4).sign('lungarno', 28, 33);
    m.r('~', 28, 36, 18, 6).solid(28, 36, 18, 6).r('g', 27, 35, 19, 1).p('farola', 30, 34, 36, 34).p('banco', 33, 34, 39, 34).solid(27, 36, 1, 6); m.sea = 'tevere';
    return Object.assign(m, { npc: { poeta: [17, 20, 'down'], contadina: [6, 16, 'down'], irene: [25, 21, 'left'], lapi: [38, 20, 'down'], fosca: [9, 29, 'down'], nuria: [22, 17, 'up'], dante: [32, 19, 'down'] }, exits: [{ to: 'duomo', x: [15, 23], y: [0, 0], tx: 19, ty: 41 }, { to: 'oltrarno', x: [45, 45], y: [30, 33], tx: 2, ty: 13 }], arrive: [19, 3] });
  },
  // El plano se ha girado para ver las tiendas: el Arno corre de arriba abajo, el centro queda al oeste y el Oltrarno al este
  oltrarno() {
    const m = new MB(48, 42, 'p'); m.r('~', 6, 0, 12, 42).solid(6, 0, 12, 42).r('g', 5, 0, 1, 42).r('g', 18, 0, 1, 42); m.sea = 'tevere';
    m.r('g', 5, 12, 14, 3).b('orafi', 7, 9, 10, 3).r('g', 7, 9, 10, 3).solid(7, 9, 10, 3).b('arcate', 6, 15, 12, 2).look('ponte', 11, 11, 12, 11).p('farola', 4, 10, 19, 10);
    m.solid(0, 0, 5, 9).b('casaf', 0, 5, 5, 4, { n: 3, col: 'ocra' }).b('casaf', 0, 20, 5, 4, { n: 2, col: 'crema' }).b('casaf', 0, 31, 5, 4, { n: 3, col: 'rosa' }).F('leaf', 0, 36, 5, 6);
    m.b('casaf', 21, 4, 7, 4, { n: 2, col: 'crema', awn: 'wood', door: 3, txt: 'BOTTEGA', id: 'bottega' }).b('casaf', 28, 4, 6, 4, { n: 3, col: 'ocra', door: 2, txt: 'PENSIONE', id: 'pensione' }).b('casaf', 34, 4, 7, 4, { n: 2, col: 'rosa', torre: 1 }).b('casaf', 41, 4, 7, 4, { n: 3, col: 'crema' }).solid(19, 0, 29, 4).p('maceta', 21, 8, 27, 8, 33, 8);
    m.r('g', 28, 17, 15, 9).b('spirito', 31, 13, 8, 5).look('spirito', 34, 17).b('fontana', 33, 21, 4, 2).T('leaf', 29, 19, 40, 19, 29, 23, 40, 23).p('banco', 32, 25, 38, 25).b('casaf', 42, 13, 6, 4, { n: 2, col: 'ocra' }).b('metro', 25, 15, 2, 1, { door: 1, txt: 'BUS', id: 'metro' });
    m.b('casaf', 20, 24, 7, 4, { n: 3, col: 'ocra', awn: 'verm', door: 3, txt: 'CAFFE', id: 'caffe' }).p('tavolo', 21, 29, 25, 29).b('casaf', 42, 24, 6, 4, { n: 3, col: 'rosa', door: 2, id: 'studio' }).p('bici', 41, 28).p('farola', 27, 22, 43, 21);
    m.r('l', 19, 32, 29, 10).r('=', 19, 32, 29, 1).r('=', 32, 32, 3, 8).r(',', 21, 34, 9, 5).r(',', 37, 34, 8, 5).T('cipres', 30, 33, 35, 33, 30, 37, 35, 37, 46, 33).F('leaf cipres', 19, 40, 29, 2).F('leaf', 46, 35, 2, 5).p('david', 33, 39).look('piazzale', 33, 39).sign('boboli', 31, 31);
    return Object.assign(m, { npc: { livia: [9, 12, 'down'], sandro: [25, 9, 'down'], marta: [31, 27, 'down'], ruggero: [38, 20, 'left'], gemma: [22, 19, 'right'], bimba3: [28, 29, 'down'], ada: [44, 29, 'down'] }, exits: [{ to: 'signoria', x: [0, 0], y: [11, 15], tx: 43, ty: 31 }], arrive: [20, 13] });
  },
});

// ---------- fichas ----------
Object.assign(ZONAS, {
  duomo: { name: 'Il Duomo', es: 'Florencia · catedral y estación', music: 'duomo', npcs: [
    { id: 'capotreno', name: 'Ivo, il capotreno', look: 'capotreno', t: ['imprevisti', 'burocrazia'], hi: ['Benvenuti a Firenze! In orario, per una volta.', '¡Bienvenidos a Florencia! Puntuales, por una vez.'] },
    { id: 'nina', name: 'Nina, programmatrice', look: 'nina', t: ['tecnologia'], hi: ['Il tram ha il wi-fi, ma io non ho più batteria.', 'El tranvía tiene wifi, pero yo ya no tengo batería.'] },
    { id: 'restaura', name: 'Bianca, restauratrice', look: 'restaura', t: ['arte', 'sfumature'], hi: ['Il marmo verde viene da Prato, lo sapevi?', 'El mármol verde viene de Prato, ¿lo sabías?'] },
    { id: 'guida', name: 'Elena, la guida', look: 'guida', t: ['opinioni', 'astratto'], hi: ['Secondo me la cupola è più bella al tramonto. E secondo te?', 'En mi opinión, la cúpula es más bonita al atardecer. ¿Y en la tuya?'] },
    { id: 'stagista', name: 'Matteo, stagista', look: 'stagista', t: ['lavoro', 'registro'], hi: ['Primo giorno di stage: ho già rotto la fotocopiatrice.', 'Primer día de prácticas: ya he roto la fotocopiadora.'] },
    { id: 'pietro', name: 'Pietro', look: 'bimbo', drill: 'modi', hi: ['Che io sia, che tu sia… La maestra vuole il congiuntivo!', 'Que yo sea, que tú seas… ¡La maestra quiere el subjuntivo!'] },
    { id: 'campanaro', name: 'Ugo, il campanaro', look: 'nonno', t: ['discorso'], boss: 1, hi: ['Quattrocentoquattordici scalini, due volte al giorno!', '¡Cuatrocientos catorce escalones, dos veces al día!'] }] },
  signoria: { name: 'Piazza della Signoria', es: 'Florencia · Palazzo Vecchio y el Porcellino', music: 'signoria', npcs: [
    { id: 'poeta', name: 'Dario, poeta di strada', look: 'poeta', t: ['sentimenti', 'colto'], hi: ['Un verso per un caffè? È un prezzo onesto.', '¿Un verso por un café? Es un precio honrado.'] },
    { id: 'contadina', name: 'Norma, contadina', look: 'contadina', t: ['natura', 'proverbi'], hi: ['L’olio nuovo pizzica: vuol dire che è buono!', 'El aceite nuevo pica: ¡quiere decir que es bueno!'] },
    { id: 'irene', name: 'Irene, giornalista', look: 'giornalista', t: ['notizie', 'retorica'], hi: ['Una notizia senza fonte è solo una voce.', 'Una noticia sin fuente es solo un rumor.'] },
    { id: 'lapi', name: 'Il professor Lapi', look: 'prete', t: ['societa', 'ragionamento'], hi: ['La piazza è nata per discutere. Discutiamo?', 'La plaza nació para debatir. ¿Debatimos?'] },
    { id: 'fosca', name: 'Nonna Fosca', look: 'nonna', t: ['modi', 'ironia'], hi: ['Parlo come mangio, cocco: pane al pane.', 'Hablo como como, cielo: al pan, pan.'] },
    { id: 'nuria', name: 'Nuria, turista', look: 'turista', drill: 'falsi', hi: ['Soy de Huesca. He dicho que estaba «imbarazzata» y me han pedido perdón…', ''] },
    { id: 'dante', name: 'Dante (un attore)', look: 'dante', t: ['letteratura'], boss: 1, hi: ['Nel mezzo del cammin… Ah, vuoi solo una foto.', '«En medio del camino»… Ah, solo quieres una foto.'] }] },
  oltrarno: { name: 'Oltrarno', es: 'Florencia · Ponte Vecchio y los talleres', music: 'oltrarno', npcs: [
    { id: 'livia', name: 'Livia, orafa', look: 'orafa', t: ['denaro', 'precisione'], hi: ['Sul ponte si vende oro dal 1593. Prima c’erano i macellai!', 'En el puente se vende oro desde 1593. ¡Antes había carniceros!'] },
    { id: 'sandro', name: 'Sandro, artigiano', look: 'artigiano', t: ['bottega'], hi: ['Senti che odore di cuoio! Qui non è cambiato niente.', '¡Huele este cuero! Aquí no ha cambiado nada.'] },
    { id: 'marta', name: 'Marta', look: 'studente', t: ['relazioni'], hi: ['In questa piazza ci si conosce tutti. Anche troppo.', 'En esta plaza nos conocemos todos. Incluso demasiado.'] },
    { id: 'ruggero', name: 'Ruggero, istruttore', look: 'ragazzo', t: ['benessere'], hi: ['Un respiro profondo… e poi il mercato, dai!', 'Una respiración profunda… ¡y luego al mercado, venga!'] },
    { id: 'gemma', name: 'L’avvocata Gemma Conti', look: 'signora', t: ['argomentare'], hi: ['Benché sia domenica, ho sempre un’obiezione.', 'Aunque sea domingo, siempre tengo una objeción.'] },
    { id: 'bimba3', name: 'Alice', look: 'bimba', drill: 'modi', hi: ['Se io fossi un gatto, dormirei sul ponte!', 'Si yo fuera un gato, ¡dormiría en el puente!'] },
    { id: 'ada', name: 'Ada, stampatrice', look: 'ada', boss: 1, hi: ['Le fotografie si stampavano al buio. Come i segreti.', 'Las fotografías se revelaban a oscuras. Como los secretos.'] }] },
});
ORDEN.push('duomo', 'signoria', 'oltrarno');
CIUDADES.firenze = { name: 'Firenze', st: 'Firenze S. M. Novella', lvl: 3, zonas: ['duomo', 'signoria', 'oltrarno'], llega: ['duomo', 6, 9] };
Object.assign(RETOS, {
  duomo: { npc: 'campanaro', look: 'nonno', name: 'Ugo, il campanaro', hp: 11, need: 'q_indirizzo', intro: ['Chi vuole il mio adesivo deve salire fino in cima, parola per parola!', '¡Quien quiera mi pegatina tiene que subir hasta arriba, palabra a palabra!'], win: ['Che fiato! Adesso le campane suonano per te.', '¡Qué fuelle! Ahora las campanas suenan por ti.'], sticker: 'DUOMO' },
  signoria: { npc: 'dante', look: 'dante', name: 'Dante (un attore)', hp: 12, need: 'q_alluvione', intro: ['Tre regni ho attraversato, ma nessuno ha mai superato il mio esame!', 'He cruzado tres reinos, ¡pero nadie ha superado nunca mi examen!'], win: ['E quindi uscimmo a riveder le stelle. Bravura vera!', '«Y entonces salimos a ver de nuevo las estrellas». ¡Eso es maestría!'], sticker: 'SIGNORIA' },
  oltrarno: { npc: 'ada', look: 'ada', name: 'Ada, stampatrice', hp: 13, need: 'q_lettera', intro: ['Lucia mi fece promettere una cosa: la lettera solo a chi sa ascoltare. Vediamo.', 'Lucia me hizo prometer una cosa: la carta, solo a quien sepa escuchar. Veamos.'], win: ['Sì, sei proprio di famiglia. Ecco, questa era per te.', 'Sí, eres de la familia, sin duda. Toma, esto era para ti.'], sticker: 'OLTRARNO' },
});
Object.assign(CARTELES, {
  duomo: ['Santa Maria del Fiore. La cupola di Brunelleschi, finita nel 1436, è ancora la più grande in mattoni.', 'Santa Maria del Fiore. La cúpula de Brunelleschi, acabada en 1436, sigue siendo la mayor de ladrillo.'],
  battistero: ['Battistero di San Giovanni. Michelangelo, si dice, chiamò questa porta «del Paradiso».', 'Baptisterio de San Juan. Se dice que Miguel Ángel llamó a esta puerta «del Paraíso».'],
  giardino: ['Giardino. Si prega di non dare da mangiare ai cinghiali.', 'Jardín. Se ruega no dar de comer a los jabalíes.'],
  david: ['Il David è una copia: l’originale, del 1504, si trova alla Galleria dell’Accademia dal 1873.', 'El David es una copia: el original, de 1504, está en la Galería de la Academia desde 1873.'],
  loggia: ['Loggia dei Lanzi. Al centro, il Perseo di Cellini con la testa di Medusa.', 'Loggia dei Lanzi. En el centro, el Perseo de Cellini con la cabeza de Medusa.'],
  nettuno: ['Fontana del Nettuno. I fiorentini lo chiamano «il Biancone».', 'Fuente de Neptuno. Los florentinos lo llaman «el Blancón».'],
  porcellino: ['Il Porcellino, che in realtà è un cinghiale. Chi gli tocca il naso torna a Firenze.', 'El Porcellino («cerdito»), que en realidad es un jabalí. Quien le toca el hocico vuelve a Florencia.'],
  lungarno: ['Lungarno. Il 4 novembre 1966 l’acqua arrivò fin quassù.', 'Paseo del Arno. El 4 de noviembre de 1966 el agua llegó hasta aquí arriba.'],
  ponte: ['Ponte Vecchio, 1345. Sopra le botteghe passa il Corridoio Vasariano.', 'Ponte Vecchio, 1345. Sobre las tiendas pasa el Corredor de Vasari.'],
  spirito: ['Santo Spirito, progettata da Brunelleschi. La facciata è rimasta liscia: non fu mai finita.', 'Santo Spirito, proyectada por Brunelleschi. La fachada se quedó lisa: nunca se terminó.'],
  boboli: ['Giardini. Aperti finché c’è luce.', 'Jardines. Abiertos mientras haya luz.'],
  piazzale: ['Un altro David! Da quassù si vede tutta Firenze.', '¡Otro David! Desde aquí arriba se ve toda Florencia.'],
});
CIUDADES.firenze.zonas.forEach(armarMapa);
