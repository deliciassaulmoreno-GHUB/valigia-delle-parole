'use strict';
// ============================================================
//  CONVERSACIÓN DE RESPUESTA LIBRE y REPASO DE LO QUE NO SALIÓ
//  Se contesta escribiendo lo que se quiera, sin opciones. No hay ninguna inteligencia detrás ni sale nada del aparato:
//  cada turno busca unas ideas en la respuesta (chiacchiere.js) y avisa de unos cuantos errores típicos de quien habla español.
//  Por eso siempre se puede seguir aunque no lo entienda.
//  S.charla[id] = { n: veces, b: mejor nº de turnos con palabras propias, d: último día } · S.fallos[clave] = { i: días hasta la próxima, d: cuándo toca }
// ============================================================
// Forma con la que se compara: minúsculas, sin tildes, sin consonantes dobles y sin signos
const foldIT = s => s.toLowerCase().replace(/[’`´]/g, "'").replace(/[“”"]/g, '«').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/([b-df-hj-np-tv-z])\1/g, '$1');
const plainIT = t => foldIT(String(t)).replace(/[^a-z0-9'«]+/g, ' ').trim() + ' ';
// Patrón de los guiones: comienzos de palabra; «_» es el final de la palabra
const itRe = src => new RegExp(`(?<![a-z0-9])(?:${foldIT(src).replace(/_/g, '(?![a-z0-9])')})`);
const COLLOQUI = [];
{
  const two = s => { const [it, es] = s.split(' // '); return { it: it.trim(), es: (es || '').trim() }; }, n = {}, alts = []; let c, t, more = false;
  for (const l of (CHIACCHIERE_TEXT + CHIACCHIERE2_TEXT).split('\n')) {
    const k = l[0], r = l.slice(2); if (!k) continue;
    if (k === '#') { const [a, title, es, who, at, reg, sit] = l.slice(3).split(' // '), lvl = +a; COLLOQUI.push(c = { id: `P${lvl}_${n[lvl] = (n[lvl] || 0) + 1}`, lvl, title, es, who, at, lei: reg === 'lei', sit, turns: [], bye: null }); more = false; }
    else if (k === '+') more = true;
    else if (k === '>') { const base = more && (t.base || t); t = { ...two(r), goal: '', ideas: [], models: [], reacts: [], alt: [] }; if (base) { t.base = base; base.alt.push(t); alts.push(t); } else c.turns.push(t); more = false; }
    else if (k === '?') t.goal = r;
    else if (k === '=') { const [label, src] = r.split(' :: '); t.ideas.push({ label, re: itRe(src) }); }
    else if (k === '!') t.models.push(two(r));
    else if (k === '~') { const [p, a] = l.slice(1).split('=> '); t.reacts.push({ re: p.trim() ? itRe(p.trim()) : null, ...two(a) }); }
    else if (k === '<') c.bye = two(r);
  }
  for (const t of alts) { const b = t.base; t.goal = t.goal || b.goal; for (const k of ['ideas', 'models', 'reacts']) if (!t[k].length) t[k] = b[k]; }
}
// Los turnos de una vez concreta: la primera, los de siempre; después van cambiando
const turnsOf = (c, n = 0) => { let j = 0; return c.turns.map((t, i) => { const v = t.alt.length ? Math.floor(n / (j++ % 2 ? 2 : 1)) % (t.alt.length + 1) : 0; return { ...(v ? t.alt[v - 1] : t), key: `${c.id}.${i}.${v}` }; }); };

// ---------- Errores típicos de quien habla español ----------
const SLIPS = [
  ['(?:mi|ti|gli|le|ci|vi) piace (?:i|le|gli)_', 'Con algo en plural se dice <b>piacciono</b>: mi <b>piacciono</b> i film.'],
  ['(?:sono|sei|e) (?:[0-9]+|[a-z]*(?:venti|trenta|quaranta|cinquanta|sessanta|settanta)[a-z]*) anni_', 'La edad va con <b>avere</b>: <b>ho</b> trenta anni.'],
  ['(?:ho|hai|ha|abbiamo|avete|hanno) (?:andat|stat|venut|arrivat|uscit|nat|partit|tornat|rimast|entrat)[oaie]_', 'Ir, venir, estar, llegar… forman el pasado con <b>essere</b>: <b>sono</b> andato, <b>sono</b> andata.'],
  ['(?:vado|vai|andiamo|andat[oaie]|andare|andrei|vivo|abito|stat[oaie]|torno|viaggio) a (?:italia|spagna|francia|messico|germania|argentina|giappone|inghilterra|portogallo|colombia)_', 'Con los países se usa <b>in</b>: vado <b>in</b> Italia.'],
  ['(?:vado|vai|andiamo|andat[oaie]|andare|andrei|vivo|abito|sono|ero|stat[oaie]) in (?:roma|venezia|firenze|milano|napoli|bologna|torino|madrid|barcellona|siviglia|valencia|parigi|londra)_', 'Con las ciudades se usa <b>a</b>: abito <b>a</b> Roma.'],
  ['(?:la|una) (?:problema|sistema|clima|programma|tema|cinema)_', 'Problema, sistema, clima, programma… son masculinas: <b>il</b> problema.'],
  ['(?:la mia|la tua|il mio|il tuo) (?:madre|padre|sorella|fratello|moglie|marito|nonna|nonno|figlia|figlio|zia|zio)_', 'Con un familiar en singular no se pone artículo: <b>mia madre</b>, <b>mio fratello</b>.'],
  ['(?:voglio|vorrei|posso|devo|preferisco|potrei|mi piace|mi piacerebbe) di_', 'Detrás de volere, potere, dovere y piacere va el infinitivo <b>sin «di»</b>: vorrei <b>andare</b>.'],
  ['la gente (?:sono|pensano|dicono|fanno|hanno|vogliono|credono|vanno|leggono|parlano)_', '<b>La gente</b> va en singular: la gente <b>dice</b>, la gente <b>pensa</b>.'],
  ['se (?:io |tu |lei |lui )?(?:avrei|sarei|potrei|farei|vorrei|avrebbe|sarebbe|potrebbe|andrei)_', 'Detrás de <b>se</b> no va el condicional, sino el subjuntivo: se <b>avessi</b> tempo, <b>verrei</b>.', /chied|non so se|sapere se|domand/i],
  ['piu (?:bene|buono|buona) (?:di|che)_', 'Más bueno o más bien es <b>migliore</b> o <b>meglio</b>.'],
  ['qualche [a-z]+i_', '<b>Qualche</b> va siempre con singular: qualche <b>amico</b>, qualche <b>giorno</b>.', /qualche (?:crisi|tesi|analisi)/i],
  ['molto (?:gente|persone|cose|amici|libri|volte|tempi)_', 'Delante de un nombre, <b>molto</b> concuerda: <b>molta</b> gente, <b>molte</b> cose, <b>molti</b> amici.'],
  ['un (?:amica|idea|ora|altra|isola|arancia|insalata|acqua)_', 'Delante de un femenino que empieza por vocal se escribe <b>un’</b>: un<b>’</b>amica.'],
  ['(?:buona giorno|buon sera|buono giorno)', 'Se dice <b>buongiorno</b> y <b>buonasera</b>.'],
].map(([re, es, but]) => ({ re: itRe(re), es, but }));
const TUTEO = itRe('(?:ciao_|^scusa_|puoi_|vuoi_|hai_|dimmi_|come stai_|grazie a te_|secondo te_|dammi_)');
// ¿Está en español? Palabras que en italiano no existen, tilde aguda en medio o final en consonante (en italiano casi no hay)
const SPA = new Set('y el los las de en que es soy eres muy para porque cuando hacer yo estoy está esta este esto eso mucho mucha muchas entonces después siempre nunca bueno buena pues donde había nada algo como tiene tienes puedo puede podría hago hace hay hoy mañana así todo todos todavía tarde hola gracias quiero querría gusta gustan favor buenos días hermana hermano hijo hija aquí ahora también pero fue ese esos haría sería leche hijos nadie quien su sus mejor trabajo otro otra siento estaba estuve estudio estoy he lleva llevo cuarto cerveza'.split(' ')), ITFIN = new Set('il in un con per non del nel dal al col sul bel quel gran san bar film sport nessun buon ogni pur ben mal alcun qual ancor fin sin tram bus autobus hotel computer internet wifi app yogurt toast weekend smartphone thriller horror musical social online email mail password video web gas tennis blog chef tour jazz rock pop festival cocktail post clic ed ad od'.split(' '));
const ESFIN = /[bcdfghjklmnpqrstvwxyz]$/;
function inSpanish(text) {
  const w = text.replace(/«[^»]*»/g, ' ').toLowerCase().replace(/[’']/g, '$& ').match(/[\p{L}]+['’]?/gu) || [];
  const n = w.filter(x => SPA.has(x) || /[ñáíóú]./.test(x) || (!ITFIN.has(x) && x.length > 1 && ESFIN.test(x))).length; return w.length > 1 && n * 3 >= w.length && n > 0;
}

// Qué ideas se han dicho, qué falta y qué conviene mirar
function readAnswer(c, t, text) {
  const p = plainIT(text), w = text.replace(/«[^»]*»/g, ' ').toLowerCase().match(/[\p{L}]+/gu) || [], hit = t.ideas.map(x => x.re.test(p)), notes = SLIPS.filter(s => s.re.test(p) && !(s.but && s.but.test(text))).map(s => s.es);
  const esp = [...new Set(w.filter(x => ESPANOL[x] && x !== 'fui'))]; if (esp.length) notes.unshift(`Parece español: ${esp.slice(0, 3).map(x => `<b>${esc(x)}</b> → ${esc(ESPANOL[x])}`).join(' · ')}.`);
  if (c.lei && TUTEO.test(p)) notes.push('Se entiende, pero aquí se habla de usted: <b>buongiorno</b>, <b>scusi</b>, <b>può</b>, <b>lei</b>.');
  const spa = inSpanish(text);
  return { ok: hit.every(Boolean) && !spa, some: hit.some(Boolean) && !spa, hit, notes: notes.slice(0, 2), react: t.reacts.find(x => !x.re || x.re.test(p)), spa };
}

// ---------- Lo que no salió: vuelve a los 1, 3 y 7 días ----------
const FALLO_DAYS = [1, 3, 7], falloAt = i => Date.now() + (i * 24 - 6) * 36e5;
function noteFallo(key, ok) {
  const f = S.fallos, x = f[key];
  if (!ok) { if (x || Object.keys(f).length < 60) f[key] = { i: 1, d: falloAt(1) }; }
  else if (x && x.d <= Date.now()) { const n = FALLO_DAYS[FALLO_DAYS.indexOf(x.i) + 1]; if (n) f[key] = { i: n, d: falloAt(n) }; else delete f[key]; }
}
const ownAnswer = r => r.ok && !r.model && r.help < 2;
// Una clave es un turno libre («P2_1.0.0») o uno de las conversaciones con modelo («d_medico_2»)
function falloTurn(key) {
  if (key.startsWith('d_')) { const D = DIALOGHI.find(d => key.startsWith(`d_${d.id}_`)), t = D && D.turns.find(t => t.id === key); return t && { D, t, key }; }
  const [id, i, v] = key.split('.'), c = COLLOQUI.find(x => x.id === id), t = c && c.turns[i], u = t && (+v ? t.alt[v - 1] : t); return u && { c, t: { ...u, key }, key };
}
const fallosDue = () => Object.entries(S.fallos).filter(([k, x]) => x.d <= Date.now() && falloTurn(k)).sort((a, b) => a[1].d - b[1].d).map(([k]) => k);
async function falloSet() {
  const L = fallosDue().slice(0, 5).map(falloTurn); let ok = 0, n = 0;
  for (const { c, D, t, key } of L) {
    let own;
    if (c) { const r = await askFree(c, t, n, L.length); if (!r) break; own = ownAnswer(r); }
    else { await say([[D.who, t.it, t.es]]); const r = await askFrase(FR[key], S.opts.write === false ? 'say' : 'write', { prompt: 'Te toca responder', header: `<div class="prog">${esc(D.title)} · ${n + 1} de ${L.length}<div class="pbar"><i style="width:${n / L.length * 100}%"></i></div></div>` }); if (r.flee) break; own = r.ok && !r.help; }
    n++; if (own) ok++; noteFallo(key, own); gain(own ? 3 : 1); save();
  }
  if (n) { logDay()[5]++; planNote('P'); save(); await say([ok === n ? '¡Esta vez te han salido solas!' : `Te han salido solas <b>${ok} de ${n}</b>. Las demás vuelven mañana.`]); }
}

// ---------- Un turno ----------
// Devuelve { text, help, ok, notes, react } o null (salir)
async function askFree(c, t, i, tot) {
  let es = c.lvl <= 2 || S.level < c.lvl, val = '', hint = 0, tries = 0, msg = '', done = null;
  const btn = (b, x, cls = 'btn2') => `<button class="${cls}" data-b="${b}">${x}</button>`, line = (who, l, cls = '') => `<div class="cl ${cls}"><span class="lwho">${esc(who)}</span><div class="lit">${esc(l.it)} ${spkBtn(l.it, who === c.who ? who : '')}</div>${es || done ? `<div class="exe">${esc(l.es)}</div>` : ''}</div>`;
  const models = () => `<div class="cmod"><b>${done ? 'También se puede decir así' : 'Por ejemplo'}:</b>${t.models.map(m => `<div class="lit">${esc(m.it)} ${spkBtn(m.it)}</div><div class="exe">${esc(m.es)}</div>`).join('')}</div>`, lab = k => t.ideas.filter((_, j) => k === !!t.hit[j]).map(x => `<b>${esc(x.label)}</b>`);
  const draw = a => {
    a.set('.ctop', `<div class="prog">${esc(c.title)} · ${i + 1} de ${tot}<div class="pbar"><i style="width:${i / tot * 100}%"></i></div></div>${line(c.who, t)}${done ? `<div class="cl me"><span class="lwho">Tú</span><div class="lit">${esc(done.text)}</div></div>${done.notes.map(n => `<div class="cnote">✏️ ${n}</div>`).join('')}${line(c.who, done.react, 're')}${done.model ? '' : models()}` : `<div class="cgoal">🎯 ${esc(t.goal)}</div>`}`);
    a.el.querySelector('.cin').classList.toggle('hidden', !!done);
    a.set('.csub', done ? '' : `<div class="cmsg">${msg}</div>${hint ? `<div class="cnote">💡 Que se entienda: ${t.ideas.map(x => `<b>${esc(x.label)}</b>`).join(' y ')}.</div>` : ''}${hint > 1 ? models() : ''}`);
    a.set('.cbtn', done ? btn('next', '▶️ Seguir', 'btn') : btn('send', '✔ Decirlo', 'btn') + (hint < 2 ? btn('hint', hint ? '💡 Ver un ejemplo' : '💡 Pista') : btn('use', '📋 Decir el ejemplo')) + (es ? '' : btn('es', '👁 Traducción')) + (tries && val ? btn('pass', '👍 Creo que vale') : ''));
  };
  const finish = (a, text, r, extra) => { done = { text, ...r, ...extra }; sfx('ok'); const inp = a.el.querySelector('textarea'); inp.blur(); draw(a); a.focus('next'); const y = a.el.querySelector('.cl.me'); if (y) a.el.querySelector('.scr').scrollTop = Math.max(0, y.offsetTop - 60); if (S.opts.voice) speak(done.react.it, { who: c.who }); };
  const send = (a, force) => {
    val = a.el.querySelector('textarea').value.replace(/\s+/g, ' ').trim(); if (!val) { msg = 'Escribe algo, aunque sea corto. Si no sabes por dónde empezar, pide una pista.'; return draw(a); }
    const r = readAnswer(c, t, val); if (r.ok || force) return finish(a, val, r, { help: hint, tries, ok: r.ok });
    tries++; sfx('ko'); t.hit = r.hit;
    if (r.spa) msg = 'Eso parece español. Prueba en italiano, aunque sea con pocas palabras.';
    else if (r.some) msg = `Se entiende ${lab(true).join(' y ')}. Falta ${lab(false).join(' y ')}: añádelo.`;
    else { const o = c.lei ? 'Scusi, può ripetere?' : 'Scusa, puoi ripetere?'; msg = `<b>${esc(c.who)}:</b> ${o}<br>No he reconocido ${lab(false).join(' ni ')}. Prueba con otras palabras; si crees que está bien, sigue adelante.`; if (S.opts.voice) speak(o, { who: c.who }); }
    draw(a);
  };
  await panel('panel charla', closeB + '<div class="scr"><div class="ctop"></div><div class="cin"><textarea lang="it" rows="2" maxlength="400" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="sentences" enterkeyhint="send" aria-label="Tu respuesta" placeholder="Scrivi qui…"></textarea></div><div class="csub"></div></div><div class="hbtn cbtn"></div>', (b, a) => {
    if (b === 'next') return true; if (b === 'send') return void send(a); if (b === 'pass') return void send(a, true);
    if (b === 'use') { const x = t.models[0].it; return void finish(a, x, readAnswer(c, t, x), { help: 3, model: true, notes: [] }); }
    if (b === 'hint') hint++; if (b === 'es') es = true; val = a.el.querySelector('textarea').value; sfx('sel'); draw(a);
  }, { open: a => { t.hit = []; draw(a); const e = a.el.querySelector('textarea'); e.addEventListener('keydown', k => { if (k.key === 'Enter' && !k.isComposing) { k.preventDefault(); k.stopPropagation(); if (!k.repeat) send(a); } }); if (S.opts.voice) speak(t.it, { who: c.who }); if (!TOUCH) setTimeout(() => { if (!done && e.isConnected) e.focus(); }, 60); } });
  hush(); return done;
}

// ---------- Una conversación entera ----------
const charlaDone = id => S.charla[id], charlasOf = L => COLLOQUI.filter(c => c.lvl === L);
const charlaAt = at => at && COLLOQUI.find(c => c.at === at && c.lvl <= S.level), charlaMark = at => { const c = charlaAt(at); return c && c.lvl >= S.level - 1 && !charlaDone(c.id) ? '…C' : ''; };
const charlaPlace = c => { const [n, z] = nameOfNPC(c.at); return n ? ZONAS[z].name : ''; };
async function doCharla(c) {
  const T = turnsOf(c, (charlaDone(c.id) || {}).n || 0), out = [];
  await say([`<b>${esc(c.title)}</b> · ${esc(c.es)}<br>${esc(c.sit)}`]);
  for (const [i, t] of T.entries()) { const r = await askFree(c, t, i, T.length); if (!r) return void save(); out.push(r); noteFallo(t.key, ownAnswer(r)); gain(r.model ? 1 : 3); }
  const own = out.filter(r => !r.model).length, k = S.charla[c.id] = S.charla[c.id] || { n: 0, b: 0 }; k.n++; k.b = Math.max(k.b, own); k.d = today(); logDay()[5]++; planNote('P'); save(); sfx('stamp');
  await say([[c.who, c.bye.it, c.bye.es]]); const back = out.filter(r => !ownAnswer(r)).length;
  for (let i = 0; ;) {
    i = await choose(['📋 Repasar lo que he dicho', '🎙 Decirlo en voz alta', '🔁 Repetirla con cambios', 'Volver'], { start: i, cls: 'wide', prompt: [`${own === out.length ? '¡Has llevado toda la conversación con tus propias palabras!' : `Has contestado <b>${own} de ${out.length}</b> veces con tus propias palabras.`}${back ? ` ${back === 1 ? 'Una respuesta necesitó ayuda: volverá' : `${back} respuestas necesitaron ayuda: volverán`} en unos días.` : ''}`] });
    if (i === 0) await panel('panel lect', closeB + `<h2>💬 ${esc(c.title)}</h2><div class="scr fill">${T.map((t, j) => `<div class="lt"><div class="cl"><span class="lwho">${esc(c.who)}</span><div class="lit">${esc(t.it)} ${spkBtn(t.it, c.who)}</div></div><div class="cl me"><span class="lwho">Tú</span><div class="lit">${esc(out[j].text)}</div></div>${out[j].notes.map(n => `<div class="cnote">✏️ ${n}</div>`).join('')}<div class="cmod">${t.models.map(m => `<div class="lit">${esc(m.it)} ${spkBtn(m.it)}</div><div class="exe">${esc(m.es)}</div>`).join('')}</div></div>`).join('')}</div>`);
    else if (i === 1) await speakList(T.map(t => pick(t.models))); else if (i === 2) return doCharla(c); else return;
  }
}
const CHARLA_RULE = [['Contesta lo que quieras', 'no hay opciones. Escribe tu respuesta o díctala con el teclado del móvil.'], ['Qué entiende', 'busca las ideas que pide cada turno y avisa de algunos errores frecuentes. No es una persona: puede no reconocer una respuesta buena y no ve todos los fallos. Si crees que la tuya vale, pulsa «Creo que vale» y compárala con los ejemplos.'], ['En la calle', 'quien lleva un globo verde encima tiene una conversación para ti. Al repetirla cambian algunas preguntas, y lo que no te salió vuelve al cabo de 1, 3 y 7 días.'], ['Nada sale de aquí', 'lo que escribes no se envía ni se guarda al terminar.']];
async function charlaMenu() {
  if (!S.flags.charla) { S.flags.charla = 1; save(); await say(['Aquí conversas <b>sin opciones</b>: lees o escuchas, y contestas con tus palabras.', 'Reconozco ideas sueltas, no todo lo que se puede decir. Lo importante es que <b>te salga a ti</b>; después comparas con los ejemplos.']); }
  let L = S.level;
  for (let i = 0; ;) {
    const O = charlasOf(L).map(c => { const d = charlaDone(c.id); return [`${d ? d.b >= c.turns.length ? '✅' : '☑️' : '💬'} ${esc(c.title)}<small>${esc(c.es)} · 📍 ${esc(c.who)}, ${esc(charlaPlace(c))}${d ? ` · ${d.b} de ${c.turns.length} con tus palabras` : ''}</small>`, () => doCharla(c)]; });
    if (S.level > 1) O.push(['Cambiar de nivel', async () => { const k = await choose(LEVELS.slice(1, S.level + 1), { start: L - 1, cls: 'wide' }); if (k >= 0) { L = k + 1; i = 0; } }]);
    O.push(['📘 Cómo funciona', () => panel('panel', closeB + `<h2>💬 Cómo funciona</h2><div class="scr fill">${CHARLA_RULE.map(([a, b]) => `<div class="pcard"><b>${a}</b>: ${b}</div>`).join('')}</div>`)]);
    const k = await choose(O.map(o => o[0]), { cls: 'menu wide', start: Math.min(i, O.length - 1), prompt: [`💬 <b>Con tus palabras · ${LEVELS[L]}</b>`] }); if (k < 0) return; i = k; await O[k][1]();
  }
}
