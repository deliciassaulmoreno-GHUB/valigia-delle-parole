'use strict';
// ============================================================
//  PIEZAS DE LA VISTA 3D: formas básicas, plantas, personajes y montaje del mapa.
//  Los edificios y objetos de cada lugar están en js/edifici.js.
//  Coordenadas de cada pieza: origen en la esquina noroeste de su base; x este, y arriba, z sur.
//  Acabados (mat): 0 liso, 1 follaje, 2 teja, 3 tabla, 4 cristal, 5 luz, 6 sillar, 7 metal, 8 ladrillo,
//   10 paja, 12 fachada con ventanas, 14 celosía, 16 toldo, 17 cascada, 18 hierba, 19 rótulo, 20 suelo, 21 agua
// ============================================================
const MODELOS = (() => {
  const PI = Math.PI, TAU = PI * 2;
  const col = (c, t = 3) => { if (Array.isArray(c)) return c; const [n, k] = String(c).split(':'); return RID[n] !== undefined ? RAMPS[RID[n]][k === undefined ? t : +k] : hex3(n); };
  const mixc = (a, b, k) => { a = col(a); b = col(b); return a.map((v, i) => v + (b[i] - v) * k); };

  class Malla {
    constructor() { this.p = []; this.n = []; this.m = []; this.c = []; this.u = []; this.i = []; this.M = [1, 0, 0, 0, 1, 0, 0, 0, 1]; this.o = [0, 0, 0]; this.part = 255; this.k = [255, 255, 255]; this.mt = 0; }
    // fn dibuja con otro origen, giro (alrededor de y, x, z) y escala
    at(x, y, z, fn, ry = 0, s = 1, rx = 0, rz = 0) {
      const M = this.M, o = this.o, cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), cz = Math.cos(rz), sz = Math.sin(rz);
      const A = [cy * cz + sy * sx * sz, -cy * sz + sy * sx * cz, sy * cx, cx * sz, cx * cz, -sx, -sy * cz + cy * sx * sz, sy * sz + cy * sx * cz, cy * cx].map(v => v * s);
      this.o = [0, 1, 2].map(r => o[r] + M[r * 3] * x + M[r * 3 + 1] * y + M[r * 3 + 2] * z); const N = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) N.push(M[r * 3] * A[c] + M[r * 3 + 1] * A[3 + c] + M[r * 3 + 2] * A[6 + c]); this.M = N;
      fn(this); this.M = M; this.o = o; return this;
    }
    set(c, mt = 0) { this.k = col(c); this.mt = mt; return this; }
    v(x, y, z, a, b, c, u = 0, w = 0) {
      const M = this.M, o = this.o, X = M[0] * a + M[1] * b + M[2] * c, Y = M[3] * a + M[4] * b + M[5] * c, Z = M[6] * a + M[7] * b + M[8] * c, l = Math.sqrt(X * X + Y * Y + Z * Z) || 1;
      this.p.push(M[0] * x + M[1] * y + M[2] * z + o[0], M[3] * x + M[4] * y + M[5] * z + o[1], M[6] * x + M[7] * y + M[8] * z + o[2]); this.n.push(X / l, Y / l, Z / l); this.m.push(this.mt); this.c.push(this.k[0], this.k[1], this.k[2], this.part); this.u.push(u, w); return this.p.length / 3 - 1;
    }
    f(a, b, c, d) { this.i.push(a, b, c); if (d !== undefined) this.i.push(a, c, d); }
    quad(A, B, C, D, uv) { const u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], w = [D[0] - A[0], D[1] - A[1], D[2] - A[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], L = Math.hypot(...u), H = Math.hypot(...w), t = uv || [0, 0, L, H]; this.f(this.v(...A, ...n, t[0], t[1]), this.v(...B, ...n, t[2], t[1]), this.v(...C, ...n, t[2], t[3]), this.v(...D, ...n, t[0], t[3])); }
    tri(A, B, C) { const u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], w = [C[0] - A[0], C[1] - A[1], C[2] - A[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; this.i.push(this.v(...A, ...n), this.v(...B, ...n), this.v(...C, ...n)); }
    // caja de cantos redondeados
    box(x, y, z, w, h, d, c, mt = 0, b = .03) {
      this.set(c, mt); b = Math.min(b, w / 2.2, h / 2.2, d / 2.2); const X = [x, x + w], Y = [y, y + h], Z = [z, z + d], id = {}, S = [w, h, d], P0 = [X, Y, Z];
      for (let ax = 0; ax < 3; ax++) for (let s = 0; s < 2; s++) { const n = [0, 0, 0]; n[ax] = s ? 1 : -1; const e = (ax + 1) % 3, g = (ax + 2) % 3, q = [];
        for (const [i, j] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const p = []; p[ax] = P0[ax][s]; p[e] = P0[e][i] + (i ? -b : b); p[g] = P0[g][j] + (j ? -b : b); const uv = ax === 1 ? [p[0] - x, p[2] - z] : ax === 0 ? [p[2] - z, p[1] - y] : [p[0] - x, p[1] - y]; const k = this.v(...p, ...n, ...uv), bits = []; bits[ax] = s; bits[e] = i; bits[g] = j; id[ax + '' + bits.join('')] = k; q.push(k); } this.f(...q); }
      if (b < .004) return this;
      for (let ax = 0; ax < 3; ax++) { const e = (ax + 1) % 3, g = (ax + 2) % 3; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const k = (a, t) => { const bits = []; bits[ax] = t; bits[e] = i; bits[g] = j; return id[a + '' + bits.join('')]; }; this.f(k(e, 0), k(e, 1), k(g, 1), k(g, 0)); } }
      for (let i = 0; i < 8; i++) { const s = [i & 1, i >> 1 & 1, i >> 2 & 1].join(''); this.f(id['0' + s], id['1' + s], id['2' + s]); } return this;
    }
    cb(cx, y, cz, w, h, d, c, mt, b) { return this.box(cx - w / 2, y, cz - d / 2, w, h, d, c, mt, b); }
    // cuerpo de revolución: perfil [radio, altura]…
    lathe(cx, cz, pr, c, mt = 0, n = 12, sz = 1) {
      this.set(c, mt); const base = []; pr.forEach(([r, y], i) => { const a = pr[Math.max(0, i - 1)], b = pr[Math.min(pr.length - 1, i + 1)], ny = a[0] - b[0], nr = b[1] - a[1]; const row = []; for (let k = 0; k <= n; k++) { const t = k / n * TAU, s = Math.sin(t), q = Math.cos(t); row.push(this.v(cx + s * r, y, cz + q * r * sz, s * nr, ny || 1e-5, q * nr / sz, k / n * TAU * Math.max(r, .2), y)); } base.push(row); });
      for (let i = 1; i < base.length; i++) for (let k = 0; k < n; k++) this.f(base[i - 1][k], base[i - 1][k + 1], base[i][k + 1], base[i][k]); return this;
    }
    cyl(cx, y, cz, r, h, c, mt = 0, r2 = r, n = 10) { this.lathe(cx, cz, [[r, y], [r2, y + h]], c, mt, n); return this.lathe(cx, cz, [[r2, y + h], [0, y + h + .001]], c, mt, n); }
    // elipsoide; nc: centro con el que se suavizan las normales de un grupo (copas de árbol)
    ell(cx, cy, cz, rx, ry, rz, c, mt = 0, n = 8, nc, cut) {
      this.set(c, mt); const h = Math.max(4, Math.round(n * .7)), rows = [];
      for (let j = 0; j <= h; j++) { const v = j / h * PI, y = Math.cos(v), s = Math.sin(v), row = []; for (let k = 0; k <= n; k++) { const t = k / n * TAU, X = Math.sin(t) * s, Z = Math.cos(t) * s; let a = X / rx, b = y / ry, d = Z / rz; if (nc) { const l = Math.hypot(a, b, d), e = cx + X * rx - nc[0], g = cy + y * ry - nc[1], i = cz + Z * rz - nc[2], q = Math.hypot(e, g, i) || 1; a = a / l * .45 + e / q * .55; b = b / l * .45 + g / q * .55; d = d / l * .45 + i / q * .55; } row.push(this.v(cx + X * rx, cy + y * ry, cz + Z * rz, a, b, d, t * rx, y * ry)); } rows.push(row); }
      for (let j = 0; j < h; j++) for (let k = 0; k < n; k++) { if (cut) { const v = (j + .5) / h * PI, t = (k + .5) / n * TAU; if (cut(Math.sin(t) * Math.sin(v), Math.cos(v), Math.cos(t) * Math.sin(v))) continue; } this.f(rows[j][k], rows[j + 1][k], rows[j + 1][k + 1], rows[j][k + 1]); } return this;
    }
    // tubo que sigue una línea de puntos
    tube(pts, r, c, mt = 0, n = 6, r2 = r) {
      this.set(c, mt); const rows = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; let d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const l = Math.hypot(...d) || 1; d = d.map(v => v / l); const up = Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0]; let s = [d[1] * up[2] - d[2] * up[1], d[2] * up[0] - d[0] * up[2], d[0] * up[1] - d[1] * up[0]]; const q = Math.hypot(...s); s = s.map(v => v / q); const w = [s[1] * d[2] - s[2] * d[1], s[2] * d[0] - s[0] * d[2], s[0] * d[1] - s[1] * d[0]], R = r + (r2 - r) * i / Math.max(1, pts.length - 1), row = []; for (let k = 0; k <= n; k++) { const t = k / n * TAU, x = Math.cos(t), y = Math.sin(t), nn = [0, 1, 2].map(e => s[e] * x + w[e] * y); row.push(this.v(p[0] + nn[0] * R, p[1] + nn[1] * R, p[2] + nn[2] * R, ...nn, t * R, i)); } return row; });
      for (let i = 1; i < rows.length; i++) for (let k = 0; k < n; k++) this.f(rows[i - 1][k], rows[i - 1][k + 1], rows[i][k + 1], rows[i][k]); return this;
    }
    bar(a, b, r, c, mt, n = 6) { return this.tube([a, b], r, c, mt, n); }
    // superficie paramétrica
    surf(fn, nu, nv, c, mt, L = 1, H = 1) {
      this.set(c, mt); const g = [], e = .002; for (let j = 0; j <= nv; j++) { const row = []; for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, p = fn(u, v), a = fn(Math.min(1, u + e), v), a0 = fn(Math.max(0, u - e), v), b = fn(u, Math.min(1, v + e)), b0 = fn(u, Math.max(0, v - e)), U = [a[0] - a0[0], a[1] - a0[1], a[2] - a0[2]], W = [b[0] - b0[0], b[1] - b0[1], b[2] - b0[2]]; let n = [U[1] * W[2] - U[2] * W[1], U[2] * W[0] - U[0] * W[2], U[0] * W[1] - U[1] * W[0]]; if (n[1] < 0) n = n.map(q => -q); if (Math.hypot(...n) < 1e-12) n = [0, 1, 0]; row.push(this.v(...p, ...n, u * L, v * H)); } g.push(row); }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) this.f(g[j][i], g[j][i + 1], g[j + 1][i + 1], g[j + 1][i]); return this;
    }
    // copia otra malla ya hecha, girada, escalada y teñida
    add(t, x, y, z, ry = 0, s = 1, k = 1) {
      const b = this.p.length / 3, c = Math.cos(ry) * s, q = Math.sin(ry) * s, C = Math.cos(ry), Q = Math.sin(ry), n = t.p.length / 3;
      for (let i = 0; i < n; i++) { const X = t.p[i * 3], Z = t.p[i * 3 + 2], a = t.n[i * 3], d = t.n[i * 3 + 2]; this.p.push(x + X * c + Z * q, y + t.p[i * 3 + 1] * s, z - X * q + Z * c); this.n.push(a * C + d * Q, t.n[i * 3 + 1], -a * Q + d * C); this.m.push(t.m[i]); this.c.push(Math.min(255, t.c[i * 4] * k), Math.min(255, t.c[i * 4 + 1] * k), Math.min(255, t.c[i * 4 + 2] * k), t.c[i * 4 + 3]); this.u.push(t.u[i * 2], t.u[i * 2 + 1]); }
      for (const i of t.i) this.i.push(b + i);
    }
    // rótulo con texto (tx) sobre una placa; bg null: solo las letras
    sign(x, y, z, w, h, tx, fg, bg, vert, A, glow = 0) { if (bg) { this.box(x - .03, y - .03, z - .09, w + .06, h + .06, .08, bg, 0, .02); } const t = A.put(tx, w, h, fg, bg, vert); this.set([glow ? 255 : 0, 0, 0], 19); this.quad([x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z], [t[0] * 16, t[3] * 16, t[2] * 16, t[1] * 16]); return this; }
  }

  // letras de los rótulos, todas en una imagen por mapa
  function atlas() {
    const c = mkCanvas(1024, 1024), g = c.getContext('2d'), seen = {}; let x = 2, y = 2, row = 0;
    return { canvas: () => c, put(t, w, h, fg, bg, vert) {
      const key = [t, w.toFixed(2), h.toFixed(2), fg, bg, vert].join(); if (seen[key]) return seen[key]; const k = Math.min(110, 250 / w, 200 / h), W = Math.max(8, Math.round(w * k)), H = Math.max(8, Math.round(h * k)); if (x + W + 2 > 1024) { x = 2; y += row + 3; row = 0; } if (y + H > 1022) { x = y = 2; }
      const css = q => `rgb(${col(q).map(Math.round)})`, ch = [...t]; if (bg) { g.fillStyle = css(bg); g.fillRect(x, y, W, H); } g.fillStyle = css(fg); g.textAlign = 'center'; g.textBaseline = 'middle'; const s = vert ? Math.min(W * .9, H / ch.length * .95) : Math.min(H * .8, W / ch.length * .96); g.font = `900 ${s}px ${'Georgia, "Times New Roman", serif'}`;
      if (vert) ch.forEach((q, i) => g.fillText(q, x + W / 2, y + H * (i + .54) / ch.length)); else g.fillText(t, x + W / 2, y + H * .54, W * .97);
      const r = [x / 1024, y / 1024, (x + W) / 1024, (y + H) / 1024]; x += W + 3; row = Math.max(row, H); return (seen[key] = r);
    } };
  }

  // ---------- plantas ----------
  const LEAF = { leaf: ['4a8a40', '63a550', '84bd64'], leaf2: ['8a9a34', 'a9b846', 'c6cf5e'] };
  const cache = {}, tpl = (k, fn) => cache[k] || (cache[k] = (() => { const m = new Malla(); fn(m); return m; })());
  const R = (i, k) => h01(i, k, 77);
  function broad(kind, v) { return tpl(`t_${kind}${v}`, m => {
    const L = LEAF[kind] || LEAF.leaf, nc = [0, 1.55, 0]; m.tube([[0, 0, 0], [.03, .5, 0], [-.02, 1.05, .02]], .17, 'bark:2', 3, 7, .11); m.bar([0, .8, 0], [.42, 1.25, .12], .06, 'bark:2'); m.bar([0, .85, 0], [-.4, 1.3, .05], .06, 'bark:2'); [0, 1, 2, 3].forEach(i => { const a = i * 1.6 + v; m.bar([0, .16, 0], [Math.cos(a) * .3, 0, Math.sin(a) * .3], .06, 'bark:1'); });
    [[0, 1.75, 0, .74, 1], [-.52, 1.38, .16, .52, 0], [.54, 1.42, .1, .5, 1], [.05, 1.25, .5, .5, 0], [0, 1.35, -.46, .52, 0], [-.3, 2.1, -.04, .46, 2], [.34, 2.06, .1, .42, 2], [-.05, 1.85, .4, .42, 2]].forEach(([x, y, z, r, t], i) => { const j = 1 + (R(i, v) - .5) * .22; m.ell(x * j, y, z * j, r * j, r * .82 * j, r * j, L[t], 1, 9, nc); });
  }); }
  function bush(kind, v) { return tpl(`b_${kind}${v}`, m => { const L = LEAF[kind] || LEAF.leaf, nc = [0, .1, 0]; [[-.2, .24, .06, .27, 0], [.22, .25, .02, .27, 1], [0, .3, -.16, .28, 0], [.02, .44, .04, .28, 1], [-.02, .24, .22, .24, 2]].forEach(([x, y, z, r, t], i) => m.ell(x + (R(i, v) - .5) * .08, y, z, r, r * .88, r, L[t], 1, 7, nc)); if (kind === 'blue' || kind === 'red') for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .3; m.ell(Math.cos(a) * r, .4 + (i % 3) * .08, Math.sin(a) * r * .8 + .05, .08, .07, .08, L[2], 0, 6); } }); }
  // pino piñonero: tronco alto y copa en parasol
  function pino(v) { return tpl('t_pino' + v, m => { const s = v % 2 ? 1 : -1, nc = [0, 1.9, 0]; m.tube([[0, 0, 0], [.07 * s, .8, 0], [-.03 * s, 1.6, .02], [.04 * s, 2.35, 0]], .15, '7a5a44', 3, 7, .09); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + v; m.bar([0, 1.75, 0], [Math.cos(a) * .7, 2.45, Math.sin(a) * .6], .045, '7a5a44', 0, 5); } [[0, 2.62, 0, .95, 1], [-.62, 2.5, .1, .56, 0], [.64, 2.5, -.05, .58, 0], [.05, 2.48, .55, .56, 1], [0, 2.5, -.55, .56, 0], [-.28, 2.82, .06, .6, 2], [.32, 2.8, .12, .55, 2]].forEach(([x, y, z, r, t]) => m.ell(x, y, z, r, r * .42, r * .92, ['35692f', '4b8740', '6ba552'][t], 1, 9, nc)); }); }
  function cipres(v) { return tpl('t_cip' + v, m => { m.cyl(0, 0, 0, .09, .4, 'bark:2', 3, .08, 6); const nc = [0, 1.2, 0], H = 3.1 + v * .12; m.ell(0, H * .42, 0, .36, H * .36, .36, '2f5a36', 1, 9, nc); m.ell(.03, H * .6, .04, .29, H * .38, .29, '3d7043', 1, 9, nc); m.lathe(0, 0, [[.2, H * .78], [.1, H * .93], [0, H * 1.02]], '4c8450', 1, 8); }); }
  const TREE = { leaf: v => broad('leaf', v), leaf2: v => broad('leaf2', v), pino, cipres };
  const eyes = (m, x, y, z, s = 1, gap = .1) => [-1, 1].forEach(q => m.ell(x + q * gap * s, y, z, .028 * s, .042 * s, .02 * s, '1c1822', 7, 6));

  // ============================================================
  //  PERSONAJES: los mismos aspectos (LOOKS) en versión muñeco
  //  Partes: 0 cuerpo, 1 cabeza, 2 y 3 brazos, 4 y 5 piernas (se balancean al andar)
  // ============================================================
  function person(look) {
    const m = new Malla(), L = LOOKS[look] || LOOKS.player;
    const skin = L.skin ? col(L.skin) : [250, 210, 172], a = col(L.a), b = col(L.b), c = col(L.c || L.a), hair = L.hs === 'bald' ? null : col(L.hair), hl = hair && mixc(hair, 'ffffff', .13), long = L.fit !== 'casual', dk = k => col(k).map(v => v * .78);
    // piernas
    [[4, -.1], [5, .1]].forEach(([p, x]) => { m.part = p; if (long) { m.ell(x, .05, .03, .075, .06, .12, L.fit === 'hakama' ? 'white' : 'e8dcc4', 0, 7); return; } const bare = L.skirt; m.cyl(x, .07, 0, .075, .3, bare ? skin : c, 0, .085, 8); if (bare && L.sailor) m.cyl(x, .07, 0, .082, .14, 'white:4', 0, .082, 8); m.ell(x, .06, .035, .085, .065, .125, L.a === '343a4c' ? '1c1a22' : '6a4634', 0, 8); });
    // cuerpo
    m.part = 0;
    if (long) {
      m.lathe(0, 0, [[.23, .06], [.235, .2], [.2, .44], [.185, .62], [.12, .76], [0, .78]], a, 0, 12, .82);
      if (L.fit === 'hakama') { m.lathe(0, 0, [[.29, .05], [.26, .25], [.19, .5], [.19, .53]], c, 0, 12, .85); m.cb(0, .47, .15, .3, .05, .05, b, 0, .01); }
      else { m.lathe(0, 0, [[.2, .4], [.212, .43], [.205, .56], [.192, .58]], b, 0, 12, .86); m.cb(0, .47, .175, .2, .035, .03, dk(b), 0, .01); if (L.f) m.cb(0, .4, -.19, .22, .2, .08, b, 0, .03); if (L.pat) for (let i = 0; i < 9; i++) { const t = i * 2.4, y = .12 + (i % 3) * .1; m.ell(Math.sin(t) * .225, y, Math.cos(t) * .19, .035, .035, .02, i % 2 ? 'fbe6ee' : b, 0, 5); } }
      m.bar([-.1, .74, .1], [.03, .56, .175], .025, 'white:4', 0, 5); m.bar([.1, .74, .1], [-.03, .56, .175], .025, 'white:4', 0, 5);
    } else {
      m.lathe(0, 0, [[.165, .3], [.19, .36], [.185, .55], [.15, .72], [.07, .78], [0, .79]], a, 0, 12, .8);
      if (L.skirt) m.lathe(0, 0, [[.26, .24], [.2, .4], [.18, .46]], c, 0, 12, .85); else m.lathe(0, 0, [[.17, .28], [.185, .34], [.18, .38]], c, 0, 12, .82);
      if (L.open) { m.cb(0, .38, .135, .12, .34, .04, b, 0, .015); if (/^suit/.test(look)) m.cb(0, .44, .16, .045, .26, .02, 'b8322c', 0, .008); } if (L.sailor) { m.cb(0, .62, -.13, .32, .14, .05, b, 0, .02); [-1, 1].forEach(s => m.bar([s * .13, .73, .08], [0, .58, .165], .03, b)); m.ell(0, .56, .17, .06, .045, .03, 'red', 0, 6); }
      if (L.apron) { m.cb(0, .27, .16, .27, .34, .035, L.apron, 0, .02); m.lathe(0, 0, [[.192, .44], [.198, .46], [.192, .48]], L.apron, 0, 12, .82); } if (L.vest) [-1, 1].forEach(s => m.cb(s * .1, .36, .13, .11, .34, .06, L.vest, 0, .02)); if (L.belt) m.lathe(0, 0, [[.19, .38], [.2, .4], [.19, .43]], '1c1a22', 0, 12, .82);
    }
    if (L.card) m.cb(.02, .5, .16, .09, .07, .02, 'white:4', 0, .005);
    if (L.scarf) { m.lathe(0, 0, [[.13, .68], [.18, .72], [.17, .79], [.11, .82]], L.scarf, 0, 12, .9); m.box(.06, .48, .13, .09, .24, .05, L.scarf, 0, .02); }
    if (L.pack) { m.cb(0, .38, -.21, .3, .34, .17, L.pack, 0, .06); m.cb(0, .43, -.3, .2, .13, .05, dk(L.pack), 0, .02); [-1, 1].forEach(s => m.bar([s * .12, .74, .04], [s * .12, .45, .15], .024, dk(L.pack))); }
    if (L.camera) { m.cb(0, .5, .17, .13, .09, .07, '2a2a32', 7, .015); m.ell(0, .54, .22, .035, .035, .03, '78a8c8', 7, 7); }
    // brazos
    [[2, -1], [3, 1]].forEach(([p, s]) => { m.part = p; if (long) { m.tube([[s * .16, .69, 0], [s * .25, .5, .03], [s * .255, .4, .05]], .06, a, 0, 7, .1); m.ell(s * .255, .38, .06, .045, .045, .045, skin, 0, 7); } else { m.tube([[s * .16, .69, 0], [s * .235, .55, .01], [s * .245, .42, .03]], .062, a, 0, 7, .052); m.ell(s * .247, .37, .04, .052, .052, .052, skin, 0, 7); } });
    // cabeza
    m.part = 1; const H = 1.04; m.ell(0, H, 0, .3, .275, .275, skin, 0, 14); eyes(m, 0, H - .035, .255, 1.15, .1); [-1, 1].forEach(s => { m.ell(s * .165, H - .11, .215, .042, .024, .02, mixc(skin, 'f07a78', .5), 0, 6); m.ell(s * .295, H - .03, 0, .04, .055, .045, skin, 0, 6); }); m.cb(0, H - .125, .252, .05, .012, .012, 'a04c44', 0, .004); m.ell(0, H - .075, .275, .022, .018, .02, mixc(skin, 'd88868', .3), 0, 5);
    if (hair) {
      m.ell(0, H + .035, -.02, .325, .3, .305, hair, 0, 14, null, (x, y, z) => z > .25 && y < .42 && Math.abs(x) < .84 || y < -.62);
      const fr = L.hs === 'spiky' ? [-.2, -.1, 0, .1, .2] : [-.18, -.06, .07, .18]; fr.forEach((x, i) => m.at(x, H + .165, .2, () => m.ell(0, 0, 0, .08, .095, .05, i % 2 ? hl : hair, 0, 7), x * 1.4, 1, .25, -x * 1.3));
      m.ell(-.08, H + .25, .08, .13, .05, .1, hl, 0, 7);
      if (L.hs === 'spiky') for (let i = 0; i < 9; i++) { const t = i / 9 * TAU; m.at(Math.sin(t) * .17, H + .24, Math.cos(t) * .15 - .03, () => m.lathe(0, 0, [[.09, 0], [0, .2]], i % 2 ? hl : hair, 0, 5), t, 1, .75); }
      if (L.hs === 'long') { m.ell(0, H - .2, -.17, .27, .34, .14, hair, 0, 10); [-1, 1].forEach(s => m.ell(s * .265, H - .15, .02, .06, .22, .09, hair, 0, 7)); if (L.tie) m.ell(0, H - .36, -.22, .1, .04, .08, 'red', 0, 7); }
      if (L.hs === 'bob') { m.ell(0, H - .08, -.1, .315, .21, .22, hair, 0, 10); [-1, 1].forEach(s => m.ell(s * .275, H - .1, .05, .065, .14, .1, hair, 0, 7)); }
      if (L.hs === 'pony') { m.ell(0, H + .1, -.33, .08, .07, .07, 'd84a4a', 0, 7); m.tube([[0, H + .12, -.34], [.02, H, -.45], [0, H - .2, -.42]], .1, hair, 0, 8, .03); }
      if (L.hs === 'bun') { m.ell(0, H + .3, -.12, .13, .12, .13, hl, 0, 9); m.bar([-.18, H + .32, -.12], [.18, H + .34, -.12], .015, 'gold'); }
    }
    if (L.beard) { m.ell(0, H - .2, .18, .13, .12, .08, L.beard, 0, 8); [-1, 1].forEach(s => m.ell(s * .06, H - .115, .262, .055, .018, .02, L.beard, 0, 6)); }
    if (L.hat === 'cap' || L.hat === 'officer') { m.ell(0, H + .1, -.01, .335, .27, .32, L.hatc, 0, 12, null, (x, y) => y < .12); m.lathe(0, -.01, [[.335, H + .1], [.342, H + .14], [.33, H + .17]], dk(L.hatc), 0, 14); m.ell(0, H + .125, .29, .21, .022, .15, dk(L.hatc), 0, 9); if (L.hat === 'officer') m.ell(0, H + .24, .275, .04, .04, .02, 'gold', 7, 6); }
    if (L.hat === 'straw') { m.lathe(0, 0, [[.5, H + .08], [.49, H + .11], [.3, H + .15], [.27, H + .31], [.12, H + .37], [0, H + .375]], L.hatc === 'd03438' ? 'ead09a' : L.hatc, 10, 16); m.lathe(0, 0, [[.302, H + .15], [.305, H + .17], [.292, H + .21]], L.hatc === 'd03438' ? 'd03438' : '8a4a34', 0, 16); }
    if (L.hat === 'band') { m.lathe(0, -.005, [[.325, H + .09], [.335, H + .12], [.325, H + .16]], L.hatc, 0, 14, .95); m.ell(.22, H + .13, -.24, .07, .03, .05, L.hatc, 0, 6); }
    if (L.hat === 'helm') { m.ell(0, H + .1, -.01, .345, .29, .33, L.hatc, 7, 12, null, (x, y) => y < 0); [-1, 1].forEach(s => m.cb(s * .29, H - .2, .06, .05, .3, .2, L.hatc, 7, .015)); for (let i = 0; i < 9; i++) { const a = -.95 + i * .3; m.at(0, H + .1 + Math.cos(a) * .3, Math.sin(-a) * .33, () => m.cb(0, 0, 0, .07, .2, .13, 'red:3', 0, .01), 0, 1, -a); } }
    m.part = 255; return m;
  }

  // ============================================================
  //  MONTAJE DE UN MAPA: terreno, agua, puentes, plantas, objetos y edificios, por zonas de 10 × 10 casillas
  // ============================================================
  const FREE = ['rail', 'vrail', 'arcate', 'arcorialto', 'arco', 'rialto', 'orafi'], EDGE = 12, WY = -.4;   // WY: altura del agua
  function scene(m, id, wet, A) {
    const h = m.gnd.length, w = m.gnd[0].length, zones = {}, foot = [], fx = [], tall = [], hide = [], Z = (x, z) => { const k = Math.floor(x / 10) + ',' + Math.floor(z / 10); return zones[k] || (zones[k] = new Malla()); };
    const cx = v => Math.max(0, Math.min(w - 1, v)), cy = v => Math.max(0, Math.min(h - 1, v)), G0 = (x, y) => m.gnd[cy(y)][cx(x)], isW = (x, y) => wet[cy(y)][cx(x)];
    const sm = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
    const depth = (x, z) => { const a = Math.floor(x - .5), b = Math.floor(z - .5), f = x - .5 - a, g = z - .5 - b, s = ((isW(a, b) ? 1 - f : 0) + (isW(a + 1, b) ? f : 0)) * (1 - g) + ((isW(a, b + 1) ? 1 - f : 0) + (isW(a + 1, b + 1) ? f : 0)) * g; return -1.05 * sm(.42, .85, s); };
    for (let y = -EDGE; y < h + EDGE; y++) for (let x = -EDGE; x < w + EDGE; x++) {
      const q = Z(x, y), c = G0(x, y), inside = x >= 0 && y >= 0 && x < w && y < h; let n = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) n += isW(x + i, y + j) ? 1 : 0;
      q.set([255, 255, 255], 20); if (n === 0 || n === 9) { const Y = n ? -1.05 : 0; q.f(q.v(x, Y, y, 0, 1, 0), q.v(x, Y, y + 1, 0, 1, 0), q.v(x + 1, Y, y + 1, 0, 1, 0), q.v(x + 1, Y, y, 0, 1, 0)); }
      else { const N = 4, b = []; for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const X = x + i / N, V = y + j / N, e = .06; b.push(q.v(X, depth(X, V), V, depth(X - e, V) - depth(X + e, V), e * 2, depth(X, V - e) - depth(X, V + e))); } for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; q.f(b[a], b[a + N + 1], b[a + N + 2], b[a + 1]); } }
      if (n) { q.set([255, 255, 255], 21); q.f(q.v(x, WY, y, 0, 1, 0), q.v(x, WY, y + 1, 0, 1, 0), q.v(x + 1, WY, y + 1, 0, 1, 0), q.v(x + 1, WY, y, 0, 1, 0)); }
      if (!inside) continue; const same = (a, b) => (m.gnd[b] || [])[a] === c;
      if (wet[y][x] && c !== '~') { q.box(x, -.2, y, 1, .26, 1, col('trav', 3).map(v => v * (.94 + R(x, y) * .1)), 6, .003); [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([a, b]) => { if ((m.gnd[y + b] || [])[x + a] === '~') q.box(x + (a > 0 ? .88 : 0), -.2, y + (b > 0 ? .88 : 0), a ? .12 : 1, .52, b ? .12 : 1, 'trav:4', 6, .01); }); }
      if (c === ',') { q.mt = 18; for (let i = 0; i < 26; i++) { const X = x + R(x * 31 + i, y * 7), V = y + R(x * 5 + i, y * 29 + 3), H = .34 + R(i, x + y * 9) * .26, a = R(i + 7, x * 3 + y) * PI, dx = Math.cos(a) * .055, dz = Math.sin(a) * .055, l = (R(i, y * 5 + x) - .5) * .2; q.k = [[78, 134, 66], [100, 156, 76], [130, 178, 92]][i % 3]; q.i.push(q.v(X - dx, 0, V - dz, 0, 1, .3), q.v(X + dx, 0, V + dz, 0, 1, .3), q.v(X + l, H, V + l * .4, l, 1, .4)); } }
      else if ((c === '.' || c === 'l') && R(x, y) < .4) { q.mt = 18; for (let i = 0; i < 7; i++) { const X = x + .3 + R(x, y * 3) * .4 + (R(i, x) - .5) * .3, V = y + .3 + R(y, x * 3) * .4 + (R(i, y) - .5) * .2, l = (R(i, x + y) - .5) * .14; q.k = i % 2 ? [128, 194, 86] : [150, 210, 104]; q.i.push(q.v(X - .03, 0, V, 0, 1, .3), q.v(X + .03, 0, V, 0, 1, .3), q.v(X + l, .16 + R(i, 4) * .1, V, l, 1, .4)); } }
      else if (c === 'f') for (let i = 0; i < 6; i++) { const X = x + .15 + R(x * 3 + i, y) * .7, V = y + .15 + R(x + i, y * 3) * .7, k = ['ff8fb0', 'ffe070', 'ffffff', 'c49af0', 'ff9a62'][(x * 2 + y + i) % 5]; q.bar([X, 0, V], [X, .17, V], .014, '4f9a3a', 18, 3); for (let p = 0; p < 5; p++) { const a = p / 5 * TAU; q.ell(X + Math.sin(a) * .05, .19, V + Math.cos(a) * .05, .04, .02, .04, k, 0, 4); } q.ell(X, .205, V, .026, .022, .026, 'f0b030', 0, 4); }
      else if (c === 'o') { q.ell(x + .5, .05, y + .5, .58, .42, .34, mixc('4d9440', '6fb350', R(x, y)), 1, 9, [x + .5, -.4, y + .5]); }
    }
    // plantas: las del plano y, fuera del borde, otras parecidas para que el mundo no se acabe
    const plant = (k, x, z, s = 1) => { const v = Math.floor(R(x * 3, z * 5) * 4), f = TREE[k] || TREE.leaf; Z(x, z).add(f(v), x, 0, z, R(x, z) * TAU, s * (.9 + R(z, x) * .2), .93 + R(x + 9, z) * .13); foot.push([x, z, .5, 0, 1]); hide.push([x - .9, x + .9, z - .1, z + .6, 2.7]); };
    m.trees.forEach(([k, x, y]) => { plant(k, x + 1, y + 1.25); });
    const kinds = m.trees.length ? m.trees.map(t => t[0]) : ['leaf'];
    for (let y = -EDGE + 1; y < h + 9; y += 2) for (let x = -10; x < w + 10; x += 2) { if (x > -1.5 && x < w && y > -1.5 && y < h) continue; let free = true, stone = 0; for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const X = cx(x + i), Y = cy(y + j); if (isW(X, Y) || m.tiles[Y][X] !== '#' && !'.,lfn'.includes(m.gnd[Y][X])) free = false; if ('pcwasg'.includes(m.gnd[Y][X])) stone++; } if (!free ) continue; if (stone > 2) { if (R(x, y) < .8) { const H = 1.7 + R(x, y + 2) * 1.5, q = Z(x, y); q.box(x + .08, 0, y + .08, 1.84, H, 1.84, col(['ocra', 'crema', 'rosa', 'trav'][Math.floor(R(y, x) * 4)], 3), 0, .02); [.6, 1.4].forEach(a => { for (let k = .5; k < H - .4; k += .8) { q.cb(x + a, k, y + 1.93, .3, .44, .03, 'glass:1', 0, .004); q.cb(x + a, k, y + .07, .3, .44, .03, 'glass:1', 0, .004); } }); EDIFICI.tetto(q, x - .04, y - .04, 2.08, 2.08, H, .5); foot.push([x, y, 2, 2]); } } else if (R(x, y + 1) < .86) plant(kinds[Math.floor(R(x + 3, y) * kinds.length)], x + 1 + R(x, y) * .5 - .25, y + 1.2, 1.05); }
    // objetos
    m.props.forEach(([k, x, y, dx = 0]) => { const X = x + .5 + dx / 16, V = y + .58; if (k.startsWith('bush_')) { const b = k.slice(5); Z(x, y).add(bush(b, Math.floor(R(x, y) * 3)), X, 0, V, R(y, x) * TAU, 1.12 + R(x, y) * .16, .94 + R(y, x + 4) * .12); foot.push([X, V, .4, 0, 1]); return; } const f = OGGETTI[k], w = wet[y] && wet[y][x] && m.gnd[y][x] === '~'; if (!f) return; Z(x, y).add(tpl('p_' + k, f), X, w ? WY : 0, V); if (!w) foot.push([X, V, ['farola', 'lampv', 'palina'].includes(k) ? .16 : .36, 0, 1]); });
    // edificios
    m.bld.forEach(b => { const q = Z(b.x + b.w / 2, b.y + b.d / 2), f = EDIFICI[b.t], X = { front: b.front, up: b.up || 0, x: b.x, z: b.y, fx, wet: isW(b.x, b.y) }, n0 = q.p.length; q.at(b.x, 0, b.y, () => { if (f) f(q, b.w, b.d, b.o, A, X); else q.box(.1, 0, .1, b.w - .2, 2, b.d - .2, 'plaster', 0); }); let top = 0; for (let i = n0 + 1; i < q.p.length; i += 3) if (q.p[i] > top) top = q.p[i]; if (top > 1.2) hide.push([b.x - .2, b.x + b.w + .2, b.y, b.y + b.d, top]); if (top > 3.3) tall.push([b.x, b.x + b.w, b.y + b.d, top]); if (!FREE.includes(b.t)) foot.push([b.x + .15, b.y + .3, b.w - .3, b.d - .5]); });
    return { chunks: Object.values(zones), foot, fx, tall, hide };
  }
  const door = () => { const m = new Malla(); m.cb(0, 0, 0, .98, 1.08, .08, 'wood:1', 3, .02); m.cb(0, 0, .02, .8, .98, .08, '15121c', 0, .01); m.cb(0, 0, .04, .74, .1, .08, 'glow:3', 5, .01); return m; };
  // '#nombre': la puerta que se abre o una pieza de js/scene3.js (animales, trenes, paisaje)
  return { scene, person, thing: n => n === 'puerta' ? door() : SCENE3.thing(n), Malla, atlas, TREE, types: Object.keys(EDIFICI).filter(k => typeof EDIFICI[k] === 'function' && k !== 'tetto') };
})();
