'use strict';
// Revisión sin navegador:  node herramientas/comprobar.js
// Archivos y versiones, contenido, caminos de los mapas y que nada se mezcle con otros juegos del mismo dominio.
const fs = require('fs'), path = require('path'), vm = require('vm'), R = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(R, f), 'utf8'), bad = [], ok = (c, m) => { if (!c) bad.push(m); };
// 1. archivos y versiones
const html = rd('index.html'), sw = rd('sw.js'), scripts = [...html.matchAll(/<script src="js\/(\w+)\.js\?v=(\d+)"/g)], V = scripts[0][2], inSw = sw.match(/const JS = \[(.*?)\]/)[1].match(/\w+/g);
ok(scripts.every(s => s[2] === V) && html.includes(`style.css?v=${V}`) && html.includes(`sw.js?v=${V}`), 'versiones ?v= distintas en index.html');
ok(scripts.map(s => s[1]).join() === inSw.join(), 'sw.js e index.html no cargan los mismos archivos');
for (const f of [...inSw.map(j => `js/${j}.js`), 'css/style.css', 'img/icono-180.png', 'img/icono-512.png', 'manifest.webmanifest']) ok(fs.existsSync(path.join(R, f)), 'falta ' + f);
JSON.parse(rd('manifest.webmanifest'));
// 2. aislamiento: mismo dominio que otros juegos
const code = inSw.map(j => rd(`js/${j}.js`)).join('\n') + html + sw;
ok(!/kotoba/i.test(code), 'aparece «kotoba» en el código'); ok(!/SpeechRecognition/i.test(code), 'usa reconocimiento de voz'); ok(!/localStorage\.clear|deleteDatabase/.test(code), 'borra almacenamiento ajeno');
for (const m of code.matchAll(/(?:SAVE_KEY|SAVE_PREV|SAVE_BAD|TURN_KEY|SIM_KEY|MUSIC_CACHE|CACHE|MUSIC) = '([^']+)'/g)) ok(m[1].startsWith('valigia-'), 'clave sin prefijo: ' + m[1]);
ok(!/https?:\/\/(?!127|localhost)/.test(code.replace(/http:\/\/www\.w3\.org\S*/g, '')), 'hay direcciones externas en el juego');
// 3. contenido
const box = vm.createContext({ console, document: {}, Math }); vm.runInContext(['pixel', 'vocab', 'vocab2', 'vocab3', 'vocab4', 'vocab5', 'vocab6', 'vocab7', 'vocab8', 'vocab9', 'vocab10', 'vocab11', 'gramatica', 'gramatica2', 'gramatica3', 'gramatica4', 'gramatica5', 'ejercicios', 'ejercicios2', 'ejercicios3', 'personajes', 'escenario', 'roma', 'firenze', 'venezia', 'edifici', 'historia', 'historia2', 'historia3', 'historia4', 'frasi', 'dialoghi', 'anno', 'ascolti', 'musica'].map(j => rd(`js/${j}.js`).replace("'use strict';", '')).join('\n') + '\n;D = { EDIFICI, OGGETTI, PONTI, VOCAB, GRAMMAR, VERBS, DOPPIE, FALSI, TEST, MAPS, ZONAS, ORDEN, RETOS, CARTELES, QUESTS, ESCENAS, TEXTOS, FRASI, FRASES, DIALOGHI, RACCONTI, SITUAZIONI, IDEE, CONFRONTI, SFUMATURE, ANNO, LOOKS, WALK, MUSIC_INDEX };', box); const D = box.D;
const ids = new Set(); for (const e of [...D.VOCAB, ...D.GRAMMAR]) { ok(!ids.has(e.id), 'id repetido ' + e.id); ids.add(e.id); ok(e.ex && e.exEs && e.es && e.lvl, 'entrada incompleta ' + e.id); }
const temas = new Set([...ids].map(i => [...D.VOCAB, ...D.GRAMMAR].find(e => e.id === i).tema)), dist = (o, w) => ok(new Set(o).size === o.length, 'opciones repetidas: ' + w);
for (const e of D.VOCAB) if (e.g) { const a = (e.it.match(/^(il|lo|la|l[’']|i|gli|le)/) || [])[0], n = e.it.replace(/^(il|lo|la|i|gli|le) |^l[’']/, ''), z = /^(s[^aeiou]|z|gn|ps|y)/i.test(n), v = /^[aeiouàèéìòùh]/i.test(n); if (['il', 'lo', 'la', 'l’', "l'"].includes(a)) { const w = v ? 'l' : e.g === 'f' ? 'la' : z ? 'lo' : 'il'; ok(a.replace(/[’']/, '') === w, 'artículo dudoso: ' + e.it); const p = e.pl && (e.pl.match(/^(i|gli|le) /) || [])[1], q = e.g === 'f' ? 'le' : z || v ? 'gli' : 'i'; if (p && p !== q) ok(['l’uovo', 'il braccio', "l'uovo", 'il ginocchio', 'il dito', "l'orecchio", 'il labbro', "l'osso", 'il lenzuolo', 'il carcere'].includes(e.it), 'plural dudoso: ' + e.it + ' / ' + e.pl); } }
for (const g of D.GRAMMAR) for (const [s, ...o] of g.qs) { ok(s.split('___').length === 2, 'sin hueco: ' + s); dist(o, s); }
for (const l in D.TEST) { ok(D.TEST[l].length >= 12, 'pocas preguntas en la prueba ' + l); for (const [s, ...o] of D.TEST[l]) { dist(o, s); ok(o.length === 4, 'opciones: ' + s); } } for (const f of D.FALSI) dist(f.o, f.w);
for (const t of D.TEXTOS) for (const q of t.qs) dist(q.o, q.q); for (const k in D.ESCENAS) for (const s of D.ESCENAS[k].steps) ok(s.o.filter(o => o[1]).length === 1 && s.o.every(o => o[1] || o[3]), 'escena ' + k + ': ' + s.it);
const fid = new Set(), dup = new Set(); for (const f of D.FRASES) { ok(!fid.has(f.id) && f.it && f.es, 'frase repetida o incompleta ' + f.it); fid.add(f.id); ok(!dup.has(f.es), 'dos frases con la misma traducción: ' + f.es); dup.add(f.es); }
const gente = new Set(D.ORDEN.flatMap(id => D.MAPS[id].npcs.map(n => n.id))); for (const d of D.DIALOGHI) { ok(d.turns.length >= 4 && d.turns.every(t => t.it && t.es && t.task && t.ans && !t.alt.includes(t.ans)), 'conversación incompleta ' + d.id); ok(!d.at || gente.has(d.at), 'conversación con nadie ' + d.id); }
for (const x of D.SITUAZIONI) { ok(x.es && x.o.length === 3 && x.o.every(Boolean), 'situación ' + x.es); dist(x.o, x.es); } for (const x of [...D.IDEE, ...D.CONFRONTI]) { ok(x.o.every(Boolean) && x.es, 'escucha ' + x.title); dist(x.o, x.title); } for (const x of D.SFUMATURE) { ok(x.s.split('___').length === 2 && x.why, 'matiz ' + x.s); dist(x.o, x.s); }
const deci = new Set(); for (const C of D.ANNO) { ok(['V', 'T', '?', 'D', '!', 'R'].every(k => C.steps.some(s => s.k === k)), 'capítulo incompleto ' + C.id); for (const s of C.steps) {
  if (s.k === 'V') for (const w of s.l) ok(D.VOCAB.some(e => e.it === w), `capítulo ${C.id}: «${w}» no está en el vocabulario`);
  if (s.k === 'T') for (const t of s.l) { ok(t.who && t.it && t.es, 'párrafo incompleto en ' + C.id); if (t.se) { ok(deci.has(t.se[0]), 'decisión desconocida ' + t.se); ok(s.l.filter(x => x.se && x.se[0] === t.se[0]).length === 2, 'falta una rama de ' + t.se[0] + ' en ' + C.id); } }
  if (s.k === '?' || s.k === '!') for (const q of s.l) { ok(q.o.length === 4 && q.why && (s.k === '?' || q.q.split('___').length === 2), 'pregunta de ' + C.id + ': ' + q.q); dist(q.o, q.q); }
  if (s.k === 'D') for (const t of s.l) ok(t.it && t.es && (!t.task || (t.ans && !t.alt.includes(t.ans))), 'conversación de ' + C.id + ': ' + t.it);
  if (s.k === 'C') { ok(s.o.length === 2 && !deci.has(s.key), 'decisión ' + s.key); deci.add(s.key); } if (s.k === 'R') ok(s.pts.length === 3 && s.exp.length >= 3 && s.ej, 'relato de ' + C.id); } }
for (const r of D.RACCONTI) ok(r.pts.length === 3 && r.exp.length >= 3 && r.ej, 'relato incompleto ' + r.id); for (const t of temas) ok(D.ORDEN.some(id => D.MAPS[id].npcs.some(n => (n.t || []).includes(t))), 'tema que nadie enseña: ' + t);
// 4. mapas: cada persona, puerta, cartel y salida se alcanza andando
for (const id of D.ORDEN) {
  const m = D.MAPS[id], npc = new Set(m.npcs.map(n => n.x + ',' + n.y)), walk = (x, y) => { const c = (m.tiles[y] || '')[x]; return c && D.WALK.includes(c) && !npc.has(x + ',' + y); }, seen = new Set([m.arrive.join()]), Q = [m.arrive]; ok(walk(...m.arrive), id + ': llegada bloqueada');
  while (Q.length) { const [x, y] = Q.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = [x + a, y + b].join(); if (!seen.has(k) && walk(x + a, y + b)) { seen.add(k); Q.push([x + a, y + b]); } } }
  const near = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => seen.has([x + a, y + b].join()));
  for (const n of m.npcs) { ok(D.WALK.includes((m.tiles[n.y] || '')[n.x] || '#'), `${id}: ${n.id} está dentro de algo`); ok(near(n.x, n.y), `${id}: no se llega a ${n.id}`); ok(D.LOOKS[n.look], 'sin dibujo ' + n.look); for (const t of n.t || []) ok(!t || temas.has(t), 'tema sin contenido ' + t); }
  for (const k in m.doors) { const [x, y] = k.split(',').map(Number); ok(seen.has([x, y + 1].join()), `${id}: no se llega a la puerta ${m.doors[k]} (${k})`); }
  for (const k in m.signs) { const [x, y] = k.split(',').map(Number); ok(near(x, y), `${id}: no se llega al cartel ${m.signs[k]}`); ok(D.CARTELES[m.signs[k]], 'cartel sin texto ' + m.signs[k]); }
  for (const e of m.exits) { let r = 0; for (let x = e.x[0]; x <= e.x[1]; x++) for (let y = e.y[0]; y <= e.y[1]; y++) if (seen.has([x, y].join())) r++; ok(r, `${id}: no se llega a la salida ${e.to}`); const t = D.MAPS[e.to]; ok(D.WALK.includes(t.tiles[e.ty][e.tx]), `${id}: la salida a ${e.to} cae en un muro`); ok(!t.exits.some(q => e.tx >= q.x[0] && e.tx <= q.x[1] && e.ty >= q.y[0] && e.ty <= q.y[1]), `${id}: ${e.to} rebota`); }
  ok(Object.values(m.doors).includes('pensione'), id + ': falta la pensione'); for (const k in m.doors) ok(D.ESCENAS[m.doors[k]] || ['pensione', 'metro', 'stazione', 'libreria', 'chiesa', 'casa', 'studio'].includes(m.doors[k]), `${id}: puerta sin uso ${m.doors[k]}`);
  ok(D.MUSIC_INDEX[D.ZONAS[id].music], 'sin música ' + id); ok(D.QUESTS.some(q => q.id === D.RETOS[id].need && q.map === id), 'reto sin misión ' + id); for (const l of m.tiles) ok(l.length === m.tiles[0].length, id + ': fila de otro ancho');
}
for (const q of D.QUESTS) for (const s of q.steps) ok(D.MAPS[q.map].npcs.some(n => n.id === s.at), `misión ${q.id}: ${s.at} no está en ${q.map}`);
for (const k in D.MUSIC_INDEX) ok(fs.existsSync(path.join(R, `musica/${k}.mp3`)), 'falta música ' + k);
// 5. vista 3D: todo lo que hay en los mapas tiene su pieza, y las casillas sobre el agua son puentes con suelo
const PLANTAS = rd('js/modelli.js').match(/TREE = \{([^}]*)/)[1];
for (const id of D.ORDEN) { const m = D.MAPS[id]; for (const b of m.bld) ok(typeof D.EDIFICI[b.t] === 'function', `${id}: el edificio «${b.t}» no tiene pieza 3D`); for (const [k] of m.props) ok(k.startsWith('bush_') || D.OGGETTI[k], `${id}: el objeto «${k}» no tiene pieza 3D`); for (const [k] of m.trees) ok(new RegExp(`\\b${k}\\b`).test(PLANTAS), `${id}: el árbol «${k}» no tiene pieza 3D`); for (const [x, y, w, h] of D.PONTI[id] || []) ok(x >= 0 && y >= 0 && y + h <= m.tiles.length && x + w <= m.tiles[0].length, id + ': puente 3D fuera del mapa'); }
if (bad.length) { console.log('✗ ' + bad.join('\n✗ ')); process.exit(1); } console.log(`✓ Todo en orden: ${D.VOCAB.length} palabras, ${D.GRAMMAR.length} reglas, ${D.ORDEN.length} zonas, ${D.QUESTS.length} misiones, ${D.FRASES.length} frases, ${D.DIALOGHI.length} conversaciones, ${D.RACCONTI.length} relatos, ${D.ANNO.length} capítulos`);
