'use strict';
// ============================================================
//  MOTOR: lienzo, entrada (teclado, táctil, mando), diálogos, preguntas y paneles
// ============================================================
const W = 240, H = 160, VW = 15, VH = 10, K = 4;
const out = document.getElementById('screen'); out.width = W * K; out.height = H * K;
const octx = out.getContext('2d'); octx.imageSmoothingEnabled = false;
const cv = mkCanvas(W, H), ctx = cv.getContext('2d'); ctx.imageSmoothingEnabled = false;
const $ = s => document.querySelector(s), sleep = ms => new Promise(r => setTimeout(r, ms));
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
let S = null;                                              // partida
const G = { scene: 'title', map: null, mapId: null, mv: null, busy: false, lock: false, t: 0, battle: null, fade: 0, tr: null, fx: [], door: null, pass: null, stepN: 0, turn: 0, bump: 0, music: null };

// ---------- entrada ----------
const KEYMAP = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', KeyZ: 'a', Enter: 'a', Space: 'a', KeyX: 'b', Escape: 'b', Backspace: 'b', KeyM: 'start', Tab: 'start' };
const DIRK = ['up', 'down', 'left', 'right'], held = {}, TOUCH = matchMedia('(pointer: coarse)').matches;
let padDir = null, padId = 0, padRep = 0;
const modals = [], pushModal = m => modals.push(m), popModal = m => { const i = modals.indexOf(m); if (i >= 0) modals.splice(i, 1); };
function press(k) { const top = modals[modals.length - 1]; if (top) return top.key(k); if (G.scene === 'map' && !G.busy) mapPress(k); }
const inField = e => /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName);
document.addEventListener('keydown', e => {
  if (inField(e)) { if (e.key === 'Escape') e.target.blur(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Shift') held.run = true;
  const k = KEYMAP[e.code] || KEYMAP[e.key]; if (!k) return;             // los mandos de TV mandan key sin code
  e.preventDefault(); held[k] = held[k] || performance.now();
  if (e.repeat && !DIRK.includes(k)) return; press(k);
});
document.addEventListener('keyup', e => { if (e.key === 'Shift') held.run = false; const k = KEYMAP[e.code] || KEYMAP[e.key]; if (k) held[k] = false; });
addEventListener('blur', () => { for (const k in held) held[k] = false; });
// Cruceta: se puede deslizar el pulgar de una flecha a otra sin levantarlo, como en una consola
{ const dp = $('.dpad'), way = e => { const r = dp.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, a = Math.abs(x), b = Math.abs(y); return a > b * 1.25 ? (x < 0 ? 'left' : 'right') : b > a * 1.25 ? (y < 0 ? 'up' : 'down') : padDir || (a > b ? (x < 0 ? 'left' : 'right') : y < 0 ? 'up' : 'down'); };
  const set = k => { if (k === padDir) return; if (padDir) held[padDir] = false; padDir = k; dp.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.k === k)); if (k) { held[k] = performance.now(); padRep = held[k] + 400; } };
  dp.addEventListener('pointerdown', e => { e.preventDefault(); try { dp.setPointerCapture(e.pointerId); } catch (x) { } padId = e.pointerId; set(way(e)); press(padDir); });
  dp.addEventListener('pointermove', e => { if (padDir && e.pointerId === padId) set(way(e)); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => dp.addEventListener(ev, e => { if (e.pointerId === padId) set(null); })); addEventListener('blur', () => set(null)); }
document.querySelectorAll('#pad .abtn button').forEach(b => {
  const k = b.dataset.k;
  b.addEventListener('pointerdown', e => { e.preventDefault(); held[k] = performance.now(); if (k === 'b' && G.scene === 'map' && !modals.length) held.run = true; else press(k); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => { held[k] = false; if (k === 'b') held.run = false; }));
});
// Mando: cruceta o palanca, A (abajo) aceptar, B (derecha) volver y correr, Start menú
const PADB = { 12: 'up', 13: 'down', 14: 'left', 15: 'right', 0: 'a', 1: 'b', 9: 'start', 8: 'start' }, padOld = {};
function pollPad() {
  if (padDir && modals.length && performance.now() > padRep) { padRep = performance.now() + 110; press(padDir); }      // en los menús, la cruceta mantenida repite
  const p = navigator.getGamepads && [...navigator.getGamepads()].find(Boolean); if (!p) return;
  const now = {}; for (const i in PADB) if (p.buttons[i] && p.buttons[i].pressed) now[PADB[i]] = 1;
  const [x = 0, y = 0] = p.axes; if (x < -.5) now.left = 1; if (x > .5) now.right = 1; if (y < -.5) now.up = 1; if (y > .5) now.down = 1;
  for (const k of ['up', 'down', 'left', 'right', 'a', 'b', 'start']) {
    if (now[k] && !padOld[k]) { padOld[k] = performance.now(); held[k] = padOld[k]; if (k === 'b' && G.scene === 'map' && !modals.length) held.run = true; else press(k); }
    else if (now[k] && DIRK.includes(k) && modals.length && performance.now() - padOld[k] > 380) { padOld[k] = performance.now() - 260; press(k); }
    else if (!now[k] && padOld[k]) { padOld[k] = 0; held[k] = false; if (k === 'b') held.run = false; }
  }
}
function waitKey(keys = ['a', 'b'], el) { return new Promise(res => { const m = { key(k) { if (keys.includes(k)) { popModal(m); res(k); } else if (el && (k === 'up' || k === 'down')) el.scrollTop += k === 'up' ? -90 : 90; } }; pushModal(m); }); }

// ---------- diálogo ----------
const spkBtn = (t, who) => `<button class="spk" data-say="${esc(t)}"${who ? ` data-who="${esc(who)}"` : ''} aria-label="Escuchar">🔊</button>`;
document.addEventListener('click', e => { const s = e.target.closest('[data-say]'); if (s) { e.stopPropagation(); speak(s.dataset.say, { who: s.dataset.who }); } }, true);
const asLine = l => Array.isArray(l) ? (l.length === 1 ? { txt: l[0] } : l.length === 3 ? { who: l[0], it: l[2] ? l[1] : '', es: l[2] || l[1] } : { it: l[0], es: l[1] }) : typeof l === 'string' ? { txt: l } : l;
const lineHTML = (l, open) => (l.who ? `<div class="who">${esc(l.who)}</div>` : '') + (l.txt ? `<div class="txt">${l.txt}</div>` : '') + (l.it ? `<div class="it">${esc(l.it)} ${spkBtn(l.it, l.who)}</div>` : '') + (l.es ? (open || !l.it ? `<div class="es">${l.es}</div>` : '<div class="es hid">👁 Ver la traducción</div>') : '');
$('#dialog').addEventListener('click', e => { if (!e.target.closest('.spk')) press('a'); });
// En A2 la traducción se pide: primero se intenta entender
const hideTr = () => S && (S.opts.trad === 1 || (S.opts.trad === undefined && S.level >= 2));
// Las letras salen una a una, a los tres ritmos de los juegos de la época; A o un toque completa la frase
const TXT_MS = [134, 67, 17, 0], CALMO = matchMedia('(prefers-reduced-motion: reduce)').matches, textV = () => S && TXT_MS[S.opts.text] !== undefined ? S.opts.text : CALMO ? 3 : 2;
function typeOut(box) {
  const ms = TXT_MS[textV()], L = [], w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT); if (!ms) return; while (w.nextNode()) if (!w.currentNode.parentElement.closest('.who,.spk,.next,.hid')) L.push(w.currentNode);
  const P = L.map(n => { const s = [...n.data], a = document.createTextNode(''), b = document.createElement('span'); b.className = 'tw'; b.textContent = n.data; n.replaceWith(a, b); return { s, a, b }; }), t0 = performance.now(); box.classList.add('tipo');
  return new Promise(res => {
    const end = () => { P.forEach(p => { p.a.data = p.s.join(''); p.b.remove(); }); box.classList.remove('tipo'); popModal(m); res(); }, m = { key(k) { if (k === 'a' || k === 'b') end(); } }; pushModal(m);
    const go = () => { if (!modals.includes(m)) return box.classList.remove('tipo'); let n = (performance.now() - t0) / ms | 0; for (const p of P) { const k = Math.min(n, p.s.length); if (p.n !== k) { p.n = k; p.a.data = p.s.slice(0, k).join(''); p.b.textContent = p.s.slice(k).join(''); } n -= k; if (k < p.s.length) return requestAnimationFrame(go); } end(); }; go();
  });
}
// lines: lista de textos en español, [italiano, español] o [quién, italiano, español]
async function say(lines, who) {
  const box = $('#dialog');
  for (let l of lines) {
    l = asLine(l); if (who && !l.who) l.who = who; const hid = hideTr() && l.it && l.es;
    box.innerHTML = lineHTML(l, !hid) + '<div class="next">▼</div>'; box.classList.remove('hidden'); box.scrollTop = 0;
    if (l.it && S && S.opts.voice) speak(l.it, { who: l.who });
    await typeOut(box);
    if (hid) { const k = await waitKey(['a', 'b'], box); if (k === 'a') { box.innerHTML = lineHTML(l, true) + '<div class="next">▼</div>'; await waitKey(['a', 'b'], box); } } else await waitKey(['a', 'b'], box);
    sfx('sel');
  }
  box.classList.add('hidden');
}
function choose(opts, { prompt = null, cancel = true, cls = '', start = 0 } = {}) {
  oldToast(); return new Promise(res => {
    const box = $('#dialog'); if (prompt) { box.innerHTML = lineHTML(asLine(prompt), true); box.classList.remove('hidden'); }
    const el = document.createElement('div'); el.className = 'box choice ' + cls; $('#layer').appendChild(el);
    let i = start; const n = opts.length;
    const render = () => { el.innerHTML = opts.map((o, j) => `<div class="${j === i ? 'sel' : ''}" data-i="${j}">${o}</div>`).join(''); const s = el.children[i]; if (s && el.scrollHeight > el.clientHeight) s.scrollIntoView({ block: 'nearest' }); };
    const done = v => { popModal(m); el.remove(); if (prompt) box.classList.add('hidden'); sfx('sel'); res(v); };
    const m = { key(k) { if (k === 'up') i = (i + n - 1) % n; else if (k === 'down') i = (i + 1) % n; else if (k === 'a') return done(i); else if ((k === 'b' || k === 'start') && cancel) return done(-1); else return; render(); sfx('sel'); } };
    el.addEventListener('click', e => { const d = e.target.closest('[data-i]'); if (d) done(+d.dataset.i); }); render(); pushModal(m);
  });
}
let toastT, toastAt = 0; const oldToast = () => { clearTimeout(toastT); toastT = setTimeout(() => $('#toast').classList.add('hidden'), Math.max(0, toastAt + 1200 - performance.now())); };      // al abrir un menú no lo tapa
function toast(html, ms = 2600) { toastAt = performance.now(); const t = $('#toast'); t.innerHTML = html; t.classList.remove('hidden'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.add('hidden'), ms); }

// ---------- paneles con botones: se manejan con el dedo, el ratón, las flechas o el mando ----------
// html con elementos [data-b="nombre"]; on(nombre, api) devuelve true (o un valor) para cerrar
function panel(cls, html, on = () => true, { back = 'x', open } = {}) {
  oldToast(); return new Promise(res => {
    const el = document.createElement('div'); el.className = 'box ' + cls; el.innerHTML = html; $('#layer').appendChild(el); let i = -1;
    const bs = () => [...el.querySelectorAll('[data-b]')].filter(b => !b.disabled && b.offsetParent !== null), mark = () => { el.querySelectorAll('.foc').forEach(b => b.classList.remove('foc')); const b = bs()[i]; if (b) { b.classList.add('foc'); b.scrollIntoView({ block: 'nearest' }); } };
    const api = { el, set(q, h) { el.querySelector(q).innerHTML = h; mark(); }, close(v) { if (!el.isConnected) return; popModal(m); el.remove(); res(v); }, focus(name) { i = bs().findIndex(b => b.dataset.b === name); mark(); } };
    const act = async name => { if (name === back) return api.close(back); const r = await on(name, api); if (r !== undefined && r !== false) api.close(r === true ? name : r); };
    const m = { key(k) {
      if (k === 'b' || k === 'start') { sfx('sel'); return act(back); } const L = bs();
      if (k === 'a') { if (L[i]) { sfx('sel'); act(L[i].dataset.b); } else if (L.length === 1) act(L[0].dataset.b); else { i = 0; mark(); } return; }
      if (!L.length) { el.scrollTop += k === 'up' ? -90 : 90; return; }
      if (i < 0 || !L[i]) i = k === 'up' || k === 'left' ? L.length - 1 : 0;
      else { // el más cercano en esa dirección
        const c = L[i].getBoundingClientRect(), [dx, dy] = DIRS[k], cx = c.left + c.width / 2, cy = c.top + c.height / 2; let best = 1e9, q = -1;
        L.forEach((b, j) => { if (j === i) return; const r = b.getBoundingClientRect(), x = r.left + r.width / 2 - cx, y = r.top + r.height / 2 - cy, f = x * dx + y * dy, s = Math.abs(x * dy) + Math.abs(y * dx); if (f > 4 && f + s * 2.2 < best) { best = f + s * 2.2; q = j; } });
        if (q >= 0) i = q; else { const sc = L[i].closest('.scr') || el.querySelector('.scr') || el; sc.scrollTop += k === 'up' ? -90 : k === 'down' ? 90 : 0; }
      } mark(); } };
    el.addEventListener('click', e => { if (e.target.closest('.spk')) return; const b = e.target.closest('[data-b]'); if (b && !b.disabled) { sfx('sel'); act(b.dataset.b); } });
    pushModal(m); if (open) open(api);
  });
}
const closeB = '<button class="close" data-b="x" aria-label="Cerrar">✖</button>';
const info = (cls, html) => panel(cls, '<div class="scr">' + html + '</div><div class="hint" data-b="ok">Seguir ▸</div>', () => true, { back: 'ok', open: a => a.el.addEventListener('click', e => { if (!e.target.closest('.spk,[data-b]')) a.close('ok'); }) });

// ---------- preguntas ----------
const exitBtn = o => o.flee ? '<button class="qx">🏃 Huir</button>' : o.quit ? '<button class="qx" aria-label="Salir">✖</button>' : '';
// q: { prompt, big, sub, opts (la primera es la buena), explain, speak, auto, after, entry, play (al abrirse), side (qué hacen ◀ y ▶), help (botón B) }
function askQ(q, o = {}) {
  return new Promise(res => {
    const el = $('#quiz'), idx = o.fixed ? q.opts.map((_, i) => i) : shuffle(q.opts.map((_, i) => i)), ans = G.ans = idx.indexOf(0), n = idx.length, total = n + (o.dontKnow ? 1 : 0), long = !!q.side || q.opts.some(t => t.replace(/<[^>]+>/g, '').length > 24);
    el.className = 'box' + (o.full ? ' full' : '') + (long ? ' one' : ''); let i = 0, answered = false, drawn = false; const cols = long ? 1 : 2;
    const render = () => { const top = drawn && (el.querySelector('.lect') || {}).scrollTop; drawn = true; el.innerHTML = exitBtn(o) + (o.header || '') + `<div class="qp">${q.prompt}</div>` + (q.big ? `<div class="qbig">${q.big}${q.speak && !q.auto ? ' ' + spkBtn(q.speak) : ''}</div>` : '') + (q.auto ? `<div class="qbig">${spkBtn(q.speak).replace('class="spk"', 'class="spk hear"')}</div>` : '') + (q.sub ? `<div class="qsub">${q.sub}</div>` : '')
      + `<div class="opts">${idx.map((t, j) => `<div class="opt ${j === i ? 'sel' : ''}" data-i="${j}">${q.opts[t]}</div>`).join('')}${o.dontKnow ? `<div class="opt dk ${i === n ? 'sel' : ''}" data-i="${n}">No lo sé 🤔</div>` : ''}</div>`; if (top) el.querySelector('.lect').scrollTop = top; };
    const m = { key(k) { if (answered) return;
      if (q.side && (k === 'left' || k === 'right')) return q.side(k); if (k === 'left') i = (i + total - 1) % total; else if (k === 'right') i = (i + 1) % total; else if (k === 'up') i = (i + total - cols) % total; else if (k === 'down') i = i + cols < total ? i + cols : i % cols; else if (k === 'a') return answer(i); else if (k === 'b' && (o.flee || o.quit)) return flee(); else if (k === 'b' && q.help) return q.help(); else return; sfx('sel'); render(); } }, flee = () => { popModal(m); el.classList.add('hidden'); hush(); res({ flee: true }); };
    async function answer(j) {
      answered = true; popModal(m); if (q.side) hush(); const ok = j === ans, chosen = j < n ? idx[j] : -1;
      if (o.quiet) { el.classList.add('hidden'); return res({ ok, chosen }); }
      el.querySelectorAll('.opt').forEach((d, k) => { d.classList.remove('sel'); if (k === ans) d.classList.add('good'); else if (k === j) d.classList.add('bad'); });
      sfx(ok ? 'ok' : 'ko'); if (S && S.opts.voice && q.after) speak(q.after);
      await feedback(el, ok, q, chosen); el.classList.add('hidden'); res({ ok, chosen });
    }
    el.onclick = e => { if (e.target.closest('.spk')) return; if (e.target.closest('.qx')) return answered ? press('a') : flee(); const d = e.target.closest('[data-i]'); if (!answered && d) answer(+d.dataset.i); else if (answered) press('a'); };
    render(); el.classList.remove('hidden'); pushModal(m); if (q.auto) speak(q.speak); if (q.play) q.play();
  });
}
async function feedback(el, ok, q, chosen = -1, head) {
  const fb = document.createElement('div'); fb.className = 'fb ' + (ok ? 'ok' : 'ko');
  fb.innerHTML = (head || (ok ? '<b>Esatto! ✓</b> ' : `<b>Quasi! ✗</b> Era <b class="k">${q.opts ? q.opts[0] : esc(q.ans)}</b>. `)) + (q.explain || '') + (!ok && q.src && q.src[chosen] ? `<div class="small">${esc(q.src[chosen].it)} = ${esc(q.src[chosen].es)}</div>` : '') + (q.after ? ' ' + spkBtn(q.after) : '') + '<span class="next">▼</span>';
  el.appendChild(fb); await waitKey(); fb.remove();
}
// Fichas para ordenar una frase. alts: otros órdenes válidos
function askTiles(q, o = {}) {
  return new Promise(res => {
    const el = $('#quiz'), words = G.tiles = q.words, bank = shuffle(words.map((w, i) => i)), sel = []; el.className = 'box build full'; let i = 0, end = false;
    if (bank.every((b, j) => words[b] === words[j]) && bank.length > 1) bank.reverse();
    const items = () => [...bank.map(b => 't' + b), 'undo', 'go'];
    const render = c => { const L = items(); el.innerHTML = exitBtn(o) + (o.header || '') + `<div class="qp">${q.prompt}</div><div class="qsub big">${q.big}</div><div class="slot ${c || ''}">${sel.map(b => `<button class="tile" data-u="${b}">${esc(words[b])}</button>`).join('') || '<span class="ph">Toca las palabras en orden</span>'}</div><div class="bank">${bank.map((b, j) => `<button class="tile ${sel.includes(b) ? 'used' : ''} ${j === i ? 'sel' : ''}" data-i="${j}">${esc(words[b])}</button>`).join('')}</div><div class="bgo"><button class="btn2 ${L[i] === 'undo' ? 'sel' : ''}" data-i="${bank.length}">⌫ Quitar</button><button class="btn2 ${L[i] === 'go' ? 'sel' : ''}" data-i="${bank.length + 1}" ${sel.length === words.length ? '' : 'disabled'}>✓ Comprobar</button></div>`; };
    const act = j => { const L = items()[j]; if (L === 'undo') sel.pop(); else if (L === 'go') { if (sel.length === words.length) return check(); } else { const b = +L.slice(1); if (sel.includes(b)) sel.splice(sel.indexOf(b), 1); else sel.push(b); if (sel.length === words.length) i = bank.length + 1; } sfx('sel'); render(); };
    async function check() { end = true; popModal(m); const t = sel.map(b => words[b]).join(' '), ok = [q.ans, ...(q.alts || [])].includes(t); render(ok ? 'good' : 'bad'); sfx(ok ? 'ok' : 'ko'); if (S.opts.voice) speak(q.after); await feedback(el, ok, q); el.classList.add('hidden'); res({ ok }); }
    const m = { key(k) { const n = items().length; if (end) return; if (k === 'left') i = (i + n - 1) % n; else if (k === 'right') i = (i + 1) % n; else if (k === 'up') i = Math.max(0, i - 4); else if (k === 'down') i = Math.min(n - 1, i + 4); else if (k === 'a') return act(i); else if (k === 'b') return sel.length ? act(bank.length) : flee(); else return; sfx('sel'); render(); } }, flee = () => { if (!o.flee && !o.quit) return; popModal(m); el.classList.add('hidden'); res({ flee: true }); };
    el.onclick = e => { if (end) { if (!e.target.closest('.spk')) press('a'); return; } if (e.target.closest('.qx')) return flee(); const u = e.target.closest('[data-u]'); if (u) { sel.splice(sel.indexOf(+u.dataset.u), 1); return render(); } const d = e.target.closest('[data-i]'); if (d && !d.disabled) act(+d.dataset.i); };
    render(); el.classList.remove('hidden'); pushModal(m);
  });
}

// ---------- pantalla ----------
function fit() {
  const w = $('#wrap'), cs = getComputedStyle(document.body), inset = k => parseFloat(cs['padding' + k]) || 0, T = inset('Top'), B = inset('Bottom'), L = inset('Left'), R = inset('Right'), HH = innerHeight - T - B, tall = TOUCH && innerHeight > innerWidth, side = TOUCH && !tall;
  document.body.classList.toggle('touch', TOUCH); document.body.classList.toggle('tall', tall); document.body.classList.toggle('side', side);
  if (tall) { w.style.cssText = `transform:none;left:0;top:${T}px;width:${innerWidth}px;height:${HH - $('#pad').offsetHeight}px;--s:${innerWidth / 720};--ch:${innerWidth * 2 / 3}px`; return; }
  const free = innerWidth - L - R - (side ? 280 : 0), s = Math.min(free / 728, HH / 488); document.body.style.setProperty('--z', side ? Math.max(1, Math.min(1.45, .95 / s)) : 1);      // móvil en horizontal: los textos y menús crecen para poder leerse
  w.style.cssText = `transform:scale(${s});left:${(innerWidth + L - R - 720 * s) / 2}px;top:${T + Math.max(4 * s, (HH - 480 * s) / 2)}px`;
}
// En el iPhone el teclado empuja la página y a veces no la devuelve: se recoloca al cerrarlo, al volver y al girar
const typing = () => TOUCH && document.activeElement && document.activeElement.tagName === 'INPUT';
function settle() { if (typing()) return; for (const n of [document.documentElement, document.body, $('#wrap')]) if (n.scrollTop || n.scrollLeft) n.scrollTop = n.scrollLeft = 0; if (scrollX || scrollY || (window.visualViewport && visualViewport.offsetTop > 0)) scrollTo(0, 0); fit(); }
const settleSoon = () => [0, 120, 400, 900].forEach(t => setTimeout(settle, t));
for (const ev of ['orientationchange', 'pageshow', 'focusout']) addEventListener(ev, settleSoon);
document.addEventListener('visibilitychange', () => { if (!document.hidden) settleSoon(); });
addEventListener('resize', settle); addEventListener('scroll', settle); $('#wrap').addEventListener('scroll', settle);
if (window.visualViewport) visualViewport.addEventListener('resize', settleSoon);
addEventListener('click', e => { if (typing() && e.target.tagName !== 'INPUT' && !e.target.closest('#quiz')) { document.activeElement.blur(); settleSoon(); } }, true);
fit();
let lastT = performance.now();
function frame(now) { requestAnimationFrame(frame); const dt = Math.min(50, now - lastT); lastT = now; G.t += dt; pollPad(); guardFrame(() => drawScene(dt)); octx.drawImage(cv, 0, 0, W * K, H * K); drawFx(); }
function drawScene(dt) {
  const s = G.scene;                                       // cada escena, en 3D si está encendido y, si no, la de siempre
  if (s === 'map' && G.map) { updateMap(dt); if (!TRES.map3D()) drawMap(); } else if (s === 'battle' && G.battle) { if (!TRES.battle3D()) drawBattle(); } else if (s === 'trip' && G.trip) { if (!TRES.trip3D()) drawTrain(); } else if (s === 'title') { if (!TRES.title3D()) drawTitle(); } else TRES.hide();
  if (G.fade > 0) { ctx.fillStyle = `rgba(0,0,0,${G.fade})`; ctx.fillRect(0, 0, W, H); }
}
async function fadeTo(v, ms = 268) { const s = G.fade, t0 = performance.now(); for (;;) { const k = Math.min(1, (performance.now() - t0) / ms); G.fade = s + (v - s) * k; if (k >= 1) break; await sleep(16); } }
// Pasos al combate, por encima de las dos vistas: dos fundidos a gris, la pantalla cortada en líneas (animales) o ruedas que la borran (retos), y el telón que se abre
const fxc = $('#fx'), fctx = fxc.getContext('2d'); let fxSnap = null;
const trans = (k, ms) => new Promise(r => { G.tr = { k, ms, r, t0: performance.now() }; });
const RUOTA = [0, 16, 32, 8, 24];
function drawFx() {
  const f = G.tr; fxc.classList.toggle('hidden', !f); if (!f) return; const p = Math.min(1, (performance.now() - f.t0) / f.ms), g = fctx, FW = fxc.width, FH = fxc.height, u = FW / W; g.clearRect(0, 0, FW, FH);
  if (f.k === 'gray') { g.fillStyle = `rgba(90,90,90,${1 - Math.abs(p * 2 % 1 * 2 - 1)})`; g.fillRect(0, 0, FW, FH); }
  else if (f.k === 'slice') {
    if (!f.on) { f.on = 1; fxSnap = fxSnap || mkCanvas(FW, FH); const s = fxSnap.getContext('2d'), c3 = $('#screen3'); s.imageSmoothingEnabled = false; s.drawImage(c3.classList.contains('hidden') ? cv : c3, 0, 0, FW, FH); }
    g.fillStyle = '#000'; g.fillRect(0, 0, FW, FH); const d = p * p * FW; for (let y = 0; y < H; y++) g.drawImage(fxSnap, 0, y * u, FW, u, y & 1 ? d : -d, y * u, FW, u);
  } else if (f.k === 'ruote') for (let i = 0; i < 5; i++) {
    const x = Math.max(0, p * 68 - RUOTA[i]) * 8, h = 32 * u, cx = (i & 1 ? W + 16 - x : x - 16) * u, cy = (i * 32 + 16) * u; g.fillStyle = '#000'; if (x) g.fillRect(i & 1 ? cx : 0, i * h, i & 1 ? FW - cx : cx, h);
    g.save(); g.translate(cx, cy); g.rotate((i & 1 ? -1 : 1) * x / 16); [['#3a2a30', 16], ['#9a5a30', 14], ['#f4e2d2', 9]].forEach(([c, r]) => { g.fillStyle = c; g.beginPath(); g.arc(0, 0, r * u, 0, 7); g.fill(); }); ['#2a8a4a', '#fff', '#c8372d'].forEach((c, j) => { g.fillStyle = c; g.fillRect((j * 4 - 6) * u, -5 * u, 4 * u, 10 * u); }); g.restore();
  } else if (f.k === 'apre') { g.fillStyle = '#000'; const h = (1 - p) * FH / 2; g.fillRect(0, 0, FW, h); g.fillRect(0, FH - h, FW, h); }
  if (p >= 1) { if (f.k === 'apre' || f.k === 'gray') G.tr = null; f.r(); }
}
