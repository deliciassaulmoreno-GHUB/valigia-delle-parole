'use strict';
// ============================================================
//  FLUIDEZ: frases con repaso espaciado, conversaciones, dictado y relatos. Se contesta eligiendo, ordenando, escribiendo o hablando.
//  El juego no oye ni entiende lo que se dice: enseña un modelo y cada cual se valora. Ninguna grabación se guarda.
// ============================================================
const FR = {}; for (const f of FRASES) FR[f.id] = f;
for (const D of DIALOGHI) D.turns.forEach((t, i) => { const id = `d_${D.id}_${i}`; t.id = id; FR[id] = { id, lvl: D.lvl, sit: D.title, it: t.ans, es: t.task, alt: t.alt }; });
const frDue = () => Object.keys(S.fr).map(id => FR[id]).filter(f => f && (S.fr[f.id].due || 0) <= Date.now()), frM = id => (S.fr[id] ? S.fr[id].m : 0);
const frNew = () => shuffle(FRASES.filter(f => f.lvl <= S.level && !S.fr[f.id])).sort((a, b) => b.lvl - a.lvl);
const recFr = (f, ok, soft) => record(f, ok, soft, S.fr);

// ---------- 1. Comparar lo escrito con el modelo ----------
const toks = s => flat(s.replace(/[:;«»"“”()…–-]/g, ' ')).split(' ').filter(Boolean);
function common(a, b) {                                 // palabras del modelo que están, en orden (se perdona una letra en las largas)
  const eq = (x, y) => x === y || (y.length > 3 && lev(x, y) === 1), n = a.length, m = b.length, T = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i][j] = eq(a[i], b[j]) ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  const hit = new Set(); let i = 0, j = 0; while (i < n && j < m) { if (eq(a[i], b[j])) { hit.add(j); i++; j++; } else if (T[i + 1][j] >= T[i][j + 1]) i++; else j++; } return hit;
}
// → { ok, near, sim, model, html }: html es el modelo con lo que ha faltado subrayado
function judgeFrase(text, models) {
  const a = toks(text); if (!a.length) return { empty: 1 }; let best = null;
  for (const m of models) { const b = toks(m), hit = common(a, b), sim = 2 * hit.size / (a.length + b.length), same = a.join(' ') === b.join(' '); if (!best || same || sim > best.sim) best = { sim, same, model: m, b, hit }; if (same) break; }
  const words = best.model.split(' '), html = []; let k = 0;
  for (const w of words) { const n = toks(w).length; let miss = false; for (let i = 0; i < n; i++) if (!best.hit.has(k + i)) miss = true; k += n; html.push(miss ? `<u class="falta">${esc(w)}</u>` : esc(w)); }
  return { ok: best.same, near: !best.same && best.sim === 1, sim: best.sim, model: best.model, html: html.join(' ') };
}

// ---------- 2. Una frase, de cuatro maneras ----------
const frWrongs = f => { const P = shuffle(Object.values(FR).filter(x => x.lvl === f.lvl && x.it !== f.it && x.es !== f.es && !f.alt.includes(x.it))); return P.sort((a, b) => Math.abs(a.it.length - f.it.length) - Math.abs(b.it.length - f.it.length)).slice(0, 8).sort(() => Math.random() - .5).slice(0, 3); };
const frHead = (f, o) => (o.header || '') + `<div class="qp">${esc(o.prompt || f.sit)}</div><div class="hes fes">${esc(f.es)}</div>`;
async function askFrase(f, how, o = {}) {
  const n = f.it.split(' ').length; if (how === 'tiles' && (n < 3 || n > 10)) how = 'opt';
  if (how === 'opt') { const W = frWrongs(f); return askQ({ prompt: o.prompt || f.sit, big: esc(f.es), opts: [f.it, ...W.map(x => x.it)].map(esc), src: [f, ...W], explain: '', after: f.it }, { full: true, quit: true, header: o.header }); }
  if (how === 'tiles') return askTiles({ prompt: 'Ordena la frase', big: esc(f.es), words: f.it.split(' '), ans: f.it, after: f.it, explain: '' }, { full: true, quit: true, header: o.header });
  return how === 'say' ? sayFrase(f, o) : writeFrase(f, o);
}
// Escribir: si no coincide pero se parece, decide quien escribe (hay muchas formas buenas de decir lo mismo)
function writeFrase(f, o = {}) {
  const dict = o.dict; G.word = f; let shown = 0, r = null;
  return new Promise(res => {
    const el = $('#quiz'); el.className = 'box wr frase';
    el.innerHTML = exitBtn({ quit: 1 }) + (dict ? (o.header || '') + `<div class="qp">Escribe lo que oyes</div><div class="hbtn"><button type="button" class="btn2" data-s="1">🔊 Otra vez</button><button type="button" class="btn2" data-s=".6">🐢 Despacio</button></div>` : frHead(f, o)) + `<form class="wf"><input type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" lang="it" enterkeyhint="done" aria-label="Tu frase" placeholder="…"><button class="btn" type="submit">✓</button></form><div class="wmsg"></div><div class="acc">${[...'àèéìòù’'].map(x => `<button type="button" class="wk">${x}</button>`).join('')}<button type="button" class="wk skip" data-h="1">💡 Pista</button><button type="button" class="wk skip" data-k="1">No me sale</button></div>`;
    const inp = el.querySelector('input'), msg = el.querySelector('.wmsg'); let end = false;
    const finish = async give => {
      if (end) return; r = give ? { sim: 0, model: f.it, html: esc(f.it) } : judgeFrase(inp.value, dict ? [f.it] : [f.it, ...f.alt]); if (r.empty) return;
      end = true; popModal(m); inp.blur(); inp.disabled = true; settleSoon(); let ok = r.ok || r.near; sfx(ok ? 'ok' : 'ko'); if (S.opts.voice) speak(r.model);
      const head = r.ok ? '<b>Esatto! ✓</b> ' : r.near ? `<b>¡Bien!</b> Repasa cómo se escribe: <b class="k">${esc(r.model)}</b> ` : `<b>${r.sim >= .6 ? '¡Casi!' : 'Una forma de decirlo:'}</b> <span class="k">${r.html}</span> `;
      await feedback(el, ok, { ans: f.it, explain: dict && f.es ? `<div class="small">${esc(f.es)}</div>` : r.ok && r.model !== f.it ? `<div class="small">También: ${esc(f.it)}</div>` : '', after: r.model }, -1, head); el.classList.add('hidden');
      if (!ok && !give && !dict && r.sim >= .4) ok = await choose(['✓ Decía lo mismo con otras palabras', '✗ Me ha faltado algo'], { prompt: [`Tú: «${esc(inp.value)}»<br>Modelo: «${esc(r.model)}»`], cancel: false, cls: 'wide' }) === 0;
      res({ ok, soft: true, sim: r.sim, help: shown });
    };
    const hint = () => { const w = f.it.split(' '); shown = Math.min(w.length - 1, shown + 1); msg.textContent = '💡 ' + w.slice(0, shown).join(' ') + ' …'; };
    el.querySelector('form').onsubmit = e => { e.preventDefault(); finish(false); };
    el.onclick = e => { if (e.target.closest('.spk')) return; if (end) return press('a'); const s = e.target.closest('[data-s]'); if (s) return void speak(f.it, +s.dataset.s < 1 ? { rate: +s.dataset.s } : {}); if (e.target.closest('.qx')) { end = true; popModal(m); inp.blur(); settleSoon(); hush(); el.classList.add('hidden'); return res({ flee: true }); } const k = e.target.closest('.wk'); if (!k) return; if (k.dataset.h) return hint(); if (k.dataset.k) return finish(true); inp.setRangeText(k.textContent, inp.selectionStart, inp.selectionEnd, 'end'); inp.focus(); };
    const m = { key(k) { if (end) return; if (k === 'a') inp.focus(); else if (k === 'b') finish(true); } }; pushModal(m); el.classList.remove('hidden'); if (dict) speak(f.it); if (!TOUCH) setTimeout(() => { if (!end) inp.focus(); }, 60);
  });
}
// Panel de voz compartido por las frases y los relatos. body(state) pinta lo de arriba; model es lo que se escucha y se enseña al destapar
async function vocePanel({ head, model, ms, blur = '', note: nota }) {
  let state = 'idle', open = false, off = !HAB.mic(), note = off ? 'Aquí no se puede grabar: dilo en voz alta y luego mira el modelo.' : nota || 'Dilo en voz alta, sin leer. Puedes grabarte.';
  const btn = (b, t, c = '') => `<button class="btn2 ${c}" data-b="${b}">${t}</button>`;
  const view = () => `${head}<div class="hnote">${state === 'rec' ? '<span class="rdot"></span> Grabando… habla ahora' : note}</div>${open ? `<div class="modelo">${esc(model)}</div>` : ''}<div class="hbtn">${off ? '' : btn('rec', state === 'rec' ? '⏹ Parar' : '🎙 Grabarme', state === 'rec' ? 'recording' : '')}${HAB.url && state !== 'rec' ? btn('mine', '👂 Oírme') : ''}${state === 'rec' ? '' : open ? btn('hear', '🔊 Modelo') : btn('show', '👁 Ver el modelo')}</div>${open ? `<div class="hbtn rate"><span class="small">¿Lo has dicho bien? Compara el sentido, no cada palabra.</span>${btn('r0', '😕 No')}${btn('r1', '🙂 Casi')}${btn('r2', '😀 Sí')}</div>` : ''}<div class="priv">🔒 La grabación no sale de aquí y se borra al seguir.</div>`;
  const r = await panel('panel habla ' + blur, closeB + '<div class="hbody"></div>', async (b, a) => {
    const draw = () => { if (a.el.isConnected) a.set('.hbody', view()); };
    if (b === 'show') { if (HAB.rec) HAB.end(); open = true; draw(); a.focus('hear'); if (S.opts.voice) speak(model); return; }
    if (b === 'hear') { if (HAB.audio) HAB.audio.pause(); speak(model); return; }
    if (b === 'mine') { hush(); if (HAB.audio) HAB.audio.pause(); await HAB.play(); return; }
    if (b === 'rec') { if (state === 'rec') { HAB.end(); return; } state = 'rec'; draw(); a.focus('rec');
      try { await HAB.start(() => { state = 'idle'; G.music = null; note = HAB.url ? 'Escúchate y compara con el modelo.' : 'No se ha oído nada. Prueba otra vez.'; draw(); a.focus('mine'); }, ms); } catch (e) { HAB.stop(); state = 'idle'; off = true; note = micMsg(e); draw(); } return; }
    return true;
  }, { open: a => { a.set('.hbody', view()); a.focus(off ? 'show' : 'rec'); } });
  HAB.stop(); hush(); return r;
}
async function sayFrase(f, o = {}) {
  const r = await vocePanel({ head: frHead(f, o), model: f.it }); if (r === 'x') return { flee: true };
  const k = S.hab[f.it] || (S.hab[f.it] = { n: 0, b: 0 }); k.n++; logDay()[6]++; if (r === 'r2') k.b++; if (r !== 'r0') sfx('ok'); return { ok: r === 'r2', soft: r === 'r1' };
}

// ---------- 3. Frases con repaso espaciado ----------
// Se reconoce, se ordena y por fin se produce: escribiendo o, si se prefiere, hablando
const frHow = f => { const m = frM(f.id); return m < 1 ? 'opt' : m < 2 ? 'tiles' : S.opts.write === false || Math.random() < .5 ? 'say' : 'write'; };
const frQ = f => ({ frase: f, how: frHow(f) });
async function askFrQ(q, o) { const r = await askFrase(q.frase, q.how, { header: o.header }); if (!r.flee) recFr(q.frase, r.ok, r.soft); return r; }
async function frasi() {
  const due = shuffle(frDue()).sort((a, b) => frM(a.id) - frM(b.id)).slice(0, 8), nw = frNew().slice(0, due.length >= 6 ? 2 : 4);
  if (!due.length && !nw.length) return say(['No te toca repasar ninguna frase ahora y ya has visto todas las de tu nivel. Prueba una conversación o cuenta algo.']);
  for (const [i, f] of nw.entries()) { sfx('learn'); if (S.opts.voice) speak(f.it); await info('card', `<div class="ctitle">Frase nueva · ${i + 1} de ${nw.length} · ${esc(f.sit)}</div><div class="big fr">${esc(f.it)} ${spkBtn(f.it)}</div><div class="mean">${esc(f.es)}</div>${f.alt.length ? `<div class="note">También: ${f.alt.map(esc).join(' · ')}</div>` : ''}<div class="small">Dila en voz alta antes de seguir.</div>`); S.fr[f.id] = { m: 0, ok: 0, ko: 0, due: 0 }; }
  planNote('P'); save(); return round([...nw.map(f => ({ frase: f, how: 'opt' })), ...due.map(frQ), ...shuffle(nw).map(f => ({ frase: f, how: 'tiles', again: 1 }))], { title: 'Frases' });
}

// ---------- 4. Conversaciones ----------
const MODI = ['🔘 Eligiendo la respuesta', '✍️ Escribiéndola', '🎙 Diciéndola en voz alta'], MODO = ['opt', 'write', 'say'];
async function conversa(D) {
  const st = S.conv[D.id] || 0, i = await choose(MODI.map((t, k) => t + (st & 1 << k ? ' ✓' : '')), { prompt: [`<b>${esc(D.title)}</b><br>${esc(D.sit)}`], cls: 'wide', start: Math.min(2, Math.max(0, MODI.findIndex((_, k) => !(st & 1 << k)))) }); if (i < 0) return;
  let ok = 0, n = 0; const miss = [];
  for (const [k, t] of D.turns.entries()) {
    await say([[D.who, t.it, t.es]]); const f = FR[t.id], r = await askFrase(f, MODO[i], { prompt: 'Te toca responder', header: `<div class="prog">${esc(D.title)} · ${k + 1} de ${D.turns.length}<div class="pbar"><i style="width:${k / D.turns.length * 100}%"></i></div></div>` }); if (r.flee) { save(); return; }
    n++; S.stats[r.ok ? 'ok' : 'ko']++; if (r.ok) ok++; else { miss.push(f); } noteFallo(f.id, r.ok && !r.help);       // lo que no sale vuelve a los 1, 3 y 7 días
  }
  S.conv[D.id] = st | 1 << i; logDay()[5]++; planNote('P'); save(); sfx('stamp');
  await info('card', `<div class="ctitle">${esc(D.title)}</div><div class="big">${ok === n ? '🌟' : '👏'} ${ok}/${n}</div><div class="mean">${i < 2 ? 'Prueba ahora ' + (i ? 'a decirla en voz alta' : 'sin opciones') + ': es lo que más ayuda a soltarse.' : 'Conversación completa en voz alta.'}</div>${miss.length ? `<div class="miss">${miss.map(f => `<div><b>${esc(f.it)}</b><small>${esc(f.es)}</small></div>`).join('')}</div><div class="small">Estas frases volverán en unos días.</div>` : ''}`);
}
async function conversaciones() {
  for (;;) { const L = DIALOGHI.filter(d => d.lvl <= Math.max(3, S.level)).sort((a, b) => a.lvl - b.lvl), i = await choose(L.map(d => `${esc(d.title)} ${MODO.map((_, k) => (S.conv[d.id] || 0) & 1 << k ? '🔘✍️🎙'.match(/🔘|✍️|🎙/g)[k] : '').join('')}<small>${LEVELS[d.lvl]} · ${esc(d.who)}</small>`), { cls: 'menu wide' }); if (i < 0) return; await conversa(L[i]); }
}

// ---------- 5. Dictado ----------
async function dettato() {
  if (!TTS.best) loadVoices(); if (!TTS.best) return say(['El dictado necesita una voz italiana en este dispositivo. En Opciones → Voz se explica cómo añadirla.']);
  const P = [...FRASES, ...DIALOGHI.flatMap(d => d.turns.map(t => ({ it: t.it, es: t.es, alt: [], lvl: d.lvl })))].filter(f => f.lvl <= S.level && f.it.split(' ').length <= (S.level < 3 ? 7 : 12)), L = shuffle(P).sort((a, b) => b.lvl - a.lvl).slice(0, 30).sort(() => Math.random() - .5).slice(0, 5); let sum = 0, n = 0;
  for (const [i, f] of L.entries()) { const r = await writeFrase(f, { dict: 1, header: `<div class="prog">Dictado · ${i + 1} de ${L.length}</div>` }); if (r.flee) break; n++; sum += r.sim; S.stats[r.ok ? 'ok' : 'ko']++; }
  if (n) planNote('E'); save(); if (n) toast(`🎧 Has captado el ${Math.round(sum / n * 100)} % de las palabras`, 3500);
}

// ---------- 6. Relatos: hablar o escribir sin guion ----------
// No corrige: cuenta palabras, mira qué expresiones se han usado y avisa de palabras que son españolas
const ESPANOL = { y: 'e', pero: 'però / ma', muy: 'molto', 'también': 'anche', para: 'per', porque: 'perché', cuando: 'quando', el: 'il / lo', los: 'i / gli', las: 'le', hacer: 'fare', yo: 'io', con: 0, tengo: 'ho', estoy: 'sono / sto', fui: 'sono andato/a', 'está': 'è / sta', mucho: 'molto', entonces: 'allora', 'después': 'dopo / poi', siempre: 'sempre', nunca: 'mai', bueno: 'buono / allora', pues: 'dunque', donde: 'dove', 'había': 'c’era / aveva', nada: 'niente', algo: 'qualcosa', otro: 'un altro', trabajo: 'lavoro', casa: 0 };
function revisaTexto(t, R) {
  const w = (t.toLowerCase().match(/[\p{L}]+/gu) || []), fl = ' ' + toks(t).join(' ') + ' ';
  return { n: w.length, used: R.exp.map(e => [e, e.split('…').every(p => fl.includes(' ' + toks(p).join(' ') + ' '))]), esp: [...new Set(w.filter(x => ESPANOL[x]))] };
}
async function raccontaScritto(R, min) {
  const old = (S.rel[R.id] || {}).t || ''; let done = false, txt = old;
  const r = await panel('panel relato', closeB + `<h2>✍️ ${esc(R.title)}</h2><div class="scr"><div class="pts">${R.pts.map((p, i) => `${i + 1}. ${esc(p)}`).join('<br>')}</div><div class="small">Intenta usar: ${R.exp.map(esc).join(' · ')}</div><textarea lang="it" spellcheck="false" autocapitalize="sentences" aria-label="Tu texto" placeholder="Scrivi qui… (${min} palabras o más)">${esc(old)}</textarea><div class="rev"></div></div><div class="hbtn"><button class="btn" data-b="ver">Revisar ▸</button><button class="btn2" data-b="fin">Guardar y salir</button></div>`, (b, a) => {
    if (b === 'fin') return true; const v = revisaTexto(txt, R); if (v.n < 5) { toast('Escribe al menos una frase.'); return; } done = done || v.n >= min;
    a.set('.rev', `<p><b>${v.n}</b> palabras ${v.n >= min ? '✓' : `(objetivo: ${min})`}</p><p>${v.used.map(([e, u]) => `${u ? '✅' : '▫️'} ${esc(e)}`).join(' · ')}</p>${v.esp.length ? `<p>⚠️ Parecen españolas: ${v.esp.map(x => `<b>${esc(x)}</b> → ${esc(ESPANOL[x])}`).join(' · ')}</p>` : ''}<p class="small">El juego no corrige la gramática de tu texto. Compáralo con este ejemplo y cambia lo que quieras:</p><div class="modelo">${esc(R.ej)} ${spkBtn(R.ej)}</div>`); a.el.querySelector('.rev').scrollIntoView({ block: 'start' });
  }, { open: a => a.el.querySelector('textarea').addEventListener('input', e => { txt = e.target.value; }) });
  hush(); if (txt.trim()) { const k = S.rel[R.id] || (S.rel[R.id] = {}); k.t = txt.slice(0, 2000); if (done) { k.w = (k.w || 0) + 1; planNote('P'); } save(); if (done) { sfx('stamp'); toast('✍️ Texto guardado en este dispositivo'); } } return r;
}
async function racconta(R) {
  const min = R.lvl < 4 ? 40 : R.lvl < 5 ? 60 : 90, i = await choose(['🎙 Contarlo en voz alta <small>hasta un minuto y medio</small>', `✍️ Escribirlo <small>${min} palabras o más</small>`], { prompt: [`<b>${esc(R.title)}</b><br>${R.pts.map((p, k) => `${k + 1}. ${esc(p)}`).join('<br>')}`], cls: 'wide' }); if (i < 0) return;
  return i === 1 ? raccontaScritto(R, min) : raccontaOrale(R);
}
async function raccontaOrale(R) {
  const r = await vocePanel({ head: `<div class="qp">Habla sin parar, aunque te equivoques</div><h2>${esc(R.title)}</h2><div class="pts">${R.pts.map((p, k) => `${k + 1}. ${esc(p)}`).join('<br>')}</div><div class="small">Intenta usar: ${R.exp.map(esc).join(' · ')}</div>`, model: R.ej, ms: 9e4, blur: 'largo' });
  if (r === 'x') return; const k = S.rel[R.id] || (S.rel[R.id] = {}); k.v = (k.v || 0) + 1; planNote('P'); save(); sfx('stamp'); toast(r === 'r0' ? 'Repítelo mañana: la segunda vez sale mucho mejor.' : '🎙 Relato contado');
}
async function racconti() {
  for (;;) { const L = RACCONTI.filter(d => d.lvl <= Math.max(3, S.level)), i = await choose(L.map(d => { const k = S.rel[d.id] || {}; return `${esc(d.title)} ${k.v ? '🎙' : ''}${k.w ? '✍️' : ''}<small>${LEVELS[d.lvl]}</small>`; }), { cls: 'menu wide' }); if (i < 0) return; await racconta(L[i]); }
}

// ---------- 7. Menú ----------
const fluStats = () => ({ f: Object.values(S.fr).filter(k => k.m >= 3).length, c: DIALOGHI.filter(d => (S.conv[d.id] || 0) & 6).length, r: RACCONTI.filter(d => (S.rel[d.id] || {}).v || (S.rel[d.id] || {}).w).length });
async function fluidezMenu() {
  for (;;) {
    const d = frDue().length, x = fallosDue().length, O = [...(x ? [[`🔁 Lo que no te salió (${x}) <small>de tus conversaciones</small>`, falloSet]] : []), ['💬 Conversar con tus palabras <small>sin opciones, de A1 a C2</small>', charlaMenu], [`🔁 Frases para hablar <small>${d ? `te tocan ${d}` : frNew().length ? 'hay nuevas' : 'al día'}</small>`, frasi], ['🗨 Conversaciones con modelo <small>de B1 a C2, por pasos</small>', conversaciones], ['📝 Textos cortos <small>escribir y corregir, de A1 a C2</small>', testoMenu], ['🗣 Contar algo <small>hablar o escribir sin guion</small>', racconti], ['🎭 Diálogos por papeles', ruoli], ['⚡ Respuesta rápida <small>contra el reloj</small>', rispostaRapida], ['🎙 Repetir en voz alta', speakMenu]];
    const i = await choose(O.map(o => o[0]), { cls: S.level < 3 ? 'wide' : 'menu wide', prompt: S.level < 3 ? ['Las conversaciones con modelo y los relatos son de B1 en adelante. Puedes probarlos ya, sin prisa.'] : null }); if (i < 0) return; await O[i][1]();
  }
}
