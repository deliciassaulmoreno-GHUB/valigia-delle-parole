'use strict';
// ============================================================
//  CAPÍTULOS de «Un anno in Italia»: palabras, lectura larga, preguntas, conversación, huecos, decisión y relato propio.
//  S.anno = { c: { capítulo: { i: paso por el que va, ok, n, m: modo de conversar, fin: veces terminado } }, s: { decisión: 'a' | 'b' } }
//  Se puede dejar a medias: se guarda después de cada paso.
// ============================================================
for (const C of ANNO) for (const s of C.steps) if (s.k === 'D') s.l.forEach((t, i) => { if (t.task) { t.id = `a_${C.id}_${i}`; FR[t.id] = { id: t.id, lvl: C.lvl, sit: `${C.title} · ${t.who}`, it: t.ans, es: t.task, alt: t.alt }; } });
// {o/a}: el texto concuerda con quien viaja, según el aspecto elegido
const gen = s => s.replace(/\{([^/{}]*)\/([^/{}]*)\}/g, (_, m, f) => (S.look === 'playerf' || (LOOKS[S.look] || {}).f ? f : m));
const capSt = C => S.anno.c[C.id] || (S.anno.c[C.id] = { i: 0, ok: 0, n: 0 }), capFin = C => !!(S.anno.c[C.id] || {}).fin;
// Uno tras otro; con nivel B2 se puede empezar directamente por marzo
const capOpen = k => k === 0 || capFin(ANNO[k]) || capFin(ANNO[k - 1]) || (ANNO[k].lvl > ANNO[k - 1].lvl && S.level >= ANNO[k].lvl);
const capNext = () => ANNO.findIndex((C, k) => !capFin(C) && capOpen(k) && (S.level < 4 || C.lvl === 4 || capSt(C).i > 0)), capDone = () => ANNO.filter(capFin).length;
const capLines = L => L.filter(t => !t.se || (S.anno.s[t.se[0]] || 'a') === t.se[1]);
const capHead = (C, k) => `<div class="prog">${esc(C.title)} · ${C.mese}<div class="pbar"><i style="width:${k / C.steps.length * 100}%"></i></div></div>`;

async function capPagina(C, L, k, last) {
  let es = false, stop = false; const T = capLines(L), body = () => T.map(t => `<div class="lt">${t.who === 'Diario' ? '' : `<span class="lwho">${esc(t.who)}</span> `}<span class="lit">${esc(gen(t.it))}</span> ${spkBtn(gen(t.it), t.who)}${es ? `<div class="exe">${esc(gen(t.es))}</div>` : ''}</div>`).join('');
  const r = await panel('panel letter', closeB + `${capHead(C, k)}<h2>📖 ${esc(C.title)}</h2><div class="scr txt">${body()}</div><div class="hbtn"><button class="btn2" data-b="play">🔊 Escuchar</button><button class="btn2" data-b="es">👁 Traducción</button><button class="btn" data-b="go">${last ? 'Cerrar' : 'Seguir ▸'}</button></div>`, (b, a) => {
    if (b === 'play') { stop = false; (async () => { for (const t of T) { if (stop) return; if (!await speak(gen(t.it), { who: t.who }) && !TTS.best) return; await sleep(250); } })(); return; }
    if (b === 'es') { es = !es; const e = a.el.querySelector('.scr'), y = e.scrollTop / Math.max(1, e.scrollHeight); a.set('.scr', body()); e.scrollTop = y * e.scrollHeight; return; } return true;
  }, { open: a => a.focus('go') }); stop = true; hush(); return r !== 'x';
}
async function capParole(C, L) {
  const W = L.map(w => VOCAB.find(e => e.it === w)).filter(e => e && !S.known[e.id]); if (!W.length) return true;
  for (const [i, e] of W.entries()) { await teachCard(e, `Para este capítulo · ${i + 1} de ${W.length}`); learn(e.id); } save(); await round(shuffle(W).map(e => makeQ(e, 'es')), { title: 'Antes de leer' }); return true;
}
async function capPreguntas(C, L, k, prompt) {
  const st = capSt(C); for (const [i, q] of L.entries()) { const r = await askQ({ prompt: `${prompt} · ${i + 1} de ${L.length}`, big: esc(gen(q.q)), opts: q.o.map(o => esc(gen(o))), explain: esc(q.why), after: q.q.includes('___') ? gen(q.q).replace('___', q.o[0]) : '' }, { full: true, quit: true, header: capHead(C, k) }); if (r.flee) return false; st.n++; if (r.ok) st.ok++; S.stats[r.ok ? 'ok' : 'ko']++; } return true;
}
async function capDialogo(C, L, k) {
  const st = capSt(C), i = await choose(MODI, { prompt: ['Ahora te toca hablar. ¿Cómo quieres contestar?'], cls: 'wide', start: st.m || 0 }); if (i < 0) return false; st.m = i;
  for (const t of L) {
    await say([[t.who, gen(t.it), gen(t.es)]]); if (!t.task) continue; const f = FR[t.id], r = await askFrase(f, MODO[i], { prompt: 'Te toca responder', header: capHead(C, k) }); if (r.flee) return false;
    st.n++; if (r.ok) st.ok++; recFr(f, r.ok, r.soft);      // todas estas frases entran en el repaso de «Frases para hablar»
  } planNote('P'); return true;
}
async function capitolo(C) {
  const st = capSt(C); if (st.i >= C.steps.length) Object.assign(st, { i: 0, ok: 0, n: 0 });
  if (!st.i) await info('card', `<div class="ctitle">Un anno in Italia · ${ANNO.indexOf(C) + 1} de ${ANNO.length}</div><div class="big">${esc(C.title)}</div><div class="mean">${C.mese[0].toUpperCase() + C.mese.slice(1)}</div><div class="exe">${esc(C.es)}</div>${C.lvl > S.level ? `<div class="note">Es de nivel ${LEVELS[C.lvl]}: tómatelo con calma y usa la traducción.</div>` : ''}`);
  while (st.i < C.steps.length) {
    const k = st.i, s = C.steps[k]; let go = true;
    if (s.k === 'V') go = await capParole(C, s.l);
    else if (s.k === 'T') { go = await capPagina(C, s.l, k); if (go) planNote('L'); }
    else if (s.k === '?') go = await capPreguntas(C, s.l, k, '¿Lo has entendido?');
    else if (s.k === '!') go = await capPreguntas(C, s.l, k, 'Completa');
    else if (s.k === 'D') go = await capDialogo(C, s.l, k);
    else if (s.k === 'C') { const i = await choose(s.o.map(esc), { prompt: [`<b>Decide tú</b><br>${esc(s.q)}`], cls: 'wide' }); go = i >= 0; if (go) { S.anno.s[s.key] = 'ab'[i]; sfx('learn'); } }
    else if (s.k === 'R') { const i = await choose(['🗣 Contar lo mío', '⏭ Ahora no'], { prompt: [`<b>${esc(s.title)}</b><br>Te toca contar algo tuyo, hablando o por escrito.`], cls: 'wide' }); if (i === 0) await racconta(s); }
    if (!go) { save(); toast('📖 Capítulo guardado: seguirás por aquí.'); return false; } st.i = k + 1; save();
  }
  const first = !st.fin; st.fin = (st.fin || 0) + 1; if (first) gain(60); save(); sfx('stamp'); const nx = ANNO[ANNO.indexOf(C) + 1];
  await info('card', `<div class="ctitle">${esc(C.title)}</div><div class="big">${st.ok === st.n ? '🌟' : '👏'} ${st.ok}/${st.n}</div><div class="mean">Capítulo terminado.</div><div class="small">Las frases que has dicho volverán en «Frases para hablar».</div>${nx ? `<div class="note">Sigue en ${nx.mese}: <b>${esc(nx.title)}</b></div>` : `<div class="note">${first ? 'Has pasado un año entero en Italia. Si repites el año y decides otra cosa, cambian escenas y el final.' : 'Fine.'}</div>`}`);
  return true;
}
async function capRileggi(C) { const L = C.steps.filter(s => s.k === 'T'); for (const [i, s] of L.entries()) if (!await capPagina(C, s.l, C.steps.indexOf(s) + 1, i === L.length - 1)) return; planNote('L'); save(); }
async function annoMenu() {
  for (;;) {
    const nx = capNext(), i = await choose(ANNO.map((C, k) => { const o = capOpen(k), st = S.anno.c[C.id] || {}; return `${capFin(C) ? '✅' : o ? st.i ? '▶' : '📖' : '🔒'} ${k + 1}. ${esc(C.title)}<small>${LEVELS[C.lvl]} · ${C.mese}${o && st.i && st.i < C.steps.length ? ' · a medias' : ''}</small>`; }), { cls: 'menu wide', start: Math.max(0, nx) }); if (i < 0) return;
    const C = ANNO[i]; if (!capOpen(i)) { toast(`🔒 Antes termina «${esc(ANNO[i - 1].title)}».`); continue; } const st = capSt(C);
    if (capFin(C) && st.i >= C.steps.length) { const k = await choose(['📖 Releer o escuchar', '🔁 Hacerlo otra vez <small>puedes decidir otra cosa</small>'], { prompt: [`<b>${esc(C.title)}</b>`], cls: 'wide' }); if (k < 0) continue; if (!k) { await capRileggi(C); continue; } }
    await capitolo(C);
  }
}
