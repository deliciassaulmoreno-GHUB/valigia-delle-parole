'use strict';
// ============================================================
//  MUNDO: caminar, gente, puertas, misiones y duelos
// ============================================================
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }, OPP = { up: 'down', down: 'up', left: 'right', right: 'left' };
const free = (id, x, y) => { const m = MAPS[id], r = m && m.tiles[y]; return !!r && WALK.includes(r[x] || '#') && !m.npcs.some(n => n.x === x && n.y === y); };
const hasSticker = id => S.adhesivos.includes(id), maxHP = () => Math.min(20, 6 + 2 * S.adhesivos.length + Object.keys(S.timbri).length);
// A Roma se entra entera desde A2 y a Florencia y Venecia desde B1; por debajo, cada pegatina abre la zona siguiente
const isOpen = id => { const i = ORDEN.indexOf(id); return i <= 0 || S.level >= CIUDADES[cityOf(id)].lvl || hasSticker(ORDEN[i - 1]); };
function loadMap(id, x, y, dir) {
  MAPS[id].npcs.forEach(homeNPC);
  if (!free(id, x, y)) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0]]) if (free(id, x + a, y + b)) { x += a; y += b; break; }
  G.mapId = id; G.map = MAPS[id]; S.map = id; S.x = x; S.y = y; if (dir) S.dir = dir;
  G.mv = null; G.fx = []; G.door = G.pass = null; G.going = false; G.turn = 0; G.bump = 0; G.scene = 'map'; G.stage = G.trip = null;
  const z = ZONAS[id], b = $('#banner'); b.innerHTML = `<div class="bit">${z.name}</div><div class="small">${z.es}</div>`; b.classList.remove('hidden'); b.style.animation = 'none'; void b.offsetHeight; b.style.animation = '';
  clearTimeout(G.bannerT); G.bannerT = setTimeout(() => b.classList.add('hidden'), 2600); save();
}
const goMap = async (id, x, y, dir) => { await fadeTo(1); loadMap(id, x, y, dir); await fadeTo(0); };
const tileAt = (x, y) => { const r = G.map.tiles[y]; return r ? r[x] : undefined; };
const npcAt = (x, y) => G.map.npcs.find(n => (n.x === x && n.y === y) || (n.mv && n.x - n.mv.dx === x && n.y - n.mv.dy === y));
const exitAt = (x, y) => G.map.exits.find(e => x >= e.x[0] && x <= e.x[1] && y >= e.y[0] && y <= e.y[1]);
const blocked = (x, y) => { const t = tileAt(x, y); return t === undefined || !WALK.includes(t) || !!npcAt(x, y); };
async function runScript(fn) { if (G.busy) return; G.busy = true; try { await fn(); save(); } catch (e) { rescue(e); } finally { G.busy = false; G.lock = true; } }
const STEP_MS = 268, RUN_MS = 134, TURN_MS = 134, BUMP_MS = 536, DOOR_MS = 200, ESPERA = [536, 1072, 1608, 2144], STILL = ['ada', 'marina', 'dante', 'centurion'];   // quien atiende un puesto solo mira alrededor; los demás pasean
const AL_BANCO = ['barista', 'gelataia', 'verdura', 'camerier', 'pescivendola', 'orafa', 'merlettaia', 'nonna', 'poeta', 'regista'];
function homeNPC(n) { if (n.hx === undefined) { n.hx = n.x; n.hy = n.y; n.hd = n.dir; } n.x = n.hx; n.y = n.hy; n.dir = n.hd; n.mv = null; n.steps = 0; n.wait = pick(ESPERA); }
// Pasean a una casilla de su sitio y por terreno despejado, para no cerrar nunca el paso
function canStroll(n, x, y) {
  if (Math.abs(x - n.hx) > 1 || Math.abs(y - n.hy) > 1 || npcAt(x, y) || exitAt(x, y) || (x === S.x && y === S.y) || (G.mv && x === S.x + G.mv.dx && y === S.y + G.mv.dy)) return false;
  for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const t = tileAt(x + a, y + b); if (t === undefined || !WALK.includes(t)) return false; } return tileAt(x, y) !== ',';
}
function updateNPCs(dt) {
  for (const n of G.map.npcs) {
    if (n.mv) { n.mv.p += dt * 16 / STEP_MS; if (n.mv.p >= 16) { n.mv = null; n.steps++; } continue; }
    if (G.busy || modals.length || n.boss || STILL.includes(n.look) || (n.wait -= dt) > 0) continue;
    n.wait = pick(ESPERA); const d = pick(DIRK), [dx, dy] = DIRS[d]; n.dir = d;
    if (!AL_BANCO.includes(n.look) && canStroll(n, n.x + dx, n.y + dy)) { n.x += dx; n.y += dy; n.mv = { dx, dy, p: 0 }; }
  }
}
const stepFrame = (p, n) => p < 8 ? 1 + (n % 2) : 0;
function updateMap(dt) {
  updateNPCs(dt); G.fx = G.fx.filter(f => (f.t += dt) < f.ms); if (G.door) G.door.k = clamp(G.door.k + (G.door.open ? dt : -dt) / DOOR_MS);
  let rest = 0;
  if (G.mv) { G.mv.p += dt * 16 / (G.mv.run ? RUN_MS : STEP_MS); if (G.mv.p < 16) return; rest = G.mv.p - 16; S.x += G.mv.dx; S.y += G.mv.dy; G.mv = null; G.stepN++; onStep(); }
  if (G.busy || modals.length) { G.going = false; G.bump = 0; return; }
  const d = TRES.dir(DIRK.filter(k => held[k]).sort((a, b) => held[b] - held[a])[0]);
  if (G.lock) { if (!d) G.lock = false; G.going = false; return; }
  if (!d) { G.going = false; G.bump = 0; G.turn = Math.max(0, G.turn - dt); return; }
  if (d !== S.dir) { S.dir = d; G.bump = 0; if (!G.going) G.turn = TURN_MS; } if (G.turn > 0) { G.turn -= dt; return; }      // un toque corto solo gira
  const [dx, dy] = DIRS[d], nx = S.x + dx, ny = S.y + dy, ex = exitAt(nx, ny);
  if (ex && !isOpen(ex.to)) return runScript(() => say(lockMsg(ex.to)));
  if (tileAt(nx, ny) === 'D') return runScript(() => openDoor(nx, ny));
  if (blocked(nx, ny)) { if (!G.bump || G.bump >= BUMP_MS) { G.bump = 1; G.bumpN = (G.bumpN || 0) + 1; sfx('bump'); } else G.bump += dt; return; }
  G.bump = 0; G.going = true; G.mv = { dx, dy, p: Math.min(rest, 8), run: !!held.run }; if (tileAt(nx, ny) === ',') G.fx.push({ k: 'grass', x: nx, y: ny, t: 0, ms: 330 });
}
const lockMsg = id => { const p = ORDEN[ORDEN.indexOf(id) - 1]; return [`Este camino lleva a <b>${ZONAS[id].name}</b>. Primero consigue la pegatina de <b>${ZONAS[p].name}</b>: ${objective(p).txt}`]; };
// En la vista 3D se entra: la sala se recorre andando y se habla con quien atiende
async function openDoor(x, y) {
  const d = G.map.doors[x + ',' + y], open = async () => { G.door = { x, y, k: 0, open: true }; sfx('door'); await sleep(DOOR_MS); }; await open(); await passDoor(false); G.door.open = false; await sleep(DOOR_MS); const room = TRES.on() ? SCENE3.inside(d) : null;
  try { if (room) { await fadeTo(1); room.t0 = G.t; G.stage = room; await fadeTo(0); await SCENE3.roomWalk(room, () => doorEvent(d)); } else await doorEvent(d); }
  finally { if (room && G.stage === room) { await fadeTo(1); G.stage = null; await fadeTo(0); } if (G.pass) { await open(); S.dir = OPP[S.dir]; await passDoor(true); G.door.open = false; } }      // si no se ha ido a otra zona, sale por la misma puerta
}
// Entra o sale andando por la puerta: un paso normal; dentro no se le ve
async function passDoor(out) { const [dx, dy] = DIRS[out ? OPP[S.dir] : S.dir], q = G.pass = { dx, dy, out, t0: G.t }; while (G.pass === q && passing().p < 16) await sleep(16); if (G.pass !== q) return; G.stepN++; G.pass = out ? null : { dx, dy, hid: true }; }
function passing() { const q = G.pass; if (!q) return null; if (q.hid) return { p: 0, x: q.dx * 16, y: q.dy * 16, hid: true }; const p = Math.min(16, (G.t - q.t0) * 16 / STEP_MS), k = q.out ? 16 - p : p; return { p, x: q.dx * k, y: q.dy * k }; }
function onStep() {
  const ex = exitAt(S.x, S.y); if (ex) return runScript(() => goMap(ex.to, ex.tx, ex.ty));
  if (tileAt(S.x, S.y) === ',' && Math.random() < .12) runScript(wildBattle);
}
function mapPress(k) {
  if (G.mv) return;
  if (k === 'a') {
    const [dx, dy] = DIRS[S.dir], x = S.x + dx, y = S.y + dy, key = x + ',' + y, n = npcAt(x, y), t = tileAt(x, y);
    if (n) return runScript(() => talkNPC(n));
    if (t === 'S' && G.map.signs[key]) return runScript(() => readSign(G.map.signs[key]));
    if (t === 'D') return runScript(() => openDoor(x, y));
  } else if (k === 'b' || k === 'start') runScript(mainMenu);
}
function playerFrame() { if (G.pass) return stepFrame(passing().p, G.stepN); if (G.mv) return G.mv.run ? (G.mv.p < 10 ? 4 + (G.stepN % 2) : 3) : stepFrame(G.mv.p, G.stepN); if (G.bump) return G.bump < BUMP_MS / 2 ? 1 + (G.bumpN % 2) : 0; return G.turn > TURN_MS / 2 ? 1 : 0; }
function drawReflection(o, m, t) {
  const tx = Math.floor(o.x / 16), ty = Math.floor((o.y - 8) / 16) + 1, wet = (x, y) => (m.gnd[y] || [])[x] === '~'; if (!wet(tx, ty)) return;
  const top = ty * 16 + 9, wob = [0, 1, 0, -1][Math.floor(t / 320) & 3]; ctx.save(); ctx.beginPath();
  for (let x = tx - 1; x <= tx + 1; x++) for (let y = ty; y < ty + 3 && wet(x, y); y++) ctx.rect(x * 16, Math.max(top, y * 16), 16, 16 - Math.max(0, top - y * 16));
  ctx.clip(); ctx.globalAlpha = .38; ctx.translate(0, 2 * o.y + 2); ctx.scale(1, -1); blit(ctx, o.s, o.x + wob, o.y); ctx.restore();
}
// Globo sobre la cabeza: ! misión, … algo nuevo que aprender, ★ reto, …C (verde) conversación con tus palabras
const markS = k => pxSprite('mark_' + k, 13, 14, 6, 13, P => { P.ell(.5, -7, 5.5, 5, 'white', { k: 0, b: .45 }).poly([[-1, -3], [3, -3], [0, 0]], 'white', { l: .95 }); if (k === '!') P.rect(0, -10, 2, 4, 'red', .5).rect(0, -5, 2, 1, 'red', .5); else if (k === '★') P.poly([[1, -11], [2.4, -8.4], [5, -8], [3, -6], [3.6, -3.4], [1, -4.8], [-1.6, -3.4], [-1, -6], [-3, -8], [-.4, -8.4]], 'gold', { l: .55 }); else if (k === '▣') P.rect(-2, -11, 5, 3, 'red', .35).rect(-1, -8, 3, 2, 'red', .5).rect(-4, -6, 9, 2, 'red', .5); else { const c = k === '…C' ? 'leaf' : 'blue'; P.rect(-3, -7, 2, 2, c, .4).rect(0, -7, 2, 2, c, .4).rect(3, -7, 2, 2, c, .4); } });
function drawMap() {
  const m = G.map, art = getMapArt(G.mapId), mw = m.gnd[0].length, mh = m.gnd.length, q = Math.round, t = G.t; let px = S.x * 16, py = S.y * 16; if (G.mv) { px += G.mv.dx * G.mv.p; py += G.mv.dy * G.mv.p; } const pas = passing(); if (pas) { px += pas.x; py += pas.y; }
  const cx = q(clamp(px - 112, 0, mw * 16 - W)), cy = q(clamp(py - 72, 0, mh * 16 - H)), x0 = Math.floor(cx / 16), y0 = Math.floor(cy / 16);
  ctx.drawImage(art.base, cx, cy, W, H, 0, 0, W, H); ctx.save(); ctx.translate(-cx, -cy);
  const each = f => { for (let y = y0; y <= y0 + VH; y++) for (let x = x0; x <= x0 + VW; x++) if (m.gnd[y] && m.gnd[y][x]) f(x, y, m.gnd[y][x]); }, sway = [0, 1, 0, -1][Math.floor(t / 270) & 3];
  each((x, y, c) => { if (c === '~') drawRipples(ctx, x * 16, y * 16, x, y, t); else if (sway) { const f = flowerPatch(m, G.mapId, x, y, sway); if (f) ctx.drawImage(f, x * 16, y * 16); } });
  const list = art.objs.filter(o => o.x - o.s.ax < cx + W && o.x - o.s.ax + o.s.w > cx && o.y + 8 > cy && o.y - o.s.h < cy + H), marks = [];
  m.npcs.forEach(n => { const b = n.mv ? 16 - n.mv.p : 0, nx = n.x * 16 - (n.mv ? n.mv.dx * b : 0), ny = n.y * 16 - (n.mv ? n.mv.dy * b : 0), k = markOf(n); list.push({ s: charSprite(n.look, n.dir, n.mv ? stepFrame(n.mv.p, n.steps) : 0), x: q(nx + 8), y: q(ny + 14), key: ny + 2, who: 1 }); if (k) marks.push([k, q(nx + 8), q(ny - 10 + Math.sin(t / 260) * 1.5)]); });
  const me = { s: charSprite(S.look, S.dir, playerFrame()), x: q(px + 8), y: q(py + 14), key: py + 2, me: 1, who: 1 }; if (pas) me.key = G.door ? G.door.y * 16 + 10 : me.key; if (!pas || !pas.hid) list.push(me); list.forEach(o => { if (o.who) drawReflection(o, m, t); }); if (G.door && G.door.k) list.push({ door: G.door, key: G.door.y * 16 + 9 });
  const under = [[S.x, S.y]]; if (G.mv) under.push([S.x + G.mv.dx, S.y + G.mv.dy]); const wild = under.some(([x, y]) => tileAt(x, y) === ',');
  list.sort((a, b) => a.key - b.key).forEach(o => {
    if (o.door) return drawDoorway(ctx, o.door.x * 16, o.door.y * 16 + 13, o.door.k); blit(ctx, o.s, o.x, o.y);
    if (o.me) under.forEach(([x, y]) => { if (tileAt(x, y) !== ',') return; const f = G.fx.find(f => f.x === x && f.y === y); if (f) drawRustle(ctx, x * 16, y * 16, f.t / f.ms); else blit(ctx, tallTop(), x * 16 + 8, y * 16 + 16); });
  });
  if (!wild && !pas) { ctx.globalAlpha = .35; blit(ctx, me.s, me.x, me.y); ctx.globalAlpha = 1; }                                       // silueta si queda detrás de algo
  { const T = TIMBRI[G.mapId]; if (T && !S.timbri[G.mapId]) { const k = Object.keys(m.signs).find(k => m.signs[k] === T[0]); if (k) { const [x, y] = k.split(',').map(Number); marks.push(['▣', x * 16 + 8, q(y * 16 + 2 + Math.sin(t / 260) * 1.5)]); } } }
  marks.forEach(([k, x, y]) => blit(ctx, markS(k), x, y)); ctx.restore();
}

// ---------- misiones ----------
const questStep = q => { const i = S.quests[q.id] || 0; return i < q.steps.length ? q.steps[i] : null; }, questDone = id => { const q = QUESTS.find(x => x.id === id); return !q || (S.quests[id] || 0) >= q.steps.length; };
const questOn = q => (!q.after || questDone(q.after)) && (!q.stik || hasSticker(q.stik)), questFor = n => QUESTS.find(q => { const s = questStep(q); return s && questOn(q) && s.at === n.id && q.map === G.mapId; });
const TEMA_LVL = {}; ALL.forEach(e => { TEMA_LVL[e.tema] = Math.min(TEMA_LVL[e.tema] || 9, e.lvl); });
const temasOf = n => (n.t || []).filter(Boolean).sort((a, b) => TEMA_LVL[a] - TEMA_LVL[b]);
// Lo que enseña cada persona: primero lo más cercano al nivel del jugador, sin adelantar lo de niveles superiores salvo que no sepa otra cosa
const teachable = n => { const T = temasOf(n), U = T.filter(t => TEMA_LVL[t] <= S.level), L = U.length ? U.reverse() : T.slice(0, 1); return L.flatMap(t => ALL.filter(e => e.tema === t && !S.known[e.id])); };
const zoneTemas = id => new Set(ZONAS[id].npcs.flatMap(n => n.t || []).filter(Boolean)), zoneKnown = id => { const T = zoneTemas(id); return knownList(e => T.has(e.tema)); };
// Lo aprendido de una zona, contando solo lo cercano al nivel de quien juega: ★★ quiere decir recordado pasado un tiempo
const zoneStudy = id => { const T = zoneTemas(id), L = S.level, pool = ALL.filter(e => T.has(e.tema) && e.lvl <= L + 1 && e.lvl >= L - 1); return { have: pool.filter(e => mastery(e.id) >= 2).length, need: Math.min(10, Math.ceil(pool.length * .5)) }; };
const studied = id => { const s = zoneStudy(id); return s.have >= s.need; }, bossReady = id => !hasSticker(id) && questDone(RETOS[id].need) && studied(id);
const markOf = n => questFor(n) ? '!' : n.boss && bossReady(G.mapId) ? '★' : teachable(n).some(e => !hasSticker(G.mapId) || e.lvl === S.level) ? '…' : charlaMark(n.id);
const nameOfNPC = id => { for (const z of ORDEN) { const n = MAPS[z].npcs.find(x => x.id === id); if (n) return [n, z]; } return []; };
function where(n, z) {
  if (z !== S.map) return `en ${ZONAS[z].name}`; const dx = n.x - S.x, dy = n.y - S.y, v = Math.abs(dy) > 2 ? (dy < 0 ? 'arriba' : 'abajo') : '', h = Math.abs(dx) > 2 ? (dx < 0 ? 'a la izquierda' : 'a la derecha') : ''; return [v, h].filter(Boolean).join(' y ') || 'aquí al lado';
}
// Qué hacer ahora en una zona: misión → aprender → reto
function objective(z = S.map) {
  if (hasSticker(z)) { const nx = ORDEN.find(id => !hasSticker(id)); if (!nx || QUESTS.some(q => q.after && questOn(q) && !questDone(q.id))) return despues(); if (nx !== z) return isOpen(nx) ? { ...objective(nx), txt: `ve a <b>${ZONAS[nx].name}</b> (${cityOf(nx) === cityOf(S.map) ? nx === 'burano' ? 'en vaporetto' : 'andando o en transporte' : 'en tren, desde la estación'}): ${objective(nx).txt}` } : objective(nx); }
  const R = RETOS[z], q = QUESTS.find(x => x.id === R.need), s = questStep(q);
  if (s) { const [n, nz] = nameOfNPC(s.at); return { n, txt: `${q.es}. Habla con <b>${n.name}</b> (${where(n, nz)}).` }; }
  const st = zoneStudy(z); if (st.have < st.need) { const n = MAPS[z].npcs.find(x => teachable(x).some(e => e.lvl <= S.level + 1)), T = zoneTemas(z), few = knownList(e => T.has(e.tema)).length < st.need * 1.5; return n && few ? { n, txt: `aprende palabras de esta zona. Prueba con <b>${n.name}</b> (${where(n, z)}).` } : { txt: `lleva a ★★ <b>${st.need}</b> entradas de ${ZONAS[z].name}; tienes <b>${st.have}</b>. Suben al repasarlas pasados unos minutos: menú → Practicar.` }; }
  const [n, nz] = nameOfNPC(R.npc); return { n, txt: `reta a <b>${n.name}</b> (${where(n, nz)}) para ganar la pegatina.` };
}
// Con todas las pegatinas: la misión que quede, quien enseñe algo de tu nivel o el examen
function despues() {
  if (S.level === 3 || S.level === 4) { const k = capNext(); if (k >= 0 && !QUESTS.some(q => questOn(q) && !questDone(q.id))) return { txt: `sigue con «Un anno in Italia»: el capítulo <b>${esc(ANNO[k].title)}</b> te espera en cualquier librería o en Practicar.` }; }
  const P = QUESTS.filter(q => questOn(q) && !questDone(q.id)), q = P.find(q => q.after) || P[0]; if (q) { const [n, z] = nameOfNPC(questStep(q).at); return { n, txt: `${q.es}. Habla con <b>${n.name}</b> (${where(n, z)}).` }; }
  for (const z of [S.map, ...ORDEN]) { const n = MAPS[z].npcs.find(n => teachable(n).some(e => e.lvl === S.level)); if (n) return { n, txt: `<b>${n.name}</b> (${where(n, z)}) aún tiene cosas de nivel ${LEVELS[S.level]} que enseñarte.` }; }
  return { txt: 'tienes todas las pegatinas y ya conoces todo lo de tu nivel. Repasa, practica y prepara el examen de nivel.' };
}
async function questTalk(q, n) {
  const i = S.quests[q.id] || 0, s = q.steps[i]; if (!i) { sfx('learn'); toast(`📜 Nueva misión: <b>${q.title}</b>`); }
  await say(s.l);
  if (s.q) for (let t = 0; t < 3; t++) { const r = await askQ({ prompt: '¿Lo has entendido?', big: s.q.q, opts: s.q.o, explain: s.q.why }, { full: false }); S.stats[r.ok ? 'ok' : 'ko']++; if (r.ok) { gain(t ? 3 : 8); break; } await say(s.l); }       // si falla, vuelve a oírlo: no se pierde nada
  S.quests[q.id] = i + 1; save();
  if (questDone(q.id)) { gain(25); sfx('stamp'); toast(`✅ Misión completada: <b>${q.title}</b>`, 3500); if (G.mapId && RETOS[G.mapId].need === q.id && !hasSticker(G.mapId)) await say([`¡Misión cumplida! Ahora ${objective().txt}`]); }
  else { const [m, z] = nameOfNPC(q.steps[i + 1].at); toast(`📜 Ahora: habla con <b>${m.name}</b> (${where(m, z)})`, 4000); }
}

// ---------- la gente ----------
async function talkNPC(n) {
  while (n.mv) await sleep(16);                            // acaba el paso antes de atenderte
  n.dir = OPP[S.dir]; const q = questFor(n); if (q) return questTalk(q, n);
  await say(n.hi[1] ? [[n.name, ...n.hi]] : [{ who: n.name, txt: esc(n.hi[0]) }]);
  for (;;) {
    const L = teachable(n), T = temasOf(n), mine = knownList(e => T.includes(e.tema)), opts = [], add = (t, f) => opts.push([t, f]);
    if (n.boss && !hasSticker(G.mapId)) add('★ ¡Te reto!', () => boss(n)); if (n.boss && hasSticker(G.mapId)) add('⚔️ Combate de práctica <small>sin premio, con XP</small>', () => bossBattle(n, true));
    if (L.length) add(`📗 Aprender palabras <small>quedan ${L.length}</small>`, async () => { await teach(L); S.flags.dosi = (S.flags.dosi || 0) + 1; save(); if (S.flags.dosi % 3 === 0) await offerText(n.name); });
    if (n.drill) add(DRILLS[n.drill].btn, () => round(DRILLS[n.drill].make(6), { title: DRILLS[n.drill].title }));
    if (mine.length >= 4) add('💬 Charlar y repasar', () => round(weakFirst(mine).slice(0, 6).map(e => makeQ(e)), { title: n.name }));
    if (mine.length >= 4) add('🎙 Practicar en voz alta', () => speakList(shuffle(mine.filter(e => e.ex && e.ex.length < 60)).slice(0, 3).map(e => ({ it: e.ex, es: e.exEs }))));
    const dg = DIALOGHI.filter(d => d.at === n.id && d.lvl <= S.level); if (dg.length) add(`🗣 Conversar <small>${esc(dg[0].title)}</small>`, () => conversa(dg[0]));
    const ch = charlaAt(n.id); if (ch) add(`💬 Hablar con tus palabras <small>${charlaDone(ch.id) ? 'otra vez, con cambios' : esc(ch.title)}</small>`, () => doCharla(ch));
    if (!opts.length) return; add('👋 Ciao!');
    const i = await choose(opts.map(o => o[0]), { cls: 'wide' }); if (i < 0 || !opts[i][1]) return; if (await opts[i][1]() === 'fin') return; save();
  }
}
async function readSign(id) { await say([CARTELES[id]]); if (timbroAt(G.mapId, id)) await timbro(G.mapId); if (id === 'trevi' && !S.flags.trevi) { S.flags.trevi = 1; sfx('heal'); toast('🪙 Has lanzado una moneda: volverás a Roma.'); } }
async function doorEvent(id) {
  const scene = ESCENAS[id];
  if (id === 'pensione') {
    await say([['La padrona', 'Benvenuto! Una camera tranquilla e un buon caffè?', '¡Te doy la bienvenida! ¿Una habitación tranquila y un buen café?']]);
    const i = await choose(['😴 Descansar', '🔁 Repasar en la habitación', '👋 Salir']); if (i === 1) return review(); if (i !== 0) return;
    await fadeTo(1); S.hp = maxHP(); S.home = { map: S.map, x: S.x, y: S.y }; save(); sfx('heal'); await sleep(700); await fadeTo(0); await say([['La padrona', 'Riposi bene! La sua camera è sempre pronta.', '¡Descanse bien! Su habitación está siempre lista.'], '💛 Has recuperado toda tu energía y se ha guardado la partida.']);
  } else if (id === 'metro') return metro(); else if (id === 'stazione') return stazione();
  else if (scene) { if (await runEscena(id)) return; }
  else if (id === 'libreria') { await say([['Il libraio', 'Benvenuti! Cerca qualcosa da leggere?', '¡Bienvenidos! ¿Busca algo para leer?']]); const i = await choose([`📖 Un anno in Italia <small>una historia por capítulos</small>`, '📚 Lecturas, escuchas y postales'], { cls: 'wide' }); if (i === 0) await annoMenu(); else if (i === 1) await textos(); }
  else if (id === 'studio') { await say([S.map === 'burano' ? ['Ines', 'Entra, entra. Qui Lucia faceva scuola: di’ una frase, che io intanto conto i punti.', 'Pasa, pasa. Aquí daba clase Lucia: di una frase, que yo mientras cuento los puntos.'] : ['Ada', 'Prego, la camera oscura è di là. Raccontami una frase, io intanto stampo.', 'Adelante, el cuarto oscuro está por ahí. Cuéntame una frase, yo mientras revelo.']]); await speakMenu(); }
  else if (id === 'chiesa') await say([['Il parroco', 'I mosaici sono del dodicesimo secolo. Accenda la luce, ma parli piano!', 'Los mosaicos son del siglo XII. ¡Encienda la luz, pero hable bajito!'], '✨ Los mosaicos dorados de Santa Maria brillan en silencio.']);
  else if (id === 'casa') { await say([['La signora Carla', 'È la casa di Lucia. Leggi ad alta voce: qui le parole suonano meglio.', 'Es la casa de Lucia. Lee en voz alta: aquí las palabras suenan mejor.']]); await speakMenu(); }
}
async function metro() {
  const Z = CIUDADES[cityOf(S.map)].zonas, L = Z.map(id => (isOpen(id) ? '🚏 ' : '🔒 ') + ZONAS[id].name + (id === S.map ? ' (aquí)' : '')); const i = await choose([...L, '🚆 Estación: a otra ciudad', '👋 Salir'], { prompt: ['Prossima fermata…', 'Próxima parada…'] });
  if (i === Z.length) return prendiTreno(); if (i < 0 || i > Z.length || Z[i] === S.map) return; const id = Z[i]; if (!isOpen(id)) return say(lockMsg(id)); return TRES.on() ? metro3D(id) : goMap(id, ...MAPS[id].arrive);
}
// Escena con respuestas: se repite cada paso hasta dar con la frase buena, y luego se pueden decir en voz alta
async function runEscena(id) {
  const E = ESCENAS[id], good = []; await say([`<b>${E.title}</b><br>${E.lvl > S.level ? `(Es de nivel ${LEVELS[E.lvl]}: tómatelo con calma.) ` : ''}Responde en italiano.`]); let miss = 0;
  for (const s of E.steps) {
    await say([[E.who, s.it, s.es]]); let left = shuffle(s.o);
    for (;;) { const i = await choose(left.map(o => esc(o[0])), { prompt: { who: E.who, it: s.it, es: s.es }, cancel: true, cls: 'wide scene' }); if (i < 0) return false; const o = left[i];
      if (o[1]) { sfx('ok'); if (S.opts.voice) await speak(o[0]); good.push(o[0]); break; } sfx('ko'); miss++; left = left.filter(x => x !== o); await say([[E.who, o[2], o[3]]]); }
  }
  const first = !S.esc[id]; S.esc[id] = Math.max(S.esc[id] || 0, miss ? 1 : 2); if (S.hp < maxHP()) S.hp = Math.min(maxHP(), S.hp + 2); save(); sfx('stamp'); toast(miss ? '👏 Escena completada' : '🌟 ¡Escena perfecta, sin un fallo!', 3000);
  if (await choose(['🎙 Repetir mis frases en voz alta', '👋 Salir'], { prompt: [first ? 'Buen trabajo. ¿Quieres decir en voz alta lo que has respondido?' : '¿Las dices en voz alta?'] }) === 0) await speakList(good.map(it => ({ it, es: '' }))); return true;
}

// ---------- duelos ----------
function hpBar(v, m) { const p = Math.max(0, v / m * 100), c = p > 50 ? '#3ac060' : p > 20 ? '#f2c12e' : '#e84a3a'; return `<div class="hp"><span>PS</span><div class="bar"><i style="width:${p}%;background:${c}" data-p="${p}"></i></div></div>`; }
// La barra baja poco a poco, punto a punto
function hpMove(el, v, m) { const i = el.querySelector('.bar i'), d = document.createElement('div'); d.innerHTML = hpBar(v, m); const n = d.querySelector('i'), ms = Math.abs(i.dataset.p - n.dataset.p) * 8; i.style.transition = `width ${ms}ms linear, background 0s ${ms / 2}ms`; i.style.width = n.style.width; i.style.background = n.style.background; i.dataset.p = n.dataset.p; return ms; }
const hudFoe = () => { const b = G.battle; if (!b) return 0; if (b.hud) { $('#bMe .hv').textContent = `⚡ ${S.hp}/${maxHP()}`; return Math.max(hpMove($('#bFoe'), b.hp, b.max), hpMove($('#bMe'), S.hp, maxHP())); } b.hud = 1; $('#bFoe').innerHTML = `<div class="hn">${esc(b.name)}</div>${hpBar(b.hp, b.max)}`; $('#bMe').innerHTML = `<div class="hn">${esc(S.name)} <span class="hj hv">⚡ ${S.hp}/${maxHP()}</span></div>${hpBar(S.hp, maxHP())}`; return 0; };
// Ritmo del combate: los dos entran deslizándose desde lados opuestos; quien pega embiste, y quien recibe parpadea antes de que baje su barra
const SLIDE_MS = 2010, COLPO_MS = 170, BLINK_MS = 536, SINK_MS = 268;
const dark = s => { const c = mkCanvas(s.c.width, s.c.height), g = c.getContext('2d'); g.drawImage(s.c, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(66,66,66,.63)'; g.fillRect(0, 0, c.width, c.height); return { ...s, c }; };
function drawBattle() {
  const b = G.battle, t = G.t, R = Math.round; ctx.drawImage(backdrop(G.mapId), 0, 0);
  const sl = b.slide(), h = t - (b.hitT ?? -1e9), s = t - (b.hurtT ?? -1e9), lunge = x => x < 0 || x > 268 ? 0 : x < 134 ? x / 134 : 2 - x / 134, off = x => x >= 0 && x < BLINK_MS && !(Math.floor(x / 67) & 1), sh = x => x >= 0 && x < 200 ? [3, -3][Math.floor(x / 33) & 1] : 0;
  ctx.fillStyle = 'rgba(30,20,50,.14)'; [[176 - sl * W, 92, 44, 9], [58 + sl * W, 118, 40, 8]].forEach(([x, y, a, c]) => { ctx.beginPath(); ctx.ellipse(R(x), y, a, c, 0, 0, 7); ctx.fill(); });      // cada uno entra con su suelo
  // quien cae se hunde tras su suelo
  const fig = (sp, x, y, t1) => { const g = t1 === undefined ? 0 : Math.min(1, (t - t1) / SINK_MS); if (g >= 1) return; ctx.save(); if (g) { ctx.beginPath(); ctx.rect(0, 0, W, y + 3); ctx.clip(); } blit(ctx, sp, R(x), R(y + g * sp.h)); ctx.restore(); };
  const fx = 176 - sl * W - lunge(s) * 18 + sh(h - COLPO_MS), fy = 92 + lunge(s) * 8; if (!off(h - COLPO_MS)) { fig(b.s, fx, fy, b.goneT); const k = b.kind === 'wild' ? 1 - clamp((t - b.t0 - SLIDE_MS) / SINK_MS) : 0; if (k) { ctx.globalAlpha = k; fig(b.dk = b.dk || dark(b.s), fx, fy); ctx.globalAlpha = 1; } }
  if (!off(s - COLPO_MS)) fig(charSprite(S.look, 'up', 0, 2), 58 + sl * W + lunge(h) * 18 + sh(s - COLPO_MS), 118 - lunge(h) * 8 + (b.ask ? 1 + R(Math.sin(t / 97.4)) : 0), b.lostT);      // mientras eliges, se mece un píxel
  const star = (x, y, k) => { if (k < 0 || k > 1) return; for (let i = 0; i < 8; i++) { const a = i * .785, r = 4 + k * 13, z = k < .5 ? 3 : 2; ctx.fillStyle = i & 1 ? '#ffe060' : '#fff'; ctx.fillRect(R(x + Math.cos(a) * r), R(y + Math.sin(a) * r), z, z); } }; star(170, 66, (h - COLPO_MS) / 200); star(62, 92, (s - COLPO_MS) / 200);
}
function pickNewWord(z) {
  const L = S.level, cand = ALL.filter(e => isWord(e) && !S.known[e.id] && e.lvl <= L + 1 && e.lvl >= L - 1), T = zoneTemas(z), reg = cand.filter(e => T.has(e.tema)), pool = reg.length ? reg : cand; if (!pool.length) return null;
  const m = Math.min(...pool.map(e => e.lvl)); return pick(pool.filter(e => e.lvl <= m + (Math.random() < .1 ? 1 : 0)));
}
const weighted = (l, f) => { let r = Math.random() * l.reduce((a, e) => a + f(e), 0); for (const e of l) if ((r -= f(e)) <= 0) return e; return l[l.length - 1]; };
// La recién enseñada va primero; después pesan más las de la zona, las flojas y las que toca repasar
function pickEntry(b, last, count) {
  if (!count && b.fresh) return b.fresh; const T = zoneTemas(b.zone), gram = knownList(e => !isWord(e) && (!b.gram || b.gram.includes(e.id))); let l = gram.length && Math.random() < (b.kind === 'wild' ? .2 : .5) ? gram : knownList(isWord);
  if (!l.length) l = gram.length ? gram : VOCAB.slice(0, 5); if (l.length > 1) l = l.filter(e => e.id !== last); return weighted(l, e => (T.has(e.tema) ? 3 : 1) * (6 - mastery(e.id)) * (((S.known[e.id] || {}).due || 0) <= Date.now() ? 3 : 1));
}
async function battle(cfg) {
  if (S.hp < 1) S.hp = maxHP(); sfx('enc'); if (CALMO) await fadeTo(1); else { await trans('gray', 536); await (cfg.kind === 'wild' ? trans('slice', 520) : trans('ruote', 1140)); }
  const b = G.battle = { ...cfg, max: cfg.hp, t0: CALMO ? G.t - SLIDE_MS : G.t, zone: G.mapId, slide: () => Math.max(0, 1 - (G.t - b.t0) / SLIDE_MS) }; G.scene = 'battle'; $('#banner').classList.add('hidden');
  if (CALMO) await fadeTo(0); else trans('apre', 640); while (b.slide() > 0) await sleep(16); hudFoe(); $('#bhud').classList.remove('hidden'); if (!CALMO) await sleep(390);
  if (b.kind === 'wild') {
    await say([[`${b.name} ha rubato una parola!`, `¡<b>${cap1(b.es)}</b> ha robado una palabra!`]]); if (!S.flags['seen_' + b.id]) { S.flags['seen_' + b.id] = 1; await say(['Los animales de la calle se llevan palabras sueltas y no las devuelven así como así: solo se calman si les respondes bien en italiano.']); }
    const w = pickNewWord(b.zone); if (w) { await teachCard(w, `¡${cap1(b.es)} suelta una palabra nueva!`); learn(w.id); b.fresh = w; }
  } else await say([...(b.intro ? [b.intro] : []), `¡<b>${esc(b.name)}</b> te desafía! Cada respuesta correcta es un golpe.`]);
  let run = 0, last = null, n = 0, fled = false; const ask = x => { b.ask = x; $('#bMe').classList.toggle('bob', x); };
  while (b.hp > 0 && S.hp > 0) {
    const e = pickEntry(b, last, n++); last = e.id; ask(true); const r = await askQ(makeQ(e), { flee: b.kind === 'wild' }); ask(false); if (r.flee) { fled = true; break; } record(e, r.ok, r.soft);
    if (r.ok) { b.combo = ++run >= 3; if (b.combo) toast('🔥 ¡Combo! Daño ×2'); b.hp = Math.max(0, b.hp - (b.combo ? 2 : 1)); b.hitT = G.t; } else { run = 0; b.combo = false; S.hp--; b.hurtT = G.t; } await sleep(COLPO_MS); sfx('hit'); await sleep(BLINK_MS); await sleep(hudFoe() + 120);
  }
  const won = b.hp <= 0; if (won) { b.gone = true; b.goneT = G.t; await sleep(600); S.stats.battles++; const xp = b.kind === 'wild' ? 10 : 30; await say([b.kind === 'wild' ? `¡Has calmado a ${b.es}! Devuelve la palabra y se va. (+${xp} XP)`.replace(' a el ', ' al ') : `¡Has vencido a ${esc(b.name)}! (+${xp} XP)`]); gain(xp); }
  else if (fled) { sfx('door'); await say(['¡Has escapado sin problemas!']); }
  else { b.lostT = G.t; await sleep(400); await say(['¡Te has quedado sin energía!', 'No pasa nada: <b>lo aprendido no se pierde</b>. Repasa en el diccionario las palabras falladas. Vuelves al último lugar donde descansaste.']); }
  await fadeTo(1); $('#bhud').classList.add('hidden'); G.battle = null; G.scene = 'map'; if (!won && !fled) { S.hp = maxHP(); loadMap(S.home.map, S.home.x, S.home.y, 'down'); } save(); await fadeTo(0); return won;
}
async function wildBattle() { const id = pick(BICHOS_DE[cityOf(S.map)]), B = BICHOS[id]; await battle({ kind: 'wild', id, name: cap1(B.it), es: B.es, s: bichoS(id), hp: 3 + (S.level >= 3 ? 1 : 0) }); }
async function boss(n) {
  const z = G.mapId, R = RETOS[z], st = zoneStudy(z);
  if (!questDone(R.need)) return say([[n.name, 'Non ancora…', 'Todavía no…'], `Antes, ayuda a la gente del barrio. Queda esta misión: <b>${QUESTS.find(q => q.id === R.need).title}</b>. Busca a quien tenga un <b>!</b> encima.`]);
  if (st.have < st.need) return say([[n.name, 'Non ancora…', 'Todavía no…'], `Para este reto hay que llevar a ★★ al menos <b>${st.need}</b> entradas de esta zona; tienes <b>${st.have}</b>.`, 'Habla con la gente de aquí, usa Menú → Practicar y vuelve dentro de un rato: lo que se recuerda pasado un tiempo es lo que de verdad se sabe.']);
  if (await choose(['¡Acepto!', 'Todavía no'], { prompt: [n.name, 'Accetti la sfida?', '¿Aceptas el desafío?'] }) !== 0) return say([[n.name, 'Torna quando vuoi.', 'Vuelve cuando quieras.']]);
  return bossBattle(n, false);
}
async function bossBattle(n, practice) {
  const z = G.mapId, R = RETOS[z], T = zoneTemas(z), gram = GRAMMAR.filter(g => T.has(g.tema) && g.lvl <= S.level), fresh = gram.filter(g => !S.known[g.id]).slice(0, 3);
  if (fresh.length) { await say(['Antes de empezar, un repaso de la gramática que puede salir:']); for (const g of fresh) { await teachCard(g); learn(g.id); } }
  if (S.hp < maxHP()) { S.hp = maxHP(); await say([[n.name, 'Prima, un caffè.', 'Primero, un café.'], '⚡ Recuperas toda tu energía.']); }
  if (!await battle({ kind: 'master', name: R.name, look: R.look, s: charSprite(R.look, 'down', 0, 2), big: 1, hp: R.hp + (S.level >= 3 ? 1 : 0), gram: gram.map(g => g.id), intro: practice ? null : [n.name, ...R.intro] })) return 'fin';
  await say([[n.name, ...R.win]]); if (practice) return 'fin';
  S.adhesivos.push(z); S.hp = maxHP(); save(); sfx('stamp'); await withMusic('victoria', async () => { await info('card stk', `<div class="ctitle">¡Nueva pegatina para la maleta!</div><div class="stik big c${ORDEN.indexOf(z)}">${R.sticker}</div><div class="mean">La postal de Lucia recupera sus palabras.</div><div class="small">${S.adhesivos.length} de ${ORDEN.length} pegatinas · energía máxima: ${maxHP()}</div>`); await leerTexto(TEXTOS.find(t => t.card === z)); });
  const nx = ORDEN[ORDEN.indexOf(z) + 1]; await say([nx ? cityOf(nx) === cityOf(z) ? `Se abre <b>${ZONAS[nx].name}</b>. ${z === 'sanmarco' ? 'Es una isla: se va en vaporetto.' : 'Puedes ir andando o en transporte.'}` : `¡Tienes las tres pegatinas de ${CIUDADES[cityOf(z)].name}! La maleta de Lucia apunta ahora a <b>${CIUDADES[cityOf(nx)].name}</b>: coge el tren en la estación.` : '¡Tienes las tres pegatinas de Venecia y el último carrete de Lucia! Llévalo a <b>Trastevere</b>, a casa de la signora Carla: allí sigue su cuarto oscuro.']);
  if (nx === 'trastevere' && S.level < 2) await say(['En Trastevere se habla de nivel <b>A2</b>. En el menú, «Mi nivel» tiene un examen para pasar de nivel cuando quieras.']); if (nx === 'duomo' && S.level < 3) await say(['En Florencia se habla de nivel <b>B1</b> o más. Puedes ir ya, o pasar antes el examen de tu nivel.']); if (nx === 'rialto') await say(['💌 Y la carta de Lucia es para <b>Nonno Gino</b>, en Trastevere: puedes llevársela antes de ir a Venecia.']); return 'fin';
}
