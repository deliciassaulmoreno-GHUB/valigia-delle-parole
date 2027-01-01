'use strict';
// ============================================================
//  «HOY TE TOCA» (plan del día), DIÁLOGOS POR PAPELES y TIMBROS de cada zona
//  S.piano = { r: ritmo 0-2, f: 'AAAA-MM-DD' del examen o '' } · S.oggi = { d: día, c: { R, N, P, E, L, S } } lo hecho hoy, venga de donde venga
// ============================================================
const RITMI = [['🌱 Suave', 'unos 15 minutos', { R: 10, N: 4, P: 1, E: 1 }], ['🚶 Normal', 'unos 30 minutos', { R: 20, N: 8, P: 2, E: 1, L: 1 }], ['🏃 Intenso', 'una hora o más', { R: 40, N: 12, P: 3, E: 2, L: 1 }]];
const oggi = () => { if (S.oggi.d !== today()) S.oggi = { d: today(), c: {} }; return S.oggi; };
// R repasos · N palabras nuevas · P hablar o conversar · E escuchas · L lecturas · S simulacro
function planNote(k, n = 1) { const o = oggi(); o.c[k] = (o.c[k] || 0) + n; const G = planGoal(); if (!o.ok && S.piano.r !== undefined && Object.keys(G).every(x => (o.c[x] || 0) >= G[x])) { o.ok = 1; sfx('stamp'); toast('📅 ¡Plan de hoy cumplido!', 3500); } }
// Sin nada pendiente, el repaso no obliga
const planGoal = () => { const g = { ...RITMI[S.piano.r || 0][2] }, c = oggi().c; g.R = Math.min(g.R, (c.R || 0) + dueList().length); if (!ALL.some(e => e.lvl <= S.level && !S.known[e.id])) g.N = 0; for (const k in g) if (!g[k]) delete g[k]; return g; };
const giorni = f => { const [y, m, d] = f.split('-').map(Number), n = new Date(); return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / DAY); };
async function planSetup() {
  const i = await choose(RITMI.map(r => `${r[0]}<small>${r[1]} al día</small>`), { prompt: ['¿A qué ritmo quieres ir? Se puede cambiar cuando quieras.'], cls: 'wide', start: S.piano.r || 0 }); if (i < 0) return false; S.piano.r = i;
  let f = S.piano.f || ''; const r = await panel('panel', closeB + '<h2>📅 ¿Tienes fecha de examen?</h2><p class="mean">CILS, CELI, PLIDA… Consulta la convocatoria en su web: el juego solo cuenta los días.</p><div class="wf"><input type="date" aria-label="Fecha del examen"></div><div class="hbtn"><button class="btn" data-b="ok">Guardar</button><button class="btn2" data-b="no">Sin fecha</button></div>', () => true, { open: a => { const e = a.el.querySelector('input'); e.value = f; e.addEventListener('input', () => { f = e.value; }); } });
  if (r === 'ok') S.piano.f = /^\d{4}-\d\d-\d\d$/.test(f) ? f : ''; if (r === 'no') S.piano.f = ''; save(); return true;
}
async function impara() {                                // palabras nuevas sin salir del menú
  const L = ALL.filter(e => e.lvl <= S.level && !S.known[e.id]).sort((a, b) => b.lvl - a.lvl); if (!L.length) return say(['Ya has visto todas las palabras de tu nivel.']);
  const T = [...new Set(L.map(e => e.tema))], t = pick(T.filter(x => L.find(e => e.tema === x).lvl === L[0].lvl)); return teach(L.filter(e => e.tema === t));
}
async function pianoOggi() {
  if (S.piano.r === undefined && !await planSetup()) return;
  for (;;) {
    const c = oggi().c, G = planGoal(), rest = S.piano.f ? giorni(S.piano.f) : null, row = (k, t, f) => G[k] ? [`${(c[k] || 0) >= G[k] ? '✅' : '⬜'} ${t} <small>${Math.min(c[k] || 0, G[k])} de ${G[k]}</small>`, f] : null;
    const x = Math.min(5, fallosDue().length), O = [x ? [`🔁 Frases que no te salieron (${x}) <small>De tus conversaciones</small>`, falloSet] : null, row('R', 'Repasar palabras', review), row('N', 'Palabras nuevas', impara), row('P', 'Hablar y conversar', fluidezMenu), row('E', 'Escuchar', ascoltoMenu), row('L', 'Leer', () => textos('L')), ['⚙️ Cambiar ritmo o fecha', planSetup]].filter(Boolean);
    const i = await choose(O.map(o => o[0]), { cls: 'wide', prompt: [`<b>Hoy te toca</b> · ${RITMI[S.piano.r][0]}${rest === null ? '' : rest < 0 ? '<br>La fecha del examen ya pasó.' : rest === 0 ? '<br>¡El examen es hoy! In bocca al lupo!' : `<br>Faltan <b>${rest}</b> días para el examen.`}`] }); if (i < 0) return; await O[i][1]();
  }
}
async function ascoltoMenu() {
  const O = [[`🏙️ Escucha real <small>a velocidad natural y con ruido · ${VIVO.filter(vivoOk).length} de ${VIVO.length}</small>`, vivoMenu], [`🎧 Diálogos y mensajes <small>por niveles, con preguntas</small>`, () => textos('E')], ['💡 ¿Qué dirías? <small>las respuestas solo se oyen</small>', situazioni], ['🧠 Idea general <small>sin ver la pregunta</small>', () => ascoltaLungo(IDEE)], ['⚖️ Comparar dos opiniones', () => ascoltaLungo(CONFRONTI)], ['✍️ Dictado', dettato]];
  for (;;) { const i = await choose(O.map(o => o[0]), { cls: 'menu wide' }); if (i < 0) return; await O[i][1](); }
}

// ---------- diálogos por papeles ----------
async function ruoli() {
  const L = DIALOGHI.filter(d => d.lvl <= Math.max(3, S.level)), i = await choose(L.map(d => `${esc(d.title)}<small>${LEVELS[d.lvl]} · ${esc(d.who)} y tú</small>`), { cls: 'menu wide' }); if (i < 0) return; const D = L[i];
  const k = await choose([`🧍 Hacer de «Yo»`, `🎭 Hacer de ${esc(D.who)}`], { cls: 'wide', prompt: ['Lee tu papel en voz alta; la voz hace el otro.'] }); if (k < 0) return; let n = 0;
  const R = D.turns.flatMap((t, j) => [[D.who, t.it, t.es, 1], ['Yo', t.ans, '', 0]]);
  for (const [j, [w, it, es, npc]] of R.entries()) {
    const mine = !!npc === (k === 1), header = `<div class="prog">${esc(D.title)} · ${j + 1} de ${R.length}<div class="pbar"><i style="width:${j / R.length * 100}%"></i></div></div>`;
    if (!mine) { if (S.opts.voice) speak(it, { who: w }); await say([[w, it, es]]); continue; }
    const r = await vocePanel({ head: `${header}<div class="qp">Tu papel: ${esc(w)}</div><div class="hjp">${esc(it)}</div>`, model: it, note: 'Léelo como si lo dijeras tú.' }); if (r === 'x') return; n++;
  }
  logDay()[5]++; planNote('P'); save(); sfx('stamp'); toast(`🎭 Diálogo completo: ${n} intervenciones`);
}

// ---------- timbros de cada zona: se consiguen en un cartel, entendiendo lo que dice ----------
const TIMBRI = {
  colosseo: ['colosseo', 'Il Timbro del Gladiatore', 'Quando è stato aperto il Colosseo?', ['Nell’anno 80', 'Nel 315', 'Nel 1762', 'Nell’anno 800']],
  centro: ['trevi', 'Il Timbro della Moneta', 'Che cosa succede a chi lancia una moneta?', ['Torna a Roma', 'Trova l’amore', 'Diventa ricco', 'Perde la fortuna']],
  trastevere: ['mercato', 'Il Timbro del Mercato', 'Quando è chiuso il mercato?', ['La domenica', 'Il sabato', 'Tutti i giorni', 'Il lunedì']],
  duomo: ['duomo', 'Il Timbro della Cupola', 'Di che cosa è fatta la cupola?', ['Di mattoni', 'Di marmo', 'Di legno', 'Di ferro']],
  signoria: ['david', 'Il Timbro di David', 'Dov’è il David originale?', ['Alla Galleria dell’Accademia', 'In questa piazza', 'Agli Uffizi', 'A Palazzo Vecchio']],
  oltrarno: ['spirito', 'Il Timbro dell’Oltrarno', 'Com’è la facciata di Santo Spirito?', ['Liscia, perché non fu finita', 'Coperta di mosaici', 'Crollata nel 1902', 'Copiata dal Duomo']],
  rialto: ['rialto', 'Il Timbro del Ponte', 'Che cosa aveva di speciale questo ponte?', ['Fu a lungo l’unico sul Canal Grande', 'È il più nuovo', 'È di legno', 'Si apre per le barche']],
  sanmarco: ['campanile_v', 'Il Timbro del Leone', 'Che cosa successe nel 1902?', ['Il campanile crollò', 'Finirono il campanile', 'Il doge si dimise', 'Arrivò l’acqua alta']],
  burano: ['sanmartino', 'Il Timbro della Laguna', 'Che cosa c’è di strano nel campanile?', ['Pende', 'È colorato', 'È senza campane', 'È sott’acqua']],
};
const timbroAt = (id, sign) => TIMBRI[id] && TIMBRI[id][0] === sign && !S.timbri[id];
async function timbro(id) {
  const [, nome, q, o] = TIMBRI[id]; const r = await askQ({ prompt: '🔖 Para el timbro, ¿qué dice el cartel?', big: q, opts: o.map(esc), explain: '' }, { full: false }); S.stats[r.ok ? 'ok' : 'ko']++;
  if (!r.ok) return toast('Vuelve a leer el cartel e inténtalo otra vez.'); S.timbri[id] = today(); save(); sfx('stamp'); const n = Object.keys(S.timbri).filter(k => TIMBRI[k]).length, tot = Object.keys(TIMBRI).length;
  await info('card', `<div class="ctitle">Timbro ${n} de ${tot}</div><div class="timbro">${ZONAS[id].name}</div><div class="mean">${nome}</div>${n === tot ? '<div class="note">¡Los tienes todos! Desbloqueas el traje de gondolero: Opciones → Cambiar de personaje.</div>' : ''}`);
}
const timbriTutti = () => Object.keys(TIMBRI).every(k => S.timbri[k]);
const timbriPanel = () => panel('panel', closeB + `<h2>🔖 I timbri</h2><div class="scr fill"><div class="valigia">${ORDEN.map(id => `<div><div class="timbro ${S.timbri[id] ? '' : 'vuoto'}">${S.timbri[id] ? ZONAS[id].name : '?'}</div><small>${S.timbri[id] ? S.timbri[id] : ZONAS[id].name}</small></div>`).join('')}</div><div class="pcard">Cada zona tiene un timbro escondido en un cartel. Léelo y responde a lo que dice. Con los nueve, un traje nuevo. No hacen falta para avanzar.</div></div>`);
