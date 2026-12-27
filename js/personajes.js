'use strict';
// ============================================================
//  PERSONAJES (normas GBA). Requiere pixel.js
//  Mapa: marco de 16×32 dibujado a mano, letra = color de la paleta.
//  Duelo: figuras de 64×64 con 15 colores.
// ============================================================
// hs peinado · hair · fit ropa (casual, kimono = túnica) · a principal · b detalle · c pantalón/falda · hat
const LOOKS = {
  player:  { hs: 'short', hair: '3a2a2c', fit: 'casual', a: '2f7a5a', b: 'f0ece0', c: '3f4a68', scarf: 'd8483a', pack: '9a5a30' },
  playerf: { hs: 'pony', hair: '5a3424', fit: 'casual', a: 'd8483a', b: 'f4efe8', c: '3f4a68', pack: '9a5a30', f: 1 },
  player3: { hs: 'bob', hair: '241f28', fit: 'casual', a: '3a6cb0', b: 'f4efe8', c: '6b5a48', scarf: 'e0b040', pack: '6a4a32' },
  player4: { hs: 'long', hair: 'b8783c', fit: 'casual', a: 'e0a83c', b: 'f4efe8', c: '2f5a4a', skirt: 1, pack: '7a4a30', f: 1 },
  player5: { hs: 'short', hair: '1f1a1e', fit: 'casual', a: 'e0a030', b: '2f3a4a', c: '4a4038', pack: '3a5a8c', skin: '9a6240' },
  player6: { hs: 'bun', hair: '2a2024', fit: 'casual', a: '7a4a9c', b: 'f4efe8', c: '3a3448', pack: 'b05a3a', f: 1 },
  player7: { hs: 'short', hair: 'c8a060', fit: 'casual', a: '3a7aa0', b: 'f0ece0', c: '8a7a60', hat: 'cap', hatc: 'c83c3c', pack: '5a5040' },
  player8: { hs: 'long', hair: '8c2f24', fit: 'casual', a: '2f7a6a', b: 'f4efe8', c: '3f4a68', scarf: 'e8c860', pack: '7a4a30', f: 1 },
  player9: { hs: 'short', hair: 'b8b4b8', fit: 'casual', a: '5a4a6c', b: 'e8dcc0', c: '4a4a50', vest: '3a4a5a', beard: 'b8b4b8', pack: '6a4a32' },
  player10: { hs: 'bob', hair: 'd8d4d6', fit: 'casual', a: 'b04a6a', b: 'f4efe8', c: '4a4458', scarf: '6aa0b0', pack: '7a5a40', f: 1 },
  player11: { hs: 'pony', hair: '1f1a1e', fit: 'casual', a: 'f0f0ec', b: 'd85a3a', c: '2f4a7a', open: 1, pack: '3a7a5a', f: 1 },
  giulia:  { hs: 'long', hair: '3a2420', fit: 'casual', a: 'c83c3c', b: 'f4efe8', c: '3f4460', skirt: 1, open: 1, f: 1 },
  barista: { hs: 'short', hair: '2a2024', fit: 'casual', a: 'f0eee8', b: '2c2a34', c: '2c2a34', apron: '7a3a2a', beard: '2a2024' },
  turista: { hs: 'short', hair: '8d6238', fit: 'casual', a: '3a8d9c', b: 'f0ece0', c: '9a8264', hat: 'cap', hatc: 'e08a3a', camera: 1 },
  nonna:   { hs: 'bun', hair: 'd4d0d2', fit: 'casual', a: '7a5a8c', b: 'e8dcc0', c: '4a3f58', skirt: 1, apron: 'f0e8d8', f: 1, k: .93 },
  vigile:  { hs: 'short', hair: '262027', fit: 'casual', a: 'f0f0f4', b: 'd6b75a', c: '27324f', hat: 'officer', hatc: 'f0f0f4', belt: 1 },
  centurion:{ hs: 'short', hair: '4a3026', fit: 'casual', a: 'b8322c', b: 'e0b84c', c: 'b8322c', skirt: 1, vest: 'c89838', scarf: '8c2420', hat: 'helm', hatc: 'd8a83c' },
  gelataia:{ hs: 'pony', hair: '9a4a28', fit: 'casual', a: 'f4b8c8', b: 'fff8f0', c: '5a7ab0', apron: 'fff8f0', hat: 'band', hatc: 'e8628a', f: 1 },
  signora: { hs: 'bob', hair: '2e2226', fit: 'casual', a: '2f5a7c', b: 'f0e0c0', c: '2f3a4c', skirt: 1, scarf: 'e0b040', f: 1 },
  foto:    { hs: 'spiky', hair: '3a2a24', fit: 'casual', a: '4a4a58', b: 'f0f0f2', c: '2f3a5c', camera: 1, open: 1 },
  nonno:   { hs: 'short', hair: 'c4c0c0', fit: 'casual', a: '8a6a48', b: 'f0e8d8', c: '4a4a52', beard: 'd4d0d0', hat: 'cap', hatc: '5a5048' },
  studente:{ hs: 'long', hair: '6a3c24', fit: 'casual', a: 'e8c04c', b: 'f4efe8', c: '3f5a8c', pack: '35506c', f: 1 },
  verdura: { hs: 'bun', hair: '4a2c20', fit: 'casual', a: '5a9048', b: 'f4efe8', c: '6b4a38', skirt: 1, apron: 'e8dcb8', f: 1 },
  camerier:{ hs: 'short', hair: '1e1a20', fit: 'casual', a: '2c2a34', b: 'f4f0e8', c: '2c2a34', open: 1, apron: 'f4f0e8' },
  dottore: { hs: 'pony', hair: '2c2226', fit: 'casual', a: 'eceef2', b: '5f9ab4', c: '3a4f62', open: 1, f: 1 },
  ragazzo: { hs: 'spiky', hair: '4a3020', fit: 'casual', a: 'e0662c', b: 'f0ece0', c: '35333c', open: 1, pack: '35333c' },
  bimbo:   { hs: 'short', hair: '4a3028', fit: 'casual', a: '3a6cc0', b: 'f0ece0', c: 'e8e4d8', k: .78 },
  bimba:   { hs: 'pony', hair: '7a4a28', fit: 'casual', a: 'e86a8a', b: 'f4efe8', c: '7a5aa0', skirt: 1, f: 1, k: .78 },
  prete:   { hs: 'short', hair: '9a9698', fit: 'casual', a: '24222c', b: 'f0f0f2', c: '24222c', open: 1 },
};
function drawFigure(P, L, dir, f) {
  const side = dir === 'right', back = dir === 'up', st = f === 1 ? 1 : f === 2 ? -1 : 0, big = P.s > 1, s0 = P.s; P.s *= L.k || 1;
  const A = mk(L.a), B = mk(L.b), D = mk(L.c || L.a), H = mk(L.hair), SK = L.skin ? mk(L.skin) : 'skin', by = st ? 1 : 0, shoe = L.fit === 'casual' ? mk('4a3228') : 'white';
  const fold = (x, y) => (vnoise(x * .4 + 3, y * .16, 5) - .5) * .16;
  // piernas
  const leg = (s, X0, dx, lift) => {
    const hip = -23 + by, foot = -2 - lift;
    if (L.fit !== 'casual') { P.part().ell(X0 + dx + (side ? 1 : 0), foot + .6, side ? 3.6 : 2.5, 1.9, 'white'); return; }
    P.part(); if (L.skirt) { P.cap(X0 * .8, hip + 6, X0 + dx, foot - 3, 2.1, 1.7, SK, { b: s < 0 && side ? -.12 : 0 }); P.cap(X0 + dx, foot - 7, X0 + dx, foot - 2, 2, 1.8, 'white', { b: -.05 }); }
    else P.cap(X0 * .8, hip, X0 + dx, foot - 1, 3, 2.3, D, { b: s < 0 && side ? -.14 : -.02, tex: fold });
    P.ell(X0 + dx + (side ? 1.2 : s * .3), foot + .5, side ? 3.7 : 2.7, 2.1, shoe, { b: -.05 }); P.light(X0 + dx - 4, foot + 1.4, 9, 1.6, -.2);
  };
  if (side) { leg(-1, -.6, -st * 5, st < 0 ? 0 : st ? 1.5 : 0); leg(1, .6, st * 5, st < 0 ? 1.5 : 0); } else { leg(-1, -3, 0, st === 1 ? 3 : 0); leg(1, 3, 0, st === -1 ? 3 : 0); }
  const y0 = by, long = L.fit !== 'casual', w = (L.f ? 6.4 : 7.4) * (side ? .74 : 1);
  if (L.pack && side) P.part().poly([[-10.5, -36 + y0], [-5, -37 + y0], [-4, -21 + y0], [-10, -21 + y0]], mk(L.pack), { round: .5, tex: fold });
  const arm = (s, front) => {
    P.part(); const sw = side ? s * st * 4.5 : 0, x0 = side ? 0 : s * (w - .9), y1 = -34.5 + y0, b = side && s < 0 ? -.16 : 0;
    if (long) { const x1 = side ? 3.4 : s * (w - 1.2), sp = side ? [[-3, y1 - 1], [3, y1], [6, y1 + 9], [3.6, y1 + 16], [-1.5, y1 + 15]] : [[s * (w - 2.4), y1 - 2], [s * (w + 1.6), y1 + 1], [s * (w + 4.6), y1 + 11], [s * (w + 2.4), y1 + (L.f ? 17 : 13)], [s * (w - 3), y1 + 12]];
      if (!back) P.ell(side ? 5 : s * (w - 2.4), y1 + 11.4, 2, 1.8, SK); P.poly(sp, A, { l: .52 + b, round: .55, tex: (x, y) => fold(x, y) + patt(x, y) }); return; }
    const ex = x0 + (side ? -.6 + sw * .4 : s * 1.3), ey = y1 + 7, hx = x0 + (side ? 1 + sw : s * 1.4), hy = y1 + 14 - Math.abs(sw) * .2 + (side ? 0 : st * s * 1.4);
    P.cap(x0, y1, ex, ey, 2.7, 2.4, A, { b, tex: fold }); P.cap(ex, ey, hx, hy - 1, 2.4, 2, A, { b, tex: fold }); P.ell(hx, hy + 1, 1.9, 2.1, SK, { b });
  };
  const patt = L.pat ? (x, y) => { const a = Math.floor(x / 4.4), c = Math.floor(y / 4.4), dx = x / 4.4 - a - .5, dy = y / 4.4 - c - .5; return h01(a, c, 6) > .55 && dx * dx + dy * dy < .1 ? .3 : 0; } : () => 0;
  if (side) arm(-1);
  // tronco
  P.part();
  if (!long) {
    if (L.skirt) { P.poly([[-w * .8, -25 + y0], [w * .8, -25 + y0], [w + 2.2, -14 + y0], [-w - 2.2, -14 + y0]], D, { round: .6, tex: x => (Math.abs(Math.round(x)) % 3 === 0 ? -.13 : .03) }); P.part(); }
    P.poly([[-2.4, -38 + y0], [2.4, -38 + y0], [w, -35.6 + y0], [w * .94, -28 + y0], [w * .86, -21.5 + y0], [-w * .86, -21.5 + y0], [-w * .94, -28 + y0], [-w, -35.6 + y0]], A, { round: .6, tex: fold });
    if (!back && !side) {
      if (L.sailor) { P.poly([[-5, -37.4], [5, -37.4], [0, -29]], B, { l: .5 }).poly([[-2, -37.8], [2, -37.8], [0, -33.6]], SK, { l: .55 }); P.poly([[-3, -30.4], [0, -29], [3, -30.4], [1.6, -26], [0, -28], [-1.6, -26]], 'red', { l: .6 }); }
      else if (L.card || L.open) { P.poly([[-2.6, -37.6], [2.6, -37.6], [2, -21.8], [-2, -21.8]], B, { l: .62, tex: fold }); P.line(-2.6, -37, -2.2, -22, A, .28); P.line(2.6, -37, 2.2, -22, A, .28); }
      else { P.line(0, -36, 0, -22, A, .26, .4); P.poly([[-2.6, -38], [0, -34], [-4, -35.4]], A, { l: .8 }).poly([[2.6, -38], [0, -34], [4, -35.4]], A, { l: .66 }); }
      if (L.vest) P.poly([[-w, -35.4], [-2.4, -37], [-2.6, -22], [-w * .86, -22]], mk(L.vest), { round: .3 }).poly([[w, -35.4], [2.4, -37], [2.6, -22], [w * .86, -22]], mk(L.vest), { l: .42 });
      if (L.apron) P.part().poly([[-3.6, -33], [3.6, -33], [6.4, -24], [6.6, -12], [-6.6, -12], [-6.4, -24]], mk(L.apron), { round: .4, tex: fold }).line(-6.4, -24.5, 6.4, -24.5, mk(L.apron), .8, .5);
      if (L.pack) [-1, 1].forEach(q => P.line(q * 4.6, -36.4, q * 5, -25, mk(L.pack), .6, 1));
      if (L.camera) { P.line(-4, -36, 0, -29, 'black', .3, .4).line(4, -36, 0, -29, 'black', .3, .4); P.part().rect(-3, -30, 6, 4, 'black', .5).ell(0, -28, 1.5, 1.5, 'glass', { b: .2 }); }
    }
    if (L.belt) { P.rect(-w * .88, -24.4, w * 1.76, 2, 'black', .4); if (!back) P.rect(-1, -24.4, 2, 2, 'gold', .7); }
  } else {
    const hem = -2.5, fl = L.fit === 'hakama' ? 2.2 : side ? .6 : .2;
    P.poly([[-2.4, -38 + y0], [2.4, -38 + y0], [w, -35.6 + y0], [w * .88, -26 + y0], [w + fl + st * .6, hem], [-w - fl + st * .6, hem], [-w * .88, -26 + y0], [-w, -35.6 + y0]], A, { round: .6, tex: (x, y) => fold(x, y) + patt(x, y) });
    if (L.fit === 'hakama') P.part().poly([[-w * .92, -27.5 + y0], [w * .92, -27.5 + y0], [w + 2.8 + st, hem], [-w - 2.8 + st, hem]], D, { round: .6, tex: (x, y) => { const k = x / (1 + (y + 28) * .02); return Math.abs(Math.round(k * .8)) % 3 === 0 ? -.16 : .02; } }).rect(-w * .94, -28.4 + y0, w * 1.88, 2, D, .3);
    else { if (!back) P.line(side ? 2.6 : 1.8, -23, side ? 3.4 : 3, hem, A, .24, .5); P.part().rect(-w * .92, -30.4 + y0, w * 1.84, L.f ? 7 : 3.4, B, (x, y) => .62 - Math.abs(x / w - 1.05) * .3 + (y < 1 ? .1 : 0)); if (L.f) P.rect(-w * .92, -27.4 + y0, w * 1.84, 1, 'red', .6); if (back && L.f) P.part().poly([[-4, -34], [4, -34], [4.4, -24], [2, -20], [-2, -20], [-4.4, -24]], B, { round: .6 }); }
    if (!back) { const x = side ? 2.4 : 0; P.poly([[x - 2.4, -38], [x + 2.4, -38], [x, -33]], SK, { l: .5 }); P.line(x - 2.8, -38, x + .8, -31.6, 'white', .8, .7).line(x + 2.8, -38, x - .2, -32.2, 'white', .92, .7); }
    if (L.kesa) P.part().poly([[-w + .6, -36.6], [-w + 5, -37.6], [w + .4, -20], [w - 3.6, -16.4]], mk(L.kesa), { l: .56, tex: (x, y) => (Math.round(x) % 4 === 0 || Math.round(y) % 4 === 0 ? -.13 : 0) });
  }
  if (L.pack && back) P.part().poly([[-6.4, -36.6], [6.4, -36.6], [7, -20], [-7, -20]], mk(L.pack), { round: .7, tex: fold }).rect(-4.4, -28, 8.8, 6, mk(L.pack), .74).line(-6, -31.4, 6, -31.4, mk(L.pack), .24, .5).cap(-6.6, -38.4, 6.6, -38.4, 2, 2, mk('c4b48c'));
  if (side) arm(1); else { arm(-1); arm(1); }
  // cuello y cabeza
  const hx = side ? .8 : 0, hy = -43.4 + y0; P.part().cap(hx * .5, -39 + y0, hx * .5, -37.4 + y0, 2.1, 2.3, SK, { b: -.16 });
  if (L.scarf) { P.part().ell(hx * .5, -37.2 + y0, side ? 5 : 5.8, 2.5, mk(L.scarf), { tex: fold }); P.cap(side ? -4 : 3.4, -36, side ? -7 - st : 4.2, -28, 1.8, 1.5, mk(L.scarf), { tex: fold }); }
  const long2 = L.hs === 'long', bald = L.hs === 'bald', hairT = { tex: (x, y) => (vnoise(x * .7, y * .2, 8) - .5) * .2 };
  P.part();
  if (long2 && !back && !side) [-1, 1].forEach(q => P.poly([[q * 4, hy - 2], [q * 6.4, hy - 2], [q * 7, hy + 12], [q * 5.4, hy + 15], [q * 4.4, hy + 8]], H, { l: .55, ...hairT }));
  else if (long2) P.poly([[-6.2 + (side ? -1 : 0), hy - 2], [side ? 1 : 6.2, hy - 2], [side ? .4 : 6.4, hy + 14], [side ? -3 : 3, hy + 17], [side ? -6 : -3, hy + 17], [side ? -7.4 : -6.4, hy + 14]], H, { round: .6, l: .46, ...hairT });
  if (L.hs === 'bob') P.poly([[side ? -6.4 : -6.4, hy - 1], [side ? 1 : 6.4, hy - 1], [side ? .4 : 6, hy + 6.4], [-6, hy + 6.4]], H, { round: .6, l: .45, ...hairT });
  if (L.hs === 'pony') side ? P.cap(-5.4, hy - 3, -8.6 - st * .6, hy + 8, 2.8, 1.2, H, hairT) : back ? 0 : P.cap(4.6, hy - 2, 6.8, hy + 7.6, 2.2, 1, H, hairT);
  if (!bald) P.ell(side ? -.6 : 0, hy - 1.2, 6.3, 6.6, H, hairT);
  if (L.hs === 'bun' || L.hs === 'maiko') P.ell(side ? -3 : 0, hy - 8, 3.4, 2.9, H, hairT);
  if (L.hs === 'maiko') { P.ell(side ? -2 : -6, hy + 1, 2.6, 3.6, H, hairT); if (!side) P.ell(6, hy + 1, 2.6, 3.6, H, hairT); }
  if (back && L.hs === 'pony') P.part().cap(0, hy - 2, 0, hy + 12, 2.6, 1.2, H, hairT).ell(0, hy - 2.4, 1.6, 1, 'red');
  if (bald && back) P.ell(0, hy, 5.2, 6.4, SK);
  if (!back) {
    P.part(); const X = side ? 1.7 : 0; if (bald) P.ell(side ? -.2 : 0, hy - .4, 5.2, 6.2, SK); P.ell(X, hy + .9, side ? 4.2 : 4.7, 5.4, SK, { k: .7, b: .04 }); if (side) P.poly([[5.4, hy], [7, hy + 2.2], [5.2, hy + 2.8]], SK, { l: .62 }).ell(-1.4, hy + 1.4, 1.1, 1.6, SK, { b: -.1 });
    else [-1, 1].forEach(q => P.ell(q * 4.9, hy + 1.4, .9, 1.5, SK, { b: -.1 }));
    const ey = hy + 1.2, E = side ? [[3.9, 1]] : [[-2.2, -1], [2.2, 1]];
    E.forEach(([x, q]) => { if (big) { P.ell(x, ey, side ? .9 : 1.35, 1, 'white', { k: .2, b: .3 }).ell(x + (side ? .3 : 0), ey + .1, .72, .95, mk('4a3026'), { k: .8 }).ell(x + (side ? .4 : .1), ey + .1, .36, .5, 'black', { b: -.4 }).ell(x - .2, ey - .35, .24, .24, 'white', { k: 0, b: .5 }); P.line(x - 1.4, ey - 1, x + 1.4, ey - 1.1, 'black', .2, L.f ? .32 : .2); P.line(x - 1.4, ey - 2.6, x + 1.4, ey - 2.7 - (L.f ? .2 : 0), H, .2, .28); }
      else { P.dot(x, ey - .4, 'black', .25).dot(x, ey + .6, mk('4a3026'), .3); } });
    const mx = side ? 4.2 : 0; if (big) { P.line(mx - 1.1, ey + 3.6, mx + 1.1, ey + 3.6, L.f ? 'red' : 'skin', L.f ? .55 : .14, .3); if (!side) P.line(.2, ey + 1.7, .7, ey + 2, 'skin', .3, .22); E.forEach(([x]) => P.light(x - 1.2, ey + 1.6, 2.4, 1.2, -.05)); } else P.dot(mx, ey + 3.4, L.f ? 'red' : 'skin', L.f ? .6 : .3);
    if (L.beard) P.poly([[X - 2.8, ey + 2.6], [X + 2.8, ey + 2.6], [X + 1.6, ey + 7.6], [X, ey + 9], [X - 1.6, ey + 7.6]], mk(L.beard), { round: .4, l: .6, ...hairT });
    if (!bald) { P.part(); const t = L.hs === 'maiko' || L.hs === 'bun';
      if (side) P.poly([[-6.6, hy + 2], [-6.4, hy - 5], [-2, hy - 8], [3, hy - 7.2], [5.8, hy - 3.6], [6, hy - .6], [4, hy - 2.4], [1.6, hy - 1.6], [-.2, hy + .4], [-.6, hy + 4], [-3, hy + 5.6]], H, { l: (x, y) => .56 - (y - hy) * .03 - x * .02, ...hairT });
      else P.poly([[-6.2, hy + 3], [-6.4, hy - 4], [-3, hy - 7.8], [3, hy - 7.8], [6.4, hy - 4], [6.2, hy + 3], [4.6, hy - .4], ...(t ? [[3.4, hy - 3.4], [0, hy - 4.4], [-3.4, hy - 3.4]] : [[3.4, hy - 2.6], [1.4, hy - 1.2], [-.6, hy - 2.8], [-2.6, hy - 1], [-3.8, hy - 2.4]]), [-4.6, hy - .4]], H, { l: (x, y) => .6 - Math.abs(y - hy + 4.6) * .05 - x * .025, ...hairT }); }
  }
  if (L.hs === 'spiky') [[-5, -3, -9, -7], [-2.6, -5.6, -4.6, -11.6], [1, -6, 1.4, -12.4], [4.4, -4.4, 7.6, -9.6], [-5.6, 0, -9.4, -1.6]].forEach(([x, y, a, b]) => P.poly([[x - 2, hy + y + 1.6], [a, hy + b], [x + 2.4, hy + y - .4]], H, { l: .58 }));
  if (L.tie && (back || side)) P.part().rect(side ? -6 : -2, hy + 7, 4, 1.6, 'white', .8);
  if (L.pin && !back) { const x = side ? -1 : 5; [[0, 0], [1.6, .6], [-1.2, 1.2], [.4, -1.4], [.6, 2.6], [.2, 4.6]].forEach(([a, b], i) => P.ell(x + a, hy - 4 + b, .95, .95, i % 2 ? mk(L.pin) : 'white', { b: .1 })); }
  // sombreros
  if (L.hat) { P.part(); const C = mk(L.hatc);
    if (L.hat === 'cap' || L.hat === 'officer') { P.poly([[-6.8, hy - 2.4], [-6.4, hy - 6.4], [-3, hy - 9.4], [3, hy - 9.4], [6.4, hy - 6.4], [6.8, hy - 2.4]], C, { l: (x, y) => .62 - (y - hy + 9) * .035 - x * .03 }); if (L.hat === 'officer') { P.poly([[-7.8, hy - 6], [-5, hy - 10], [5, hy - 10], [7.8, hy - 6]], C, { l: .62 }); P.rect(-6.8, hy - 5.4, 13.6, 1.6, 'black', .35); if (!back) P.ell(side ? 4 : 0, hy - 7, 1.3, 1.3, 'gold', { b: .1 }); } if (!back) side ? P.poly([[2, hy - 3.6], [10.4, hy - 2.6], [10, hy - 1.4], [2, hy - 2]], C, { l: .4 }) : P.poly([[-6, hy - 3.4], [6, hy - 3.4], [4.6, hy - 1.2], [-4.6, hy - 1.2]], C, { l: .3 }); }
    if (L.hat === 'straw') { const T = (x, y) => ((Math.round(x) + Math.round(y * 2)) % 3 === 0 ? -.12 : 0); P.ell(0, hy - 3, 11.6, 3, C, { tex: T, k: .6 }).poly([[-5.6, hy - 4], [-4.4, hy - 9], [4.4, hy - 9], [5.6, hy - 4]], C, { round: .6, tex: T }).rect(-5.6, hy - 5.4, 11.2, 1.8, 'red', .4); }
    if (L.hat === 'band') { P.poly([[-6.5, hy - 5], [6.5, hy - 5], [6.6, hy - 2.6], [-6.6, hy - 2.6]], C, { round: .5, l: .62 }); if (back) P.cap(1, hy - 3, 4, hy + 2, 1, .7, C); }
    if (L.hat === 'helm') { P.poly([[-6.8, hy + 1], [-6.6, hy - 5], [-3, hy - 9], [3, hy - 9], [6.6, hy - 5], [6.8, hy + 1], [4.8, hy - 1], [4.4, hy - 3], [-4.4, hy - 3], [-4.8, hy - 1]], C, { round: .6, l: .6 }); P.part().poly(side ? [[-8, hy - 4], [-7, hy - 11], [0, hy - 14], [6, hy - 11], [5, hy - 8], [0, hy - 9]] : [[-3, hy - 8], [-3.6, hy - 14], [3.6, hy - 14], [3, hy - 8]], 'red', { l: (x, y) => Math.abs(Math.round(x)) % 2 ? .4 : .62 }); }
    if (L.hat === 'eboshi') P.poly([[-4.6, hy - 5], [-4.4, hy - 13], [-1, hy - 16.6], [2.6, hy - 15.6], [4.4, hy - 10], [4.6, hy - 5]], C, { round: .7, l: .5 }); }
  P.s = s0;
}
// ---------- figura de mapa: capas de 16 px de ancho ----------
// o contorno · e ojos · s/S piel · h/H/i pelo · a/A ropa · b detalle · c/C pantalón · k/K zapato · w blanco · t faja · q/Q/z gorro · g/G mochila · y bufanda · r rojo
const OW = {
  headD: [1, '.....oooooo.....', '...oossssssoo...', '..osssssssssSo..', '..osssssssssSo..', '.osssssssssssSo.', '.osssssssssssSo.', '.oSssessssessSo.', '.oSssessssessSo.', '..oSssssssssSo..', '...oSSssssSSo...', '....oooooooo....'],
  headR: [1, '.....oooooo.....', '...oossssssoo...', '..osssssssssso..', '..osssssssssso..', '..ossssssssssso.', '..ossssssssssso.', '..oSssssssesso..', '..oSssssssesso..', '...oSsssssssso..', '....oSSsssso....', '.....oooooo.....'],
  headU: [1, '.....oooooo.....', '...oossssssoo...', '..osssssssssSo..', '..osssssssssSo..', '.osssssssssssSo.', '.osssssssssssSo.', '.oSsssssssssSSo.', '.oSsssssssssSSo.', '..oSSsssssSSSo..', '...oSSSSSSSSo...', '....oooooooo....'],
  hairD: [0, '.....oooooo.....', '...oohhhhhhoo...', '..ohhiiiihhhHo..', '.ohhiiihhhhhhHo.', '.ohhhhhhhhhhhHo.', '.ohhhhhhhhhhhHo.', '.oHhshhhsshhsHo.', '.oHs........SHo.', '.oHS........SHo.'],
  hairR: [0, '.....ooooooo....', '...oohhhhhhhoo..', '..ohhiiiihhhhho.', '.ohhiiihhhhhhho.', '.ohhhhhhhhhhhho.', '.ohhhhhhhhhhsho.', '.oHhhhhhhhsss...', '.oHhhhsshs......', '.oHHhhSsh.......', '..oHHhSs........', '...oHH..........'],
  hairU: [0, '.....oooooo.....', '...oohhhhhhoo...', '..ohhiiiihhhHo..', '.ohhiiihhhhhhHo.', '.ohhhhhhhhhhhHo.', '.ohhhhhhhhhhhHo.', '.ohhhhhhhhhhHHo.', '.oHhhhhhhhhhHHo.', '.oHhhhhhhhhHHHo.', '..oHHhhhhHHHHo..', '...oHHHHHHHHo...', '....oooooooo....'],
  longD: [8, '.oHh........hHo.', 'oHho........ohHo', 'oHho........ohHo', 'oHho........ohHo', 'oHo..........oHo', 'oHo..........oHo', '.oo..........oo.'],
  longR: [8, '.oHHhhh.........', '.oHHhhho........', '.oHHhhho........', '.oHHhhho........', '.oHHhho.........', '.oHHhho.........', '..oHHo..........', '...oo...........'],
  longU: [9, '.oHhhhhhhhhhHHo.', '.oHhhhhhhhhhHHo.', '.oHhhhhhhhhhHHo.', '..oHhhhhhhhHHo..', '..oHhhhhhhhHHo..', '..oHHhhhhhHHHo..', '...oHHHHHHHHo...', '....oooooooo....'],
  bobD: [7, '.oHh........hHo.', '.oHh........hHo.', '.oHho......ohHo.', '.oHHo......oHHo.', '..oo........oo..'], bobR: [8, '.oHHhhh.........', '.oHHhhho........', '.oHHhhho........', '..ooooo.........'], bobU: [9, '.oHhhhhhhhhhHHo.', '.oHHhhhhhhHHHHo.', '..oooooooooooo..'],
  ponyD: [6, '..............oo', '.............ohH', '.............ohH', '.............oHo', '..............o.'], ponyR: [3, 'oo..............', 'ohro............', 'ohho............', 'ohHo............', 'ohHo............', 'oHHo............', 'oHo.............', '.o..............'], ponyU: [6, '......orro......', '......ohHo......', '.....ohhHHo.....', '.....ohhHHo.....', '.....ohhHHo.....', '......ohHo......', '......ohHo......', '.......oo.......'],
  bunD: [-3, '......oooo......', '.....ohihHo.....', '.....ohhhHo.....', '......ohHo......'], bunR: [-3, '....oooo........', '...ohihHo.......', '...ohhhHo.......', '....ohHo........'], bunU: [-3, '......oooo......', '.....ohihHo.....', '.....ohhhHo.....', '......ohHo......'],
  maikoD: [-3, '......oooo......', '.....ohihHo.....', '....ohhhhhHo....', '.....ohhhHo.....', '................', '................', '............rwo.', 'oHho........wrwo', 'oHHo........orro', '.oo..........oo.'], maikoR: [-3, '....oooo........', '...ohihHo.......', '..ohhhhhHo......', '...ohhhHo.......', '................', '.....rw.........', '....wrwr........', '.oHHhrwh........', '.oHHHhh.........'], maikoU: [-3, '......oooo......', '.....ohihHo.....', '....ohhhhhHo....', '.....orrro......'],
  spikyD: [-2, '...o....oo...o..', '..ohoooohho.oho.', '..ohhhhhhhhohHo.', '.oohhhiihhhhhHoo', 'ohhhiiihhhhhhHHo'], spikyR: [-2, '..o...oo...o....', '..ohoohhoooho...', '.oohhhhhhhhhho..', 'ohhhhiihhhhhhho.', '.ohhiiihhhhhhhoo'], spikyU: [-2, '...o....oo...o..', '..ohoooohho.oho.', '..ohhhhhhhhohHo.', '.oohhhiihhhhhHoo', 'ohhhiiihhhhhhHHo'],
  beardD: [9, '.....tttttt.....', '....ottttttoo...', '.....otttto.....', '......otto......'], beardR: [9, '.......ttttt....', '.......ottto....', '........oto.....'],
  capD: [-1, '.....oooooo.....', '...ooqqqqqqoo...', '..oqzzzqqqqqQo..', '.oqzzqqqqqqqqQo.', '.oqqqqqqqqqqqQo.', '.oQQQQQQQQQQQQo.', '..ozzzzzzzzzzo..', '...oooooooooo...'], capR: [-1, '.....oooooo.....', '...ooqqqqqqoo...', '..oqzzzqqqqqQo..', '.oqzzqqqqqqqqo..', '.oqqqqqqqqqqqo..', '.oQQQQQQQQQQzzzo', '..ooooooooooooo.'], capU: [-1, '.....oooooo.....', '...ooqqqqqqoo...', '..oqzzzqqqqqQo..', '.oqzzqqqqqqqqQo.', '.oqqqqqqqqqqqQo.', '.oQQQQQQQQQQQQo.', '..oooooooooooo..'],
  strawD: [-2, '......oooo......', '....ooqzqqoo....', '...oqzzqqqqQo...', '...oqqqqqqqQo...', '.oorrrrrrrrrroo.', 'oqzzqqqqqqqqqQQo', 'oQQQqqqqqqqQQQQo', '.oooooooooooooo.'],
  helmD: [-4, '.....rrrrrr.....', '....rrrrrrrr....', '....orrrrrro....', '...ooqqqqqqoo...', '..oqzzzqqqqqQo..', '.oqzzqqqqqqqqQo.', '.oqqqqqqqqqqqQo.', '.oqqqqqqqqqqqQo.', '.oQQo......oQQo.', '.oqo........oqo.', '.oqo........oqo.'], helmR: [-4, '....rrrrrr......', '..rrrrrrrrrr....', '.rrroooooorrr...', '.rrooqqqqqqoo...', '.rroqzzzqqqqQo..', '.roqzzqqqqqqqqo.', '.roqqqqqqqqqqqo.', '.roqqqqqqqqqqqo.', '..oqqqqo........', '..oQqqo.........', '..oQQo..........'], helmU: [-4, '.....rrrrrr.....', '....rrrrrrrr....', '....rrrrrrrr....', '...oorrrrrroo...', '..oqqrrrrrrqQo..', '.oqqqrrrrrrqqQo.', '.oqqqqrrrrqqqQo.', '.oqqqqrrrrqqqQo.', '.oqqqqqrrqqqqQo.', '.oQqqqqqqqqqQQo.', '..oQQQQQQQQQQo..'],
  bandD: [4, '.owwwwwwwwwwwwo.', '.orrrrrrrrrrrro.'], eboshiD: [-7, '......oooo......', '.....oqqqQo.....', '.....ozqqQo.....', '....ozqqqqQo....', '....ozqqqqQo....', '....ozqqqqQo....', '....oqqqqqQo....', '....oqqqqqQo....', '...oqqqqqqqQo...'],
  topD: [11, '....oaaaaaAo....', '...oaaabbaaAo...', '..oaaaabbaaaAo..', '..oaoaabbaAoAo..', '..osoaabbaAoSo..', '..ooocccccCooo..'], topU: [11, '....oaaaaaAo....', '...oaaaaaaaAo...', '..oaaaaaaaaaAo..', '..oaoaaaaaAoAo..', '..osoaaaaaAoSo..', '..ooocccccCooo..'], topR: [11, '.....oaaaao.....', '....oaaaaabo....', '....oaAAaabo....', '....oaAAaabo....', '....oaSsaaAo....', '....occcccCo....'],
  // paso (1 y 2): brazos y piernas en oposición · carrera (3 = apoyo, 4 y 5 = zancada)
  topD1: [11, '....oaaaaaAo....', '...oaaabbaaAo...', '..oaaaabbaaaAo..', '..oaoaabbaAoSo..', '..oaoaabbaAooo..', '..osoccccCo.....', '..ooo...........'], topD2: [11, '....oaaaaaAo....', '...oaaabbaaAo...', '..oaaaabbaaaAo..', '..osoaabbaAoAo..', '..oooaabbaAoAo..', '....occccCoSo...', '...........ooo..'],
  topU1: [11, '....oaaaaaAo....', '...oaaaaaaaAo...', '..oaaaaaaaaaAo..', '..osoaaaaaAoAo..', '..oooaaaaaAoAo..', '....occccCoSo...', '...........ooo..'], topU2: [11, '....oaaaaaAo....', '...oaaaaaaaAo...', '..oaaaaaaaaaAo..', '..oaoaaaaaAoSo..', '..oaoaaaaaAooo..', '..osoccccCo.....', '..ooo...........'],
  topR1: [11, '.....oaaaao.....', '....oaaaaabo....', '....oaaAAabo....', '....oaaaAAAoo...', '....oaaaaAoSo...', '....occcccCoo...'], topR2: [11, '.....oaaaao.....', '....oaaaaabo....', '...oAAaaaabo....', '..oAAoaaaabo....', '..oSooaaaaAo....', '...oocccccCo....'],
  topD4: [11, '....oaaaaaAo....', '...oaaabbaaAo...', '..oaaaabbaaaAo..', '.oAsSaabbaAoAAo.', '..oooaabbaAoSSo.', '....occcccCooo..'], topD5: [11, '....oaaaaaAo....', '...oaaabbaaAo...', '..oaaaabbaaaAo..', '.oaaoaabbaAsSAo.', '.osSoaabbaAooo..', '..ooocccccCo....'],
  topU4: [11, '....oaaaaaAo....', '...oaaaaaaaAo...', '..oaaaaaaaaaAo..', '.oaaoaaaaaAoAAo.', '..oooaaaaaAoSSo.', '....occcccCooo..'], topU5: [11, '....oaaaaaAo....', '...oaaaaaaaAo...', '..oaaaaaaaaaAo..', '.oaaoaaaaaAoAAo.', '.osSoaaaaaAooo..', '..ooocccccCo....'],
  topR4: [11, '.....oaaaao.....', '....oaaaaabo....', '....oaaAAaboo...', '....oaaaAAASSo..', '....oaaaaaAoo...', '....occcccCo....'], topR5: [11, '.....oaaaao.....', '...ooaaaaabo....', '..oAAAaaaabo....', '..oSooaaaabo....', '...ooaaaaaAo....', '....occcccCo....'],
  leg4: [17, '....occCccCo....', '....okKoocCo....', '....okKookKo....', '.....ooookkKo...', '........oooo....'], leg5: [17, '....occCccCo....', '....occookKo....', '....okKookKo....', '...okkKoooo.....', '....oooo........'],
  legR3: [17, '....occcccCo....', '...okoccCo......', '...okKokkKo.....', '....oooooo......'], legR4: [17, '...occcccccCo...', '.okoccooocccCo..', '.okKoo...ookkKo.', '..ooo.....oooo..'],
  leg0: [17, '....occCccCo....', '....occoocCo....', '....okKookKo....', '....oooooooo....'], leg1: [17, '....occCccCo....', '....okKoocCo....', '....ooookkKo....', '........oooo....'], leg2: [17, '....occCccCo....', '....occookKo....', '....okkKoooo....', '....oooo........'],
  legR0: [17, '....occcccCo....', '.....occCo......', '.....okkKo......', '.....ooooo......'], legR1: [17, '....occcccCo....', '...occoooccCo...', '..okKo..okkKo...', '..oooo..ooooo...'], legR2: [17, '....occcccCo....', '....occoccCo....', '...okKookkKo....', '...ooooooooo....'],
  skirt: [16, '...occcccccCo...', '..occcccccccCo..', '....osSoosSo....', '....okKookKo....', '....oooooooo....'], skirt1: [16, '...occcccccCo...', '..occcccccccCo..', '....okKoosSo....', '....ooookkKo....', '........oooo....'], skirt2: [16, '...occcccccCo...', '..occcccccccCo..', '....osSookKo....', '....okkKoooo....', '....oooo........'],
  skirtR0: [16, '....occcccCo....', '...occccccCCo...', '.....ossSo......', '.....okkKo......', '.....ooooo......'], skirtR1: [16, '....occcccCo....', '...occccccCCo...', '...osSo.osSo....', '..okKo..okkKo...', '..oooo..ooooo...'], skirtR2: [16, '....occcccCo....', '...occccccCCo...', '....osSosSo.....', '...okKookkKo....', '...ooooooooo....'],
  kimD: [11, '....oawsswAo....', '...oaaawwaaAo...', '..oaaaaawaaaAo..', '..oaaottttoAAo..', '..osoottttooSo..', '...ooaaaaaAoo...', '....oaaaaAAo....', '....oaaaaAAo....', '....oaaaaAAo....', '....owwoowwo....', '.....oo..oo.....'], kimU: [11, '....oawwwwAo....', '...oaaaaaaaAo...', '..oaaattttaaAo..', '..oaaottttoAAo..', '..oaoottttooAo..', '...ooaaaaaAoo...', '....oaaaaAAo....', '....oaaaaAAo....', '....oaaaaAAo....', '....owwoowwo....', '.....oo..oo.....'], kimR: [11, '.....oaawso.....', '....oaaaawo.....', '....oaaaaao.....', '...otaaAtto.....', '...otaAAoSo.....', '....oaaAAo......', '....oaaaaAo.....', '....oaaaaAo.....', '...oaaaaaAAo....', '....owwowwo.....', '.....oo.oo......'],
  hakD: [14, '..oaaottttoaAo..', '..osoccccccoSo..', '...occcccccCo...', '...occCccCcCo...', '..occcCccCccCo..', '..occcCccCccCo..'], hakR: [14, '...oaaaAtto.....', '...oaaAAoSo.....', '....occcco......', '....occcccCo....', '...occcCccCo....', '...occcCccCCo...'],
  packU: [11, '....oggggGGo....', '...oggggggGGo...', '...oggggggGGo...', '...ogGGGGGGGo...', '...oggggggGGo...', '....oooooooo....'], packD: [12, '....g......g....', '....g......g....', '....g......g....'], packR: [11, '..ooo...........', '.oggGo..........', '.oggGo..........', '.oggGo..........', '.ogGGo..........', '..ooo...........'],
  scarfD: [11, '...oyyyyyyyyo...', '....oyyyoyo.....', '.......oyyo.....', '.......oyo......'], scarfU: [11, '...oyyyyyyyyo...'], scarfR: [11, '....oyyyyyo.....', '..oyyoo.........'],
  kesaD: [12, '....tt..........', '....ttt.........', '.....ttt........', '......ttt.......', '.......ttt......', '........tt......'], apronD: [13, '......tttt......', '.....tttttt.....', '.....tttttt.....', '.....tttttt.....', '.....tttttt.....'], sailorD: [11, '....obbsbbbo....', '.....bbrbb......', '......rrr.......'], cameraD: [13, '......oooo......', '......owwo......', '......oooo......'],
};
function owSprite(look, dir, f) {
  const L = LOOKS[look] || LOOKS.player, D = dir === 'up' ? 'U' : dir === 'right' ? 'R' : 'D', kid = L.k && L.k < .9, long = L.fit !== 'casual', C = {};
  const set = (l, hex, tones) => { const r = RID[hex] !== undefined ? hex : mk(hex); [...l].forEach((c, i) => { C[c] = [RID[r], T5(tones[i])]; }); };
  set('sS', L.skin || 'skin', [3, 2]); set('hHi', L.hair, [3, 2, 4]); set('aA', L.a, [3, 2]); set('b', L.b, [3]); set('cC', L.c || L.a, [3, 2]); set('kK', '6a4634', [3, 2]); set('w', 'white', [4]); set('t', L.beard || L.kesa || L.apron || (L.fit === 'hakama' ? L.b : L.b), [3]); set('r', L.pin || 'd84040', [3]); set('qQz', L.hatc || L.a, [3, 2, 4]); set('gG', L.pack || L.a, [3, 2]); set('y', L.scarf || L.a, [3]); C.o = [RID.black, T5(1)]; C.e = [RID.black, T5(0)];
  const pen = P => {
    const lay = (n, dy = 0, dx = 0) => { const q = OW[n]; if (!q) return; for (let i = 1; i < q.length; i++) for (let x = 0; x < 16; x++) { const c = C[q[i][x - dx]]; if (c) { const y = q[0] + i - 1 + dy + 9; if (y >= 0 && y < 32) P.put(y * 16 + x, c[0], c[1]); } } };
    // al dar el paso el cuerpo baja un píxel; al correr, además, se echa hacia delante
    const run = f > 2, dy = f ? 1 : 0, dx = run && D === 'R' ? 1 : 0, hy = dy + (kid ? 2 : 0) + (run && D === 'D' ? 1 : 0), hx = dx, R_ = D === 'R';
    const body = n => lay(n, dy, dx), head = n => lay(n, hy, hx);
    if (long) { lay('kim' + D); if (L.fit === 'hakama') lay(R_ ? 'hakR' : 'hakD'); }
    else {
      body('top' + D + (f && f !== 3 ? f : ''));
      if (L.skirt) lay('skirt' + (R_ ? 'R' + (f % 3) : f % 3 || '')); else lay(R_ ? 'legR' + (f > 3 ? 4 : f) : 'leg' + (f === 3 ? 0 : f));
    }
    if (D === 'D') { if (L.kesa) lay('kesaD'); if (L.apron) body('apronD'); if (L.sailor) body('sailorD'); if (L.camera) body('cameraD'); if (L.pack) body('packD'); }
    if (L.pack && D !== 'D') body('pack' + D); if (L.scarf) body('scarf' + D);
    if (L.hs === 'long' && D !== 'D') body('long' + D);
    head('head' + D); if (L.hs !== 'bald') head('hair' + D); if (!['short', 'bald'].includes(L.hs)) head(L.hs + D);
    if (L.beard && D !== 'U') body('beard' + D); if (L.hat) head(({ cap: 'cap' + D, officer: 'cap' + D, straw: 'strawD', band: 'bandD', helm: 'helm' + D })[L.hat]);
  };
  const P = new Px(16, 32); pen(P); return { c: P.canvas({ max: 15 }), w: 16, h: 32, ax: 8, ay: 30 };
}
// s = 1: mapa (16×32) · s > 1: combate (64×64)
function charSprite(look, dir, f, s = 1) {
  const key = `ch_${look}_${dir}_${f}_${s}`; if (spriteCache[key]) return spriteCache[key];
  if (dir === 'left') return (spriteCache[key] = mirror(charSprite(look, 'right', f, s)));
  if (s === 1) return (spriteCache[key] = owSprite(look, dir, f));
  return pxSprite(key, 64, 64, 32, 62, P => drawFigure(P, LOOKS[look] || LOOKS.player, dir, f), { outline: true, inner: .16, max: 15 }, LOOKS[look] && LOOKS[look].hat === 'helm' ? 1.05 : 1.15);
}
function mirror(s) { const c = mkCanvas(s.c.width, s.c.height), g = c.getContext('2d'); g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(s.c, 0, 0); return { ...s, c, ax: s.w - s.ax }; }

// ---------- yōkai: 64×64, origen abajo al centro ----------
