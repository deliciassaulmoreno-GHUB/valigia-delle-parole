'use strict';
// ============================================================
//  COSAS REALES: dibuja los papeles de js/carte.js y pregunta qué harías con ellos
// ============================================================
const PICON = { carta: '🍽️', cartel: '🪧', chat: '📱', recibo: '🧾', billete: '🎫', tabla: '📅', etiqueta: '🏷️', folleto: '🎟️', nota: '📝', papel: '📄', formulario: '🖊️', aviso: '📢', anuncio: '📣', web: '💻', cupon: '✂️', correo: '✉️' };
const carteOf = L => CARTE.filter(t => t.lvl === L), cartaOk = t => S.carte[t.id] >= t.qs.length, cartaMark = t => cartaOk(t) ? '✅' : t.id in S.carte ? '☑️' : PICON[t.fmt];
// tr: con la traducción debajo de cada línea
function cartaHTML(t, tr) {
  const out = [], es = l => tr ? `<div class="pes">${esc(l.es)}</div>` : ''; let table = null;
  for (const l of t.ls) {
    if (l.k === '|') {
      const cells = l.it.split(' | ').map(esc), tag = table ? 'td' : 'th'; if (!table) out.push(table = { rows: [] });
      table.rows.push(`<tr>${cells.map(c => `<${tag}>${c}</${tag}>`).join('')}</tr>${tr ? `<tr class="pes"><td colspan="${cells.length}">${esc(l.es)}</td></tr>` : ''}`); continue;
    }
    table = null;
    if (l.k === '$' || l.k === '_') { const [a, b] = l.it.split(' | '); out.push(`<div class="${l.k === '$' ? 'pr' : 'pf'}"><span>${esc(a)}</span><span>${esc(b || '')}</span></div>${es(l)}`); }
    else if (l.k === '>') { const i = l.it.indexOf(': '); out.push(`<div class="pc"><small>${esc(l.it.slice(0, i))}</small><div>${esc(l.it.slice(i + 2))}${es(l)}</div></div>`); }
    else if (l.k === '<') out.push(`<div class="pc yo"><div>${esc(l.it)}${es(l)}</div></div>`);
    else out.push(`<div class="${{ '=': 'pt', '-': 'pl', '.': 'ps', '!': 'pw' }[l.k]}">${esc(l.it)}${es(l)}</div>`);
  }
  return `<div class="papel f-${t.fmt}">${out.map(x => typeof x === 'string' ? x : `<table>${x.rows.join('')}</table>`).join('')}</div>`;
}
const cartaWords = t => `<div class="pwords">${t.words.map(w => `<div><b class="lit">${esc(w.it)}</b> <span class="exe">${esc(w.es)}</span></div>`).join('')}</div>`;
let cartaNow = null;                                     // { t, words }: si están puestas las tres palabras de ayuda
const cartaBody = () => `<div class="lect plect"><div class="pbar2"><button class="pbtn ${cartaNow.words ? 'on' : ''}" data-pw>💡 Tres palabras</button></div><div class="psit">${esc(cartaNow.t.sit)}</div>${cartaNow.words ? cartaWords(cartaNow.t) : ''}${cartaHTML(cartaNow.t)}</div>`;
function cartaHelp() {
  if (!cartaNow) return; const el = [...document.querySelectorAll('.plect')].pop(); if (!el) return; cartaNow.words = !cartaNow.words; sfx('sel'); const y = el.scrollTop, p = el.parentNode, i = [...p.children].indexOf(el); el.outerHTML = cartaBody(); p.children[i].scrollTop = cartaNow.words ? 0 : y;
}
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-pw]')) { e.stopPropagation(); cartaHelp(); } }, true);
const cartaScroll = k => { const el = document.querySelector('#quiz .plect'); if (el) el.scrollTop += k === 'left' ? -90 : 90; };
// El papel entero, con calma, antes de las preguntas. Devuelve false si se deja
const cartaLook = t => new Promise(res => {
  oldToast(); const el = document.createElement('div'); el.className = 'box panel letter carta';
  el.innerHTML = closeB + `<h2>${PICON[t.fmt]} ${esc(t.es)}</h2>${cartaBody()}<div class="hbtn"><button class="btn" data-b="go">✔ Ir a las preguntas</button></div>`; $('#layer').appendChild(el);
  const end = v => { popModal(m); el.remove(); sfx('sel'); res(v); }, m = { key(k) { if (k === 'up' || k === 'down') el.querySelector('.plect').scrollTop += k === 'up' ? -70 : 70; else if (k === 'left' || k === 'right') cartaHelp(); else end(k === 'a'); } };
  el.addEventListener('click', e => { const b = e.target.closest('[data-b]'); if (b) end(b.dataset.b === 'go'); }); pushModal(m);
});
const cartaPanel = (t, head) => panel('panel letter carta', closeB + `<h2>${PICON[t.fmt]} ${esc(t.title)}</h2>${head ? `<div class="small"><b>${head}</b></div>` : ''}<div class="scr txt">${cartaHTML(t, true)}<h3>Palabras para la próxima vez</h3>${cartaWords(t)}</div><div class="hbtn"><button class="btn" data-b="go">Continuar</button></div>`, () => true, { open: a => a.focus('go') });
async function doCarta(t) {
  cartaNow = { t, words: false }; let hits = 0;
  try {
    if (!await cartaLook(t)) return;
    for (const [i, q] of t.qs.entries()) { const o = { full: true, get header() { return `<div class="prog">${PICON[t.fmt]} ${LEVELS[t.lvl]} · pregunta ${i + 1} de ${t.qs.length}</div>${cartaBody()}`; } }; if ((await askQ({ prompt: '', big: esc(q.q), opts: q.o.map(esc), explain: esc(q.why), side: cartaScroll, help: cartaHelp }, o)).ok) hits++; }
  } finally { cartaNow = null; }
  const old = S.carte[t.id]; if (old === undefined) t.qs.forEach((_, i) => pracNote('L', i < hits, t.lvl)); gain(10 * Math.max(0, hits - (old || 0))); S.carte[t.id] = Math.max(old || 0, hits); planNote('L'); save();
  await cartaPanel(t, hits === t.qs.length ? '✅ ¡Te las apañarías perfectamente!' : `📝 ${hits} de ${t.qs.length}. Mira la traducción y vuelve a probar otro día.`);
}
async function carteMenu() {
  if (!S.flags.carte) { S.flags.carte = true; save(); await say([['Giulia', '', 'Aquí hay cartas, carteles, tickets, formularios… como los que verías en Italia.'], ['Giulia', '', 'No hace falta entenderlo todo. Lo importante es <b>saber qué hacer</b>. Si te atascas, pulsa <b>💡 Tres palabras</b>.']]); }
  for (let L = Math.max(1, S.level), i = Math.max(0, carteOf(L).findIndex(t => !cartaOk(t)));;) {
    const l = carteOf(L), more = S.level > 1 ? 1 : 0, c = await choose([...l.map(t => `${cartaMark(t)} ${esc(t.title)}<small>${esc(t.es)}</small>`), ...(more ? [`🎚️ Cambiar de nivel <small>${LEVELS[L]} · ${l.filter(cartaOk).length} de ${l.length}</small>`] : []), 'Volver'], { cls: 'menu wide', start: i });
    if (l[c]) { i = c; const t = l[c]; if (cartaOk(t)) { const r = await choose(['Leerlo otra vez', 'Ver con traducción', 'Volver'], { cls: 'menu' }); if (r === 0) await doCarta(t); else if (r === 1) await cartaPanel(t); } else await doCarta(t); }
    else if (more && c === l.length) { const k = await choose(LEVELS.slice(1, S.level + 1), { cls: 'menu', start: L - 1 }); if (k >= 0) { L = k + 1; i = 0; } } else return;
  }
}
