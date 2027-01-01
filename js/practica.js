'use strict';
// ============================================================
//  APRENDER Y PRACTICAR: fichas, preguntas, respuestas escritas, repasos, juegos, textos y pruebas de nivel
// ============================================================
const ALL = [...VOCAB, ...GRAMMAR], isWord = e => e.cat === 'word';
const maxStars = 5, stars = m => '★'.repeat(m) + '☆'.repeat(maxStars - m);
function learn(id) { if (S.known[id]) return false; S.known[id] = { m: 0, ok: 0, ko: 0, due: 0 }; planNote('N'); gain(2); logDay()[4]++; return true; }
// Repetir algo antes de que le toque es práctica: cuenta como acierto, pero no sube de estrella
function record(e, ok, soft, st = S.known) {
  const k = st[e.id] || (st[e.id] = { m: 0, ok: 0, ko: 0 }), m0 = k.m, ready = !k.due || Date.now() >= k.due - 6e4;
  logAnswer(ok, ready, k); if (ready && st === S.known) { planNote('R'); if (e.cat) pracNote(isWord(e) ? 'V' : 'G', ok, e.lvl); }
  if (ok) gain(ready ? 5 : 1); if (ok && !ready) { k.ok++; S.stats.ok++; return; }
  if (ok) { k.ok++; k.m = Math.min(5, k.m + 1); S.stats.ok++; } else { k.ko++; if (!soft) k.m = Math.max(0, k.m - 1); S.stats.ko++; }
  k.due = ok ? planNext(k, m0) : planFail(k, m0, soft, ready); if (k.m === 5 && !k.top && st === S.known) { k.top = 1; toast(`★ ¡Dominada: <b>${esc(e.it || e.title)}</b>!`); }
}
const weakFirst = l => shuffle(l).sort((a, b) => mastery(a.id) - mastery(b.id));

// ---------- fichas ----------
const gtab = e => e.tab ? `<table class="rt">${e.tab.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>` : '';
const badge = e => (e.falso ? '<span class="tag warn">⚠ falso amigo</span>' : '') + (e.doble ? '<span class="tag dbl">consonante doble</span>' : '') + (e.g ? `<span class="tag">${e.g === 'm' ? 'masculino' : 'femenino'}</span>` : '');
const dbl = e => e.doble ? esc(e.it).replace(/([bcdfglmnprstvz])\1/gi, '<u>$&</u>') : esc(e.it);          // se subraya la doble
const cardHTML = e => isWord(e) ? `<div class="big">${dbl(e)} ${spkBtn(e.it)}</div><div class="mean">${esc(e.es)}</div>${e.pl && e.pl !== e.it ? `<div class="plu">plural: <b>${esc(e.pl)}</b> ${spkBtn(e.pl)}</div>` : ''}<div class="tags">${badge(e)}</div><div class="exj">${esc(e.ex)} ${spkBtn(e.ex)}</div><div class="exe">${esc(e.exEs)}</div>${e.note ? `<div class="note">💡 ${esc(e.note)}</div>` : ''}`
  : `<div class="big gt">${e.title}</div><div class="gx">${e.es}</div>${gtab(e)}<div class="exj">${esc(e.ex)} ${spkBtn(e.ex)}</div><div class="exe">${esc(e.exEs)}</div>`;
async function teachCard(e, head = 'Palabra nueva') { sfx('learn'); if (S.opts.voice && isWord(e)) speak(e.it); await info('card', `<div class="ctitle">${isWord(e) ? head : 'Gramática'}</div>${cardHTML(e)}`); }
// Tanda: cuatro palabras y, si toca, una ficha de gramática; después se comprueban
async function teach(list) {
  const w = list.filter(isWord), tema = (w[0] || list[0]).tema, had = knownList(e => isWord(e) && e.tema === tema).length, g = list.filter(e => !isWord(e) && e.tema === tema), dose = w.filter(e => e.tema === tema).slice(0, 4); if (g.length && (had >= 4 || !dose.length)) dose.push(g[0]);
  for (let i = 0; i < dose.length; i++) { await teachCard(dose[i], `Palabra nueva · ${i + 1} de ${dose.length}`); learn(dose[i].id); } save();
  const qs = [...shuffle(dose).map(e => makeQ(e, isWord(e) ? 'es' : null)), ...shuffle(dose).map(e => makeQ(e, isWord(e) ? (e.g && Math.random() < .5 ? 'art' : 'it') : null))]; await round(qs, { title: 'A ver qué recuerdas' }); await say(['📖 Guardado en el diccionario. Volverá a salir justo cuando empieces a olvidarlo.']);
}

// ---------- preguntas ----------
const GLOSS = new Map(), glosses = s => { let g = GLOSS.get(s); if (!g) GLOSS.set(s, g = glossList(s)); return g; }, glossList = s => s.replace(/\([^)]*\)/g, '').toLowerCase().split(/[;,/]/).map(x => x.trim().replace(/^(el|la|los|las|un|una) /, '')).filter(Boolean);
const bare = it => it.replace(/^(il|lo|la|i|gli|le) |^l[’']/i, ''), artOf = it => (it.match(/^(il|lo|la|i|gli|le)(?= )|^l[’']/i) || [''])[0].replace("'", '’'), clash = (a, b) => { const x = glosses(a.es); return glosses(b.es).some(g => x.includes(g)); };
const lev = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; };
// Tres opciones falsas creíbles: misma clase de palabra, mejor del mismo tema, y sin significados compartidos
function wrongs(e, by, n = 3) {
  const P = VOCAB.filter(x => x.id !== e.id && !!x.g === !!e.g && x.lvl <= Math.max(e.lvl, S.level) && x.it !== e.it && x.es !== e.es && !clash(x, e)), r = by === 'ear' ? shuffle(P).sort((a, b) => lev(bare(a.it), bare(e.it)) - lev(bare(b.it), bare(e.it))).slice(0, 6) : shuffle(P).sort((a, b) => (b.tema === e.tema) - (a.tema === e.tema)).slice(0, 9), out = [];
  for (const x of shuffle(r)) if (!out.some(y => clash(x, y))) { out.push(x); if (out.length === n) break; } return out;
}
function wrongPlurals(e) {
  const b = bare(e.pl), s = bare(e.it), forms = [...new Set([b, s, s.replace(/.$/, 'i'), s.replace(/.$/, 'e')])], out = []; for (const a of ['i ', 'gli ', 'le ']) for (const f of forms) { const x = a + f; if (x !== e.pl && !out.includes(x)) out.push(x); }
  return shuffle(out).sort((x, y) => (bare(y) === b) - (bare(x) === b)).filter((x, i) => i < 2 || i > 1).slice(0, 5).sort(() => Math.random() - .5).slice(0, 3);
}
const wordRe = w => new RegExp(`(^|[^\\p{L}])(${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![\\p{L}])`, 'iu'), gapOf = e => { const w = bare(e.it); return wordRe(w).test(e.ex) ? e.ex.replace(wordRe(w), '$1<b class="gap">_____</b>') : null; };
const whyWord = e => `<b>${esc(e.it)}</b> = ${esc(e.es)}${e.note ? `. <span class="small">${esc(e.note)}</span>` : ''}`;
// kind: es (it→es), it (es→it), hear (oír→es), ear (oír→escritura), art, plu, gap; si no se dice, según lo que se domina
function makeQ(e, kind) {
  if (!isWord(e)) { const [s, ok, ...bad] = pick(e.qs); return { entry: e, prompt: `Completa · ${e.title}`, big: esc(s).replace('___', '<b class="gap">_____</b>'), opts: [ok, ...bad].map(esc), explain: e.es, after: s.replace('___', ok).replace(/’ /g, '’') }; }
  const m = mastery(e.id); if (!kind) { const K = ['es', 'it']; if (canHear()) K.push('hear'); if (e.g && artOf(e.it)) K.push('art'); if (m >= 1 && gapOf(e)) K.push('gap'); if (e.g && m >= 1 && e.pl && bare(e.pl) && e.pl !== e.it) K.push('plu'); if (m >= 2 && canHear()) K.push('ear'); if (m >= 2) K.shift(); kind = pick(K); }
  if (kind === 'art' && /^(i|gli|le)$/.test(artOf(e.it))) kind = 'es';
  const base = { entry: e, explain: whyWord(e), after: e.it }, W = wrongs(e, kind);
  if (kind === 'art') { const b = bare(e.it), a = artOf(e.it); return { ...base, prompt: '¿Qué artículo lleva?', big: `<b class="gap">__</b> ${esc(b)}`, sub: esc(e.es), opts: [a, ...['il', 'lo', 'la', 'l’'].filter(x => x !== a)], explain: whyWord(e) + (a === 'lo' ? '. «Lo» va ante s + consonante, z, gn, ps, y.' : a === 'l’' ? '. Ante vocal, «l’».' : '') }; }
  if (kind === 'plu') return { ...base, prompt: 'Elige el plural', big: esc(e.it), sub: esc(e.es), speak: e.it, opts: [e.pl, ...wrongPlurals(e)].map(esc), explain: `<b>${esc(e.it)}</b> → <b>${esc(e.pl)}</b>${e.note ? `. <span class="small">${esc(e.note)}</span>` : ''}`, after: e.pl };
  if (kind === 'gap') return { ...base, prompt: 'Completa la frase', big: gapOf(e), sub: esc(e.exEs), opts: [bare(e.it), ...W.map(x => bare(x.it))].map(esc), after: e.ex, src: [e, ...W] };
  if (kind === 'it') return { ...base, prompt: '¿Cómo se dice en italiano?', big: esc(e.es), opts: [e, ...W].map(x => esc(x.it)), src: [e, ...W] };
  if (kind === 'hear') return { ...base, prompt: 'Escucha. ¿Qué significa?', auto: 1, speak: e.it, opts: [e, ...W].map(x => esc(x.es)), src: [e, ...W] };
  if (kind === 'ear') return { ...base, prompt: 'Escucha. ¿Qué has oído?', auto: 1, speak: e.it, opts: [e, ...W].map(x => esc(x.it)), src: [e, ...W] };
  if (kind === 'w') return { ...base, write: 1 };
  return { ...base, prompt: '¿Qué significa?', big: esc(e.it), speak: e.it, opts: [e, ...W].map(x => esc(x.es)), src: [e, ...W] };
}
async function askAny(q, o = {}) { if (q.frase) return askFrQ(q, o); if (q.write) return askWrite(q, o); if (q.words) return askTiles(q, o); return askQ(q, o); }

// ---------- respuestas escritas ----------
const plain = s => s.toLowerCase().replace(/[’`´]/g, "'").replace(/\s+/g, ' ').replace(/[.!?¡¿,]/g, '').trim(), flat = s => plain(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\ba'(?= |$)/g, 'a').replace(/'/g, ' ').replace(/\s+/g, ' ').trim();
const canWrite = e => isWord(e) && !/[(]/.test(e.it);
// → { ok, near, retry, msg }. Sin acentos vale, avisando; un artículo o una doble mal son «casi»
function judge(e, text) {
  const t = plain(text), it = plain(e.it), f = flat(text).replace(/ $/, ''), fi = flat(e.it), fb = flat(bare(e.it)); if (!t) return { empty: 1 };
  if (t === it) return { ok: 1 }; if (f === fi) return { ok: 1, msg: `Bien, pero ojo al escribirlo: <b>${esc(e.it)}</b>.` };
  if (artOf(e.it) && f === fb) return { ok: 1, msg: `Bien. Apréndelo con su artículo: <b>${esc(e.it)}</b>.` };
  const other = VOCAB.find(x => x.id !== e.id && [flat(x.it), flat(bare(x.it))].includes(f)); if (other && clash(other, e)) return { retry: 1, msg: `«${esc(other.it)}» también vale, pero busco otra palabra.` };
  const art = f.match(/^(il|lo|la|l|i|gli|le|un|uno|una) (.+)$/); if (art && artOf(e.it) && art[2] === fb) return { near: 1, msg: `La palabra está bien; el artículo es <b>${esc(artOf(e.it))}</b>.` };
  if (other) return { msg: `«${esc(other.it)}» es «${esc(other.es)}».` };
  const sq = s => s.replace(/(.)\1/g, '$1'); if (sq(f) === sq(fi) || sq(f) === sq(fb)) return { near: 1, msg: 'Cuidado con la consonante doble.' }; if (fb.length > 3 && Math.min(lev(f, fi), lev(f, fb)) === 1) return { near: 1, msg: 'Solo falla una letra.' }; return {};
}
function askWrite(q, o = {}) {
  return new Promise(res => {
    const e = G.word = q.entry, el = $('#quiz'); el.className = 'box wr'; const c = bare(e.it), hint = `${artOf(e.it) ? 'con su artículo · ' : ''}empieza por «${esc(c[0])}» · ${c.length} letras`;
    el.innerHTML = exitBtn(o) + (o.header || '') + `<div class="qp">Escríbelo en italiano</div><div class="qbig">${esc(e.es)}</div><div class="qsub">${hint}</div><form class="wf"><input type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" lang="it" enterkeyhint="done" aria-label="Tu respuesta" placeholder="…"><button class="btn" type="submit">✓</button></form><div class="wmsg"></div><div class="acc">${[...'àèéìòù’'].map(x => `<button type="button" class="wk">${x}</button>`).join('')}<button type="button" class="wk skip">No me sale</button></div>`;
    const inp = el.querySelector('input'), msg = el.querySelector('.wmsg'); let end = false, tries = 0;
    const finish = async (r, soft) => { end = true; popModal(m); inp.blur(); inp.disabled = true; settleSoon(); sfx(r.ok ? 'ok' : 'ko'); if (S.opts.voice) speak(e.it); await feedback(el, !!r.ok, { ans: e.it, explain: r.msg || whyWord(e), after: e.it }, -1, r.near ? `<b>¡Casi!</b> Era <b class="k">${esc(e.it)}</b>. ` : 0); el.classList.add('hidden'); res({ ok: !!r.ok, soft }); };
    el.querySelector('form').onsubmit = ev => { ev.preventDefault(); if (end) return; const r = judge(e, inp.value); if (r.empty) return; if (r.retry && tries++ < 3) { msg.innerHTML = r.msg; inp.select(); return; } finish(r, true); };
    el.onclick = ev => { if (ev.target.closest('.spk')) return; if (end) return press('a'); if (ev.target.closest('.qx')) { end = true; popModal(m); inp.blur(); settleSoon(); el.classList.add('hidden'); return res({ flee: true }); } const k = ev.target.closest('.wk'); if (!k) return; if (k.classList.contains('skip')) return finish({}, true); inp.setRangeText(k.textContent, inp.selectionStart, inp.selectionEnd, 'end'); inp.focus(); };
    const m = { key(k) { if (end) return; if (k === 'a') inp.focus(); else if (k === 'b') finish({}, true); } }; pushModal(m); el.classList.remove('hidden'); if (!TOUCH) setTimeout(() => { if (!end) inp.focus(); }, 60);
  });
}

// ---------- rondas ----------
async function round(qs, { title = 'Práctica', rec = true } = {}) {
  qs = qs.filter(Boolean); if (!qs.length) { toast('Aún no hay nada que practicar aquí: habla antes con la gente.'); return 0; } let ok = 0; const miss = [];
  for (let i = 0; i < qs.length; i++) {
    const q = qs[i], r = await askAny(q, { full: true, quit: true, header: `<div class="prog">${title} · ${i + 1} de ${qs.length}<div class="pbar"><i style="width:${i / qs.length * 100}%"></i></div></div>` }); if (r.flee) break;
    if (r.ok) ok++; if (q.entry && rec) record(q.entry, r.ok, r.soft); else if (!q.frase) S.stats[r.ok ? 'ok' : 'ko']++;
    if (!r.ok && !q.again) { miss.push(q); if (q.entry && qs.length < 24) qs.push({ ...(q.write ? q : makeQ(q.entry)), again: 1 }); }                       // lo fallado vuelve al final, una vez
  }
  save(); const n = qs.filter(q => !q.again).length, L = [...new Set(miss.map(q => q.entry || q.frase).filter(Boolean))];
  await info('card', `<div class="ctitle">${title}</div><div class="big">${miss.length ? (miss.length <= n / 3 ? '👏' : '💪') : '🌟'} ${n - miss.length}/${n}</div><div class="mean">${miss.length ? 'a la primera' : 'Tutto giusto! ¡Todo bien!'}</div>${L.length ? `<div class="miss">${L.map(e => `<div><b>${esc(e.it || e.title)}</b><small>${esc(e.es.replace(/<[^>]+>/g, '').slice(0, 60))}</small></div>`).join('')}</div>` : ''}`); return ok;
}
// En A1 escribir es un extra que se elige aparte; desde A2 entra en el repaso lo que ya va por ★★★
const reviewQ = e => S.level >= 2 && S.opts.write !== false && canWrite(e) && mastery(e.id) >= 3 && Math.random() < .4 ? makeQ(e, 'w') : makeQ(e);
async function review() { const L = dueBatch(12, 7); if (!L.length) { const n = knownList().sort((a, b) => S.known[a.id].due - S.known[b.id].due)[0]; return say([n ? `No te toca repasar nada ahora. La próxima: ${nextText(S.known[n.id]).toLowerCase()}. ¡Aprende algo nuevo!` : 'Todavía no has aprendido ninguna palabra. ¡Habla con Giulia!']); } return round(L.map(reviewQ), { title: 'Repaso' }); }

// ---------- juegos ----------
const poolWords = f => { const k = knownList(e => isWord(e) && f(e)); return k.length >= 6 ? k : VOCAB.filter(e => e.lvl === 1 && f(e)); }, lvlOK = e => e.lvl <= S.level;
const gramQs = (ids, n) => shuffle(GRAMMAR.filter(g => ids.includes(g.id) && (lvlOK(g) || S.known[g.id])).flatMap(g => g.qs.map(q => [g, q]))).slice(0, n).map(([g, [s, ok, ...bad]]) => ({ prompt: g.title, big: esc(s).replace('___', '<b class="gap">_____</b>'), opts: [ok, ...bad].map(esc), explain: g.es, after: s.replace('___', ok).replace(/’ /g, '’') }));
const PP = ['io', 'tu', 'lui', 'lei', 'noi', 'loro'], AI = [0, 1, 2, 2, 3, 5];
function formasQ() { const f = pick(FORMAS.filter(lvlOK)), i = rnd(6), all = FORMAS.filter(x => x.inf === f.inf && x !== f).map(x => x.p[i]), v = VERBS.find(x => x.inf === f.inf), bad = shuffle([...new Set([...f.p, ...all, ...(v ? [v.p[i]] : [])])].filter(x => x !== f.p[i])).slice(0, 3); return { prompt: `${f.t} de <b>${f.inf}</b> (${f.es})`, big: `${PERS[i]} <b class="gap">_____</b>`, opts: [f.p[i], ...bad], explain: f.p.join(' · '), after: `${PERS[i].split(' /')[0]} ${f.p[i]}` }; }
function conjQ() {
  if (S.level >= 3 && Math.random() < .6) return formasQ();
  const past = S.level >= 2 && Math.random() < .5, v = pick(VERBS.filter(x => x.lvl <= S.level && !(past && ['potere', 'dovere', 'volere', 'sapere'].includes(x.inf))));
  if (!past) { const i = rnd(6), bad = shuffle([...new Set(v.p)].filter(x => x !== v.p[i])).slice(0, 3); return { prompt: `Presente de <b>${v.inf}</b> (${v.es})`, big: `${PERS[i]} <b class="gap">_____</b>`, opts: [v.p[i], ...bad], explain: v.p.join(' · '), after: `${PERS[i].split(' /')[0]} ${v.p[i]}` }; }
  const i = rnd(6), E = v.aux === 'essere', end = E ? ['o/a', 'o/a', 'o', 'a', 'i', 'i'][i] : 'o', st = v.part.slice(0, -1), f = (A, e) => `${A[AI[i]]} ${st}${e}`, A = E ? ESSERE : AVERE, B = E ? AVERE : ESSERE, ok = f(A, end), w = E ? [f(B, 'o'), f(A, i === 3 ? 'o' : i > 3 ? 'o' : i === 2 ? 'a' : 'i'), `${ESSERE[AI[(i + 2) % 6]]} ${st}${end}`] : [f(B, 'o'), `${AVERE[AI[(i + 2) % 6]]} ${st}o`, `${AVERE[AI[i]]} ${v.inf}`];
  return { prompt: `Passato prossimo de <b>${v.inf}</b> (${v.es})`, big: `${PP[i]} <b class="gap">_____</b>`, opts: [ok, ...new Set(w.filter(x => x !== ok))], explain: E ? `Con <b>essere</b> el participio concuerda: ${st}o, ${st}a, ${st}i, ${st}e.` : `Con <b>avere</b> el participio no cambia: ${v.part}.`, after: `${PP[i]} ${ok.replace('o/a', 'o')}` };
}
function tilesQ(e) { const w = e.ex.split(' '); return { prompt: 'Ordena la frase', big: esc(e.exEs), words: w, ans: e.ex, after: e.ex, explain: '', entry: null }; }
const DRILLS = {
  articoli: { btn: '🎯 Jugar: artículos y plurales', title: 'Artículos y plurales', make: n => shuffle(poolWords(e => e.g && artOf(e.it) && e.pl && e.pl !== e.it && bare(e.pl))).slice(0, n).map((e, i) => { const q = makeQ(e, i & 1 ? 'plu' : 'art'); return { ...q, entry: S.known[e.id] ? e : null }; }) },
  doppie: { btn: '🎯 Jugar: consonantes dobles', title: 'Consonantes dobles', make: n => shuffle(DOPPIE).slice(0, n).map(([a, ea, b, eb]) => { const f = Math.random() < .5, [x, ex, y, ey] = f ? [a, ea, b, eb] : [b, eb, a, ea], why = `<b>${x}</b> = ${ex} · <b>${y}</b> = ${ey}. La doble se pronuncia más larga.`; return canHear() ? { prompt: 'Escucha bien. ¿Cuál es?', auto: 1, speak: x, opts: [`${x} <small>${ex}</small>`, `${y} <small>${ey}</small>`], explain: why, after: x } : { prompt: '¿Cómo se escribe?', big: esc(ex), opts: [x, y], explain: why, after: x }; }) },
  falsi: { btn: '🎯 Jugar: falsos amigos', title: 'Falsos amigos', make: n => shuffle(FALSI.filter(lvlOK)).slice(0, n).map(f => ({ prompt: `¿Qué significa <b>${esc(f.w)}</b> aquí?`, big: esc(f.s), speak: f.s, opts: f.o.map(esc), explain: `<b>${esc(f.w)}</b> = ${esc(f.o[0])}, no «${esc(f.o[1])}».`, after: f.s })) },
  prep: { btn: '🎯 Jugar: preposiciones', title: 'Preposiciones', make: n => gramQs(['g_prep', 'g_prep_art', 'g_ci', 'g_ce'], n) },
  modi: { btn: '🎯 Jugar: los modos del verbo', title: 'Congiuntivo e compagnia', make: n => S.level >= 3 ? Array.from({ length: n }, formasQ) : Array.from({ length: n }, conjQ) },
  sfumature: { title: 'Matices', make: n => shuffle(SFUMATURE.filter(lvlOK)).sort((a, b) => b.lvl - a.lvl).slice(0, n * 2).sort(() => Math.random() - .5).slice(0, n).map(sfumQ) },
  verbi: { title: 'Conjugar verbos', make: n => Array.from({ length: n }, conjQ) },
  ordina: { title: 'Ordenar frases', make: n => { const f = e => { const k = e.ex.split(' ').length; return k >= 4 && k <= 8 && !/[.!?] \S/.test(e.ex); }; return shuffle(poolWords(f)).slice(0, n).map(tilesQ); } },
  scrivi: { title: 'Escribir', make: n => weakFirst(knownList(canWrite)).slice(0, n * 2).sort(() => Math.random() - .5).slice(0, n).map(e => makeQ(e, 'w')) },
};
const today = () => { const d = new Date(Date.now() - 4 * 36e5); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }, yesterday = () => { const d = new Date(Date.now() - 28 * 36e5); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const streak = () => S.day.d === today() || S.day.d === yesterday() ? S.day.n || 0 : 0;
async function daily() {
  if (knownList().length < 4) return say(['La práctica del día se prepara con lo que ya conoces. Aprende primero unas palabras con Giulia.']);
  const L = dueBatch(6, 4), more = weakFirst(knownList(e => !L.includes(e))).slice(0, 6 - L.length); await round([...shuffle([...L, ...more]).map(reviewQ), ...DRILLS.articoli.make(1), ...DRILLS.falsi.make(1), ...DRILLS.verbi.make(1), ...DRILLS.ordina.make(1), ...frDue().slice(0, 3).map(frQ)], { title: 'Práctica del día' });
  if (S.day.d !== today()) { S.day = { d: today(), n: streak() + 1 }; save(); sfx('stamp'); toast(`🔥 ${S.day.n} ${S.day.n === 1 ? 'día' : 'días'} seguidos practicando`, 3500); }
}
async function practiceMenu() {
  for (;;) {
    const n = stuckList().length, d = dueList().length, O = [[`🔁 Repasar <small>${d ? `te tocan ${d}` : 'nada pendiente'}</small>`, review], [`🔥 Práctica del día <small>${S.day.d === today() ? 'hecha hoy ✓' : `racha: ${streak()}`}</small>`, daily], [`📖 Un anno in Italia <small>${capDone()} de ${ANNO.length} capítulos</small>`, annoMenu], ['🗣 Hablar y conversar <small>frases, diálogos, relatos y dictado</small>', fluidezMenu], ['📝 Textos cortos <small>mensajes, correos, reseñas… con corrección</small>', testoMenu], ['✍️ Escribir palabras <small>con teclado, sin opciones</small>', () => round(DRILLS.scrivi.make(8), { title: 'Escribir' })], ['🎧 Escuchar <small>en la calle, en clase y dictado</small>', ascoltoMenu], ['📗 Historias cortas <small>con palabras que ya conoces; tócalas para ver qué significan</small>', storyMenu], ['🪧 Cosas reales <small>carteles, tickets, avisos, formularios…</small>', carteMenu], ['📚 Lecturas y escuchas <small>por niveles, con preguntas</small>', () => textos()], ['🔍 Matices', () => round(DRILLS.sfumature.make(8), DRILLS.sfumature)], ['🧩 Ordenar frases', () => round(DRILLS.ordina.make(6), { title: 'Ordenar frases' })], ['🏃 Conjugar verbos', () => round(DRILLS.verbi.make(8), { title: 'Conjugar verbos' })], ['🎯 Artículos y plurales', () => round(DRILLS.articoli.make(8), DRILLS.articoli)], ['👯 Consonantes dobles', () => round(DRILLS.doppie.make(8), DRILLS.doppie)], ['⚠️ Falsos amigos', () => round(DRILLS.falsi.make(8), DRILLS.falsi)], ['📍 Preposiciones', () => round(DRILLS.prep.make(8), DRILLS.prep)]];
    if (n) O.splice(2, 0, [`🧗 Se me resisten <small>${n}</small>`, stuckMenu]);
    const i = await choose(O.map(o => o[0]), { cls: 'menu grid' }); if (i < 0) return; await O[i][1]();
  }
}
// Las que se olvidan una y otra vez: se vuelven a ver con calma, junto a la que se confunde
async function stuckMenu() { const L = stuckList().slice(0, 4); for (const e of L) await teachCard(e, 'Se te resiste: mírala otra vez'); await round([...L.map(e => makeQ(e)), ...shuffle(L).map(e => canWrite(e) ? makeQ(e, S.level >= 2 ? 'w' : 'it') : makeQ(e))], { title: 'Se me resisten' }); }

// ---------- lecturas y escuchas ----------
const textOpen = t => !t.card || hasSticker(t.card);
const textOk = t => (S.reads[t.id] || 0) >= t.qs.length, textNuovi = (l, k) => TEXTOS.filter(t => t.lvl === l && !(t.id in S.reads) && (!k || t.k === k) && textOpen(t));
// Por niveles, lecturas y escuchas aparte; con k, solo esa clase. Las postales van con su pegatina, sea cual sea el nivel
async function textos(k) {
  for (let L = Math.max(1, S.level), at = 0;;) {
    const of = q => TEXTOS.filter(t => t.lvl === L && t.k === q && !t.card), card = TEXTOS.filter(t => t.card), done = A => `${A.filter(textOk).length} de ${A.length}`, O = [];
    for (const [q, n] of [['L', '📖 Lecturas'], ['E', '🎧 Escuchas']]) if (!k || k === q) O.push([`${n} de ${LEVELS[L]} <small>${done(of(q))}</small>`, () => textList(of(q))]);
    if (k !== 'E') O.push([`📮 Postales de la maleta <small>${done(card)}</small>`, () => textList(card)], ['📗 Historias cortas <small>toca las palabras para ver qué significan</small>', storyMenu], ['🪧 Cosas reales <small>carteles, tickets, avisos, formularios…</small>', carteMenu]);
    if (S.level > 1) O.push(['🎚️ Cambiar de nivel', async () => { const c = await choose(LEVELS.slice(1, S.level + 1), { cls: 'menu', start: L - 1 }); if (c >= 0) L = c + 1; }]);
    const i = await choose([...O.map(o => o[0]), 'Volver'], { cls: 'menu wide', start: at }); if (!O[i]) return; at = i; await O[i][1]();
  }
}
async function textList(T) {
  for (let i = Math.max(0, T.findIndex(t => !textOk(t) && textOpen(t)));;) {
    i = await choose([...T.map(t => textOpen(t) ? `${textOk(t) ? '✅' : t.id in S.reads ? '📝' : '▫️'} ${esc(t.title)}${t.lunga ? '<small>larga</small>' : ''}${t.card ? `<small>${LEVELS[t.lvl]}</small>` : ''}` : `✉️ Postal borrada<small>Consigue la pegatina de ${ZONAS[t.card].name}</small>`), 'Volver'], { cls: 'menu wide', start: i });
    if (!T[i]) return; if (!textOpen(T[i])) toast('✉️ La tinta está borrada todavía.'); else await leerTexto(T[i]);
  }
}
// De vez en cuando, quien te enseña palabras tiene además algo para leer o escuchar
async function offerText(who) {
  const n = k => textNuovi(S.level, k), e = n('E'), l = n('L'), t = canHear() && e.length && e.length >= l.length ? e[0] : l[0] || e[0]; if (!t) return;
  if (await choose(['¡Vamos!', 'Ahora no'], { prompt: { who, txt: `${t.k === 'L' ? '📖 Tengo aquí un texto que te vendrá bien' : '🎧 Tengo una conversación que te vendrá bien'}: «${esc(t.title)}». ¿Te animas?` } }) === 0) await leerTexto(t);
}
async function leerTexto(t) {
  const hearing = t.k === 'E' && canHear(); let stop = false;
  const body = (es) => t.l.map(([w, it, tr]) => `<div class="lt">${w ? `<span class="lwho">${esc(w)}</span> ` : ''}<span class="lit">${esc(it)}</span> ${spkBtn(it, esMujer(w) ? '' : w)}${es ? `<div class="exe">${esc(tr)}</div>` : ''}</div>`).join('');
  const play = async () => { stop = false; const cast = t.k === 'E' ? repartir(t.l.map(([who]) => ({ who }))) : {}; for (const [w, it] of t.l) { if (stop) break; if (!await speak(it, cast[w]) && !TTS.best) break; await sleep(250); } };
  await panel('panel letter', closeB + `<h2>${t.k === 'E' ? '🎧' : t.card ? '📮' : '📖'} ${t.title}</h2><div class="scr txt">${hearing ? '<p class="mean">Escucha sin leer. Puedes repetirlo cuantas veces quieras.</p>' : body(false)}</div><div class="hbtn"><button class="btn2" data-b="play">🔊 Escuchar</button>${hearing ? '<button class="btn2" data-b="show">📄 Ver el texto</button>' : ''}<button class="btn2" data-b="es">👁 Traducción</button><button class="btn" data-b="go">Preguntas ▸</button></div>`, (b, a) => { if (b === 'play') { play(); return; } if (b === 'show') return a.set('.scr', body(false)); if (b === 'es') return a.set('.scr', body(true)); return true; }, { open: a => a.focus('go') }).then(b => { stop = true; hush(); if (b === 'x') t.cancel = 1; else t.cancel = 0; });
  if (t.cancel) return; let ok = 0; for (const [i, q] of t.qs.entries()) { const r = await askQ({ prompt: `${t.title} · ${i + 1} de ${t.qs.length}`, big: esc(q.q), opts: q.o.map(esc), explain: esc(q.why) }, { full: true }); if (r.ok) ok++; }
  if (!(t.id in S.reads)) t.qs.forEach((_, i) => pracNote(t.k === 'E' ? 'E' : 'L', i < ok, t.lvl)); gain(10 * Math.max(0, ok - (S.reads[t.id] || 0))); S.reads[t.id] = Math.max(S.reads[t.id] || 0, ok); planNote(t.k === 'E' ? 'E' : 'L'); save(); toast(`📚 ${ok} de ${t.qs.length} respuestas correctas`);
}

// ---------- prueba de nivel ----------
// Doce preguntas por escalón y diez aciertos para pasar; se para al tercer fallo. Es prudente: ante la duda, el nivel de abajo.
async function placement() {
  let pass = 0, total = 0;
  for (const L of [1, 2, 3, 4, 5]) {
    const Q = shuffle(TEST[L]).slice(0, 12); let ko = 0; for (let i = 0; i < 12 && ko < 3; i++) { const [p, ...o] = Q[i], r = await askQ({ prompt: `Prueba de nivel · pregunta ${++total}`, big: p, opts: o }, { full: true, quiet: true, dontKnow: true }); if (!r.ok) ko++; }
    if (ko >= 3) break; pass = L;
  }
  const lv = Math.min(TOP, pass + 1), T = pass === 0 ? ['A1', 'Empiezas desde el principio, con calma y con todo traducido.'] : [LEVELS[lv], `Lo de ${pass === 1 ? 'A1' : `A1 a ${LEVELS[pass]}`} se da por sabido y te lo iremos preguntando poco a poco para asegurarnos.${lv >= 3 ? ' En Florencia y en Venecia está lo de tu nivel: los trenes ya están abiertos.' : ''}`];
  await info('card', `<div class="ctitle">Resultado de la prueba</div><div class="big">${T[0]}</div><div class="mean">${T[1]}</div><div class="note">Es solo un punto de partida: se puede cambiar en «Mi nivel».</div>`); let l = lv;
  if (lv > 1 && await choose([`Empezar en ${LEVELS[lv]} (recomendado)`, 'Prefiero empezar en A1'], { prompt: ['¿Dónde quieres empezar?'], cancel: false, cls: 'wide' }) === 1) l = 1; setLevel(l); return l;
}
// Al subir, lo de los niveles anteriores queda como ★★★ y sus repasos se reparten: dos semanas por cada nivel
function setLevel(l) { S.level = l; if (l >= 2) for (const e of ALL.filter(x => x.lvl < l && !S.known[x.id])) S.known[e.id] = { m: 3, ok: 0, ko: 0, due: dueIn(1 + rnd(14 * (l - 1))) }; save(); }
const levelProg = l => { const L = ALL.filter(e => e.lvl === l); return { n: L.length, k: L.filter(e => S.known[e.id]).length, s: L.filter(e => mastery(e.id) >= 3).length }; }, examReady = () => { const p = levelProg(S.level); return p.s >= p.n * .6 && S.adhesivos.length >= STICK_FOR[S.level]; };
const STICK_FOR = [0, 1, 3, 4, 6, 8, 9];                 // pegatinas para presentarse a cada examen
// Por partes, como los de verdad: 80 % en total y al menos 60 % en cada una
const TACCUINO = [null, ['Oggi ho imparato a dire «buongiorno» senza paura. È un inizio.', 'Hoy he aprendido a decir «buenos días» sin miedo. Es un principio.'], ['Ieri mi sono persa a Trastevere e ho chiesto la strada. Mi hanno capita!', 'Ayer me perdí en Trastevere y pregunté el camino. ¡Me entendieron!'], ['Se avessi aspettato di parlare bene, non avrei mai parlato con nessuno.', 'Si hubiera esperado a hablar bien, no habría hablado nunca con nadie.'], ['Più ascolto, più mi accorgo che le parole hanno una faccia, una voce, una strada.', 'Cuanto más escucho, más me doy cuenta de que las palabras tienen una cara, una voz, una calle.'], ['Ormai sogno in due lingue, e in entrambe mi manca qualcosa dell’altra.', 'Ya sueño en dos lenguas, y en las dos echo de menos algo de la otra.'], ['A chi troverà questa valigia: non riempirla di cose, riempila di conversazioni.', 'A quien encuentre esta maleta: no la llenes de cosas, llénala de conversaciones.']];
async function levelExam() {
  const l = S.level, L = shuffle(ALL.filter(e => e.lvl === l)), W = L.filter(isWord), t = pick(TEXTOS.filter(x => x.lvl === l && x.k === 'L' && textOpen(x)).concat(TEXTOS.filter(x => x.lvl === l && x.k === 'L').slice(0, 1))), hear = canHear();
  const A = [['Vocabulario', W.slice(0, 14).map(e => makeQ(e, pick(['es', 'it'])))], ['Gramática', L.filter(e => !isWord(e)).slice(0, 6).map(e => makeQ(e))], ['Frases y lectura', [...W.slice(14).filter(gapOf).slice(0, 4).map(e => makeQ(e, 'gap')), ...(t ? t.qs.slice(0, 3).map(q => ({ prompt: t.title, big: esc(q.q), sub: `<details class="ltx" open><summary>Texto</summary>${t.l.map(x => esc(x[1])).join('<br>')}</details>`, opts: q.o.map(esc) })) : [])]]]; if (hear) A.push(['Escucha', W.slice(-5).map((e, i) => makeQ(e, i % 2 ? 'ear' : 'hear'))]);
  const n = A.reduce((a, p) => a + p[1].length, 0), bad = [], res = []; let c = 0;
  await say([`Examen de nivel <b>${LEVELS[l]}</b>: ${n} preguntas sin ayudas, en ${A.length} partes. Se aprueba con el 80 % en total y al menos el 60 % en cada parte. Si no sale, no pierdes nada y puedes repetirlo.${hear ? '' : ' Sin voz italiana en este dispositivo, va sin la parte de escucha.'}`]);
  for (const [name, Q] of A) { let ok = 0; for (const q of Q) { const r = await askQ(q, { full: true, quiet: true, header: `<div class="prog">Examen ${LEVELS[l]} · ${name} · ${++c} de ${n}<div class="pbar"><i style="width:${(c - 1) / n * 100}%"></i></div></div>` }); if (r.ok) ok++; else if (q.entry) { bad.push(q.entry); record(q.entry, false); } } res.push([name, ok, Q.length]); }
  const tot = res.reduce((a, r) => a + r[1], 0), pass = tot >= n * .8 && res.every(r => r[1] >= r[2] * .6); sfx(pass ? 'stamp' : 'ko'); if (pass) { S.flags['exam' + l] = 1; gain(50); }
  await info('card', `<div class="ctitle">Examen ${LEVELS[l]}</div><div class="big">${tot}/${n}</div><div class="mean">${pass ? 'Promosso! ¡Aprobado!' : 'Todavía no: repasa esto y vuelve a intentarlo.'}</div><div class="miss">${res.map(r => `<div><b>${r[0]}</b><small>${r[1]} de ${r[2]} ${r[1] >= r[2] * .6 ? '✓' : '✗'}</small></div>`).join('')}${[...new Set(bad)].slice(0, 8).map(e => `<div><b>${esc(e.it || e.title)}</b></div>`).join('')}</div>`);
  if (pass) await info('card', `<div class="ctitle">Una página del cuaderno de Lucia · ${LEVELS[l]}</div><div class="exj">«${esc(TACCUINO[l][0])}» ${spkBtn(TACCUINO[l][0])}</div><div class="exe">${esc(TACCUINO[l][1])}</div>`);
  if (pass && l < TOP) { setLevel(l + 1); await say([`¡Pasas a <b>${LEVELS[l + 1]}</b>! La gente te enseñará cosas nuevas, y las traducciones ahora se piden pulsando.`]); } else if (pass) await say(['Has terminado todo el italiano que enseña esta versión, hasta C2. Complimenti! Los repasos siguen para que no se te olvide.']); save();
}
