'use strict';
// ============================================================
//  ESCUCHA REAL: las voces a velocidad natural con el ruido del lugar, y las preguntas (contenido en js/orecchio.js)
//  La voz es la del dispositivo y suena aparte: el ruido se fabrica aquí, con Web Audio, sin descargar nada.
//  S.vivo = { escena: 0-2 aciertos, 3 = todo bien sin pedirla despacio } · S.corte = { frase corta: veces preguntada }
// ============================================================
const LUOGO = { bar: ['☕', 'Bar'], ristorante: ['🍝', 'Restaurante'], mercato: ['🍅', 'Mercado'], stazione: ['🚉', 'Estación'], treno: ['🚆', 'Tren'], vaporetto: ['⛴️', 'Vaporetto'], strada: ['🚦', 'Calle'], pioggia: ['🌧️', 'Lluvia'], ufficio: ['🏢', 'Oficina'], aeroporto: ['✈️', 'Aeropuerto'], casa: ['🏠', 'Casa'], parco: ['🌳', 'Parque'], sala: ['🏛️', 'Sala'], telefono: ['📞', 'Teléfono'], radio: ['📻', 'Radio'], spiaggia: ['🏖️', 'Playa'] };
const RUMORE = ['suave', 'normal', 'fuerte'], AMB_S = 9, AMB_SR = 22050;
// cuántos decibelios queda el ruido por debajo de la voz, según el nivel; y a qué velocidad se habla
const snrOf = L => [15, 15, 13, 11, 9, 7, 6][L] + [5, 0, -4][(S.opts.ruido ?? 1)], vivoRate = L => [1, 1, 1.05, 1.1, 1.13, 1.16, 1.2][L];

// ---------- 1. El ruido de cada sitio: nueve segundos que empalman consigo mismos ----------
const AMB = { bufs: new Map(), cur: null, n: 0 };
function rumoreDi(place) {
  const sr = AMB_SR, N = AMB_S * sr, X = sr >> 1, out = new Float32Array(N); let s = 7 + Object.keys(LUOGO).indexOf(place) * 101; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  // filtro de banda de dos polos, en el sitio
  const band = (d, f, q) => { const w = 2 * Math.PI * f / sr, al = Math.sin(w) / (2 * q), a0 = 1 + al, b0 = al / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - al) / a0; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < d.length; i++) { const x = d[i], y = b0 * (x - x2) - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; d[i] = y; } return d; };
  const low = (d, f) => { const k = 1 - Math.exp(-2 * Math.PI * f / sr); let y = 0; for (let i = 0; i < d.length; i++) d[i] = y += k * (d[i] - y); return d; };
  const lay = (d, g) => { let e = 0; for (let i = 0; i < N; i++) e += d[i] * d[i]; const k = g / (Math.sqrt(e / N) || 1); for (let i = 0; i < N; i++) { let v = d[i]; if (i < X) { const m = i / X; v = v * Math.sqrt(m) + d[N + i] * Math.sqrt(1 - m); } out[i] += v * k; } };      // el final se funde con el principio
  const white = () => { const d = new Float32Array(N + X); for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1; return d; };
  const hiss = (f, g, env) => { const d = low(white(), f); if (env) for (let i = 0; i < d.length; i++) d[i] *= env(i / sr); lay(d, g); };
  const cyc = (n, p = 0) => t => .5 - .5 * Math.cos(2 * Math.PI * (t * n / AMB_S + p));
  // murmullo: varias voces a la vez, con sílabas, tono y timbre propios; no dicen nada
  const voices = (n, g) => { for (let k = 0; k < n; k++) { const d = new Float32Array(N + X), f0 = k & 1 ? 105 + R() * 35 : 185 + R() * 55; let ph = 0, i = 0; while (i < d.length) { const L = Math.round(sr * (.1 + R() * .14)), on = R() < .78 ? .5 + R() * .5 : 0, f = f0 * (.88 + R() * .28); for (let j = 0; j < L && i < d.length; j++, i++) { ph += f / sr; d[i] = ((ph % 1) * 2 - 1) * on * Math.sin(Math.PI * j / L); } } const a = band(Float32Array.from(d), 380 + R() * 320, 2.2), b = band(d, 1100 + R() * 800, 3); for (let j = 0; j < a.length; j++) a[j] += b[j] * .5; lay(a, g / Math.sqrt(n)); } };
  // un sonido suelto: tonos que se apagan, puestos en el segundo «at»
  const ping = (at, fs, len, g) => { const a = Math.round(at * sr), L = Math.round(len * 5 * sr); for (let i = 0; i < L; i++) { const t = i / sr; let v = 0; for (const f of fs) v += Math.sin(2 * Math.PI * f * t); out[(a + i) % N] += v / fs.length * g * Math.exp(-t / len) * Math.min(1, t * 600); } };
  const thud = (at, f, len, g) => { const a = Math.round(at * sr), L = Math.round(len * 5 * sr); let y = 0; const k = 1 - Math.exp(-2 * Math.PI * f / sr); for (let i = 0; i < L; i++) { y += k * (R() * 2 - 1 - y); out[(a + i) % N] += y * g * Math.exp(-i / sr / len) * Math.min(1, i / sr * 300); } };
  const some = (n, fn) => { for (let i = 0; i < n; i++) fn((i + R() * .8) * AMB_S / n); };
  const cups = (n, g) => some(n, t => { const f = 2300 + R() * 1900; ping(t, [f, f * 1.51, f * 2.27], .05 + R() * .06, g); });
  const steps = (n, g) => some(n, t => thud(t, 900, .018, g)), hum = (f, g) => { const d = new Float32Array(N + X), q = Math.round(f * AMB_S) / AMB_S; for (let i = 0; i < d.length; i++) { const t = 2 * Math.PI * q * i / sr; d[i] = Math.sin(t) + .5 * Math.sin(2 * t) + .25 * Math.sin(3 * t); } lay(d, g); };
  const car = (c, w, g, f = 700) => hiss(f, g, t => { const x = Math.min(Math.abs(t - c), Math.abs(t - c - AMB_S), Math.abs(t - c + AMB_S)) / w; return Math.exp(-x * x); });
  const birds = (n, g) => some(n, t => { const f = 2600 + R() * 1500; for (let k = 0; k < 2 + R() * 3; k++) ping(t + k * .11, [f * (1 + k * .04)], .025, g); });
  const waves = (n, g) => hiss(1500, g, t => .12 + cyc(n)(t) ** 3);
  ({
    bar() { voices(8, .8); cups(13, .9); hiss(500, .25); hiss(6000, .3, t => t > 3 && t < 4.6 ? Math.sin(Math.PI * (t - 3) / 1.6) : 0); },                  // el vapor de la cafetera
    ristorante() { voices(10, .9); cups(10, .6); hiss(400, .2); }, mercato() { voices(12, 1); steps(12, .8); hiss(900, .3); some(3, t => thud(t, 300, .07, 2)); },
    stazione() { voices(6, .5); hiss(350, .7); car(5, 1.7, .6, 500); steps(16, .6); }, treno() { hiss(260, 1); hiss(1300, .25); some(6, t => { const b = Math.round(t / 1.5) * 1.5; thud(b, 500, .03, 1.6); thud(b + .17, 500, .03, 1.3); }); },
    vaporetto() { hum(46, .7); hiss(300, .5); waves(3, .5); voices(4, .25); }, strada() { hiss(300, .5); car(2, .9, .9); car(5.2, .7, .7, 1000); car(7.6, 1.1, .8, 500); steps(8, .4); ping(3.6, [392, 494], .12, .5); },
    pioggia() { hiss(5200, .9); hiss(700, .4); some(50, t => thud(t, 2500, .008, .9)); car(6, 1.4, .4, 900); }, ufficio() { hum(100, .15); hiss(600, .45); voices(3, .3); some(34, t => thud(t, 2800, .006, .8)); ping(6.2, [740, 880], .2, .25); },
    aeroporto() { hiss(450, .7); voices(7, .5); car(6, 2, .4, 1200); some(7, t => { thud(t, 400, .03, .9); thud(t + .09, 400, .03, .8); }); }, casa() { hum(50, .2); hiss(500, .35); voices(2, .35); cups(3, .5); some(9, t => ping(Math.round(t), [2100], .006, .4)); },
    parco() { hiss(900, .4, t => .5 + cyc(2)(t)); birds(9, .5); voices(4, .35); }, sala() { hiss(380, .6); voices(4, .25); steps(9, .7); some(2, t => thud(t, 700, .05, 1.1)); },
    telefono() { const d = band(white(), 1500, .7); lay(d, .7); hum(50, .25); voices(2, .25); }, radio() { lay(band(white(), 2400, .6), .8); hum(100, .1); }, spiaggia() { waves(2, 1); hiss(500, .25); voices(5, .35); birds(2, .25); },
  })[place]();
  let e = 0; for (const v of out) e += v * v; const k = 1 / Math.sqrt(e / N); for (let i = 0; i < N; i++) out[i] = Math.tanh(out[i] * k * .5) * 2; return out;      // volumen medio 1, sin picos que asusten
}
function ambBuffer(place) {
  let b = AMB.bufs.get(place); if (b) return b; const d = rumoreDi(place); b = audioCtx().createBuffer(1, d.length, AMB_SR); b.getChannelData(0).set(d);
  AMB.bufs.set(place, b); if (AMB.bufs.size > 4) AMB.bufs.delete(AMB.bufs.keys().next().value); return b;
}
function stopAmb(fade = .25) { AMB.n++; const c = AMB.cur; if (!c) return; AMB.cur = null; try { const t = AC.currentTime; c.g.gain.cancelScheduledValues(t); c.g.gain.setTargetAtTime(0, t, fade / 3); c.src.stop(t + fade * 2); } catch (e) { } }
function startAmb(t) {
  try {
    const src = audioCtx().createBufferSource(), g = AC.createGain(), now = AC.currentTime, v = .13 * 10 ** (-snrOf(t.lvl) / 20);
    src.buffer = ambBuffer(t.place); src.loop = true; g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(v, now + .6); src.connect(g).connect(AC.destination); src.start(now, t.one ? Math.random() * AMB_S : 0); AMB.cur = { src, g, v, place: t.place };
  } catch (e) { }                                        // sin Web Audio se oyen solo las voces
}
const AVVISO = { pa: [[659, 0], [523, .4], [587, .8]], tel: [[440, 0], [440, .5]] };
function avviso(k) { try { const t0 = audioCtx().currentTime + .05; for (const [f, at] of AVVISO[k]) { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.0001, t0 + at); g.gain.exponentialRampToValueAtTime(.09, t0 + at + .01); g.gain.exponentialRampToValueAtTime(.0001, t0 + at + (k === 'tel' ? .4 : 1)); o.connect(g).connect(AC.destination); o.start(t0 + at); o.stop(t0 + at + 1.1); } } catch (e) { } }

// ---------- 2. Las voces ----------
const esMujer = w => /a$|trice$|^(Signora|Bea|Insegnante|Giudice|Voce|Moglie|Critica|Nives)\b|Mujer|Madre|Ponente/.test(w) && !/^(Turista|Luca|Andrea)$/.test(w) || w === 'Guía';
const esHombre = v => /luca|diego|cosimo|giuseppe|benigno|calimero|cataldo|gianni|lisandro|rinaldo|\bmale|uomo/i.test(v.name);
// A cada persona, su voz: si el dispositivo tiene varias italianas buenas se reparten; si no, cambia el tono
function repartir(ls) {
  const good = TTS.list.filter(v => !v.rec && voiceScore(v) > 0), slots = vociDi(ls.map(l => l.who)), cast = {}, used = { m: 0, f: 0 };
  for (const { who } of ls) { if (cast[who]) continue; const f = esMujer(who), sex = f ? 'f' : 'm', n = used[sex]++, own = good.filter(v => esHombre(v) !== f), voice = own.length ? own[n % own.length] : TTS.dev, match = own.length > 0; cast[who] = { who, slot: slots[who], voice, pitch: (match ? 1 : f ? 1.25 : .78) + (match && n < own.length ? 0 : n * .14) }; }
  return cast;
}
// Tal como se oiría allí: a velocidad natural y con ruido. Despacio: solo las voces
async function playReal(t, slow) {
  hush(); const n = AMB.n, mio = () => n === AMB.n, cast = repartir(t.ls), pa = t.ls[0].who === 'Megafonía', tel = t.place === 'telefono' && !t.one; t.sonado = (t.sonado || 0) + 1;
  if (!slow) { startAmb(t); if (pa || tel) { avviso(pa ? 'pa' : 'tel'); await sleep(pa ? 1900 : 1300); } else await sleep(t.one ? 450 : 1100); }
  for (const [i, l] of t.ls.entries()) {
    if (!mio()) return; await speak(vivoVoz(l.it), { ...cast[l.who], rate: slow ? .72 : vivoRate(t.lvl), keep: true }); if (!mio()) return;
    const next = t.ls[i + 1]; await sleep(slow ? 450 : !next ? 700 : next.who === l.who ? 260 : 90);
  }
  if (mio()) stopAmb(.8);
}
let vivoNow = null;                                      // { t, slow }: lo que suena con los botones
function hearReal(k) { if (!vivoNow) return; if (k === 2) vivoNow.slow = true; playReal(vivoNow.t, k === 2); }
const realBtns = '<button class="spk real" data-real="1">🔊 Otra vez</button> <button class="spk real" data-real="2">🐢 Despacio, sin ruido</button>';
document.addEventListener('click', e => { const b = e.target.closest('[data-real]'); if (b) { e.stopPropagation(); hearReal(+b.dataset.real); } }, true);

// ---------- 3. Escenas ----------
const vivoOf = L => VIVO.filter(t => t.lvl === L), vivoOk = t => (S.vivo[t.id] || 0) >= t.qs.length;
const vivoMark = t => { const n = S.vivo[t.id]; return n === undefined ? LUOGO[t.place][0] : n >= 3 ? '🏅' : n >= 2 ? '✅' : '📝'; };
const corteHTML = l => l.cut.map(([a, b]) => `<div class="cnote">✂️ <b>${esc(a)}</b> = ${esc(b)}</div>`).join('');
const realQ = (q, t) => ({ ...q, sub: `<div class="lhear"><span>${LUOGO[t.place][0]}</span>${realBtns}</div>`, side: k => hearReal(k === 'left' ? 1 : 2) });
async function doVivo(t) {
  if (!await needVoice()) return; return withMusic('silencio', async () => {
    setTimeout(() => { try { ambBuffer(t.place); } catch (e) { } }, 60);      // el ruido se prepara mientras se lee la situación
    await say([`${LUOGO[t.place][0]} <b>${esc(t.es)}</b><br>${esc(t.sit)}<br><span class="small">Suena a velocidad natural y con ruido. No hace falta entenderlo todo: quédate con lo que necesitas.</span>`]);
    vivoNow = { t, slow: false }; let hits = 0; const first = !(t.id in S.vivo);
    try {
      for (const [i, q] of t.qs.entries()) {
        const r = await askQ(realQ({ prompt: esc(q.q), opts: q.o.map(esc), explain: esc(q.why), play: i ? null : () => hearReal(1) }, t), { full: true, quit: true, header: `<div class="prog">🏙️ ${LEVELS[t.lvl]} · ${LUOGO[t.place][1]} · pregunta ${i + 1} de ${t.qs.length}</div>` });
        if (r.flee) return; if (r.ok) hits++; S.stats[r.ok ? 'ok' : 'ko']++; if (first) pracNote('E', r.ok, t.lvl);
      }
      const all = hits === t.qs.length, n = all && !vivoNow.slow ? 3 : hits, old = S.vivo[t.id] || 0; if (n > old) gain(10 * (n - old)); S.vivo[t.id] = Math.max(old, n); planNote('E'); save();
      await panel('panel letter story', closeB + `<h2>${n === 3 ? '🏅 ¡Entendido a velocidad real!' : all ? '✅ ¡Superado!' : `📝 Casi: ${hits} de ${t.qs.length}`}</h2><div class="small">${LUOGO[t.place][0]} ${esc(t.es)}. Ahora que sabes lo que dicen, <b>escúchalo otra vez con ruido</b>: notarás la diferencia.</div><div class="hbtn"><button class="btn2" data-b="r1">🔊 Otra vez</button><button class="btn2" data-b="r2">🐢 Despacio, sin ruido</button></div><div class="scr txt">${t.ls.map(l => `<div class="lt"><span class="lwho">${esc(l.who)}</span> <span class="lit">${esc(vivoTxt(l.it))}</span> ${spkBtn(vivoVoz(l.it), esMujer(l.who) ? '' : l.who)}<div class="exe">${esc(l.es)}</div>${corteHTML(l)}</div>`).join('')}</div><div class="hbtn"><button class="btn" data-b="go">Terminar</button></div>`, b => { if (b[0] === 'r') { hearReal(+b[1]); return; } return true; }, { open: a => a.focus('go') });
    } finally { vivoNow = null; hush(); }
    return hits;
  });
}

// ---------- 4. Formas cortas ----------
const corteNow = () => CORTE.filter(g => g.lvl <= S.level), corteKey = x => vivoTxt(x.it);
function corteQ(g, x) {
  const t = { lvl: S.level, place: pick(['strada', 'bar', 'casa', 'ufficio', 'parco', 'treno']), one: 1, ls: [{ it: x.it, who: x.who }] }, c = S.corte, k = corteKey(x); c[k] = (c[k] || 0) + 1;
  const mean = c[k] % 2 === 0, other = mean ? shuffle(corteNow().filter(y => y !== g).flatMap(y => y.l.map(z => z.es))).slice(0, 3) : [];
  return realQ({ prompt: mean ? '¿Qué ha dicho?' : '¿Cuál es la forma completa de lo que has oído?', opts: (mean ? [x.es, ...other] : x.o).map(esc), explain: `<b>${esc(vivoTxt(x.it))}</b> ${spkBtn(vivoVoz(x.it))}<br>= ${esc(x.o[0])} ${spkBtn(x.o[0])}<br>${esc(x.es)}<div class="small">${esc(g.k)} = ${esc(g.full)}</div>`, play: () => { vivoNow = { t, slow: false }; hearReal(1); } }, t);
}
async function corteSet() {
  if (!await needVoice()) return; return withMusic('silencio', async () => {
    const n = x => S.corte[corteKey(x)] || 0, all = shuffle(corteNow().flatMap(g => g.l.map(x => ({ g, x })))).sort((a, b) => n(a.x) - n(b.x) || b.g.lvl - a.g.lvl).slice(0, 8);
    try { await round(all.map(({ g, x }) => corteQ(g, x)), { title: 'Formas cortas' }); planNote('E'); save(); } finally { vivoNow = null; hush(); }
  });
}
const corteList = () => panel('panel letter story', closeB + `<h2>✂️ Cómo se acorta al hablar</h2><div class="small">Los libros enseñan la forma completa; en la calle oirás casi siempre la corta. Con desconocidos, en el trabajo y al escribir, usa tú la completa.</div><div class="scr txt">${corteNow().map(g => `<div class="lt"><b>${esc(g.k)}</b> = ${esc(g.full)}<div class="exe">${esc(g.es)}</div>${g.l.map(x => `<div class="cnote">${esc(vivoTxt(x.it))} ${spkBtn(vivoVoz(x.it))}<br>${esc(x.es)}</div>`).join('')}</div>`).join('')}</div>`).then(() => hush());

// ---------- 5. Menú ----------
async function vivoMenu() {
  for (let L = S.level, i = 0;;) {
    const l = vivoOf(L), more = S.level > 1, c = await choose([`🏙️ Escenas de ${LEVELS[L]} (${l.filter(vivoOk).length}/${l.length})<small>Bares, andenes, mercados… a velocidad natural y con ruido</small>`, '✂️ Formas cortas<small>va be’, ’sto, c’ho, ’ndiamo… ocho frases al oído</small>', '📘 Lista de formas cortas', `🔈 Ruido: ${RUMORE[S.opts.ruido ?? 1]}`, ...(more ? ['Cambiar de nivel'] : []), 'Volver'], { cls: 'menu wide', start: i });
    if (c >= 0) i = c;
    if (c === 0) { for (let j = Math.max(0, l.findIndex(t => !vivoOk(t)));;) { j = await choose([...l.map(t => `${vivoMark(t)} ${esc(t.es)}<small>${LUOGO[t.place][1]}</small>`), 'Volver'], { cls: 'menu wide', start: j }); if (!l[j]) break; await doVivo(l[j]); } }
    else if (c === 1) await corteSet(); else if (c === 2) await corteList(); else if (c === 3) { S.opts.ruido = ((S.opts.ruido ?? 1) + 1) % 3; save(); }
    else if (more && c === 4) { const ls = LEVELS.slice(1, S.level + 1), k = await choose(ls, { cls: 'menu', start: L - 1 }); if (k >= 0) { L = k + 1; i = 0; } } else return;
  }
}
