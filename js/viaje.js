'use strict';
// ============================================================
//  TRENES: de una ciudad a otra, con el anuncio de la estación, retrasos y ventanilla
// ============================================================
const cityOpen = c => isOpen(CIUDADES[c].zonas[0]);
async function stazione() {
  for (;;) {
    const i = await choose(['🚆 Coger un tren', '🎫 Hablar en la taquilla <small>escena</small>', '🗺 Ver el mapa de Italia', '👋 Salir'], { prompt: ['Altavoz', 'Benvenuti in stazione.', 'Bienvenidos a la estación.'] });
    if (i === 0) { if (await prendiTreno()) return; } else if (i === 1) await runEscena('biglietteria'); else if (i === 2) await italia(); else return;
  }
}
// Un anuncio al azar y una pregunta sobre lo que se ha oído. Fallar no cuesta nada: se repite.
function annuncio(dest) {
  const h = 6 + rnd(15), m = pick([5, 10, 15, 20, 25, 30, 35, 40]), bin = 1 + rnd(16), rit = pick([5, 10, 15, 20, 40, 60]), hh = (a, b) => `${a}:${String(b).padStart(2, '0')}`, late = hh(h + Math.floor((m + rit) / 60), (m + rit) % 60);
  const it = `Il treno regionale per ${dest}, delle ore ${h} e ${m}, partirà dal binario ${bin}, con un ritardo di ${rit} minuti. Ci scusiamo per il disagio.`, es = `El tren regional a ${dest}, de las ${hh(h, m)}, saldrá de la vía ${bin} con un retraso de ${rit} minutos. Disculpen las molestias.`;
  const near = (v, L) => shuffle([...new Set(L)].filter(x => x !== v)).slice(0, 3), num = (v, p) => [v, ...near(v, p)];
  const [prompt, opts] = pick([['¿De qué vía sale?', num(bin, [bin + 1, bin + 10, Math.max(1, bin - 1), rit, m, bin + 3]).map(x => `Binario ${x}`)], ['¿Cuánto retraso lleva?', num(rit, [5, 10, 15, 20, 40, 60, 50]).map(x => `${x} minuti`)], ['¿A qué hora saldrá de verdad?', num(late, [hh(h, m), hh(h + 1, m), hh(h - 1, (m + rit) % 60), hh(h, (m + 5) % 60), hh(h + 2, (m + rit) % 60)])]]);
  return { it, es, bin, q: { prompt, auto: 1, speak: it, ...(canHear() ? {} : { big: `<span class="anun">${esc(it)}</span>` }), opts, explain: `${canHear() ? esc(it) + '<br>' : ''}<small>${esc(es)}</small>`, after: it } };
}
async function prendiTreno() {
  const here = cityOf(S.map), L = Object.keys(CIUDADES).filter(c => c !== here), i = await choose([...L.map(c => `${cityOpen(c) ? '🚆' : '🔒'} ${CIUDADES[c].name}`), '👋 Todavía no'], { prompt: ['Altavoz', 'Dove desidera andare?', '¿Adónde desea ir?'] });
  if (i < 0 || i >= L.length) return false; const c = L[i], C = CIUDADES[c]; if (!cityOpen(c)) { await say(lockMsg(C.zonas[0])); return false; }
  if (S.flags.ride_treno) { const q = await choose(['🚆 Con calma', '⏩ Viaje rápido', 'Cancelar'], { prompt: [`¿Cómo quieres viajar a ${C.name}?`] }); if (q === 1) { await fadeTo(1); await arriva(c); return true; } if (q !== 0) return false; }
  await viaggio(c); return true;
}
// Comida de estación, para coleccionar: tres por ciudad
const PASTI = {
  roma: [['un supplì', 'croqueta de arroz con mozzarella dentro'], ['un maritozzo con la panna', 'bollo relleno de nata'], ['la pizza bianca con la mortadella', 'pan plano con mortadela']],
  firenze: [['una schiacciata toscana', 'pan plano con aceite, relleno de embutido'], ['un panino col lampredotto', 'bocadillo de callos, el clásico de Florencia'], ['i cantucci', 'galletas secas de almendra']],
  venezia: [['un tramezzino', 'sándwich triangular de pan blanco, muy relleno'], ['il baccalà mantecato', 'crema de bacalao sobre polenta'], ['un bussolà di Burano', 'rosco de mantequilla de Burano']],
};
const pausa = ms => new Promise(res => { const m = { key: k => { if (k === 'a' || k === 'b') end(); } }, id = setTimeout(end, ms); function end() { clearTimeout(id); popModal(m); res(); } pushModal(m); });   // se salta con una tecla
// En la vista 3D el transporte de ciudad se ve: andén y túnel, calle o canal
async function metro3D(to) {
  const kind = to === 'burano' || S.map === 'burano' ? 'barco' : SCENE3.MEZZO[cityOf(to)], from = S.map, z = ZONAS[to].name;
  if (kind !== 'barco') { await fadeTo(1); const st = G.stage = { k: 'anden', kind, t0: G.t, arr: 0 }; await fadeTo(0); await pausa(500); st.arr = G.t; sfx('sel'); await pausa(3100); }
  await fadeTo(1); G.stage = null; G.trip = { kind, t0: G.t, seat: 0, to, from, name: z }; G.scene = 'trip'; await fadeTo(0); await pausa(kind === 'barco' ? 2600 : 1600); await say([['Altavoz', `Prossima fermata: ${z}.`, `Próxima parada: ${z}.`]]);
  await fadeTo(1); loadMap(to, ...MAPS[to].arrive); await fadeTo(0);
}
const CHIACCHIERE = {
  firenze: [['Una passeggera', 'Si sieda dalla parte del finestrino: tra poco si vede l’Umbria.', 'Siéntese al lado de la ventanilla: dentro de poco se ve Umbría.'], ['Il controllore', 'Biglietti, prego! Ah, bella valigia. Non se ne fanno più così.', '¡Billetes, por favor! Ah, bonita maleta. Ya no se hacen así.'], ['Un passeggero', 'Io scendo ad Arezzo. Se passa di lì, assaggi la bistecca!', 'Yo me bajo en Arezzo. Si pasa por allí, ¡pruebe el chuletón!']],
  venezia: [['Una passeggera', 'Guardi fuori: tra poco il treno cammina sull’acqua. È il ponte della Libertà.', 'Mire fuera: dentro de poco el tren camina sobre el agua. Es el puente de la Libertad.'], ['Il controllore', 'A Venezia non si scende di corsa: dopo la porta c’è il canale!', 'En Venecia no se baja corriendo: ¡después de la puerta está el canal!'], ['Un passeggero', 'Ci vado per lavoro, ma ogni volta mi si ferma il cuore.', 'Voy por trabajo, pero cada vez se me para el corazón.']],
  roma: [['Una passeggera', 'Torno a casa dopo tre mesi. Mi manca perfino il traffico!', 'Vuelvo a casa después de tres meses. ¡Echo de menos hasta el tráfico!'], ['Il controllore', 'Siamo in ritardo di dodici minuti. Praticamente in anticipo.', 'Llevamos doce minutos de retraso. Prácticamente, vamos adelantados.'], ['Un passeggero', 'Guardi, l’acquedotto! Vuol dire che siamo quasi arrivati.', '¡Mire, el acueducto! Quiere decir que ya casi hemos llegado.']],
};
async function viaggio(c) {
  const C = CIUDADES[c], here = cityOf(S.map), E = (it, es) => ['La bigliettaia', it, es], ask = E('Preferisce il finestrino o il corridoio?', '¿Prefiere ventanilla o pasillo?'), seat = await choose(['Il finestrino, grazie. <small>ventanilla</small>', 'Il corridoio, grazie. <small>pasillo</small>'], { prompt: ask, cancel: false, cls: 'wide' });
  const food = PASTI[here].find(p => !S.pasti[p[0]]) || pick(PASTI[here]); if (await choose(['Sì, uno per favore.', 'No, grazie.'], { prompt: ['Il barista della stazione', `Qualcosa per il viaggio? Oggi c’è ${food[0]}.`, `¿Algo para el viaje? Hoy hay ${food[1]}.`], cls: 'wide' }) === 0) {
    const first = !S.pasti[food[0]]; S.pasti[food[0]] = 1; S.hp = maxHP(); sfx('heal'); await info('card', `<div class="ctitle">${first ? '¡Nueva comida de viaje para tu colección!' : 'Buen provecho'}</div><div class="big">🥪 ${esc(food[0])} ${spkBtn(food[0])}</div><div class="mean">${esc(food[1])}</div><div class="small">Recuperas toda tu energía · Colección: ${Object.keys(S.pasti).length} de ${Object.values(PASTI).flat().length}</div>`);
  }
  const A = annuncio(C.st); let st = null; if (TRES.on()) { await fadeTo(1); G.stage = st = { k: 'anden', kind: 'treno', bin: A.bin, t0: G.t, arr: 0 }; await fadeTo(0); }
  await say([canHear() ? '📢 Atención al anuncio: escucha bien la hora, la vía y el retraso.' : '📢 Fíjate en el anuncio.']);
  for (;;) { const r = await askQ(A.q, { full: false }); S.stats[r.ok ? 'ok' : 'ko']++; if (r.ok) { gain(5); break; } await say([['Altavoz', A.it, A.es]]); }     // hasta que se entiende
  if (st && G.stage === st) { st.arr = G.t; sfx('sel'); await sleep(3300); }
  const Z = Object.keys(CIUDADES); sfx('door'); await fadeTo(1); G.stage = null; G.trip = { kind: 'treno', t0: G.t, seat, to: c, from: here, name: C.name, back: Z.indexOf(c) < Z.indexOf(here), sea: c === 'venezia' || here === 'venezia' }; G.scene = 'trip'; await fadeTo(0);
  toast(`🚆 Binario ${A.bin} · In viaggio verso <b>${C.name}</b>`, 3000); await sleep(1800); await say([pick(CHIACCHIERE[c] || CHIACCHIERE.firenze)]); let seen = 0;
  for (;;) {
    const i = await choose(['🪟 Mirar por la ventanilla', '🔁 Repasar durante el viaje', `📍 Llegar a ${C.name}`], { prompt: [seen ? 'El tren sigue su camino.' : '¿Qué haces durante el viaje?'], cancel: false });
    if (i === 0) { seen++; await pausa(6000); } else if (i === 1) { seen++; if (dueList().length) await review(); else if (knownList().length >= 4) await round(weakFirst(knownList()).slice(0, 6).map(e => makeQ(e)), { title: 'En el tren' }); else await say(['Aún no hay nada que repasar.']); } else break;
  }
  S.flags.ride_treno = 1; gain(5); await say([['Altavoz', `Siamo in arrivo a ${C.st}. Si prega di non dimenticare i bagagli.`, `Estamos llegando a ${C.st}. Por favor, no olviden su equipaje.`]]); await fadeTo(1); await arriva(c);
}
async function arriva(c) {
  const [z, x, y] = CIUDADES[c].llega; loadMap(z, x, y, 'down'); await fadeTo(0);
  if (!S.flags['llega_' + c]) { S.flags['llega_' + c] = 1; save(); if (c === 'firenze') await say(['La maleta de Lucia cruje al bajar al andén. En una esquina aparece una pegatina borrosa: <b>FIRENZE, 1963</b>.', `🧭 ${cap1(objective().txt)}`]); if (c === 'venezia') await say(['Fuera de la estación no hay calle: hay agua. En la maleta de Lucia asoma otra pegatina: <b>VENEZIA, 1966</b>.', `🧭 ${cap1(objective().txt)}`]); }
}
const cap1 = s => s[0].toUpperCase() + s.slice(1);

// ---------- el tren en marcha ----------
const TREN = {};
// Capas del paisaje: cada una se repite reflejada para que no se note la unión
function capa(k) {
  if (TREN[k]) return TREN[k]; const w = 320, P = new Px(w, H), c = P.canvas.bind(P);
  if (k === 'lejos') { ridge(P, 74, 20, 'haze', 3, 2); return (TREN[k] = c()); }
  if (k === 'medio') ridge(P, 92, 17, 'leaf', 8, 2); else P.rect(0, 84, w, 20, 'lawn', (x, y, X, Y) => T5(y < 1 ? 4 : h01(X >> 1, Y, 3) < .16 ? 2 : 3));
  const cv2 = c(), g = cv2.getContext('2d');
  if (k === 'medio') { blit(g, struct('casaf', 3, 2, { n: 1, col: 'ocra' }), 196, 90); for (const [x, y] of [[20, 88], [32, 91], [44, 88], [186, 92], [254, 90], [290, 91]]) blit(g, cypress(), x, y); }
  else for (const x of [70, 236]) blit(g, umbrellaPine(), x, 98);
  return (TREN[k] = cv2);
}
const trenS = () => pxSprite('treno', 228, 46, 114, 42, P => {
  for (let i = 0; i < 3; i++) {
    const x = -112 + i * 74, last = i === 2; P.part(); if (last) P.poly([[x, -34], [x + 46, -34], [x + 66, -22], [x + 74, -10], [x + 74, -6], [x, -6]], 'white', { l: (a, b, u, v) => T5(v < .1 ? 4 : v > .85 ? 1 : 3) }); else P.rect(x, -34, 72, 28, 'white', (a, b) => T5(b < 1.5 ? 4 : b > 24 ? 1 : a < 1 || a > 70 ? 1 : 3));
    P.rect(x, -14, last ? 72 : 72, 4, 'copper', T5(2)).rect(x, -10, last ? 73 : 72, 2, 'red', T5(3)); for (let k = 0; k < (last ? 3 : 5); k++) P.part().rect(x + 6 + k * 13, -29, 10, 10, 'dark', T5(1)).rect(x + 7 + k * 13, -28, 8, 8, 'glass', (a, b) => T5((a + b) % 7 < 2 ? 4 : 2)); if (last) P.part().poly([[x + 48, -29], [x + 54, -29], [x + 65, -20], [x + 48, -20]], 'glass', { l: T5(1) }).ell(x + 71, -11, 1.4, 1.4, 'glow'); else P.part().rect(x + 72, -28, 2, 20, 'black', T5(1));
    for (const q of [10, 20, 50, 60]) P.part().ell(x + q, -3.5, 3.6, 3.6, 'stone', { b: -.2 }).ell(x + q, -3.5, 1.2, 1.2, 'dark', { k: 0 });
  }
  P.part().line(-60, -34, -54, -40, 'dark', .3, .6).line(-54, -40, -48, -34, 'dark', .3, .6).line(-59, -40, -49, -40, 'dark', .3, .6);
});
// Puente de la laguna: agua, estacas y Venecia a lo lejos
function laguna(t) {
  if (!TREN.laguna) { const P = new Px(520, H); P.rect(0, 74, 520, 30, 'laguna', (x, y, X, Y) => T5(y < 1 ? 1 : (X * 3 + Y * 7) % 23 < 4 && Y % 3 === 0 ? 4 : 3)); const c = P.canvas(), g = c.getContext('2d'), s = (n, w, d, o, x, k) => { const q = struct(n, w, d, o), z = document.createElement('canvas'); z.width = 260; z.height = 240; const h = z.getContext('2d'); blit(h, q, 20, 220); g.imageSmoothingEnabled = false; g.drawImage(z, x - 20 * k, 76 - 220 * k, z.width * k, 240 * k); }; s('casav', 6, 4, { n: 2, col: 'rosa' }, 60, .25); s('casav', 7, 4, { n: 3 }, 84, .25); s('campanile', 3, 3, {}, 122, .25); s('sanmarco', 14, 5, {}, 138, .25); s('casav', 6, 4, { n: 2, col: 'ocra' }, 196, .25); s('sangiorgio', 10, 3, {}, 300, .25); for (const [x, y] of [[30, 92], [170, 96], [262, 90], [390, 95], [470, 91]]) blit(g, propS('bricola'), x, y); TREN.laguna = c; }
  const w = 520; for (let x = -Math.floor(t * .02 % w); x < W; x += w) ctx.drawImage(TREN.laguna, x, 0);
}
function drawTrain() {
  const T = G.trip, t = G.t - T.t0; if (!TREN.cielo) { const P = new Px(W, H); paintSky(P, 0, 84, 'sky', 4); TREN.cielo = P.canvas(); } ctx.save(); if (T.back) { ctx.translate(W, 0); ctx.scale(-1, 1); }
  ctx.drawImage(TREN.cielo, 0, 0); const scroll = (k, v) => { const c = capa(k), w = c.width; let x = -Math.floor((t * v) % (w * 2)); for (let i = 0; x < W; i++, x += w) if (x + w > 0) { if (i & 1) { ctx.save(); ctx.translate(x + w, 0); ctx.scale(-1, 1); ctx.drawImage(c, 0, 0); ctx.restore(); } else ctx.drawImage(c, x, 0); } };
  if (T.sea) laguna(t); else { scroll('lejos', .008); scroll('medio', .03); scroll('cerca', .11); }
  ctx.fillStyle = '#7d6f63'; ctx.fillRect(0, 100, W, 8); ctx.fillStyle = '#4c4038'; for (let x = -Math.floor(t * .2 % 8); x < W; x += 8) ctx.fillRect(x, 102, 4, 4); ctx.fillStyle = '#d9d4cc'; ctx.fillRect(0, 101, W, 1); ctx.fillStyle = T.sea ? '#409aa0' : '#6b8f45'; ctx.fillRect(0, 108, W, H - 108); if (T.sea) { ctx.fillStyle = '#b8a890'; for (let x = -Math.floor(t * .2 % 40); x < W; x += 40) ctx.fillRect(x, 108, 9, 14); ctx.fillStyle = '#2c7884'; for (let x = -Math.floor(t * .2 % 40); x < W; x += 40) ctx.fillRect(x, 122, 9, 2); } ctx.fillStyle = T.sea ? '#a4e0d4' : '#84aa55'; for (let i = 0; i < 26; i++) { const y = 110 + i * 7 % 50, x = ((i * 53 - t * (.2 + (y - 108) * .004)) % (W + 20) + W + 20) % (W + 20) - 10; ctx.fillRect(Math.floor(x), y, 7, 1); }
  blit(ctx, trenS(), 120, 102 + (Math.floor(t / 130) % 9 === 0 ? 1 : 0)); ctx.restore();
}
