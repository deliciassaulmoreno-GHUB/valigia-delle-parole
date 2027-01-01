'use strict';
// ============================================================
//  BLINDAJE: que un fallo no cueste la partida ni deje el juego colgado
// ============================================================
// La partida se comprueba al leerla y al guardarla. SAVE_PREV es la última copia buena de este mismo dispositivo:
// solo se usa si la principal no se puede leer.
const SAVE_KEY = 'valigia-partida-v1', SAVE_PREV = 'valigia-previa', SAVE_BAD = 'valigia-ilegible', TURN_KEY = 'valigia-turno';
const isObj = o => !!o && typeof o === 'object' && !Array.isArray(o), isNum = n => typeof n === 'number' && isFinite(n);
const validSave = s => isObj(s) && typeof s.name === 'string' && isObj(s.known) && isObj(s.flags) && Array.isArray(s.adhesivos) && typeof s.map === 'string';
const readSave = k => { try { const s = JSON.parse(localStorage.getItem(k)); return validSave(s) ? s : null; } catch (e) { return null; } };
let saveRescued = false;
function loadSave() {
  const s = readSave(SAVE_KEY); if (s) { saveRescued = false; return s; }
  const prev = readSave(SAVE_PREV); saveRescued = !!prev;
  try { const raw = localStorage.getItem(SAVE_KEY); if (raw && raw !== 'null' && !localStorage.getItem(SAVE_BAD)) localStorage.setItem(SAVE_BAD, raw); } catch (e) { }   // lo ilegible no se tira
  return prev;
}
// Hay partida, pero ni ella ni su copia se pueden leer
const saveBroken = () => { try { const raw = localStorage.getItem(SAVE_KEY); return !!raw && raw !== 'null' && !readSave(SAVE_KEY) && !readSave(SAVE_PREV); } catch (e) { return false; } };

let prevT = 0, saveWarnT = -1e9;
function save() {
  if (!S || away || !myTurn()) return false;
  try {
    if (!validSave(S)) throw new Error('partida incompleta');
    const raw = JSON.stringify(S);
    try { localStorage.setItem(SAVE_KEY, raw); } catch (e) { localStorage.removeItem(SAVE_PREV); prevT = Date.now(); localStorage.setItem(SAVE_KEY, raw); }   // sin sitio: antes la partida que la copia
    if (Date.now() - prevT > 6e5) { prevT = Date.now(); try { localStorage.setItem(SAVE_PREV, raw); } catch (e) { } }
    return true;
  } catch (e) {
    console.error(e);
    if (performance.now() - saveWarnT > 6e4) { saveWarnT = performance.now(); toast('⚠️ No se ha podido guardar la partida. Comprueba que el dispositivo tenga espacio libre.', 7000); }
    return false;
  }
}
// Al salir a otra aplicación o apagar la pantalla, se guarda también por dónde se iba
const saveOnLeave = () => { if (S && G.scene === 'map' && !G.busy && !modals.length) save(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) saveOnLeave(); else if (S) myTurn(); });
addEventListener('pagehide', saveOnLeave);

// Corrige lo que falte o no tenga sentido, sin tocar lo demás
function repairSave(s) {
  const base = newSave(s.name || 'Viaggiatore');
  for (const k in base) if (s[k] === undefined) s[k] = base[k];
  for (const k of ['quests', 'reads', 'opts', 'stats', 'day', 'esc', 'hab', 'fr', 'conv', 'charla', 'fallos', 'vivo', 'corte', 'carte', 'rel', 'piano', 'oggi', 'sim', 'timbri', 'anno', 'log', 'pasti', 'prac']) if (!isObj(s[k])) s[k] = base[k];
  for (const k of ['ok', 'ko', 'battles']) if (!isNum(s.stats[k])) s.stats[k] = 0;
  s.level = isNum(s.level) ? Math.max(1, Math.min(TOP, Math.round(s.level))) : 1; if (!isNum(s.xp) || s.xp < 0) s.xp = 0; if (!isNum(s.hp) || s.hp < 1) s.hp = 6;
  const far = Date.now() + 200 * DAY;                                   // con el reloj mal puesto, un repaso podía quedar para dentro de años
  for (const st of [s.known, s.fr]) for (const id in st) {
    const k = st[id]; if (!isObj(k)) { delete st[id]; continue; }
    for (const f of ['m', 'ok', 'ko']) if (!isNum(k[f]) || k[f] < 0) k[f] = 0; if (k.m > 5) k.m = 5;
    for (const [f, a, b] of [['iv', 1, 365], ['ef', 1.4, 2.5], ['lp', 1, 9]]) if (k[f] !== undefined) { if (!isNum(k[f])) delete k[f]; else k[f] = Math.max(a, Math.min(b, k[f])); }
    if (k.due !== undefined && (!isNum(k.due) || k.due > Math.max(far, Date.now() + (k.iv || 0) * 1.2 * DAY))) k.due = 0;
  }
  for (const id in s.rel) if (!isObj(s.rel[id])) delete s.rel[id]; for (const id in s.conv) if (!isNum(s.conv[id])) delete s.conv[id];
  for (const id in s.charla) { const k = s.charla[id]; if (!isObj(k)) delete s.charla[id]; else for (const f of ['n', 'b']) if (!isNum(k[f]) || k[f] < 0) k[f] = 0; }
  for (const o of [s.vivo, s.corte, s.carte]) for (const k in o) if (!isNum(o[k]) || o[k] < 0) delete o[k]; if (s.opts.ruido !== undefined && ![0, 1, 2].includes(s.opts.ruido)) delete s.opts.ruido;
  for (const k in s.fallos) { const x = s.fallos[k]; if (!isObj(x) || !isNum(x.d) || ![1, 3, 7].includes(x.i)) delete s.fallos[k]; else x.d = Math.min(x.d, Date.now() + 7 * DAY); }
  if (!isObj(s.oggi.c)) s.oggi = {}; if (s.piano.r !== undefined && ![0, 1, 2].includes(s.piano.r)) delete s.piano.r; if (typeof s.piano.f !== 'string') s.piano.f = ''; for (const id in s.sim) if (!isObj(s.sim[id])) delete s.sim[id];
  for (const k of ['c', 's']) if (!isObj(s.anno[k])) s.anno[k] = {}; for (const id in s.anno.c) { const k = s.anno.c[id]; if (!isObj(k)) { delete s.anno.c[id]; continue; } for (const f of ['i', 'ok', 'n']) if (!isNum(k[f]) || k[f] < 0) k[f] = 0; k.i = Math.floor(k.i); }
  for (const d in s.log) if (!Array.isArray(s.log[d]) || s.log[d].length !== 7 || !s.log[d].every(isNum)) delete s.log[d]; for (const k in s.prac) if (!Array.isArray(s.prac[k])) delete s.prac[k]; if (!isNum(s.rank) || s.rank < 0 || s.rank > 5) s.rank = 0;
  if (!isObj(s.home) || !MAPS[s.home.map] || !free(s.home.map, s.home.x, s.home.y)) { const z = MAPS[s.home] ? s.home : 'colosseo', [x, y] = Object.entries(MAPS[z].doors).find(d => d[1] === 'pensione')[0].split(',').map(Number); s.home = { map: z, x, y: y + 1 }; }
  if (!MAPS[s.map]) s.map = 'colosseo';
  if (!isNum(s.x) || !isNum(s.y) || !free(s.map, s.x, s.y)) [s.x, s.y] = MAPS[s.map].arrive;
  return s;
}

// ---------- Abierto en dos ventanas ----------
// Guarda solo la última en la que se ha entrado; si no, una pisaría lo avanzado en la otra.
const TURN = Math.random().toString(36).slice(2); let away = false;
const takeTurn = () => { try { localStorage.setItem(TURN_KEY, TURN); } catch (e) { } };
function myTurn() {
  let t = null; try { t = localStorage.getItem(TURN_KEY); } catch (e) { }
  if (!t) takeTurn(); else if (t !== TURN) goAway();
  return !away;
}
function goAway() {
  if (away || !S) return; away = true; hush();
  failBox('El juego está abierto en otra ventana', 'Tu partida sigue allí, guardada. Si quieres continuar en esta, pulsa el botón.', 'Seguir aquí', () => location.reload());
}
addEventListener('storage', e => { if (e.key === TURN_KEY && e.newValue && S) myTurn(); });

// ---------- Un error en plena escena ----------
// En vez de quedarse la pantalla negra o parada, se vuelve al mapa con la partida intacta.
let rescues = [];
function rescue(e) {
  console.error(e);
  if (!S || away) return failBox();
  const now = Date.now(); rescues = rescues.filter(t => now - t < 2e4); rescues.push(now);
  if (rescues.length > 4) return failBox();
  modals.length = 0; $('#layer').innerHTML = '';
  for (const q of ['#dialog', '#quiz', '#bhud', '#title']) $(q).classList.add('hidden');
  G.battle = G.trip = G.stage = null; HAB.stop(); G.fade = G.wipe = G.flash = 0; G.music = null; G.busy = false; hush();
  if (!(S.hp > 0)) S.hp = maxHP();
  try { repairSave(S); loadMap(S.map, S.x, S.y, S.dir); } catch (e2) { console.error(e2); return failBox(); }
  toast('⚠️ Algo ha fallado, pero tu partida está a salvo. Puedes seguir jugando.', 5000);
}
// El dibujo no se para nunca por un fotograma con error; si el error no se va, se rescata la escena
let badFrames = 0;
function guardFrame(draw) {
  try { draw(); badFrames = 0; } catch (e) {
    if (!badFrames) console.error(e);
    for (let i = 0; i < 12; i++) ctx.restore();
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
    if (++badFrames === 90 && S) rescue(e);
  }
}
