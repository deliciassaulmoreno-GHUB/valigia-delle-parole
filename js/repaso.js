'use strict';
// ============================================================
//  REPASO: cuándo vuelve cada palabra, cómo se pregunta, qué hacer con las que se atascan y respuestas escritas
// ============================================================
const MIN = 6e4, DAY = 864e5, round2 = x => Math.round(x * 100) / 100;
const mastery = id => (S.known[id] ? S.known[id].m : 0), knownList = f => Object.keys(S.known).map(id => ENTRY[id]).filter(e => e && (!f || f(e)));
const dueList = () => { const now = Date.now(); return knownList(e => (S.known[e.id].due || 0) <= now); };
// ---------- 1. Cuándo vuelve ----------
// S.known[id]: m estrellas · due cuándo toca · iv días del último intervalo · ef cuánto crece (2,5 si falta)
//              re recién fallada · lp veces que se ha olvidado · cf con qué se confundió
const IV_MAX = 365, EF0 = 2.5, IV_OLD = [0, 0, 1, 3, 7, 21];      // IV_OLD: intervalo que corresponde a cada estrella
const round1 = x => Math.round(x * 10) / 10;
// Los repasos de un día o más caen a las 4 de la madrugada: lo de hoy está listo mañana a cualquier hora
function dueIn(days, now = Date.now()) {
  const d = new Date(now - 4 * 36e5); d.setHours(4, 0, 0, 0); d.setDate(d.getDate() + Math.max(1, Math.round(days)));
  if (d - now < 8 * 36e5) d.setDate(d.getDate() + 1); return +d;
}
// m0: estrellas antes de responder; k.m ya está subida
function planNext(k, m0, now = Date.now()) {
  const brought = m0 === 3 && k.iv === undefined && k.ok <= 1 && !k.ko;   // se dio por sabida al empezar: si se acierta, tarda en volver
  if (k.re) { delete k.re; if (k.m < 2) return now + 10 * MIN; k.iv = Math.max(1, round1((k.iv || 1) / (k.ef || EF0))); return dueIn(1, now); }   // mañana, y si aguanta, al intervalo recortado
  if (k.m < 2) return now + 10 * MIN;
  const iv = k.iv === undefined ? (brought ? 30 : IV_OLD[m0]) : k.iv, late = k.due ? Math.max(0, (now - k.due) / DAY) : 0;
  k.iv = iv < 1 ? 1 : Math.min(IV_MAX, round1((iv + Math.min(late, iv) / 2) * (k.ef || EF0)));   // si se recuerda aun llegando tarde, cuenta a favor
  if (k.ef && (k.ef = round2(k.ef + .02)) >= EF0) delete k.ef;
  if (k.lp && k.iv >= 14 && !--k.lp) delete k.lp;
  return dueIn(k.iv > 3 ? k.iv * (.94 + Math.random() * .12) : k.iv, now);
}
// soft: fallar al escribirla no quita estrella (reconocerla ya se sabe), solo la acerca
function planFail(k, m0, soft, ready, now = Date.now()) {
  const again = k.re, iv = k.iv === undefined ? IV_OLD[m0] : k.iv;
  if (!again) {                                        // varios fallos seguidos del mismo día cuentan una vez
    if (iv >= 1) k.iv = Math.max(1, Math.min(soft ? 60 : 21, round1(iv * (soft ? .5 : .3))));
    k.ef = Math.max(1.4, round2((k.ef || EF0) - (soft ? .1 : .2)));
    if (!soft && (m0 >= 2 || k.ko >= 4)) k.lp = Math.min(9, (k.lp || 0) + 1);
  }
  k.re = 1; return soft && !ready ? Math.min(k.due || 0, dueIn(1, now)) : 0;
}
// Tanda: las más flojas y unas cuantas de ★★★ o más, las más atrasadas para lo que duraba su intervalo (si no, lo ya sabido no tocaría nunca)
function dueBatch(n, weak) {
  const l = shuffle(dueList()).sort((a, b) => mastery(a.id) - mastery(b.id) || (S.known[a.id].due || 0) - (S.known[b.id].due || 0)), now = Date.now(), late = e => { const k = S.known[e.id]; return (now - (k.due || now)) / (k.iv || IV_OLD[k.m] || 1); };
  return l.length <= n ? l : l.slice(0, weak).concat(l.slice(weak).sort((a, b) => (mastery(b.id) >= 3) - (mastery(a.id) >= 3) || late(b) - late(a)).slice(0, n - weak));
}
const nextText = k => { if (!k.due || k.due <= Date.now()) return 'Toca repasarla ya'; const d = (k.due - Date.now()) / DAY; return `Vuelve ${d < .5 ? 'dentro de un rato' : d < 1.5 ? 'mañana' : d < 45 ? `en ${Math.round(d)} días` : `en unos ${Math.round(d / 30)} meses`}`; };

// ---------- 2. Las que se atascan ----------
const STUCK = 3, isStuck = id => ((S.known[id] || {}).lp || 0) >= STUCK;
const stuckList = () => knownList(e => isStuck(e.id)).sort((a, b) => S.known[b.id].lp - S.known[a.id].lp);
