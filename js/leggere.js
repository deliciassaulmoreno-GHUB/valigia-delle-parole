'use strict';
// ============================================================
//  LECTOR DE HISTORIAS CORTAS: cada palabra se puede tocar para ver qué significa.
//  Textos en storie.js y storie2.js; qué palabra es cada forma, en forme.js.
// ============================================================
const STORIE = []; {
  let lvl = 0, n = 0, t;
  for (const l of (STORIE_TEXT + STORIE2_TEXT).split('\n')) {
    if (!l) continue; if (l[0] === '@') { lvl = +l.slice(1); n = 0; continue; }
    const p = l.replace(/^(#H |\?)/, '').split(' // ');
    if (l.startsWith('#H ')) STORIE.push(t = { id: `H${lvl}_${++n}`, lvl, title: p[0], es: p[1], ls: [], qs: [] }); else if (l[0] === '?') t.qs.push({ q: p[0], o: p.slice(1, 5), why: p[5] }); else t.ls.push({ raw: p[0], it: p[0].replace(/\{[^}]*\}/g, ''), es: p[1] });
  }
}
const FORME = new Map(), PER_IT = new Map(VOCAB.map(e => [e.it, e])), norma = s => s.toLowerCase().replace(/’/g, "'");
const voce = d => d === '-' ? null : d[0] === '=' ? { glosa: d.slice(1) } : PER_IT.get(d);
for (const l of FORME_TEXT.trim().split('\n')) { const i = l.lastIndexOf(': '), d = i < 0 ? l : i ? l.slice(0, i) : '-', f = i < 0 ? [norma(l).replace(/^(il|lo|la|i|gli|le|un|una) |^l'/, '')] : l.slice(i + 2).split(','); for (const x of f) FORME.set(x, d); }
// Parte una frase en trozos [texto, palabra]: la palabra es una entrada del diccionario, { glosa } o null. La expresión más larga gana
function pezzi(raw) {
  const T = [...raw.matchAll(/(\p{L}+[’']?)(\{[^}]*\})?|[^\p{L}{]+/gu)].map(m => ({ s: m[1] || m[0], w: m[1] && norma(m[1]), k: m[2] && m[2].slice(1, -1) })), out = [];
  for (let i = 0; i < T.length;) {
    if (!T[i].w) { out.push([T[i++].s, null]); continue; } if (T[i].k) { out.push([T[i].s, voce(T[i++].k)]); continue; }
    let best = null, end = i + 1; for (let j = i, f = '', n = 0; j < T.length && n < 7; j++) { if (!T[j].w) { if (T[j].s === ' ') continue; break; } if (T[j].k) break; f += (f ? ' ' : '') + T[j].w; n++; if (FORME.has(f)) { best = f; end = j + 1; } }
    out.push([T.slice(i, end).map(x => x.s).join(''), best ? voce(FORME.get(best)) : undefined]); i = end;
  }
  return out;
}
const storyWords = t => t.ws || (t.ws = [...new Set(t.ls.flatMap(l => pezzi(l.raw)).map(p => p[1]).filter(e => e && e.id))]);
// Se conoce si ya se ha acertado, o si es de un nivel ya superado y no se ha fallado
const knowsWord = e => { const k = S.known[e.id]; return k && (k.m > 0 || k.ko) ? k.m > 0 : e.lvl < S.level; };
const storyNew = t => storyWords(t).filter(e => !S.known[e.id] && e.lvl >= S.level), storyPct = t => { const w = storyWords(t); return w.filter(knowsWord).length / w.length; };
// Primero las que no se han leído, y entre ellas las que se entienden casi enteras pero enseñan algo (alrededor del 95 %)
function storyList() { const read = t => t.id in S.reads ? 1 : 0; return STORIE.filter(t => t.lvl <= Math.max(1, S.level)).map(t => ({ t, pct: storyPct(t) })).sort((a, b) => read(a.t) - read(b.t) || Math.abs(a.pct - .95) - Math.abs(b.pct - .95)); }
async function storyMenu() {
  for (;;) {
    let l = storyList(); const read = x => x.t.id in S.reads, big = S.level >= 3;
    if (big) {                                           // son muchas: primero el nivel, con la que mejor viene ahora arriba
      const top = l.find(x => x.t.lvl >= S.level - 1), lv = [...new Set(l.map(x => x.t.lvl))].sort((a, b) => b - a), of = n => l.filter(x => x.t.lvl === n);
      const c = await choose([`⭐ ${esc(top.t.title)}<small><b>Para ti ahora</b> · ${LEVELS[top.t.lvl]} · ${esc(top.t.es)}<br>Conoces el ${Math.round(top.pct * 100)} %</small>`, ...lv.map(n => `📗 Historias de ${LEVELS[n]}<small>${of(n).filter(read).length} de ${of(n).length} leídas</small>`), 'Volver'], { cls: 'menu wide' });
      if (c === 0) { await doStory(top.t); continue; } if (c < 0 || c > lv.length) return; l = of(lv[c - 1]);
    }
    const c = await choose([...l.map((x, i) => { const { t, pct } = x, w = storyNew(t).length; return `${read(x) ? S.reads[t.id] >= t.qs.length ? '✅' : '📝' : i ? '📗' : '⭐'} ${esc(t.title)}<small>${i || read(x) ? '' : `<b>${big ? 'Empieza por esta' : 'Para ti ahora'}</b> · `}${LEVELS[t.lvl]} · ${esc(t.es)}<br>Conoces el ${Math.round(pct * 100)} %${w ? ` · ${w} ${w === 1 ? 'nueva' : 'nuevas'}` : ''}</small>`; }), 'Volver'], { cls: 'menu wide' });
    if (!l[c]) { if (big) continue; return; } await doStory(l[c].t);
  }
}

// ---------- leer ----------
const storySay = '<button class="btn2" data-tutto>🔊 Escuchar entero</button>', storyPlay = async (el, t) => { for (const l of t.ls) if (!el.isConnected || !await speak(l.it)) break; };      // frase a frase: algunas voces se cortan con textos largos
// Devuelve las palabras consultadas, o null si se deja a medias
function storyPanel(t) {
  oldToast(); return new Promise(res => {
    const seen = new Set(), news = new Set(storyNew(t)), ws = [], el = document.createElement('div'); el.className = 'box panel letter story';
    const line = l => pezzi(l.raw).map(([s, e]) => { if (!e) return esc(s); ws.push([s, e]); return `<span class="sw${news.has(e) ? ' new' : ''}" data-w="${ws.length - 1}">${esc(s)}</span>`; }).join('');
    el.innerHTML = closeB + `<h2>📗 ${esc(t.title)}</h2><div class="small">${esc(t.es)} · ${storySay}</div><div class="scr txt">${t.ls.map(l => `<div class="lt"><span class="lit">${line(l)}</span></div>`).join('')}</div><div class="hbtn"><button class="btn" data-b="go">Ir a las preguntas</button></div><div class="swinfo"></div>`; $('#layer').appendChild(el);
    const info = el.querySelector('.swinfo'), scr = el.querySelector('.scr'), sp = [...el.querySelectorAll('.sw')]; let at = -1, tm = 0;
    info.innerHTML = `<small>${TOUCH ? 'Toca una palabra' : 'Toca una palabra o usa ◀ ▶'} para ver qué significa.${news.size ? ' Las subrayadas son nuevas.' : ''}</small>`;
    const show = (i, move) => {
      if (sp[at]) sp[at].classList.remove('on'); at = i; const [s, e] = ws[i]; clearTimeout(tm); if (e.id) { if (move) tm = setTimeout(() => seen.add(e), 900); else seen.add(e); }      // con las flechas se pasa por encima de muchas: cuenta donde te paras
      sp[i].classList.add('on'); info.innerHTML = e.id ? `<b>${esc(e.it)}</b> = ${esc(e.es)}` : `<b>${esc(s)}</b> = ${esc(e.glosa)}`; if (move) sp[i].scrollIntoView({ block: 'center' });
    };
    const end = v => { clearTimeout(tm); popModal(m); el.remove(); hush(); sfx('sel'); res(v); };
    const m = { key(k) {
      if (k === 'up' || k === 'down') scr.scrollTop += k === 'up' ? -70 : 70; else if (k === 'left' || k === 'right') { if (sp.length) show((at + (k === 'left' ? sp.length - (at < 0 ? 0 : 1) : 1)) % sp.length, true); }
      else if (k === 'a') end([...seen]); else if (k === 'b' || k === 'start') end(null);
    } };
    el.addEventListener('click', ev => { if (ev.target.closest('.close')) return end(null); if (ev.target.closest('[data-b="go"]')) return end([...seen]); if (ev.target.closest('[data-tutto]')) return storyPlay(el, t); const w = ev.target.closest('.sw'); if (w) show(+w.dataset.w); }); pushModal(m);
  });
}
const STORY_ADD = 6;                                     // palabras que se ofrecen al terminar: pocas, para que no se acumulen
async function doStory(t) {
  const seen = await storyPanel(t); if (!seen) return; let hits = 0; const body = `<div class="lect">${t.ls.map(l => esc(l.it)).join('<br>')}</div>`;
  for (const [i, q] of t.qs.entries()) { const r = await askQ({ prompt: '', big: esc(q.q), opts: q.o.map(esc), explain: esc(q.why) }, { full: true, header: `<div class="prog">${LEVELS[t.lvl]} · pregunta ${i + 1} de ${t.qs.length}</div>${body}` }); if (r.ok) hits++; }
  if (!(t.id in S.reads)) t.qs.forEach((_, i) => pracNote('L', i < hits, t.lvl)); gain(10 * Math.max(0, hits - (S.reads[t.id] || 0))); S.reads[t.id] = Math.max(S.reads[t.id] || 0, hits); planNote('L');
  for (const e of seen) { const k = S.known[e.id]; if (k && k.due > Date.now()) k.due = Date.now(); } save();      // lo consultado que ya se estudiaba vuelve antes al repaso, sin perder estrellas
  await panel('panel letter story', closeB + `<h2>📗 ${esc(t.title)}</h2><div class="small"><b>${hits === t.qs.length ? '✅ ¡Superado!' : '📝 Casi:'} ${hits} de ${t.qs.length}</b> · ${storySay}</div><div class="scr txt">${t.ls.map(l => `<div class="lt"><span class="lit">${esc(l.it)}</span> ${spkBtn(l.it)}<div class="exe">${esc(l.es)}</div></div>`).join('')}</div><div class="hbtn"><button class="btn" data-b="go">Continuar</button></div>`, () => true, { open: a => { a.focus('go'); a.el.querySelector('[data-tutto]').onclick = () => { storyPlay(a.el, t); }; } }); hush();
  const add = storyWords(t).filter(e => !S.known[e.id] && (seen.includes(e) || e.lvl >= S.level)).sort((a, b) => seen.includes(b) - seen.includes(a) || a.lvl - b.lvl).slice(0, STORY_ADD), one = add.length === 1;
  if (add.length && await choose(['Sí, añadirlas', 'Ahora no'], { prompt: { who: 'Giulia', es: `¿Añadimos ${one ? 'esta palabra' : 'estas palabras'} a tu diccionario?<br>${add.map(e => `<b>${esc(e.it)}</b> ${esc(e.es)}`).join(' · ')}` } }) === 0) { add.forEach(e => learn(e.id)); sfx('learn'); save(); toast(`📖 ${one ? 'Una palabra nueva' : `${add.length} palabras nuevas`} en tu diccionario`); }
}
