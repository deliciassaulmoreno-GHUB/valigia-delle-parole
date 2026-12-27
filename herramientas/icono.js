'use strict';
// Dibuja los iconos con el propio motor:  node herramientas/icono.js
const { abrir, servidor } = require('./navegador'), path = require('path'), fs = require('fs'), R = path.join(__dirname, '..');
(async () => {
  const s = await servidor(R), b = await abrir(); await b.ir(`http://127.0.0.1:${s.address().port}/`);
  for (const n of [180, 512]) fs.writeFileSync(path.join(R, `img/icono-${n}.png`), Buffer.from(await b.ev(`(() => { const P = new Px(64, 64); paintSky(P, 0, 44, 'dusk'); P.rect(0, 42, 64, 22, 'sampi', (x, y) => T5(y < 1 ? 1 : (y >> 2) & 1 ? 2 : 3)); const c = P.canvas(), g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    const Q = new Px(64, 64, 32, 56); Q.cap(-8, -34, -8, -39, 2, 2, 'bark').cap(8, -34, 8, -39, 2, 2, 'bark').cap(-8, -39, 8, -39, 2, 2, 'bark'); Q.part().rect(-22, -33, 44, 31, 'verm', (x, y) => T5(y < 2 || x < 2 ? 4 : y > 28 || x > 41 ? 1 : 3)); Q.part().rect(-15, -33, 5, 31, 'wood', x => T5(x < 1 ? 4 : x > 3 ? 1 : 3)).rect(10, -33, 5, 31, 'wood', x => T5(x < 1 ? 4 : x > 3 ? 1 : 3)); Q.part().rect(-8, -26, 16, 14, 'crema', T5(4)); Q.rect(-8, -26, 5, 14, 'leaf', T5(2)).rect(3, -26, 5, 14, 'red', T5(2)); Q.part().rect(-14, -20, 3, 4, 'gold', T5(4)).rect(11, -20, 3, 4, 'gold', T5(4));
    g.drawImage(Q.canvas({ outline: true, inner: .25 }), 0, 0); const o = mkCanvas(${n}, ${n}), q = o.getContext('2d'); q.imageSmoothingEnabled = false; q.drawImage(c, 0, 0, ${n}, ${n}); return o.toDataURL('image/png').split(',')[1]; })()`), 'base64'));
  await b.cerrar(); s.close();
})();
