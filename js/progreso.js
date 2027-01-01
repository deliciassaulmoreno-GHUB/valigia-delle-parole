'use strict';
// ============================================================
//  MI PROGRESO: experiencia y rangos, qué se recuerda de verdad y qué falta (nada estimado sin decirlo)
//  S.log = { día: [respuestas, aciertos, recuerdos a más de un día, recordados, novedades, conversaciones, frases en voz alta] }
//  S.prac = { V, G, L, E: últimas 20 respuestas (1 o 0) con contenido de tu nivel }
// ============================================================
const RANKS = ['Turista', 'Viajero', 'Peregrino', 'Explorador', 'Erudito', 'Maestro'], RANK_XP = [0, 150, 800, 2500, 6000, 12000];
const rank = () => { let r = 0; RANK_XP.forEach((x, i) => { if (S.xp >= x) r = i; }); return Math.max(S.rank || 0, r); };
function checkRank() { const r = rank(); if (r > (S.rank || 0)) { S.rank = r; sfx('stamp'); toast(`⭐ ¡Nuevo rango: <b>${RANKS[r]}</b>!`, 3500); } }
const gain = n => { S.xp += n; checkRank(); };

const LOG_MAX = 120, LOG0 = () => [0, 0, 0, 0, 0, 0, 0], keyOf = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
function logDay() {
  const l = S.log, d = today(); if (Array.isArray(l[d])) return l[d];
  l[d] = LOG0(); const ks = Object.keys(l); for (const k of ks.slice(0, Math.max(0, ks.length - LOG_MAX))) delete l[k]; return l[d];
}
// Solo mide la memoria lo que volvía a tocar tras un día o más; lo repetido en el momento, no
function logAnswer(ok, ready, k) { const l = logDay(); l[0]++; if (ok) l[1]++; if (ready && k.due && (k.iv || 0) >= 1 && !k.re) { l[2]++; if (ok) l[3]++; } }
const lastDays = n => Array.from({ length: n }, (_, i) => { const d = new Date(Date.now() - 4 * 36e5); d.setDate(d.getDate() - (n - 1 - i)); return { d, v: S.log[keyOf(d)] || LOG0() }; }), sumLog = (n, i) => lastDays(n).reduce((a, x) => a + x.v[i], 0);
function pracNote(k, ok, lvl) { if (lvl !== S.level) return; const p = S.prac[k] || (S.prac[k] = []); p.push(ok ? 1 : 0); if (p.length > 20) p.shift(); }

const MIN_N = 10, SKILLS = [['V', '📚', 'Vocabulario'], ['G', '🧩', 'Gramática'], ['L', '📖', 'Lectura'], ['E', '🎧', 'Escucha']], pct = (a, b) => b ? Math.round(a / b * 100) : 0;      // con menos de 10 respuestas no se da porcentaje
const skillScores = () => SKILLS.map(([k, icon, name]) => { const p = S.prac[k] || []; return { k, icon, name, n: p.length, pct: p.length >= MIN_N ? pct(p.reduce((a, b) => a + b, 0), p.length) : null }; });
const grade = p => p === null ? ['nd', 'sin medir'] : p >= 75 ? ['ok', 'bien'] : p >= 60 ? ['mid', 'en camino'] : ['low', 'floja'];
const SK_GO = { V: () => { const L = weakFirst(knownList(e => isWord(e) && e.lvl === S.level)).slice(0, 10); return L.length ? round(L.map(reviewQ), { title: 'Vocabulario' }) : impara(); }, G: () => { const L = weakFirst(knownList(e => !isWord(e) && e.lvl === S.level)).slice(0, 10); return L.length ? round(L.map(e => makeQ(e)), { title: 'Gramática' }) : impara(); }, L: () => textos('L'), E: () => ascoltoMenu() };
// Lo que más ayuda ahora, por orden
function nextSteps(sk) {
  const out = [], due = dueList().length, low = sk.filter(s => s.pct !== null && s.pct < 75).sort((a, b) => a.pct - b.pct)[0], nd = sk.find(s => s.pct === null && (s.k !== 'E' || canHear())); if (due >= 30) out.push([`🔁 Repasar (${due})`, review]);
  if (low) out.push([`🎯 Reforzar: ${low.name}`, SK_GO[low.k]]); if (nd) out.push([`📏 Medir: ${nd.name}`, SK_GO[nd.k]]); if (!sumLog(7, 5)) out.push(['💬 Conversar', conversaciones]);
  if (due && due < 30) out.push([`🔁 Repasar (${due})`, review]); if (!out.length) out.push(['🌅 Práctica del día', daily]); return out.slice(0, 2);
}
function progressHTML() {
  const T = LEVELS[S.level], pool = ALL.filter(e => e.lvl === S.level), row = (n, f) => { const l = pool.filter(f), seen = l.filter(e => S.known[e.id]).length, firm = l.filter(e => mastery(e.id) >= 3).length; return l.length ? `<div class="srow">${n} <b>${firm} firmes · ${seen} vistas · ${l.length}</b><div class="pbar two"><i class="seen" style="width:${pct(seen, l.length)}%"></i><i style="width:${pct(firm, l.length)}%"></i></div></div>` : ''; };
  const rn = sumLog(30, 2), rk = sumLog(30, 3), rp = pct(rk, rn), lasting = knownList(e => (S.known[e.id].iv || 0) >= 21).length;
  const mem = rn >= 20 ? `De lo que vuelve al cabo de uno o más días, recuerdas el <b class="bign">${rp}%</b> <span class="small">(${rk} de ${rn} en 30 días)</span><br>${rp >= 90 ? 'Muy sólido: puedes aprender cosas nuevas más deprisa.' : rp >= 78 ? 'Justo donde interesa: cuesta un poco, pero se queda.' : 'Es poco: durante unos días, repasa más y aprende menos cosas nuevas.'}` : `Aún no hay bastantes repasos espaciados para medirla (${rn} de 20). Cada palabra cuenta cuando vuelve al día siguiente o más tarde.`;
  const days = lastDays(14), top = Math.max(10, ...days.map(x => x.v[0])), act = days.filter(x => x.v[0] || x.v[5] || x.v[6]).length, bars = `<div class="pdays" role="img" aria-label="Respuestas por día en las últimas dos semanas">${days.map(x => `<div><small>${x.v[0] || ''}</small><i style="height:${Math.round(x.v[0] / top * 44)}px"></i><span>${'DLMXJVS'[x.d.getDay()]}</span></div>`).join('')}</div>`;
  const span = Math.min(14, lastDays(14).findIndex(x => x.v.some(Boolean)) < 0 ? 0 : 14 - lastDays(14).findIndex(x => x.v.some(Boolean))), nu = sumLog(14, 4), left = pool.filter(e => !S.known[e.id]).length, wk = span >= 7 && nu ? Math.ceil(left / (nu / span) / 7) : null;
  const pace = !left ? `Ya has visto todo lo de <b>${T}</b>: ahora toca afianzarlo.` : wk ? `A tu ritmo de ahora (${Math.round(nu / span * 10) / 10} novedades al día), habrás visto todo lo de <b>${T}</b> dentro de unas <b>${wk} ${wk === 1 ? 'semana' : 'semanas'}</b>. Verlo no es saberlo: lo firme llega con el repaso.` : 'En una semana de juego podré decirte a qué ritmo avanzas.', sim = S.sim[S.level], F = fluStats();
  return `<h3>🧠 Memoria</h3><div class="pcard">${mem}${lasting ? `<br><b>${lasting}</b> ${lasting === 1 ? 'entrada aguanta' : 'entradas aguantan'} ya tres semanas o más sin repasarse.` : ''}</div>
    <h3>🗂 Lo que enseña el juego de ${T}</h3><div class="pcard">${row('Palabras', isWord)}${row('Gramática', e => !isWord(e))}<div class="small">Firme: tres estrellas o más, recordado en días distintos.</div></div>
    <h3>📝 Como en el examen</h3><div class="pcard">${skillScores().map(s => { const g = grade(s.pct); return `<div class="srow">${s.icon} ${s.name} <b class="g${g[0]}">${s.pct === null ? `sin medir (${s.n} de ${MIN_N})` : `${s.pct}% · ${g[1]}`}</b><div class="pbar"><i class="g${g[0]}" style="width:${s.pct || 0}%"></i></div></div>`; }).join('')}<div class="small">Tus últimas respuestas con contenido de tu nivel. Es orientativo: no equivale a una nota oficial.</div></div>
    <div class="pcard">${sim && sim.n ? `<b>Simulacros de ${T}:</b> ${sim.n}, mejor nota ${sim.b} de 100.` : `Todavía no has hecho ningún simulacro de ${T}: es la medida más completa. Está en «Camino».`}</div>
    <h3>🗣 Usarlo tú</h3><div class="pcard"><div class="srow">Escenas a velocidad real <b>${VIVO.filter(vivoOk).length} de ${VIVO.length}</b></div><div class="srow">Cosas reales: carteles, avisos, papeles <b>${CARTE.filter(cartaOk).length} de ${CARTE.length}</b></div><div class="srow">Conversaciones con tus palabras <b>${Object.keys(S.charla).length} de ${COLLOQUI.length}</b></div><div class="srow">Conversaciones con modelo, sin opciones <b>${F.c} de ${DIALOGHI.length}</b></div><div class="srow">Frases en voz alta <b>${Object.values(S.hab).reduce((n, k) => n + k.n, 0)}</b></div><div class="srow">Relatos <b>${F.r} de ${RACCONTI.length}</b></div></div>
    <h3>📆 Constancia</h3><div class="pcard">${bars}<div class="small">Respuestas al día. Has jugado <b>${act} de los últimos 14 días</b>${Object.keys(S.log).length < 14 ? '; se cuentan desde que existe esta pantalla' : ''}.</div>${pace}</div>`;
}
async function progressScreen() {
  for (;;) { const st = nextSteps(skillScores()), b = await panel('panel', closeB + `<h2>📊 Mi progreso · ${LEVELS[S.level]}</h2><div class="scr fill prg">${progressHTML()}</div><div class="hbtn">${st.map((s, i) => `<button class="btn2" data-b="s${i}">${s[0]}</button>`).join('')}</div>`), s = /^s\d$/.test(b) && st[+b[1]]; if (!s) return; await s[1](); }
}
async function showPlayer() {
  const w = knownList(isWord).length, g = knownList(e => !isWord(e)).length, tot = S.stats.ok + S.stats.ko, r = rank(), nx = RANK_XP[r + 1];
  await panel('panel', closeB + `<h2>👤 ${esc(S.name)}</h2><div class="scr fill"><div class="pcard ficha"><div><b>Nivel de italiano:</b> ${LEVELS[S.level]} · <b>Exámenes:</b> ${[1, 2, 3, 4, 5, 6].filter(l => S.flags['exam' + l]).length} de ${TOP}</div><div><b>Rango de viajero:</b> ${RANKS[r]} (${S.xp} XP${nx ? `; ${RANKS[r + 1]} a los ${nx}` : ''})</div><div><b>Energía:</b> ${S.hp}/${maxHP()}</div><div><b>Palabras:</b> ${w}/${VOCAB.length} · <b>Gramática:</b> ${g}/${GRAMMAR.length}</div><div><b>Precisión:</b> ${pct(S.stats.ok, tot)}% (${S.stats.ok} aciertos de ${tot})</div><div><b>Combates ganados:</b> ${S.stats.battles}</div><div><b>Pegatinas:</b> ${S.adhesivos.length}/${ORDEN.length} · <b>Timbros:</b> ${Object.keys(S.timbri).length}/${Object.keys(TIMBRI).length}</div></div></div>`);
}
const openQuests = () => QUESTS.filter(q => isOpen(q.map) && questOn(q) && !questDone(q.id));
async function showMissions() {
  const done = QUESTS.filter(q => questDone(q.id)).length, P = Object.values(PASTI).flat(), had = Object.keys(S.pasti).length;
  const rows = [...openQuests().map(q => { const [n, z] = nameOfNPC(questStep(q).at); return `<div class="pcard">📜 <b>${esc(q.title)}</b> · ${ZONAS[q.map].name}<div class="small">${esc(q.es)}. Habla con <b>${esc(n.name)}</b> (${where(n, z)}).</div></div>`; }), ...QUESTS.filter(q => questDone(q.id)).map(q => `<div class="pcard">✅ <b>${esc(q.title)}</b> · ${ZONAS[q.map].name}</div>`)].join('');
  await panel('panel', closeB + `<h2>📜 Misiones</h2><div class="scr fill"><div class="small">${done} de ${QUESTS.length} cumplidas · 🥪 Comidas de viaje probadas: ${had} de ${P.length}</div>${rows}</div>`);
}
