'use strict';
// ============================================================
//  TEXTOS CORTOS: escribir unas frases sobre un tema, corregirlas y compararlas con un modelo (js/temi.js y temi2.js)
//  Como en las conversaciones, no hay ninguna inteligencia detrás: se buscan las ideas pedidas y una lista cerrada de errores.
//  Regla de la casa: ante la duda no se avisa. Una corrección falsa hace más daño que un fallo sin señalar.
//  S.escrito[id] = { n: veces, b: ideas encontradas, r: reto usado, d: último día, t: último texto } · S.borrador = { id, t }
// ============================================================
const TEMI = [];
{
  const two = s => { const [it, es] = s.split(' // '); return { it, es }; }, idea = s => { const [label, src] = s.split(' :: '); return { label, src, re: itRe(src) }; }, n = {}; let t;
  for (const l of (TEMI_TEXT + TEMI2_TEXT).split('\n')) {
    const k = l[0], r = l.slice(2); if (!k) continue;
    if (k === '#') { const [a, title, es, tipo, reg, min, sit] = l.slice(1).split(' // '), lvl = +a; TEMI.push(t = { id: `T${lvl}_${n[lvl] = (n[lvl] || 0) + 1}`, lvl, title, es, tipo, reg, min: +min, sit, ideas: [], reto: null, words: [], model: [] }); }
    else if (k === '=') t.ideas.push(idea(r)); else if (k === '*') t.reto = idea(r); else if (k === '+') t.words.push(two(r)); else if (k === '!') t.model.push(two(r));
  }
}
const temiOf = L => TEMI.filter(t => t.lvl === L), temaDone = id => (S.escrito || {})[id], TESTO_MAX = 1500;

// ---------- Errores que se buscan frase a frase, además de los de las conversaciones ----------
// Se miran sobre el texto tal como se escribió (en minúsculas y con apóstrofo ’), porque aquí importan las tildes y los signos
const W0 = '(?<![\\p{L}’])', W1 = '(?!\\p{L})', IMPURA = '(?:s[bcdfgklmnpqrtvz]|z|gn|ps)\\p{L}+';
const TEXT_SLIPS = [
  [`${W0}un p[oò]${W1}(?!’)`, 'Se escribe <b>un po’</b>, con apóstrofo: viene de «poco».'],
  [`${W0}(?:perchè|poichè|affinchè|benchè|finchè|nè)${W1}`, 'La tilde va al revés: <b>perché, poiché, finché, né</b> (é).'],
  [`${W0}(?:perche|piu|cosi|pero|puo|citta|gia)${W1}`, 'Falta la tilde: <b>perché, più, così, però, può, città, già</b>.', /(?:un|il|del) pero/],
  [`${W0}qual’è${W1}`, 'Se escribe <b>qual è</b>, sin apóstrofo.'],
  [`${W0}un (?:${IMPURA})`, 'Delante de s + consonante, z, gn o ps se usa <b>uno</b>: <b>uno</b> studente, <b>uno</b> zaino.'],
  [`${W0}il (?:${IMPURA})`, 'Delante de s + consonante, z, gn o ps se usa <b>lo</b>: <b>lo</b> studente, <b>lo</b> zio.'],
  [`${W0}(?:di|a|da|in|su) (?:il|i|gli)${W1}`, 'La preposición y el artículo se funden: di + il = <b>del</b>, a + il = <b>al</b>, in + il = <b>nel</b>, su + il = <b>sul</b>.'],
  [`${W0}(?:sono|sei|siamo|siete) (?!quando${W1}|stupendo|tremendo|orrendo)\\p{L}{2,}(?:ando|endo)${W1}`, '«Estoy haciendo» es <b>stare</b> + gerundio: <b>sto</b> facendo, <b>stiamo</b> mangiando.'],
  [`${W0}(?:ho|hai|ha|hanno) piaciut[oaie]${W1}`, 'El pasado de <b>piacere</b> va con essere: mi <b>è</b> piaciuto, mi <b>sono</b> piaciuti.'],
  [`${W0}lo che${W1}`, '«Lo que» se dice <b>quello che</b> o <b>ciò che</b>.'],
  [`${W0}(?:penso|credo|spero|dico|so) di che${W1}`, 'Detrás de estos verbos va <b>che</b>, sin «di»: penso <b>che</b>…'],
  [`${W0}(?:penso|credo|spero) che (?:lui |lei |non )?(?:è|ha|hanno)${W1}`, 'Detrás de <b>penso che, credo che, spero che</b> va el subjuntivo: penso che <b>sia</b>, credo che <b>abbia</b>.'],
  [`${W0}bisogno \\p{L}+(?:are|ere|ire)${W1}`, 'Se dice avere bisogno <b>di</b>: ho bisogno <b>di</b> parlare.'],
  [`${W0}ogni (?!dieci|venti|quindici|crisi|analisi|tesi|sei${W1}|\\p{L}+ici${W1}|altri)\\p{L}{3,}i${W1}`, '<b>Ogni</b> va siempre con singular: ogni <b>giorno</b>, ogni <b>mese</b>.'],
  [`${W0}(?:quest[oa]|quell[oa]) (?:\\p{L}+ )?notte (?:scorsa|passata) ho stat`, 'Estar forma el pasado con essere: <b>sono stato</b>, <b>sono stata</b>.'],
  [`${W0}la mia famiglia (?:sono|siamo|hanno)${W1}`, '<b>La famiglia</b> va en singular: la mia famiglia <b>è</b>… O bien: in famiglia <b>siamo in</b> quattro.'],
  [`${W0}(?:sono|siamo) d’accordo (?:a|in) (?:te|lui|lei|voi|loro)${W1}`, 'Se está de acuerdo <b>con</b> alguien: sono d’accordo <b>con</b> te.'],
  [`${W0}(?:dopo|prima) (?:di )?che (?:mangiare|uscire|arrivare|finire|andare)${W1}`, 'Antes de + infinitivo: <b>prima di</b> uscire. Después de: <b>dopo aver</b> mangiato, <b>dopo essere</b> usciti.'],
].map(([re, es, but]) => ({ re: new RegExp(re, 'iu'), es, but }));
const nudo = s => s.toLowerCase().replace(/['`´‘]/g, '’');
const LEGAMI = itRe('e poi_|poi_|ma_|pero_|perche|quindi|percio|cosi|inoltre|anche se|tuttavia|invece|quando|mentre|dopo|prima|alla fine|infine|dunque|per questo|se_|che_|cui_|dato che|visto che|siccome|eppure|insomma|dall|da un|anzi|sebbene|benche|per quanto|nonostante|qualora|infatti|ormai|oggi|allora|in fondo');
const FORMALE = /(?<!\p{L})(?:distinti saluti|cordiali saluti|la ringrazio|le scrivo|gentile signor|egregio)(?!\p{L})/iu;

// Frases tal como se escribieron. Una abreviatura no cierra la frase, ni los puntos suspensivos seguidos de minúscula
function splitTesto(text) {
  const t = text.replace(/\b(sig|sigg|dott|prof|ecc|es|ing|avv|n|dr|S)\./g, '$1\u0001').replace(/(\d)\.(\d)/g, '$1\u0001$2').replace(/(?:…|\.\.\.)(?=\s+\p{Ll})/gu, '\u0002').replace(/«[^»\n]*»(?=\s*[,\p{Ll}])/gu, q => q.replace(/[.!?](?=.)/g, c => ({ '.': '\u0001', '!': '\u0003', '?': '\u0004' })[c]));
  return (t.match(/[^.!?…\n]+[.!?…]*[»”")]*/g) || []).map(s => s.replace(/\u0001/g, '.').replace(/\u0002/g, '…').replace(/\u0003/g, '!').replace(/\u0004/g, '?').trim()).filter(s => /\p{L}/u.test(s));
}
const wordsIn = s => (s.match(/\p{L}+/gu) || []).length, contable = s => wordsIn(s) > 1 && !/,$/.test(s);
// { ss: [{ t, notes }], n: frases que cuentan, hit, reto, tips, spa, ok }
function readTesto(t, text) {
  const p = plainIT(text), ss = splitTesto(text).map(s => ({ t: s, notes: [] })), tips = [], n = ss.filter(s => contable(s.t)).length, spa = inSpanish(text);
  for (const s of ss) {
    const q = plainIT(s.t), r = nudo(s.t), w = s.t.replace(/«[^»]*»/g, ' ').toLowerCase().match(/[\p{L}]+/gu) || [], esp = [...new Set(w.filter(x => ESPANOL[x] && x !== 'fui'))];
    if (esp.length) s.notes.push(`Parece español: ${esp.slice(0, 3).map(x => `<b>${esc(x)}</b> → ${esc(ESPANOL[x])}`).join(' · ')}.`);
    for (const x of SLIPS) if (x.re.test(q) && !(x.but && x.but.test(s.t))) s.notes.push(x.es); for (const x of TEXT_SLIPS) if (x.re.test(r) && !(x.but && x.but.test(r))) s.notes.push(x.es);
    if (t.reg === 'lei' && TUTEO.test(plainIT(s.t.replace(/«[^»]*»/g, ' ')))) s.notes.push('Aquí se escribe de usted: <b>Lei, Le, La, può, potrebbe</b>.');
    s.notes = [...new Set(s.notes)].slice(0, 2);
  }
  if (t.reg === 'tu' && FORMALE.test(text)) tips.push('A un amigo no se le escribe tan formal: <b>Ciao</b>, <b>Caro</b>…, <b>ti ringrazio</b>, <b>un abbraccio</b>.');
  if (ss.filter(s => /^io(?!\p{L})/iu.test(s.t)).length >= 3) tips.push('Empiezas varias frases con <b>io</b>. En italiano, como en español, se calla cuando no hace falta: el verbo ya lo dice.');
  if (t.lvl > 1 && t.reg === 'libre' && n >= 4 && !LEGAMI.test(p)) tips.push('Las frases van sueltas. Une alguna con <b>poi</b>, <b>ma</b>, <b>perché</b>, <b>quindi</b> o <b>quando</b>.');
  if ((p.match(/(?<![a-z])molt[oaie] /g) || []).length >= 4) tips.push('Repites mucho <b>molto</b>. Prueba con <b>davvero</b>, <b>tanto</b> o un superlativo: <b>bellissimo</b>.');
  if (t.lvl >= 3 && (p.match(/(?:penso|credo) che/g) || []).length >= 3) tips.push('Repites <b>penso che</b>. Varía: <b>secondo me</b>, <b>a mio parere</b>, <b>mi sembra che</b>, <b>ritengo che</b>.');
  if (ss.filter(s => /^\p{Ll}/u.test(s.t)).length > 1) tips.push('Empieza cada frase con mayúscula.');
  if (ss.filter(s => contable(s.t) && !/[.!?…»”")]$/.test(s.t)).length > 1) tips.push('Cierra cada frase con un punto.');
  const hit = t.ideas.map(x => x.re.test(p)); return { ss, n, hit, reto: t.reto.re.test(p), tips: tips.slice(0, 3), spa, ok: !spa && hit.every(Boolean) && n >= t.min };
}

// ---------- Escribir ⇄ revisar → comparar ----------
const TRATTO = { tu: 'Trátale de tú', lei: 'Trátale de usted (Lei)', libre: '' };
const modelloHTML = t => `<div class="cmod">${t.model.map(m => `<div class="lit">${esc(m.it)} ${spkBtn(m.it)}</div><div class="exe">${esc(m.es)}</div>`).join('')}</div>`;
const mioHTML = r => r.ss.map(s => `<div class="cl me"><div class="lit">${esc(s.t)}</div></div>${s.notes.map(n => `<div class="cnote">✏️ ${n}</div>`).join('')}`).join('');
const GUARDA = ['¿Concuerdan el <b>artículo</b>, el nombre y el adjetivo?', '¿Cada pasado lleva su auxiliar: <b>avere</b> o <b>essere</b>?', '¿Usa el modelo alguna expresión que te sirva? Apúntala y repite el texto con ella.'];
// Devuelve true si se ha llegado a comparar con el modelo
async function scriviTesto(t) {
  const d = S.borrador; let view = 'edit', val = d && d.id === t.id ? d.t : '', parole = S.level < t.lvl, msg = val ? 'Aquí sigue tu borrador.' : '', r = null, rev = 0, fine = false;
  const btn = (b, x, c = 'btn2') => `<button class="${c}" data-b="${b}">${x}</button>`, inp = a => a.el.querySelector('textarea');
  const keep = () => { if (val.trim() && !fine) S.borrador = { id: t.id, t: val.slice(0, TESTO_MAX) }; else if (S.borrador && S.borrador.id === t.id) delete S.borrador; save(); };
  // mientras se escribe solo cambian el contador y las marcas: así no se pierde el cursor
  const live = a => { const q = readTesto(t, val); a.el.querySelector('.tnum').innerHTML = `${q.n} de ${t.min} frases${q.n >= t.min ? ' ✅' : ''}`; [...a.el.querySelectorAll('.tidea')].forEach((x, i) => x.classList.toggle('on', i < q.hit.length ? q.hit[i] : q.reto)); };
  const draw = a => {
    const few = r && r.n < t.min, miss = r ? t.ideas.filter((_, i) => !r.hit[i]) : [], bad = r ? r.ss.filter(s => s.notes.length).length : 0;
    a.set('.ctop', `<div class="prog">${esc(t.title)} · ${esc(t.tipo)}</div>` + (view === 'edit' ? `<div class="cgoal">🎯 ${esc(t.sit)}${TRATTO[t.reg] ? `<br><small>${TRATTO[t.reg]}</small>` : ''}</div><div class="tideas">${t.ideas.map(x => `<span class="tidea">${esc(x.label)}</span>`).join('')}<span class="tidea plus">Reto: ${esc(t.reto.label)}</span></div><div class="cmsg">${msg}</div>`
      : view === 'check' ? `<h3>🔎 Revisión</h3><div class="cmsg">${few ? `Llevas <b>${r.n}</b> ${r.n === 1 ? 'frase' : 'frases'}: hacen falta <b>${t.min}</b>. ` : ''}${miss.length ? `No he encontrado: <b>${miss.map(x => esc(x.label)).join('</b> · <b>')}</b>. ${few ? 'Añádelo.' : 'Si ya lo has dicho con otras palabras, sigue adelante.'}` : 'Está todo lo que se pedía.'} ${bad ? `Hay <b>${bad}</b> ${bad === 1 ? 'frase' : 'frases'} para mirar.` : 'No he visto ninguno de los errores que conozco.'}${r.reto ? ` ⭐ Has usado el reto: ${esc(t.reto.label)}.` : ''}</div>${mioHTML(r)}${r.tips.map(x => `<div class="cnote">💡 ${x}</div>`).join('')}<div class="small">Solo busco errores frecuentes: puede haber otros que no vea.</div>`
        : `<h3>Tu texto</h3>${mioHTML(r)}<h3>Un modelo</h3>${modelloHTML(t)}<h3>Compruébalo tú</h3><ul class="tlook">${GUARDA.map(x => `<li>${x}</li>`).join('')}${r.reto ? '' : `<li>Reto para la próxima vez: <b>${esc(t.reto.label)}</b>.</li>`}</ul>`));
    a.el.querySelector('.cin').classList.toggle('hidden', view !== 'edit');
    a.set('.csub', view === 'edit' && parole ? `<div class="cmod">${t.words.map(w => `<div class="tword"><b>${esc(w.it)}</b> <span class="exe">${esc(w.es)}</span></div>`).join('')}</div>` : '');
    a.set('.cbtn', view === 'edit' ? btn('check', '✔ Revisar', 'btn') + btn('words', parole ? '💡 Ocultar palabras' : '💡 Palabras útiles') : view === 'check' ? btn('edit', '✍️ Corregir', few || bad || miss.length ? 'btn' : 'btn2') + (few ? '' : btn('end', '📖 Comparar con el modelo', bad || miss.length ? 'btn2' : 'btn')) : btn('close', '✔ Terminar', 'btn'));
    if (view === 'edit') live(a);
  };
  const go = (a, v) => { view = v; draw(a); a.el.querySelector('.scr').scrollTop = 0; if (v === 'edit') { if (!TOUCH) inp(a).focus(); } else inp(a).blur(); };
  const check = a => {
    val = inp(a).value.trim(); r = readTesto(t, val);
    if (!r.ss.length || r.spa) { msg = val ? 'Eso parece español. Prueba en italiano, aunque sea con frases cortas.' : 'Escribe algo primero. Si no sabes por dónde empezar, mira las palabras útiles.'; sfx('bump'); return draw(a); }
    rev++; keep(); msg = ''; go(a, 'check'); a.focus(r.n < t.min || !r.ok ? 'edit' : 'end');
  };
  const hide = () => { if (document.hidden) keep(); }; document.addEventListener('visibilitychange', hide);
  await panel('panel charla testo', closeB + `<div class="scr"><div class="ctop"></div><div class="cin"><textarea lang="it" rows="6" maxlength="${TESTO_MAX}" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="sentences" aria-label="Tu texto" placeholder="Scrivi qui…"></textarea><div class="tfoot"><div class="acc">${[...'àèéìòù’«»'].map(x => `<button type="button" class="wk">${x}</button>`).join('')}</div><span class="tnum"></span></div></div><div class="csub"></div></div><div class="hbtn cbtn"></div>`, (b, a) => {
    if (b === 'close') return true; if (b === 'check') return void check(a); sfx('sel');
    if (b === 'words') { parole = !parole; draw(a); if (parole) a.el.querySelector('.csub').scrollIntoView({ block: 'nearest' }); return; } if (b === 'edit') return void go(a, 'edit');
    if (b === 'end') {
      fine = true; const h = S.escrito = S.escrito || {}, x = h[t.id] = h[t.id] || { n: 0, b: 0, r: 0 }; x.n++; x.b = Math.max(x.b, r.hit.filter(Boolean).length); if (r.reto) x.r = 1; x.d = today(); x.t = val.slice(0, TESTO_MAX);
      gain(5 + (r.ok ? 3 : 0) + (rev > 1 ? 2 : 0) + (r.reto ? 2 : 0)); logDay()[5]++; planNote('P'); keep(); sfx('stamp'); go(a, 'end'); a.focus('close');
    }
  }, { open: a => {
    const e = inp(a); e.value = val; draw(a); e.addEventListener('input', () => { val = e.value; if (msg) { msg = ''; a.el.querySelector('.cmsg').textContent = ''; } live(a); });
    e.addEventListener('keydown', k => { if (k.key === 'Enter' && (k.ctrlKey || k.metaKey) && !k.isComposing) { k.preventDefault(); k.stopPropagation(); if (!k.repeat) check(a); } });
    a.el.addEventListener('pointerdown', x => { if (x.target.closest('.wk')) x.preventDefault(); }); a.el.addEventListener('click', x => { const k = x.target.closest('.wk'); if (!k) return; e.setRangeText(k.textContent, e.selectionStart, e.selectionEnd, 'end'); val = e.value; live(a); e.focus(); });
    if (!TOUCH) setTimeout(() => { if (view === 'edit' && e.isConnected) e.focus(); }, 60);
  } });
  document.removeEventListener('visibilitychange', hide); hush(); keep(); return fine;
}
async function doTema(t) {
  while (temaDone(t.id)) {
    const c = await choose(['✍️ Escribirlo otra vez', '📄 Mi último texto y el modelo', '🎙 Decir el modelo en voz alta', 'Volver'], { cls: 'wide', prompt: [`📝 <b>${esc(t.title)}</b><br>${esc(t.sit)}`] });
    if (c === 1) await panel('panel lect', closeB + `<h2>📝 ${esc(t.title)}</h2><div class="scr fill">${mioHTML(readTesto(t, temaDone(t.id).t || ''))}<h3>Un modelo</h3>${modelloHTML(t)}</div>`); else if (c === 2) await speakList(t.model); else if (c === 0) break; else return;
  }
  await scriviTesto(t);
}
const TESTO_RULE = [['Escribe con tus palabras', 'unas cuantas frases sobre el tema. Las marcas se encienden cuando reconozco cada idea.'], ['Qué reviso', 'las ideas que se piden, los errores más frecuentes de quien habla español, el trato de tú o de usted y cómo se unen las frases.'], ['Qué no puedo ver', 'no soy una persona. Si no señalo nada, no quiere decir que esté perfecto. Por eso al final comparas con un modelo; y si conoces a alguien que hable italiano, enséñaselo.'], ['Corrige antes de ver el modelo', 'reescribir tu propia frase es lo que más enseña.'], ['Nada sale de aquí', 'tu último texto de cada tema se guarda solo en este aparato.']];
async function testoMenu() {
  if (!S.flags.escrito) { S.flags.escrito = 1; save(); await say(['Aquí escribes <b>textos cortos</b>: un mensaje, una nota, una reseña, un correo…', 'Reviso las ideas y los errores más frecuentes. No los veo todos, así que después lo comparas con un modelo.']); }
  let L = S.level;
  for (let i = 0; ;) {
    const O = temiOf(L).map(t => { const d = temaDone(t.id); return [`${d ? d.b >= t.ideas.length ? '✅' : '☑️' : '📝'} ${esc(t.title)}<small>${esc(t.tipo)} · ${esc(t.es)}${d && d.r ? ' · ⭐ reto' : ''}${S.borrador && S.borrador.id === t.id ? ' · ✏️ borrador' : ''}</small>`, () => doTema(t)]; });
    if (S.level > 1) O.push(['Cambiar de nivel', async () => { const k = await choose(LEVELS.slice(1, S.level + 1), { start: L - 1, cls: 'wide' }); if (k >= 0) { L = k + 1; i = 0; } }]);
    O.push(['📘 Cómo funciona', () => panel('panel', closeB + `<h2>📝 Cómo funciona</h2><div class="scr fill">${TESTO_RULE.map(([a, b]) => `<div class="pcard"><b>${a}</b>: ${b}</div>`).join('')}</div>`)]);
    const k = await choose(O.map(o => o[0]), { cls: 'menu wide', start: Math.min(i, O.length - 1), prompt: [`📝 <b>Textos cortos · ${LEVELS[L]}</b>`] }); if (k < 0) return; i = k; await O[k][1]();
  }
}
