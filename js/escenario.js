'use strict';
// ============================================================
//  ESCENARIO: suelo en metatiles de 16×16 y edificios reales de Roma.
//  Requiere pixel.js. Los edificios se dibujan con el origen en la
//  esquina inferior izquierda de su base (y negativa hacia arriba).
// ============================================================

// ---------- suelo ----------
const GRASSY = '.,foln', isLand = c => c !== '~';
const TUFT = ['2.2.2', '.222.', '..1..'], DAISY = ['.4.', '434', '.4.'];
const stampAt = (pat, x, y, px, py) => { const r = pat[y - py]; const c = r && r[x - px]; return c && c !== '.' ? +c : -1; };
// devuelve [rampa, tono] del píxel (px,py) de una casilla
let SWAY = 0; // vaivén de las flores al calcular sus fotogramas
function groundPx(ch, x, y, tx, ty, sea) {
  const X = tx * 16 + x, Y = ty * 16 + y, h = hash(tx, ty, 5); let t;
  switch (ch) {
    case '.': case 'f': case 'o':
      if (ch === 'f') { const q = (x >> 3) + (y >> 3) * 2, fx = x & 7, fy = y & 7, d = stampAt(DAISY, fx, fy, 2 + SWAY, 2); if (d >= 0) return [d === 3 ? 'gold' : ['red', 'white', 'sakura', 'white'][(q + h) & 3], d === 3 ? 3 : 3]; if (fy === 5 && (fx === 2 || fx === 4)) return ['grass', 1]; return ['grass', 3]; }
      if (ch === 'o') { const v = Y % 8, b = (X + (Y / 8 | 0) * 3) % 5; return ['tea', v === 7 ? 0 : v === 6 ? 1 : v === 0 ? (b < 3 ? 4 : 3) : v < 3 ? (b === 2 ? 4 : 3) : (b === 4 ? 1 : 2)]; }
      t = stampAt(TUFT, x, y, 2 + (h & 1), 3); if (t < 0) t = stampAt(TUFT, x, y, 9 + (h >> 2 & 1), 11); if (t < 0 && h % 5 === 0) t = stampAt(DAISY, x, y, 11 + SWAY, 3) >= 0 ? 4 : -1;
      return ['grass', t < 0 ? 3 : t];
    case ',': { const a = X % 8, b = Y % 8, k = Math.abs(a - 3.5) | 0; return ['leaf', b < 2 ? (k === 0 ? 4 : k === 3 ? 1 : 2) : b < 5 ? (k < 2 ? 3 : k === 2 ? 4 : 1) : b < 7 ? (k === 3 ? 3 : k === 0 ? 1 : 2) : 1]; }
    case 'n': t = h01(X, Y, 6); return ['snow', t > .985 ? 2 : (Y + (Math.sin(X / 7) * 2 | 0)) % 16 === 0 && h01(X >> 2, Y, 4) > .5 ? 2 : 3];
    case 'l': return ['lawn', ((tx + ty) & 1) ? 3 : (X + Y) % 7 === 0 && Y % 3 === 0 ? 2 : 3];
    case '=': t = h01(X, Y, 3); return ['dirt', t > .985 ? 1 : t > .96 ? 4 : t < .03 ? 2 : 3];
    case 'Z': return ['sand', (Y + (Math.sin(X / 5) * 1.6 | 0)) % 8 === 0 && h01(X >> 2, Y, 4) > .45 ? 2 : h01(X, Y, 9) > .985 ? 4 : 3];
    case 'p': { const r = Y >> 3, w = (X + (r & 1) * 8) % 16, v = Y % 8, q = hash((X + (r & 1) * 8) >> 4, r, 2) % 6; return ['stone', v === 7 || w === 15 ? 1 : v === 0 || w === 0 ? 4 : q === 0 ? 2 : 3]; }
    case 's': { const u = (X + Y) & 3, v = (X - Y) & 3, q = hash((X + Y) >> 2, (X - Y) >> 2, 4) % 9; return ['sampi', u === 0 || v === 0 ? 1 : q === 0 ? 2 : q === 1 ? 4 : 3]; } // sampietrini
    case 'g': { const q = hash(X >> 4, Y >> 4, 2) % 5; return ['trav', y === 15 || x === 15 ? 2 : y === 0 || x === 0 ? 4 : q === 0 && h01(X, Y, 3) > .9 ? 2 : 3]; }
    case 'c': return ['concrete', y === 15 || x === 15 ? 2 : y === 0 || x === 0 ? 4 : 3];
    case 'w': return ['stone', (X * 3 + Y * 5) % 11 === 0 ? 2 : (X + Y * 2) % 5 === 0 ? 4 : 3 + ((X ^ Y) & 1)];
    case 'x': case 'y': { const u = (ch === 'x' ? X : Y) % 16; return u >= 3 && u < 11 ? ['white', h01(X, Y, 4) > .93 ? 2 : 3] : ['asphalt', 2]; } // paso de peatones
    case 'a': return ['asphalt', h01(X, Y, 1) > .97 ? 3 : 2];
    case 't': return y === 3 || y === 12 ? ['metal', 3] : y === 4 || y === 13 ? ['metal', 1] : ['concrete', x % 8 === 7 || y === 0 ? 1 : 2];
    case 'B': return ['wood', X % 4 === 3 ? 1 : (y === 2 || y === 13) && X % 4 === 1 ? 1 : ((X >> 2) * 7) % 5 === 0 ? 2 : 3];
    case 'k': return ['wood', Y % 4 === 3 ? 1 : X % 32 === ((Y >> 2) & 1) * 16 ? 1 : ((Y >> 2) * 5 + (X >> 5)) % 4 === 0 ? 2 : 3];
    case 'b': return ['concrete', X % 16 === 15 ? 1 : Y % 16 === 15 ? 2 : 3];
    case 'e': return ['stone', [4, 3, 3, 1][y & 3]];
    case '~': return [sea || 'water', 3];
  }
  return ['grass', 3];
}
const isSoft = c => GRASSY.includes(c) || c === '=' || c === 'Z';
function paintGround(P, m) {
  const g = m.gnd, w = g[0].length, h = g.length, at = (x, y) => (g[Math.max(0, Math.min(h - 1, y))] || [])[Math.max(0, Math.min(w - 1, x))];
  for (let ty = 0; ty < h; ty++) for (let tx = 0; tx < w; tx++) {
    const c = g[ty][tx], N = at(tx, ty - 1), S_ = at(tx, ty + 1), O = at(tx - 1, ty), E = at(tx + 1, ty), wet = c === '~';
    // «otro»: terreno que invade con esquina redondeada
    const oth = n => wet ? (n !== '~' && !'Bbk'.includes(n)) : c === 'Z' || c === '=' ? GRASSY.includes(n) || n === '~' && false : !isSoft(c) && !'Bbk'.includes(c) ? GRASSY.includes(n) : false;
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const dn = oth(N) ? y : 99, ds = oth(S_) ? 15 - y : 99, dl = oth(O) ? x : 99, dr = oth(E) ? 15 - x : 99; let q = null;
      const v = Math.min(dn, ds), z = Math.min(dl, dr), round = isSoft(c) || (wet && isSoft(dn < 99 ? N : ds < 99 ? S_ : dl < 99 ? O : E)); let d = Math.min(v, z); if (round && v < 6 && z < 6) d = Math.min(d, v + z - 5);
      if (d < 0) { const n = v < 99 ? (dn < ds ? N : S_) : dl < dr ? O : E; q = groundPx(n, x, y, tx, ty, m.sea); }
      else if (wet && d < 99) {
        const n = d === dn || (dn < 6 && d === v + z - 5) ? N : d === ds ? S_ : dl < dr ? O : E, soft = isSoft(n);
        if (soft) q = d < 1 ? ['sand', 1] : d < 3 ? ['white', 4] : d < 5 ? [m.sea || 'water', 4] : null;
        else if (dn < 9) q = dn < 1 ? ['stone', 4] : dn < 8 ? ['stone', (dn === 4 || (x + (dn > 4 ? 4 : 0)) % 8 === 7) ? 0 : 2] : ['water', 0];
        else q = d < 1 ? ['stone', 4] : d < 3 ? ['stone', 2] : d < 4 ? ['water', 1] : null;
      } else if (d < 2) q = isSoft(c) ? ['dirt', d < 1 ? 1 : 2] : d < 1 ? ['stone', 1] : null;
      if (!q) q = groundPx(c, x, y, tx, ty, m.sea);
      P.put((ty * 16 + y) * P.w + tx * 16 + x, RID[q[0]], T5(q[1]));
    }
  }
}
// Flores: solo los píxeles que cambian respecto al suelo ya pintado (null si la casilla no tiene o toca otro terreno)
const flowerCache = {};
function flowerPatch(m, id, tx, ty, sway) {
  const key = `${id}_${tx}_${ty}_${sway}`; if (key in flowerCache) return flowerCache[key];
  const c = m.gnd[ty][tx], at = (x, y) => (m.gnd[y] || [])[x] || c;
  if (!(c === 'f' || c === '.' && hash(tx, ty, 5) % 5 === 0) || ![at(tx - 1, ty), at(tx + 1, ty), at(tx, ty - 1), at(tx, ty + 1)].every(n => GRASSY.includes(n))) return flowerCache[key] = null;
  const cv = mkCanvas(16, 16), g = cv.getContext('2d');
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    const a = groundPx(c, x, y, tx, ty); SWAY = sway; const b = groundPx(c, x, y, tx, ty); SWAY = 0;
    if (a[0] !== b[0] || a[1] !== b[1]) { g.fillStyle = `rgb(${RAMPS[RID[b[0]]][b[1]]})`; g.fillRect(x, y, 1, 1); }
  }
  return flowerCache[key] = cv;
}
// Hierba alta que se agita al pisarla (k de 0 a 1): las hojas se abren y saltan unas briznas
function drawRustle(g, px, py, k) {
  const f = Math.min(3, k * 4 | 0), dx = [1, -1, 1, 0][f], s = tallTop();
  g.drawImage(s.c, 0, 0, 8, 9, px - [1, 2, 1, 0][f], py + 7 + (f === 1 ? 1 : 0), 8, 9); g.drawImage(s.c, 8, 0, 8, 9, px + 8 + [1, 2, 1, 0][f], py + 7 + (f === 1 ? 1 : 0), 8, 9);
  if (f < 3) for (let i = 0; i < 4; i++) { const a = [-6, -2, 3, 7][i]; g.fillStyle = `rgb(${RAMPS[RID.leaf][3 + (i & 1)]})`; g.fillRect(Math.round(px + 8 + a * (1 + k * .5)) + dx, Math.round(py + 7 - Math.sin(k * 3.1) * (5 + (i & 1) * 3)), 2, 1); }
}
function drawFootprint(g, x, y, dir, k, left) {
  if (k > .6 && (k * 24 | 0) & 1) return;                 // parpadea antes de borrarse
  g.fillStyle = `rgb(${RAMPS[RID.sand][1]})`; const v = dir === 'up' || dir === 'down';
  [0, 1].forEach(i => { const o = i ? 2 : -3, l = i ^ left ? 2 : -2; v ? g.fillRect(x + 8 + o, y + 9 + l, 2, 3) : g.fillRect(x + 7 + l, y + 11 + o / 2 | 0, 3, 2); });
}
// Puerta corredera que se abre (k de 0 a 1) sobre la dibujada en la fachada
function drawDoorway(g, x, y, k) {
  const w = Math.round(12 * Math.ceil(k * 3) / 3); if (!w) return;
  g.fillStyle = `rgb(${RAMPS[RID.dark][0]})`; g.fillRect(x + 2, y - 8, w, 8);
  g.fillStyle = `rgb(${RAMPS[RID.glow][2]})`; g.fillRect(x + 2, y - 2, w, 1); g.fillStyle = `rgb(${RAMPS[RID.glow][1]})`; g.fillRect(x + 2, y - 3, w, 1);
}
const WAVE = ['..444...........', '.4...4..........', '................', '................', '..........444...', '.........4...4..'];
function drawRipples(g, px, py, x, y, t) { // 4 fotogramas, como el agua animada de la época
  const f = Math.floor(t / 320) & 3, r = RAMPS[RID[G.map.sea || 'water']], ox = (f * 2 + (y & 1) * 5) & 15, oy = 3 + (f === 1 || f === 2 ? 1 : 0); g.fillStyle = `rgb(${r[4]})`;
  if (hash(x, y, 7) % 5 === 0) return; for (let b = 0; b < 6; b++) for (let a = 0; a < 16; a++) if (WAVE[b][a] === '4') g.fillRect(px + ((a + ox) & 15), py + b + oy, 1, 1);
}
const tallTop = () => pxSprite('tall_top', 16, 9, 8, 9, P => { for (let x = 0; x < 16; x++) for (let y = 0; y < 9; y++) { const k = Math.abs(x % 8 - 3.5) | 0; if (y >= [3, 1, 0, 3][k]) P.put(y * 16 + x, RID.leaf, T5(y < 3 ? 4 : y < 6 ? (k === 3 ? 1 : 3) : k === 0 ? 1 : 2)); } }, { max: 15 });

// ---------- piezas de arquitectura ----------
const colm = (P, x, y0, y1, w = 4, ramp = 'verm') => P.rect(x - w / 2, y0, w, y1 - y0, ramp, a => T5(a < 1 ? 4 : a >= w - 1 ? 1 : a >= w - 2 ? 2 : 3));
const beam = (P, x, y, w, h = 3, ramp = 'verm') => P.rect(x, y, w, h, ramp, (a, b) => T5(b < 1 ? 4 : b >= h - 1 ? 1 : 3));
const shade = (P, x, y, w, h = 3) => P.light(x, y, w, h, -.2);
const pane = (P, x, y, w, h, ramp = 'glass') => P.rect(x, y, w, h, 'metal', T5(1)).rect(x + 1, y + 1, w - 2, h - 2, ramp, (a, b) => T5((a + b) % 9 < 2 ? 4 : b < 2 ? 1 : 2));
const steps = (P, x, w, h) => P.rect(x, -h, w, h, 'stone', (a, b) => T5([4, 3, 1][(b | 0) % 3]));

// ---------- edificios: h = alto en px (W = ancho), m = margen. Origen abajo a la izquierda ----------
// hueco con arco de medio punto
const arch = (P, x, y0, w, h, ramp = 'dark', l = T5(0), rim) => { const r = w / 2; if (rim) P.scan(x - 1, y0 - h - 1, x + w + 1, y0, (i, a, b) => { const dx = Math.abs(a - x - r), top = y0 - h + r; if (dx <= r + 1 && b <= y0 && (b >= top || Math.hypot(dx, b - top) <= r + 1)) P.put(i, RID[rim], T5(a < x + r ? 4 : 2)); }); P.scan(x, y0 - h, x + w, y0, (i, a, b) => { const dx = Math.abs(a - x - r), top = y0 - h + r; if (dx < r && b < y0 && (b >= top || Math.hypot(dx, b - top) < r)) P.put(i, RID[ramp], typeof l === 'function' ? l(a - x, b - y0 + h) : a - x < 1.5 ? l : l + (ramp === 'dark' ? .2 : 0)); }); return P; };
// tejado romano visto de frente: hileras de tejas curvas de barro
const tejado = (P, x, y, w, h, ramp = 'teja') => { P.part().rect(x, y, w, h, ramp, (a, b, X, Y) => { const c = X % 5, v = b / h; if (b >= h - 1) return T5(0); if (b >= h - 3) return T5(c < 3 ? 4 : 1); return T5(c === 0 ? 1 : c === 4 ? 2 : Y % 5 === 4 ? 2 : c === 1 ? (v < .2 ? 3 : 4) : 3); }); P.rect(x - 1, y - 2, w + 2, 3, ramp, (a, b) => T5(b < 1 ? 4 : b < 2 ? 3 : 1)); };
const fronton = (P, cx, hw, y, h, ramp, inside) => { P.part().poly([[cx - hw, y], [cx, y - h], [cx + hw, y]], ramp, { l: x => T5(x < cx ? 4 : 3) }); P.poly([[cx - hw + 7, y - 2], [cx, y - h + 4], [cx + hw - 7, y - 2]], ramp, { l: T5(inside ?? 2) }); };
const columna = (P, x, y1, h, w, ramp = 'trav') => { P.part().rect(x - w / 2, y1 - h, w, h, ramp, a => T5(a < 1 ? 3 : a < w * .55 ? 4 : a < w - 1 ? 2 : 1)); P.rect(x - w / 2 - 1, y1 - h, w + 2, 3, ramp, (a, b) => T5(b < 1 ? 4 : b < 2 ? 1 : 3)); P.rect(x - w / 2 - 1, y1 - 2, w + 2, 2, ramp, (a, b) => T5(b < 1 ? 3 : 1)); };
const persiana = (P, x, y, w, h, abierta, luz) => { P.part().rect(x - 1, y - 2, w + 2, h + 3, 'trav', (a, b) => T5(b < 1 ? 4 : b > h + 1 ? 1 : 3)); P.rect(x, y, w, h, luz ? 'glow' : 'glass', (a, b) => T5(b < 2 ? 0 : (a + b) % 7 < 1 ? 3 : 1)).rect(x + w / 2 - .5, y, 1, h, 'white', T5(3)); if (abierta) [x - 4, x + w].forEach(q => P.part().rect(q, y - 1, 4, h + 2, 'persia', (a, b) => T5(b % 2 < 1 ? 1 : a < 1 ? 4 : 3))); else P.rect(x, y, w, h, 'persia', (a, b) => T5(b % 2 < 1 ? 1 : Math.abs(a - w / 2) < .6 ? 0 : 3)); };
const portone = (P, x, y0, w = 13, h = 20, ramp = 'wood') => { arch(P.part(), x - w / 2, y0, w, h, ramp, (a, b) => T5(Math.abs(a - w / 2) < .6 ? 0 : a < 1 ? 1 : (b % 7 < 1) ? 1 : 2), 'trav'); P.rect(x + 1.5, y0 - 8, 1, 2, 'gold', T5(3)); };
const toldo = (P, x, y, w, ramp) => P.part().poly([[x + 1, y], [x + w - 1, y], [x + w + 2, y + 9], [x - 2, y + 9]], ramp, { l: (a, b, u, v, X) => T5((X >> 2) & 1 ? (v > .85 ? 2 : 3) : 4) }) && P.part().poly([[x + 1, y], [x + w - 1, y], [x + w + 2, y + 9], [x - 2, y + 9]], 'white', { l: (a, b, u, v) => T5(v > .85 ? 2 : 4), over: 1, tex: 0 }) && P.poly([[x + 1, y], [x + w - 1, y], [x + w + 2, y + 9], [x - 2, y + 9]], ramp, { l: T5(3) }) && (() => { for (let q = x + 1; q < x + w - 3; q += 8) P.rect(q + 4, y, 4, 9, 'white', (a, b) => T5(b > 7 ? 2 : 4)); P.rect(x - 2, y + 8, w + 4, 1, ramp, T5(0)); })();

const ST = {
  // casa romana: enlucido cálido, persianas verdes y tejado de barro. col, n plantas, door columna, awn toldo, txt rótulo
  palazzo: { h: (W, o) => 26 + (o.n || 2) * 21 + 18, m: 8, fn(P, W, D, o) {
    const n = o.n || 2, H = 26 + n * 21, r = o.col || 'ocra', d = o.door === undefined ? null : o.door * 16 + 8;
    P.rect(0, -H, W, H, r, (x, y, X, Y) => T5(x < 1 ? 4 : x >= W - 3 ? 1 : h01(X >> 2, Y >> 1, 7) > .94 ? 2 : 3)); P.rect(0, -9, W, 9, 'trav', (x, y) => T5(y < 1 ? 4 : y > 7 ? 1 : (x + (y > 4 ? 6 : 0)) % 12 < 1 ? 1 : 2));
    for (let y = -H + 2; y < -10; y += 5) [0, W - 5].forEach((x, i) => P.rect(x + (((y / 5) | 0) & 1 && i ? 1 : 0), y, ((y / 5) | 0) & 1 ? 4 : 5, 4, 'trav', (a, b) => T5(b > 2.9 ? 1 : i ? 2 : 4)));
    for (let k = 0; k < n; k++) { const y = -H + 10 + k * 21; P.rect(0, y + 14, W, 2, 'trav', (a, b) => T5(b < 1 ? 4 : 1)); for (let x = 12; x < W - 14; x += 18) { const q = hash(x, k, W + n); persiana(P, x, y, 7, 11, q % 3, o.night && q % 2); if (q % 5 === 1) P.part().rect(x - 2, y + 11, 11, 3, 'brick', T5(2)).rect(x - 2, y + 8, 11, 3, 'leaf', (a, b) => T5(b < 1 && a % 3 < 1 ? 4 : 3)) && [0, 4, 8].forEach(e => P.rect(x - 1 + e, y + 8, 2, 1, 'red', T5(3))); } }
    for (let x = 8; x < W - 12; x += 18) if (d === null || Math.abs(x + 5 - d) > 14) { if (o.awn) { P.part().rect(x - 2, -21, 14, 17, 'wood', T5(1)).rect(x - 1, -20, 12, 14, 'glow', (a, b) => T5((a + b) % 9 < 2 ? 4 : b > 9 ? 2 : 3)); } else { P.part().rect(x, -21, 9, 10, 'trav', T5(1)).rect(x + 1, -20, 7, 8, 'black', (a) => T5(a % 2 < 1 ? 3 : 0)); } }
    if (d !== null) portone(P, d, 0, 13, 21, o.puerta || 'wood'); if (o.awn) toldo(P, 5, -30, W - 10, o.awn);
    if (o.txt) { const w = o.txt.length * 4 + 7, cx = o.tx ?? W / 2; P.part().rect(cx - w / 2, -40, w, 9, o.sg || 'dark', (a, b) => T5(b < 1 || a < 1 ? 3 : 1)); P.text(o.txt, cx, -35.5, o.tc || 'glow', T5(4)); }
    if (o.hiedra) P.part().scan(W - 26, -H + 4, W, -4, (i, x, y, X, Y) => { if (h01(X >> 1, Y >> 1, 9) > .25 + (W - x) / 34) P.put(i, RID.leaf, T5(1 + (hash(X, Y, 3) % 3))); });
    P.rect(-1, -H - 2, W + 2, 4, 'trav', (a, b, X) => T5(b < 1 ? 4 : b > 2 ? 0 : X % 4 < 2 ? 3 : 1)); tejado(P, -3, -H - 15, W + 6, 14, o.tj); if (o.chim !== 0) P.part().rect(W * .7, -H - 24, 7, 11, 'brick', (a, b) => T5(b < 2 ? 4 : a < 1 ? 3 : 2));
    if (o.terraza) { P.part().rect(6, -H - 22, W * .5, 8, 'leaf', (a, b, X, Y) => T5(1 + hash(X >> 1, Y >> 1, 2) % 4)); }
  } },
  // Coliseo: elipse de travertino con tres órdenes de arcos y ático; el anillo exterior solo sigue en pie a la derecha
  colosseo: { h: () => 150, m: 6, fn(P, W) {
    const cx = W / 2, R = W / 2, T = 29, dip = 16, base = u => -(1 - Math.sqrt(1 - u * u)) * dip;
    const ring = (rx, tiers, attic, from, to, ramp, lift, dark) => P.part().scan(cx - rx, -150, cx + rx, 0, (i, x, y, X, Y) => {
      const u = (x - cx) / rx; if (Math.abs(u) >= .999) return; const an = Math.asin(u); const cut = from(an); let H = tiers * T + attic; if (cut < 1) H = Math.min(H, cut * H); else if (an > to) return;
      const v = base(u) - lift - y; if (v < 0 || v > H - h01(X >> 2, 3, 8) * (cut < 1 ? 7 : 1)) return;
      const st = Math.PI / 21, q = (an / st + 100.5) % 1 - .5, k = Math.floor(v / T), z = v - k * T, lit = .74 - (u + .35) * .3 - (Math.abs(u) > .85 ? .12 : 0) - dark; let l = lit + (h01(X, Y, 5) > .86 ? -.12 : 0) + (h01(X >> 2, Y >> 1, 6) > .8 ? -.1 : 0), rr = ramp;
      if (k < tiers) { const aw = .3, top = 19, half = Math.abs(q) / aw, ah = top - (half < 1 ? (1 - Math.sqrt(1 - half * half)) * 5 : 0); if (half < 1 && z < ah && z > (k ? 3 : 0)) { rr = 'dark'; l = z < 5 && k ? .3 : q < -.12 ? .02 : .12 + (z < 6 ? .1 : 0); } else if (Math.abs(Math.abs(q) - .46) < .07) l += q > 0 ? .14 : -.06; if (z > 24) l += z > 27 ? .16 : z > 25 ? -.22 : 0; if (k && z < 3 && half < 1) l += .1; }
      else { const z2 = v - tiers * T; if (Math.abs(q) < .13 && z2 > 7 && z2 < 14 && (Math.floor(an / st + 100.5) & 1)) { rr = 'dark'; l = .1; } if (Math.abs(q) > .44) l += .1; if (z2 > attic - 3) l += .16; if (z2 > attic - 6 && z2 < attic - 4 && X % 5 < 2) l -= .3; }
      P.put(i, RID[rr], clamp(l, .02, .98)); });
    P.part().scan(cx - R + 14, -112, cx + R - 14, -40, (i, x, y, X, Y) => { const u = (x - cx) / (R - 14); if (Math.abs(u) >= 1) return; const t = -86 - Math.sqrt(1 - u * u) * 10; if (y > t) P.put(i, RID.ruina, T5((X + (Y >> 3) * 5) % 13 < 5 && Y % 11 > 3 ? 0 : y < t + 2 ? 3 : 1)); });
    ring(R - 9, 2, 14, () => 1, 9, 'ruina', 6, .08); ring(R, 3, 27, an => an > -.12 ? 1 : an > -.42 ? .99 - (Math.floor((-an - .12) * 14) / 14) * 1.6 : -1, 9, 'trav', 0, 0);
    P.part().poly([[cx + R * -.12 - 3, -T * 3 - 26], [cx + R * -.12 + 4, -T * 3 - 26], [cx + R * -.12 + 2, 0], [cx - R * .22, 0]], 'brick', { l: (x, y, u, v, X, Y) => T5(Y % 3 === 0 ? 1 : (X + (Y / 3 | 0) * 3) % 6 === 0 ? 1 : 3), over: 1 });
  } },
  // arco de triunfo de tres vanos
  arco: { h: () => 92, m: 4, fn(P, W, D, o) {
    const c = W / 2; P.rect(0, -58, W, 58, 'trav', (x, y, X, Y) => T5(x < 1 ? 4 : x > W - 3 ? 1 : h01(X >> 2, Y >> 2, 3) > .86 ? 2 : 3)); arch(P, c - 13, 0, 26, 44, 'dark', T5(1), 'trav'); [c - 41, c + 25].forEach(x => { arch(P, x, 0, 16, 27, 'dark', T5(1), 'trav'); P.rect(x, -45, 16, 9, 'trav', (a, b) => T5((a * 3 + b * 5 | 0) % 7 < 2 ? 1 : 2)); [x + 4, x + 12].forEach(q => P.ell(q, -51, 4, 3.6, 'trav', { b: -.15 })); });
    [4, c - 19, c + 19, W - 4].forEach(x => { P.part().rect(x - 4, -8, 8, 8, 'trav', (a, b) => T5(b < 1 ? 4 : a > 6 ? 1 : 2)); columna(P, x, -8, 48, 5, 'sand'); }); P.part().rect(-2, -62, W + 4, 6, 'trav', (a, b) => T5(b < 1 ? 4 : b < 3 ? 3 : b < 5 ? 1 : 0));
    P.rect(2, -84, W - 4, 22, 'trav', (a, b, X, Y) => T5(a < 1 ? 4 : h01(X >> 2, Y >> 1, 5) > .9 ? 2 : 3)); P.rect(c - 20, -81, 40, 16, 'trav', T5(4)); [-76, -72, -68].forEach((y, i) => { for (let x = c - 17 + i; x < c + 16 - i; x += 3) P.rect(x, y, 2, 2, 'trav', T5(1)); }); [c - 36, c + 26].forEach(x => P.rect(x, -80, 11, 14, 'trav', (a, b) => T5((a + b * 2 | 0) % 5 < 2 ? 1 : 2))); [4, c - 19, c + 19, W - 4].forEach(x => P.part().cap(x, -64, x, -72, 2.2, 1.8, 'ruina').ell(x, -76, 1.8, 2, 'ruina')); P.part().rect(-1, -88, W + 2, 4, 'trav', (a, b) => T5(b < 1 ? 4 : b > 2 ? 1 : 3));
  } },
  // tres columnas de un templo del Foro
  tempio: { h: () => 72, m: 4, fn(P, W, D, o) {
    P.rect(0, -9, W, 9, 'ruina', (x, y, X, Y) => T5(y < 1 ? 4 : (X + (Y >> 2) * 5) % 11 < 1 || Y % 4 === 0 ? 1 : 2)); const n = o.n || 3; for (let i = 0; i < n; i++) columna(P, 7 + i * (W - 14) / (n - 1), -9, 46, 6); P.part().rect(1, -65, W - 2, 10, 'trav', (x, y, X) => T5(y < 1 ? 4 : y < 3 ? 3 : y < 4 ? 1 : X % 6 < 2 ? 2 : 3)); if (o.fr) fronton(P, W / 2, W / 2 - 1, -65, 13, 'trav'); else P.cut(W - 12, -66, 12, 5);
  } },
  // Panteón: pórtico de ocho columnas, frontón, tambor de ladrillo y cúpula
  pantheon: { h: () => 134, m: 6, fn(P, W) {
    const c = W / 2; P.ell(c, -78, W * .43, 44, 'stone', { k: .8, b: .04, tex: (x, y, nx, ny, X, Y) => (Math.abs(((ny + 1) * 12) % 2) < .4 ? -.12 : 0) }); P.cut(0, -78, W, 60); P.part().rect(c - W * .47, -80, W * .94, 80, 'brick', (x, y, X, Y) => { const q = x / (W * .94); return T5(y < 2 ? 4 : Y % 3 === 0 || (X + (Y / 3 | 0) * 3) % 7 === 0 ? 1 : q < .12 ? 3 : q > .86 ? 1 : 2); }); P.part().rect(c - W * .48, -82, W * .96, 4, 'trav', (a, b) => T5(b < 1 ? 4 : b < 3 ? 3 : 1)).rect(c - W * .48, -58, W * .96, 3, 'trav', (a, b) => T5(b < 1 ? 4 : 1));
    const L = W * .1, w = W * .8; P.part().rect(L + 6, -46, w - 12, 46, 'dark', (x, y) => T5(y < 8 ? 0 : 1)); arch(P, c - 8, -5, 16, 32, 'copper', (a, b) => T5(Math.abs(a - 8) < .6 ? 0 : (b % 8 < 1) ? 1 : 2), 'trav'); P.rect(L, -5, w, 5, 'trav', (a, b) => T5(b < 1 ? 4 : b < 3 ? 3 : 1));
    for (let i = 0; i < 8; i++) columna(P, L + 6 + i * (w - 12) / 7, -5, 41, 7, i % 3 === 1 ? 'rosa' : 'stone'); P.part().rect(L - 3, -56, w + 6, 11, 'trav', (a, b) => T5(b < 1 ? 4 : b < 9 ? 3 : 1)); P.text('M AGRIPPA L F COS', c, -50.5, 'dark', T5(1)); fronton(P, c, w / 2 + 5, -56, 27, 'trav', 2); for (let i = -4; i <= 4; i++) P.rect(c + i * 8, -61 - (4 - Math.abs(i)) * 2, 1, 1, 'dark', T5(1));
  } },
  // Fontana de Trevi: fachada con nicho, Océano, rocas y estanque
  trevi: { h: () => 124, m: 6, fn(P, W) {
    const c = W / 2, y0 = -14; P.rect(0, -108, W, 108, 'crema', (x, y, X, Y) => T5(x < 1 ? 4 : x > W - 3 ? 1 : y > 84 ? 2 : 3)); for (let x = 9; x < W - 14; x += 19) if (Math.abs(x + 5 - c) > 38) { [-100, -76, -48].forEach((y, k) => { P.part().rect(x - 2, y - 3, 13, k ? 19 : 13, 'trav', (a, b) => T5(b < 1 ? 4 : a > 11 ? 1 : 3)); pane(P, x, y, 9, k ? 14 : 9); if (k) fronton(P, x + 4.5, 8, y - 3, 5, 'trav'); }); }
    P.part().rect(c - 37, -112, 74, 100, 'trav', (x, y) => T5(x < 1 ? 4 : x > 72 ? 1 : 3)); arch(P, c - 12, y0 - 6, 24, 56, 'trav', (a, b) => T5(b < 9 ? 1 : a < 5 ? 1 : a > 19 ? 3 : 2), 'trav'); [-32, -17, 17, 32].forEach(x => columna(P, c + x, y0 - 6, 62, 6)); [[c - 27, 1], [c + 21, 1]].forEach(([x]) => { P.part().rect(x - 1, -52, 9, 22, 'trav', T5(1)).cap(x + 3.5, -32, x + 3.5, -43, 2.4, 2, 'white').ell(x + 3.5, -47, 1.9, 2.1, 'white'); P.part().rect(x - 1, -74, 9, 13, 'trav', (a, b) => T5((a * 2 + b * 3 | 0) % 5 < 2 ? 1 : 2)); });
    P.part().rect(c - 40, -86, 80, 6, 'trav', (a, b) => T5(b < 1 ? 4 : b < 4 ? 3 : 1)); P.rect(c - 24, -103, 48, 14, 'trav', T5(4)); [-100, -96, -92].forEach((y, i) => { for (let x = c - 21 + i * 2; x < c + 20 - i * 2; x += 3) P.rect(x, y, 2, 2, 'trav', T5(1)); }); [-32, -17, 17, 32].forEach(x => P.part().cap(c + x, -87, c + x, -96, 2.2, 1.8, 'white').ell(c + x, -100, 1.8, 2, 'white')); P.part().rect(c - 40, -114, 80, 4, 'trav', (a, b) => T5(b < 1 ? 4 : b > 2 ? 1 : 3)); P.part().ell(c, -117, 9, 6, 'white').ell(c, -117, 5, 3.6, 'trav').rect(c - 4, -123, 8, 3, 'gold', T5(3)); P.rect(-2, -110, c - 38, 4, 'trav', (a, b) => T5(b < 1 ? 4 : 1)).rect(c + 40, -110, c - 38, 4, 'trav', (a, b) => T5(b < 1 ? 4 : 1));
    // rocas, Océano, caballos y agua
    P.part(); for (let i = 0; i < 26; i++) { const x = 8 + h01(i, 1, 2) * (W - 16), k = 1 - Math.abs(x - c) / c; P.ell(x, -5 - h01(i, 2, 5) * 16 * (.4 + k), 7 + h01(i, 3, 2) * 5, 5, 'trav', { b: -.08, rag: .1 }); } P.part().ell(c, -20, 12, 4, 'white'); P.part().cap(c - 1, -24, c, -37, 3.4, 3.2, 'white').cap(c + 2, -36, c + 9, -42, 1.4, 1.1, 'white').cap(c - 3, -36, c - 7, -29, 1.5, 1.2, 'white').ell(c, -42, 2.6, 2.9, 'white').cap(c - 4, -26, c + 5, -23, 2, 1.6, 'crema'); [-1, 1].forEach(s => { P.part().cap(c + s * 20, -13, c + s * 29, -17, 4, 3.4, 'white').cap(c + s * 29, -18, c + s * 33, -26, 2.2, 1.7, 'white').ell(c + s * 35, -27, 3, 1.6, 'white').cap(c + s * 30, -14, c + s * 36, -10, 1.2, 1, 'white').cap(c + s * 17, -16, c + s * 18, -25, 2, 1.7, 'crema').ell(c + s * 18, -28, 1.8, 2, 'crema'); });
    P.part(); [[-8, 15], [0, 18], [8, 15], [-26, 9], [26, 9]].forEach(([x, h]) => P.rect(c + x - 2, -h, 4, h, 'water', (a, b, X, Y) => T5((a + Y) % 3 < 1 ? 3 : 4)));
  } },
  // basílica románica con mosaico dorado, pórtico y campanario (Santa Maria in Trastevere / in Cosmedin)
  basilica: { h: (W, o) => (o.torre || 6) * 17 + 34, m: 6, fn(P, W, D, o) {
    const n = o.torre || 6, tx = o.izq ? 2 : W - 30, tw = 27, H = n * 17 + 12, cx = o.izq ? W / 2 + 13 : W / 2 - 13, fw = W - 34; P.rect(tx, -H, tw, H, 'brick', (x, y, X, Y) => T5(x < 1 ? 4 : x > tw - 3 ? 1 : Y % 3 === 0 ? 2 : (X + (Y / 3 | 0) * 3) % 7 === 0 ? 2 : 3)); for (let k = 0; k < n; k++) { const y = -H + 5 + k * 17; [4, 11, 18].forEach(x => { arch(P, tx + x, y + 11, 5, 10, 'black', T5(0), 'trav'); }); P.rect(tx - 1, y + 13, tw + 2, 2, 'trav', (a, b) => T5(b < 1 ? 4 : 1)); }
    P.part().poly([[tx - 3, -H], [tx + tw / 2, -H - 13], [tx + tw + 3, -H]], 'teja', { l: (x, y, u, v, X, Y) => T5(v > .85 ? 1 : X % 3 === 0 ? 2 : x < tx + tw / 2 ? 4 : 3) }); P.rect(tx + tw / 2 - .5, -H - 20, 1, 8, 'gold', T5(3)).rect(tx + tw / 2 - 2.5, -H - 18, 5, 1, 'gold', T5(3));
    P.part().rect(cx - fw / 2, -66, fw, 66, o.col || 'ocra', (x, y) => T5(x < 1 ? 4 : x > fw - 3 ? 1 : 3)); fronton(P, cx, fw / 2 + 3, -66, 15, 'trav', 3); [-22, -4, 14].forEach(x => arch(P, cx + x, -46, 9, 0, 'glass', T5(1)));
    if (o.mos) { P.part().rect(cx - fw / 2 + 4, -64, fw - 8, 13, 'gold', (a, b, X, Y) => T5((X * 3 + Y * 5) % 7 < 2 ? 3 : 2)); for (let i = -4; i <= 4; i++) { const x = cx + i * 9, m = !i; P.part().cap(x, -52, x, -58, m ? 3 : 2, 1.5, ['white', 'rosa', 'crema'][Math.abs(i) % 3]).ell(x, -60, 1.6, 1.8, 'skin').ell(x, -62.2, 1.6, .8, m ? 'red' : 'brick'); } P.rect(cx - fw / 2 + 4, -51, fw - 8, 1, 'trav', T5(4)); }
    [-25, -5, 15].forEach(x => { arch(P, cx + x, -35, 10, 13, 'glass', (a, b) => T5((a + b) % 6 < 1 ? 3 : 1), 'trav'); });
    P.part().rect(cx - fw / 2 - 3, -32, fw + 6, 4, 'trav', (a, b) => T5(b < 1 ? 4 : b < 3 ? 3 : 1)); P.rect(cx - fw / 2, -28, fw, 28, 'crema', T5(3)); const N = Math.floor(fw / 16); for (let i = 0; i < N; i++) arch(P.part(), cx - N * 8 + i * 16 + 2, 0, 12, 24, 'dark', T5(1), 'trav'); if (o.door !== undefined) portone(P, o.door * 16 + 8, 0, 11, 19);
    if (o.bocca !== undefined) { const x = o.bocca * 16 + 8; P.part().ell(x, -13, 7.6, 7.6, 'trav', { b: -.02, rag: .03 }).ell(x - 2.7, -15, 1.3, 1.5, 'black').ell(x + 2.7, -15, 1.3, 1.5, 'black').ell(x, -9, 2.6, 1.3, 'black').rect(x - .5, -14, 1.4, 3, 'trav', T5(1)); }
  } },
  // columnata/pórtico de mercado con género a la vista
  bancarella: { h: () => 36, m: 5, fn(P, W, D, o) {
    [2, W - 2].forEach(x => colm(P, x, -26, 0, 2, 'wood')); P.part().rect(1, -12, W - 2, 12, 'wood', (a, b) => T5(b < 1 ? 4 : a % 6 < 1 ? 1 : 2)); const G = o.g || ['red', 'gold', 'leaf', 'verm', 'plaster']; for (let i = 0; i < Math.floor((W - 4) / 9); i++) { const x = 3 + i * 9, r = G[i % G.length]; P.part().rect(x, -14, 8, 5, 'wood', T5(1)); for (let k = 0; k < 6; k++) P.ell(x + 1.6 + (k % 3) * 2.4, -13.6 - (k / 3 | 0) * 2, 1.5, 1.4, r, { b: .05 }); } toldo(P, 0, -32, W, o.awn || 'leaf');
  } },
  // boca de metro con la M roja
  metro: { h: () => 44, m: 4, fn(P, W, D, o) { P.rect(2, -22, W - 4, 22, 'black', (a, b) => T5(b % 4 < 1 ? 2 : 0)); P.rect(0, -24, 4, 24, 'trav', a => T5(a < 1 ? 4 : 2)).rect(W - 4, -24, 4, 24, 'trav', a => T5(a < 1 ? 4 : 1)); P.part().rect(-2, -30, W + 4, 8, 'metal', (a, b) => T5(b < 1 ? 4 : b > 6 ? 0 : 1)); P.text(o.txt || 'METRO', W / 2, -26, 'white', T5(4)); P.part().rect(W / 2 - 6, -43, 12, 12, 'red', (a, b) => T5(a < 1 || b < 1 ? 4 : 2)); P.text((o.txt || 'M')[0], W / 2, -37, 'white', T5(4), 2); } },
  fontana: { h: () => 74, m: 4, fn(P, W, D, o) { const c = W / 2; P.ell(c, -8, W / 2, 9, 'trav', { k: .3, b: .1 }).ell(c, -10, W / 2 - 3, 6.5, 'water', { k: .2, b: .12 }).ell(c, -9, W / 2 - 8, 3.6, 'water', { k: 0, b: -.05 }); P.part().ell(c, -13, 9, 5, 'trav').rect(c - 5, -22, 10, 9, 'trav', a => T5(a < 2 ? 4 : a > 7 ? 1 : 3)); if (o.ob) { P.part().poly([[c - 4, -22], [c + 4, -22], [c + 2.4, -62], [c, -67], [c - 2.4, -62]], 'rosa', { l: (x, y, u, v, X, Y) => T5(x < c ? 3 : 1) }); for (let y = -58; y < -26; y += 5) P.rect(c - 1.5, y, 2, 3, 'rosa', T5(0)); P.rect(c - .5, -72, 1, 6, 'gold', T5(3)).rect(c - 2, -70, 4, 1, 'gold', T5(3)); } else P.part().ell(c, -25, 9, 3, 'trav').ell(c, -26, 7, 1.6, 'water', { b: .2 }).cap(c, -27, c, -33, 1.6, 1, 'trav'); P.part(); [-1, 1].forEach(s => { for (let k = 0; k < 9; k++) P.dot(c + s * (5 + k), -18 - Math.sin(k / 8 * 2.4) * 4 + k * .9, 'water', T5(4)); }); } },
  muro: { h: () => 26, m: 1, fn(P, W, D, o) { P.rect(0, -18, W, 18, o.r || 'ruina', (x, y, X, Y) => T5(y < 2 ? 4 : (X + (Y >> 2) * 5) % 11 < 1 || Y % 4 === 0 ? 1 : h01(X >> 3, Y >> 2, 4) > .7 ? 3 : 2)); if (o.rot) for (let x = 0; x < W; x += 4) P.cut(x, -19, 4, h01(x, 1, 3) * 8); } },
  rail: { h: () => 16, m: 0, fn(P, W, D) { P.rect(0, -13, W, 13, 'trav', (x, y) => T5(y < 1 ? 4 : y < 3 ? 3 : y > 11 ? 0 : x % 8 < 2 ? 3 : x % 8 < 3 ? 1 : y < 10 ? 0 : 2)); } },
  vrail: { h: (W, o, D) => D * 16 + 10, m: 2, fn(P, W, D, o) { const x = o.right ? W - 4 : 0; P.rect(x, -D * 16 - 8, 4, D * 16 + 4, 'trav', a => T5(a < 1 ? 4 : a < 3 ? 3 : 1)); } },
};
const struct = (type, w, d, o = {}) => { const t = ST[type], W = w * 16, m = t.m, H = Math.ceil(t.h(W, o, d)) + 4; return pxSprite(`st_${type}_${w}_${d}_${JSON.stringify(o)}`, W + m * 2, H + 2, m, H, P => t.fn(P, W, d, o), { outline: true }); };

// ---------- árboles de Roma ----------
function umbrellaPine() { // pino piñonero: tronco alto y copa en parasol
  return pxSprite('pino', 60, 82, 29, 78, P => { P.cap(0, 0, 1, -34, 3, 2.2, 'bark', { tex: (x, y) => (Math.round(y) % 5 === 0 ? -.15 : 0) }).cap(1, -34, -12, -48, 1.8, 1.2, 'bark').cap(1, -34, 13, -48, 1.8, 1.2, 'bark').cap(1, -34, 1, -50, 1.8, 1.2, 'bark');
    [[-16, -52, 11, 6.5], [15, -52, 12, 6.5], [0, -52, 14, 7], [-10, -59, 12, 7], [10, -59, 12, 7], [0, -64, 14, 7.5]].forEach(([x, y, a, b]) => P.ell(x, y, a, b, 'pine', { k: .5, tex: (X, Y, nx, ny, A, B) => (ny > .4 ? -.22 : 0) + scallop(A, B) * .7 - (Y + 58) / 60 - X / 160 })); });
}
function cypress() { return pxSprite('cipres', 20, 66, 10, 62, P => { P.cap(0, 0, 0, -6, 2, 2, 'bark'); P.part().poly([[-5, -4], [5, -4], [7, -18], [5.6, -38], [2, -56], [0, -61], [-2, -56], [-5.6, -38], [-7, -18]], 'cedar', { round: .7, l: .5, tex: (x, y, u, v, X, Y) => ((X * 2 + Y) % 5 === 0 ? -.2 : (X + Y * 2) % 7 === 0 ? .18 : 0) }); }); }
const TREES = { leaf: broadTree, leaf2: broadTree, pino: umbrellaPine, cipres: cypress };

// ---------- objetos de una casilla ----------
const PROP = {
  sign: [20, 24, P => { colm(P, 0, -10, 0, 2, 'metal'); P.part().rect(-8, -19, 16, 11, 'trav', (x, y) => T5(y < 1 || x < 1 ? 4 : y >= 10 || x >= 15 ? 1 : 3)); [-16, -13, -11].forEach((y, i) => P.rect(-6, y, [12, 9, 11][i], 1, 'dark', T5(1))); }],
  farola: [16, 46, P => { colm(P, 0, -34, 0, 2, 'black'); P.rect(-3, -4, 6, 4, 'black', T5(2)).rect(-2, -22, 4, 2, 'black', T5(3)); P.part().poly([[-4, -42], [4, -42], [3, -34], [-3, -34]], 'glow', { l: T5(4) }).poly([[-5, -41], [0, -45], [5, -41]], 'black', { l: T5(2) }).rect(-3, -35, 6, 1, 'black', T5(1)); }],
  banco: [18, 16, P => { P.rect(-8, -7, 16, 3, 'wood', (a, b) => T5(b < 1 ? 4 : 2)).rect(-8, -12, 16, 3, 'wood', (a, b) => T5(b < 1 ? 4 : 2)); [-7, 5].forEach(x => P.rect(x, -12, 2, 12, 'black', T5(2))); }],
  vespa: [26, 24, P => { P.ell(-7, -4, 3.6, 3.6, 'black').ell(7, -4, 3.6, 3.6, 'black').ell(-7, -4, 1.4, 1.4, 'metal').ell(7, -4, 1.4, 1.4, 'metal'); P.part().poly([[-11, -6], [-10, -12], [-3, -13], [0, -6], [6, -6], [8, -14], [10, -13], [9, -5], [0, -4], [-3, -5]], 'red', { round: .3, l: .62 }).ell(-7, -9, 4.6, 4, 'red'); P.part().rect(-11, -15, 10, 3, 'dark', (a, b) => T5(b < 1 ? 4 : 2)).cap(8, -13, 7, -18, 1, 1, 'metal').rect(4, -19, 5, 1, 'black', T5(1)).ell(9.4, -15.5, 1.7, 1.7, 'glow', { b: .2 }); }],
  tavolo: [32, 42, P => { P.rect(-1, -34, 2, 34, 'wood', T5(2)); P.part().ell(0, -10, 8, 3, 'white', { k: .3, b: .1 }).rect(-7, -9, 14, 5, 'red', (a, b) => T5(((a >> 1) + (b >> 1)) & 1 ? 3 : 2)); P.part().rect(-13, -10, 3, 10, 'wood', T5(2)).rect(-13, -6, 6, 2, 'wood', T5(3)).rect(10, -10, 3, 10, 'wood', T5(2)).rect(7, -6, 6, 2, 'wood', T5(3)); P.part().poly([[-15, -27], [-6, -36], [0, -38], [6, -36], [15, -27]], 'crema', { l: (x, y, u, v, X) => T5(v > .85 ? 1 : Math.abs(Math.round(x / 5)) & 1 ? 4 : 3) }); }],
  nasone: [14, 26, P => { P.rect(-3, -18, 6, 18, 'metal', a => T5(a < 1 ? 3 : a > 4 ? 0 : 1)).ell(0, -18, 3.6, 3, 'metal', { b: -.2 }).rect(-4, -14, 8, 1, 'metal', T5(2)); P.part().cap(2, -11, 6, -10, .9, .8, 'metal').rect(5, -9, 1, 8, 'water', T5(4)).ell(5, -1, 3, 1, 'water', { b: .2 }); }],
  maceta: [16, 20, P => { P.rect(-5, -7, 10, 7, 'teja', (a, b) => T5(b < 2 ? 4 : a > 8 ? 1 : 2)); P.part().ell(0, -11, 6.4, 5, 'leaf'); [[-3, -13, 'red'], [2, -11, 'sakura'], [0, -15, 'red'], [4, -13, 'sakura']].forEach(([x, y, r]) => P.ell(x, y, 1.3, 1.2, r, { b: .1 })); }],
  colonna: [16, 40, P => { P.rect(-6, -4, 12, 4, 'ruina', (a, b) => T5(b < 1 ? 4 : 2)); columna(P, 0, -4, 28, 6); }],
  rota: [18, 22, P => { P.rect(-6, -4, 12, 4, 'ruina', (a, b) => T5(b < 1 ? 4 : 2)); columna(P, 0, -4, 11, 6); P.cut(1, -16, 6, 4); }],
  capitel: [20, 16, P => { P.ell(0, -5, 8, 5, 'trav', { rag: .1 }).rect(-7, -10, 14, 4, 'trav', (a, b) => T5(b < 1 ? 4 : 2)); }],
  pasquino: [22, 44, P => { P.rect(-9, -14, 18, 14, 'trav', (a, b) => T5(b < 1 ? 4 : a > 15 ? 1 : 3)); [[-7, -12, 5, 6], [0, -11, 5, 5], [-3, -6, 6, 4]].forEach(([x, y, w, h]) => P.part().rect(x, y, w, h, 'white', (a, b) => T5(b > 1 && b % 2 < 1 ? 2 : 4))); P.part().cap(-1, -15, 0, -28, 5, 5.4, 'stone', { b: -.08 }).cap(-4, -28, -8, -20, 2.4, 1.6, 'stone').cap(3, -16, 7, -14, 2.4, 2, 'stone').ell(1, -36, 4, 4.6, 'stone', { b: -.04, rag: .06 }); P.dot(-.5, -36, 'black', .2).dot(2.5, -36, 'black', .2); }],
  valigia: [18, 18, P => { P.rect(-7, -11, 14, 11, 'wood', (a, b) => T5(b < 1 ? 4 : a > 12 ? 1 : 3)).rect(-3, -14, 6, 3, 'dark', T5(1)).rect(-7, -7, 14, 1, 'dark', T5(1)).rect(-1, -8, 2, 3, 'gold', T5(3)); }],
};
const propS = k => pxSprite('prop_' + k, PROP[k][0], PROP[k][1], PROP[k][0] / 2, PROP[k][1] - 2, PROP[k][2]);

// ---------- composición del mapa ----------
let mapArt = {};
const getMapArt = id => (mapArt[id] = mapArt[id] || paintMap(MAPS[id]));
function paintMap(m) {
  const w = m.gnd[0].length, h = m.gnd.length, P = new Px(w * 16, h * 16), objs = []; paintGround(P, m);
  m.trees.forEach(([k, x, y]) => { P.shadow(x * 16 + 18, y * 16 + 30, k === 'cipres' ? 9 : 15, 5, .2); objs.push({ s: TREES[k](k), x: x * 16 + 16, y: y * 16 + 30, key: y * 16 + 16 }); });
  m.props.forEach(([k, x, y, dx = 0]) => { const s = k.startsWith('bush_') ? bush(k.slice(5)) : propS(k); P.shadow(x * 16 + 9, y * 16 + 14, 8, 3, .2); objs.push({ s, x: x * 16 + 8 + dx, y: y * 16 + 14, key: y * 16 }); });
  m.bld.forEach(b => { const s = struct(b.t, b.w, b.d, b.o); if (!['rail', 'vrail'].includes(b.t)) P.light((b.x + b.w) * 16, b.y * 16 + 6, 5, b.d * 16 - 6, -.2); objs.push({ s, x: b.x * 16, y: (b.y + b.d) * 16 - (b.up || 0), key: (b.key ?? (b.y + b.d - 1)) * 16 + (b.front ? 8 : 0) }); });
  return { base: P.canvas(), objs };
}
function paintSky(P, y0, y1, ramp = 'sky', clouds = 0) { P.rect(0, y0, P.w, y1 - y0, ramp, (x, y) => T5(Math.min(4, (y / (y1 - y0) * 5) | 0))); for (let i = 0; i < clouds; i++) { const x = h01(i, 3, 1) * P.w, y = y0 + 8 + h01(i, 5, 2) * (y1 - y0) * .45, w = 14 + h01(i, 1, 3) * 16; P.rect(x - w, y, w * 2, 3, 'white', T5(4)).ell(x - w * .4, y, w * .4, 5, 'white', { k: 0, b: .45 }).ell(x + w * .25, y - 1, w * .45, 7, 'white', { k: 0, b: .45 }).rect(x - w + 4, y + 3, w * 2 - 10, 1, 'white', T5(3)); } }
const ridge = (P, base, h, ramp, seed, t = 3) => P.scan(0, base - h * 1.5, P.w, base, (i, x, y, X, Y) => { const top = base - h * (.45 + vnoise(x / 34, 1, seed) * .8 + vnoise(x / 11, 2, seed) * .2); if (y > top) P.put(i, RID[ramp], T5(y < top + 1.5 ? Math.min(4, t + 1) : t)); });

// suelo en perspectiva: la textura del mapa, comprimida hacia el horizonte
function floor(P, y0, c1, tones, stripe = 1) { P.rect(0, y0, P.w, P.h - y0, c1, (x, y) => { let k = 0, a = 0; while (a <= y) a += 2 + k++ * stripe; return T5(tones[k % tones.length]); }); }
const disc = (P, x, y, rx, ry, ramp, t) => P.ell(x, y, rx, ry, ramp, { k: 0, b: T5(t) - .5 }).ell(x, y - 1, rx - 2, ry - 1.5, ramp, { k: 0, b: T5(Math.min(4, t + 1)) - .5 });
