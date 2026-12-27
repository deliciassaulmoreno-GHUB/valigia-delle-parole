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
  else { at('palazzo', 6, 4, { n: 3, col: 'ocra' }, -20, 90); at('palazzo', 7, 4, { n: 2, col: 'rosa', hiedra: 1 }, 76, 90); at('palazzo', 6, 4, { n: 3, col: 'crema' }, 188, 90); }
  if (!dusk) { g.fillStyle = 'rgba(30,20,50,.12)'; g.beginPath(); g.ellipse(176, 92, 44, 9, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(58, 118, 40, 8, 0, 0, 7); g.fill(); }
  return (bgCache[id] = cvs);
}
function drawTitle() {
  ctx.drawImage(backdrop('title'), 0, 0); const f = Math.floor(G.t / 268) % 4;
  blit(ctx, charSprite(S ? S.look : 'playerf', 'right', [0, 1, 0, 2][f], 2), 84, 152); blit(ctx, propS('valigia'), 116, 150, 2);
}
