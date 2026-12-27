'use strict';
// ============================================================
//  LADRONES DE PALABRAS y fondos del duelo y del título
// ============================================================
const BICHOS = {
  gatto: { it: 'il gatto ladro', es: 'el gato ladrón', art(P) {
    P.cap(17, -8, 25, -18, 3, 3, 'ocra').cap(25, -18, 20, -29, 3, 2.4, 'teja');
    P.part().ell(3, -13, 17, 12, 'ocra', { tex: (x, y) => Math.sin(x * .9 + y * .25) > .55 ? -.22 : 0 });
    P.part().ell(-9, -3, 5, 3.4, 'crema').ell(1, -3, 5, 3.4, 'crema').ell(15, -4, 6, 4, 'ocra');
    P.part().poly([[-22, -33], [-20, -47], [-11, -38]], 'ocra').poly([[-6, -38], [3, -47], [5, -32]], 'ocra').poly([[-19, -36], [-18.5, -43], [-13, -38]], 'rosa', { l: T5(2) }).poly([[-3, -38], [1.5, -43], [2.5, -35]], 'rosa', { l: T5(2) });
    P.part().ell(-9, -28, 14, 12, 'ocra', { tex: (x, y) => y < -33 && Math.abs((x + 9) % 5) < 1.2 ? -.25 : 0 }).ell(-9, -23, 8, 5.5, 'crema', { k: .5, b: .1 });
    for (const x of [-15, -3]) { P.part().ell(x, -29, 3.4, 4, 'tea', { k: 0, b: .35 }).rect(x - .5, -32, 1.6, 6, 'black', 0).dot(x - 1, -31, 'white', .95); }
    P.poly([[-11, -25], [-7, -25], [-9, -22.5]], 'red', { l: T5(2) }).line(-9, -22, -12, -20, 'dark', .1).line(-9, -22, -6, -20, 'dark', .1);
    for (const s of [-1, 1]) P.line(-9 + s * 8, -23, -9 + s * 17, -25, 'white', .9, .4).line(-9 + s * 8, -21, -9 + s * 16, -20, 'white', .9, .4);
    P.part().rect(-20, -19, 22, 3, 'red', T5(3)).ell(-9, -15, 3, 3, 'gold');
  } },
  piccione: { it: 'il piccione goloso', es: 'la paloma glotona', art(P) {
    P.cap(-3, -6, -4, 0, 1.4, 1.2, 'rosa').cap(6, -6, 6, 0, 1.4, 1.2, 'rosa').cap(-8, 0, 0, 0, 1.2, 1, 'rosa').cap(2, 0, 10, 0, 1.2, 1, 'rosa');
    P.part().poly([[12, -18], [30, -12], [29, -6], [10, -9]], 'kawara', { l: (x, y) => T5(x > 26 ? 0 : 2) });
    P.part().ell(2, -17, 17, 13, 'kawara', { b: .08 });
    P.part().ell(8, -17, 13, 8, 'haze', { rot: .2, tex: x => Math.abs(x - 9) < 1.3 || Math.abs(x - 15) < 1.3 ? -.5 : 0 });
    P.part().cap(-10, -24, -11, -38, 8, 6, 'copper', { tex: (x, y) => y > -30 && y < -26 ? .12 : 0 });
    P.part().ell(-12, -40, 8.5, 8, 'kawara').poly([[-20, -42], [-28, -38], [-19, -37]], 'dark', { l: T5(2) }).rect(-21, -43, 3, 2, 'white', T5(4));
    P.ell(-14, -42, 2.8, 2.8, 'verm', { k: 0, b: .3 }).rect(-15, -43, 2, 2, 'black', 0).dot(-15, -43, 'white', .95);
    P.part().rect(-31, -37, 8, 5, 'crema', T5(4)).rect(-29, -36, 5, 1, 'dark', T5(1)).rect(-29, -34, 3, 1, 'dark', T5(1));
  } },
  lucertola: { it: 'la lucertola svelta', es: 'la lagartija veloz', art(P) {
    P.cap(14, -9, 26, -5, 5, 3, 'leaf').cap(26, -5, 28, -16, 3, 1.4, 'leaf').cap(28, -16, 22, -18, 1.4, 1, 'leaf');
    P.part().cap(-5, -8, -11, -1, 2.6, 2, 'leaf').cap(12, -7, 17, -1, 2.6, 2, 'leaf');
    P.part().ell(3, -13, 16, 9, 'leaf', { rot: .12, tex: (x, y, a, b, X, Y) => (X + Y) % 5 === 0 ? .18 : 0 }).ell(0, -8.5, 12, 4, 'leaf2', { b: .15 });
    P.part().cap(-7, -16, -14, -26, 7, 7, 'leaf'); P.part().ell(-17, -29, 12, 8.5, 'leaf').ell(-19, -25, 9, 4, 'leaf2', { b: .15 });
    P.part().ell(-12, -34, 4.6, 4.6, 'gold').rect(-14, -36, 2, 5, 'black', 0).dot(-13, -36, 'white', .95).ell(-23, -33, 3, 3.6, 'gold').rect(-24, -35, 1.6, 4, 'black', 0);
    P.line(-28, -27, -14, -24, 'dark', .1).line(-28, -25, -34, -23, 'red', .5, .8).line(-34, -23, -36, -25, 'red', .5, .6).line(-34, -23, -36, -21, 'red', .5, .6);
    P.part().cap(2, -7, -3, 0, 2.6, 2, 'leaf').cap(8, -8, 9, 0, 2.6, 2, 'leaf');
  } },
};
BICHOS.cinghiale = { it: 'il cinghiale curioso', es: 'el jabalí curioso', art(P) {
  P.line(24, -20, 30, -26, 'wood', .4, .9).line(30, -26, 28, -30, 'wood', .4, .7); P.cap(14, -8, 15, 0, 3.4, 2.4, 'wood', { b: -.15 }).cap(-4, -8, -5, 0, 3.4, 2.4, 'wood', { b: -.15 });
  P.part().ell(7, -19, 20, 14, 'wood', { b: -.05, tex: (x, y, a, b, X, Y) => (X * 3 + Y) % 7 < 1 ? .2 : (X + Y * 2) % 9 < 1 ? -.2 : 0 }); for (let x = -10; x < 22; x += 4) P.poly([[x - 1, -29 - Math.sin((x + 12) / 11) * 4], [x + 2, -36 - Math.sin((x + 12) / 11) * 3], [x + 4, -29 - Math.sin((x + 12) / 11) * 4]], 'dark', { l: T5(2) });
  P.part().cap(6, -8, 7, 0, 3.6, 2.8, 'wood').cap(20, -9, 21, 0, 3.6, 2.8, 'wood'); for (const x of [6, 20]) P.rect(x - 2, -2, 6, 2, 'black', T5(1));
  P.part().poly([[-10, -32], [-6, -45], [0, -31]], 'wood').poly([[-8, -33], [-5.5, -40], [-2.5, -32]], 'rosa', { l: T5(2) }).ell(-13, -23, 13, 11, 'wood', { tex: (x, y, a, b, X, Y) => (X * 2 + Y) % 8 < 1 ? .18 : 0 }); P.part().cap(-20, -19, -29, -16, 6.5, 5, 'wood', { b: .12 }).ell(-33, -16, 3, 5, 'rosa', { b: -.05 }).dot(-34, -18, 'black', .1).dot(-34, -14, 'black', .1);
  P.part().poly([[-26, -12], [-28, -20], [-23, -12]], 'white', { l: T5(4) }); P.part().ell(-15, -28, 3.6, 4, 'white', { k: 0, b: .35 }).rect(-17, -30, 2.4, 5, 'black', 0).dot(-16, -30, 'white', .95); P.part().poly([[-30, -9], [-16, -11], [-15, -4], [-29, -2]], 'crema', { l: T5(4) }).rect(-27, -8, 9, 1, 'dark', T5(1)).rect(-27, -5, 6, 1, 'dark', T5(1));
} };
BICHOS.gabbiano = { it: 'il gabbiano prepotente', es: 'la gaviota mandona', art(P) {
  P.cap(0, -8, -2, 0, 1.5, 1.3, 'gold').cap(9, -8, 9, 0, 1.5, 1.3, 'gold').cap(-8, 0, 1, 0, 1.4, 1, 'gold').cap(3, 0, 12, 0, 1.4, 1, 'gold');
  P.part().poly([[14, -20], [33, -15], [31, -10], [12, -11]], 'black', { l: T5(2) }); P.part().ell(4, -18, 18, 12, 'white', { b: .08 });
  P.part().poly([[-6, -24], [8, -28], [30, -17], [16, -11], [0, -13]], 'piombo', { round: .4, l: .6, tex: (x, y, u, v, X, Y) => (X + Y * 2) % 9 < 1 ? -.18 : 0 }).poly([[22, -19], [34, -14], [24, -13]], 'black', { l: T5(1) });
  P.part().cap(-9, -22, -12, -37, 8, 6.5, 'white', { b: .05 }).ell(-14, -41, 9, 8.4, 'white', { b: .06 }); P.part().poly([[-21, -44], [-35, -40], [-36, -34], [-32, -37], [-21, -37]], 'gold', { l: (x, y) => T5(y < -40 ? 4 : 2) }).ell(-32, -37, 1.6, 1.4, 'red'); P.part().ell(-16, -43, 3, 3, 'gold', { k: 0, b: .3 }).rect(-18, -44, 2, 3, 'black', 0).dot(-17, -44, 'white', .95).line(-21, -48, -12, -46, 'dark', .1, .7);
  P.part().poly([[-40, -35], [-28, -34], [-30, -25], [-41, -27]], 'crema', { l: T5(4) }).rect(-38, -32, 7, 1, 'dark', T5(1)).rect(-38, -29, 5, 1, 'dark', T5(1));
} };
BICHOS.granchio = { it: 'il granchio dispettoso', es: 'el cangrejo travieso', art(P) {
  for (const s of [-1, 1]) for (const k of [0, 1, 2]) P.cap(s * (12 + k * 3), -12 + k * 2, s * (24 + k * 2), -15 + k * 5, 2, 1.6, 'verm', { b: -.15 }).cap(s * (24 + k * 2), -15 + k * 5, s * (27 + k), -2, 1.6, 1, 'verm', { b: -.15 });
  P.part().ell(0, -14, 20, 11.5, 'verm', { tex: (x, y, a, b, X, Y) => (X * 5 + Y * 3) % 17 < 2 ? .2 : 0 }).ell(0, -9, 13, 4, 'crema', { b: .05 });
  for (const s of [-1, 1]) { P.part().cap(s * 17, -18, s * 25, -28, 3.4, 3, 'verm').ell(s * 26, -36, 8, 8.5, 'verm').cut(s * 26 - 2, -47, 4, 9); P.part().cap(s * 6, -23, s * 7, -32, 1.5, 1.4, 'verm').ell(s * 7, -34, 4, 4.2, 'white', { k: 0, b: .35 }).rect(s * 7 - 2, -36, 2.4, 4, 'black', 0).dot(s * 7 - 1, -36, 'white', .95); }
  P.part().line(-5, -11, 0, -9, 'dark', .1, .7).line(0, -9, 5, -11, 'dark', .1, .7); P.part().poly([[20, -48], [33, -50], [35, -41], [22, -39]], 'crema', { l: T5(4) }).rect(24, -47, 8, 1, 'dark', T5(1)).rect(25, -44, 6, 1, 'dark', T5(1));
} };
const BICHOS_DE = { roma: ['gatto', 'piccione', 'lucertola'], firenze: ['cinghiale', 'cinghiale', 'piccione', 'lucertola'], venezia: ['gabbiano', 'granchio', 'gabbiano', 'gatto'] };
const bichoS = k => pxSprite('bicho_' + k, 74, 56, 38, 52, BICHOS[k].art);
const bgCache = {};
// Cielo, monumento de la zona al fondo y suelo de adoquines
function backdrop(id) {
  if (bgCache[id]) return bgCache[id];
  const P = new Px(W, H), c = P.canvas.bind(P), dusk = id === 'title'; paintSky(P, 0, 78, dusk ? 'dusk' : 'sky', 4); ridge(P, 80, dusk ? 14 : 20, dusk ? 'haze' : 'leaf', id.length, 2);
  if (dusk) { P.rect(0, 80, W, 80, 'lawn', (x, y) => T5(y < 2 ? 1 : 2)); }
  floor(P, 80, dusk ? 'sampi' : 'trav', dusk ? [3, 2, 3, 2] : [3, 2, 3, 3], 1);
  const cvs = c(), g = cvs.getContext('2d'), at = (t, w, d, o, x, y) => blit(g, struct(t, w, d, o), x, y);
  if (id === 'title') { at('colosseo', 16, 6, {}, -6, 98); blit(g, umbrellaPine(), 214, 112); blit(g, cypress(), 184, 108); blit(g, umbrellaPine(), 22, 124); }
  else if (id === 'colosseo') { at('colosseo', 16, 6, {}, -8, 92); blit(g, umbrellaPine(), 220, 96); }
  else if (id === 'centro') { at('palazzo', 6, 4, { n: 3, col: 'ocra' }, -30, 90); at('trevi', 13, 4, {}, 50, 92); at('palazzo', 4, 4, { n: 3, col: 'rosa' }, 214, 92); }
  else if (id === 'duomo') { at('casaf', 4, 4, { n: 2, col: 'ocra' }, -26, 90); at('battistero', 6, 3, {}, 128, 92); at('casaf', 4, 4, { n: 3, col: 'crema' }, 224, 90); blit(g, cypress(), 116, 94); at('casaf', 5, 4, { n: 1, col: 'rosa', torre: 1 }, 38, 90); }
  else if (id === 'signoria') { at('loggia', 7, 3, {}, -14, 92); at('casaf', 6, 4, { n: 1, col: 'ocra' }, 98, 90); at('casaf', 6, 4, { n: 2, col: 'crema', torre: 1 }, 194, 90); blit(g, propS('david'), 150, 94); }
  else if (id === 'oltrarno') { at('orafi', 10, 3, {}, 88, 92); at('casaf', 5, 4, { n: 2, col: 'ocra' }, -16, 90); blit(g, cypress(), 74, 94); blit(g, cypress(), 84, 96); }
  else if (id === 'rialto') { at('casav', 6, 4, { n: 2, col: 'rosa' }, -34, 88); at('casav', 6, 4, { n: 2, col: 'ocra' }, 206, 88); at('rialto', 11, 3, {}, 48, 91); g.fillStyle = '#64bab6'; g.fillRect(0, 91, W, 9); g.fillStyle = '#a4e0d4'; for (let x = 4; x < W; x += 17) g.fillRect(x, 93 + (x % 3) * 2, 8, 1); }
  else if (id === 'sanmarco') { at('sanmarco', 14, 5, {}, 8, 91); at('campanile', 3, 3, {}, 200, 96); }
  else if (id === 'burano') { [['e8543c', 1], ['3c8cd0', 2], ['f0b428', 1], ['58ac5c', 1], ['e87ca4', 2]].forEach(([c, n], i) => at('casab', 4, 3, { c, n, t: ['white', 'red', 'blue'][i % 3] }, -40 + i * 64, 90)); }
  else { at('palazzo', 6, 4, { n: 3, col: 'ocra' }, -20, 90); at('palazzo', 7, 4, { n: 2, col: 'rosa', hiedra: 1 }, 76, 90); at('palazzo', 6, 4, { n: 3, col: 'crema' }, 188, 90); }
  if (!dusk) { g.fillStyle = 'rgba(30,20,50,.12)'; g.beginPath(); g.ellipse(176, 92, 44, 9, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(58, 118, 40, 8, 0, 0, 7); g.fill(); }
  return (bgCache[id] = cvs);
}
function drawTitle() {
  ctx.drawImage(backdrop('title'), 0, 0); const f = Math.floor(G.t / 268) % 4;
  blit(ctx, charSprite(S ? S.look : 'playerf', 'right', [0, 1, 0, 2][f], 2), 84, 152); blit(ctx, propS('valigia'), 116, 150, 2);
}
