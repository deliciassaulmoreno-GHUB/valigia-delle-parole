'use strict';
// ============================================================
//  SIMULACRO por nivel, al estilo de los exámenes de italiano: escucha, lectura y estructuras con tiempo y nota por partes,
//  más una prueba escrita y otra oral que valora quien se examina. Preguntas propias; no es un examen oficial ni lo sustituye.
//  Se puede dejar a medias: lo contestado se guarda en valigia-esame. No cambia el nivel de la partida.
// ============================================================
const SIM_KEY = 'valigia-esame', SIM_MIN = { E: 12, L: 15, G: 20 }, SIM_NOME = { E: '🎧 Ascolto', L: '📖 Lettura', G: '🧩 Strutture' }, SIM_PASS = .6;
const simLoad = () => { try { const s = JSON.parse(localStorage.getItem(SIM_KEY)); return isObj(s) && Array.isArray(s.q) && isNum(s.i) && isNum(s.L) && s.q.every(q => simQ(q)) ? s : null; } catch (e) { return null; } };
const simSave = s => { try { if (s) localStorage.setItem(SIM_KEY, JSON.stringify(s)); else localStorage.removeItem(SIM_KEY); } catch (e) { } };
// Cada pregunta se guarda como una referencia corta [parte, tipo, a, b]
function simQ([p, k, a, b]) { const T = k === 't' && TEXTOS.find(t => t.id === a); return k === 's' ? SITUAZIONI[a] : k === 'i' ? IDEE[a] : k === 'c' ? CONFRONTI[a] : k === 't' ? T && T.qs[b] : k === 'g' ? ENTRY[a] && ENTRY[a].qs[b] : k === 'w' ? ENTRY[a] : k === 'm' ? SFUMATURE[a] : null; }
function simBuild(L) {
  const at = (A, l = L) => shuffle(A.map((x, i) => i).filter(i => A[i].lvl === l)), q = [], tx = (k, n) => { let P = shuffle(TEXTOS.filter(t => t.k === k && t.lvl === L && textOpen(t))); if (P.length < n) P = P.concat(shuffle(TEXTOS.filter(t => t.k === k && t.lvl === L - 1 && textOpen(t)))); const g = P.filter(t => t.lunga)[0]; return (g ? [g, ...P.filter(t => !t.lunga)] : P).slice(0, n); }; // en C1 y C2, una de las dos es larga
  if (canHearAny()) { at(SITUAZIONI).slice(0, 4).forEach(i => q.push(['E', 's', i])); at(IDEE).slice(0, 2).forEach(i => q.push(['E', 'i', i])); at(CONFRONTI).slice(0, 1).forEach(i => q.push(['E', 'c', i])); for (const t of tx('E', 2)) t.qs.forEach((_, i) => q.push(['E', 't', t.id, i])); }
  for (const t of tx('L', 2)) t.qs.forEach((_, i) => q.push(['L', 't', t.id, i]));
  const G = shuffle(GRAMMAR.filter(g => g.lvl === L)).slice(0, 12); G.forEach(g => q.push(['G', 'g', g.id, rnd(g.qs.length)])); at(SFUMATURE).slice(0, 4).forEach(i => q.push(['G', 'm', i])); shuffle(VOCAB.filter(e => e.lvl === L && gapOf(e))).slice(0, 10).forEach(e => q.push(['G', 'w', e.id])); return q;
}
const canHearAny = () => { if (!TTS.best) loadVoices(); return !!TTS.best; };
async function simAsk(s) {
  const q = s.q[s.i], [p, k, a, b] = q, x = simQ(q), P = s.q.filter(y => y[0] === p), n = P.indexOf(q) + 1, left = () => Math.max(0, Math.ceil((s.left[p] - (Date.now() - s.t0)) / 6e4)), header = `<div class="prog">${SIM_NOME[p]} · ${n} de ${P.length} · quedan ${left()} min<div class="pbar"><i style="width:${n / P.length * 100}%"></i></div></div>`, o = { full: true, quiet: true, quit: true, header };
  if (k === 's') return askHeard(x, { once: 1, header }); if (k === 'i' || k === 'c') return askLong(x, { once: 1, header });
  if (k === 't') {
    const t = TEXTOS.find(y => y.id === a), first = b === 0 || s.i === s.from;
    if (first) { if (p === 'E') { let live = true; const r = await panel('panel letter', `${header}<h2>🎧 ${t.title}</h2><div class="scr txt"><p class="mean">Se oye una sola vez y luego hay ${t.qs.length} preguntas.</p></div><div class="hbtn"><button class="btn" data-b="go">Preguntas ▸</button></div>`, () => true, { back: 'nada', open: async a => { a.focus('go'); await sleep(250); for (const [w, it] of t.l) { if (!live || !await speak(it, { who: w })) return; await sleep(250); } } }); live = false; hush(); }
      else await panel('panel letter', `${header}<h2>📖 ${t.title}</h2><div class="scr txt">${t.l.map(([w, it]) => `<div class="lt"><span class="lwho">${esc(w)}</span> <span class="lit">${esc(it)}</span></div>`).join('')}</div><div class="hbtn"><button class="btn" data-b="go">Preguntas ▸</button></div>`, () => true, { back: 'nada', open: a => a.focus('go') }); }
    return askQ({ prompt: t.title, big: esc(x.q), sub: p === 'L' ? `<details class="ltx"><summary>Volver a leer el texto</summary>${t.l.map(l => esc(l[1])).join('<br>')}</details>` : '', opts: x.o.map(esc) }, o);
  }
  if (k === 'g') { const [st, ...op] = x; return askQ({ prompt: 'Completa la frase', big: esc(st).replace('___', '<b class="gap">_____</b>'), opts: op.map(esc) }, o); }
  if (k === 'm') return askQ({ ...sfumQ(x), prompt: 'Elige la palabra justa' }, o);
  const w = makeQ(x, 'gap'); return askQ({ prompt: 'Completa la frase', big: w.big, opts: w.opts }, o);
}
async function simulacro() {
  let s = simLoad();
  if (s) { const c = await choose([`▶ Seguir el de ${LEVELS[s.L]} <small>pregunta ${s.i + 1} de ${s.q.length}</small>`, '🆕 Empezar otro'], { cls: 'wide' }); if (c < 0) return; if (c === 1) s = null; }
  if (!s) {
    const c = await choose(LEVELS.slice(1).map((l, i) => `Simulacro ${l}${(S.sim[i + 1] || {}).b ? `<small>mejor nota: ${S.sim[i + 1].b} de 100</small>` : ''}`), { cls: 'wide', start: S.level - 1, prompt: ['Tres partes con tiempo, sin ayudas y con una sola escucha. Se aprueba con 60 en cada una. Las preguntas son propias: no es un examen oficial.'] }); if (c < 0) return;
    s = { L: c + 1, q: simBuild(c + 1), i: 0, r: [], left: Object.fromEntries(Object.entries(SIM_MIN).map(([k, m]) => [k, m * 6e4])) }; if (!s.q.some(q => q[0] === 'E')) await say(['Este dispositivo no tiene voz italiana: el simulacro irá sin la parte de escucha.']); simSave(s);
  }
  let part = null; s.t0 = Date.now(); s.from = s.i;
  while (s.i < s.q.length) {
    const p = s.q[s.i][0]; if (p !== part) { part = p; hush(); await say([`<b>${SIM_NOME[p]}</b><br>${s.q.filter(q => q[0] === p).length} preguntas · ${Math.ceil(s.left[p] / 6e4)} minutos.`]); s.t0 = Date.now(); }
    const r = await simAsk(s), used = Date.now() - s.t0; if (r.flee) { s.left[p] = Math.max(0, s.left[p] - used); delete s.t0; delete s.from; simSave(s); toast('💾 Simulacro guardado: puedes seguir otro día.', 4000); return; }
    s.r[s.i] = r.ok ? 1 : 0; s.i++; s.left[p] = Math.max(0, s.left[p] - used); s.t0 = Date.now();
    if (!s.left[p] && s.i < s.q.length && s.q[s.i][0] === p) { while (s.i < s.q.length && s.q[s.i][0] === p) s.r[s.i++] = 0; await say(['⏰ Se ha acabado el tiempo de esta parte. Lo que faltaba cuenta como fallo.']); }
    simSave({ ...s, t0: undefined, from: undefined });
  }
  const R = {}; s.q.forEach((q, i) => { const k = R[q[0]] || (R[q[0]] = [0, 0]); k[1]++; k[0] += s.r[i] || 0; }); const pct = Object.fromEntries(Object.entries(R).map(([k, [a, b]]) => [k, Math.round(a / b * 100)])), tot = Math.round(Object.values(pct).reduce((a, b) => a + b, 0) / Object.keys(pct).length), pass = Object.values(pct).every(v => v >= SIM_PASS * 100);
  const bad = s.q.filter((q, i) => !s.r[i]), k = S.sim[s.L] || (S.sim[s.L] = { n: 0, b: 0 }); k.n++; k.b = Math.max(k.b, tot); k.p = pct; s.q.forEach((q, i) => pracNote(q[0], s.r[i], s.L)); for (const q of bad) if (q[1] === 'g' || q[1] === 'w') { const w = S.known[q[2]]; if (w) w.due = Math.min(w.due || 0, Date.now()); } simSave(null); planNote('S'); save(); sfx(pass ? 'stamp' : 'ko');
  await info('card', `<div class="ctitle">Simulacro ${LEVELS[s.L]}</div><div class="big">${tot}/100</div><div class="mean">${pass ? 'Promosso! Aprobado en todas las partes.' : 'Para aprobar hace falta un 60 en cada parte.'}</div><div class="miss">${Object.entries(pct).map(([p, v]) => `<div><b>${SIM_NOME[p]}</b><small>${v} de 100 ${v >= 60 ? '✓' : ''}</small></div>`).join('')}</div><div class="small">Orientativo: los exámenes oficiales tienen textos más largos y un tribunal corrige lo escrito y lo oral.</div>`);
  if (bad.length && await choose(['📋 Ver los fallos', 'Seguir'], { cls: 'wide' }) === 0) await info('card', `<div class="ctitle">Fallos</div><div class="miss">${bad.map(q => { const x = simQ(q), [, t] = q; const [a, b] = t === 's' ? [x.es, x.o[0]] : t === 'g' ? [x[0], x[1]] : t === 'm' ? [x.s, x.o[0]] : t === 'w' ? [x.ex, x.it] : [x.q, x.o[0]]; return `<div><b>${esc(b)}</b><small>${esc(a)}</small></div>`; }).join('')}</div>`);
  const C = RACCONTI.filter(d => d.lvl === Math.max(3, s.L)); if (s.L >= 3 && await choose(['✍️ Hacer ahora la prueba escrita y la oral', 'Dejarlo aquí'], { cls: 'wide', prompt: ['Quedan las dos partes que ningún juego puede calificar: escribir y hablar. Se comparan con un modelo y te valoras tú.'] }) === 0) { const [a, b] = shuffle(C); await raccontaScritto(a, s.L < 4 ? 80 : s.L < 5 ? 120 : 150); await raccontaOrale(b); }
}
