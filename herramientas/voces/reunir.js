// Reúne todo el italiano que puede sonar y decide quién lo dice. Escribe una lista JSON: [{k: lo que se dice, v: voz}]
// Voces: p Paola, s Sara, n Nicola, m la segunda voz de hombre. Uso: node herramientas/voces/reunir.js [salida.json]
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path'), R = path.join(__dirname, '../../'), rd = f => fs.readFileSync(R + f, 'utf8');
const files = rd('herramientas/comprobar.js').match(/\[('pixel'.*?)\]\.map/)[1].split(',').map(x => x.trim().slice(1, -1)), cut = (f, a) => { const l = rd(f).split('\n').filter(x => x.startsWith(a)); if (!l.length) throw Error(a); return l.join('\n'); };
const pastiSrc = rd('js/viaje.js').match(/const PASTI = \{[\s\S]*?\n\};/)[0];
const box = vm.createContext({ console, document: {}, Math });
vm.runInContext([...files, 'bichos'].map(j => rd(`js/${j}.js`).replace("'use strict';", '')).join('\n') + '\nconst esc=s=>s;' + cut('js/fluidez.js', 'const ESPANOL = ') + '\n' + cut('js/practica.js', 'const TACCUINO = ') + '\n' + cut('js/voz.js', 'const voxKey = ') + '\n' + cut('js/voz.js', 'const esDonna = ') + '\n' + cut('js/voz.js', 'const vociDi = ') + '\n' + pastiSrc + '\nD={VOCAB,GRAMMAR,DOPPIE,FALSI,ZONAS,RETOS,CARTELES,PRIMER,QUESTS,ESCENAS,TEXTOS,FRASI,FRASES,DIALOGHI,RACCONTI,VIVO,CORTE,ANNO,SITUAZIONI,IDEE,CONFRONTI,SFUMATURE,STORIE,COLLOQUI,TEMI,TACCUINO,PASTI,PERS,FORMAS,VERBS,AVERE,ESSERE,BICHOS,MAPS,CIUDADES,vivoVoz,voxKey,esDonna,vociDi};', box);
const D = box.D, out = new Map(), whos = {};
const add = (t, v = 'p') => { if (!t) return; for (const x of /\{[^/{}]*\/[^/{}]*\}/.test(t) ? [1, 2].map(i => t.replace(/\{([^/{}]*)\/([^/{}]*)\}/g, (_, a, b) => i === 1 ? a : b)) : [t]) { const k = D.voxKey(x); if (/\p{L}/u.test(k)) { if (!out.has(k)) out.set(k, new Set()); out.get(k).add(v); } } };
const as = (who, t) => { whos[who || ''] = D.esDonna(who); add(t, who && !D.esDonna(who) ? 'n' : 'p'); };
// Un grupo de líneas [quién, texto]: cada persona, su voz
const cast = L => { const c = D.vociDi(L.map(l => l[0])); for (const [w, t] of L) { if (w) whos[w] = D.esDonna(w); add(t, w ? c[w] : 'p'); } };
for (const e of D.VOCAB) { add(e.it); add(e.pl); add(e.ex); } for (const g of D.GRAMMAR) add(g.ex);
for (const [a, , b] of D.DOPPIE) { add(a); add(b); } for (const f of D.FALSI) add(f.s);
const line = (l, who) => { if (!Array.isArray(l)) { if (l && l.it) as(l.who || who, l.it); return; } if (l.length === 3) { if (l[2]) as(l[0], l[1]); } else if (l.length === 2) as(who, l[0]); };
const walk = (x, who) => { if (Array.isArray(x)) { if (x.length && x.every(y => typeof y === 'string')) line(x, who); else x.forEach(y => walk(y, who)); } else if (x && typeof x === 'object') { const w = x.who || x.name && (x.hi || x.npc) && x.name || who; if (typeof x.it === 'string') as(w, x.it); for (const [k, y] of Object.entries(x)) if (!['q', 't', 'es', 'tiles', 'words', 'lvls', 'qs', 'cut', 'tema', 'exp', 'pts', 're'].includes(k) && typeof y === 'object') walk(y, w); } };
for (const s of ['ZONAS', 'RETOS', 'CARTELES', 'PRIMER', 'QUESTS', 'CIUDADES']) walk(D[s]);
for (const m of Object.values(D.MAPS)) for (const [k, v] of Object.entries(m)) if (!/tiles|music|floor/.test(k) && typeof v === 'object') walk(v);
for (const E of Object.values(D.ESCENAS)) for (const s of E.steps || []) { as(E.who, s.it); for (const o of s.o) { if (o[1]) add(o[0]); if (o[2]) as(E.who, o[2]); } }
for (const t of D.TEXTOS) cast(t.l.map(l => [l[0], l[1]])); for (const f of D.FRASI) add(f.it);
for (const f of D.FRASES) { add(f.it); (f.alt || []).forEach(x => add(x)); }
for (const d of D.DIALOGHI) for (const t of d.turns) { as(d.who, t.it); add(t.ans); } for (const r of D.RACCONTI) add(r.ej);
for (const t of D.VIVO) cast(t.ls.map(l => [l.who, D.vivoVoz(l.it)])); for (const g of D.CORTE) for (const x of g.l) { cast([[x.who, D.vivoVoz(x.it)]]); add(x.o[0]); }
const anno = x => { if (Array.isArray(x)) x.forEach(anno); else if (x && typeof x === 'object') { if (x.it) as(x.who === 'Diario' ? '' : x.who, x.it); for (const y of ['ans', 'ej', 'q']) if (typeof x[y] === 'string' && y !== 'q') add(x[y]); Object.values(x).forEach(anno); } }; anno(D.ANNO);
const hueco = (s, x) => add(s.replace('___', x).replace(/’ /g, '’'));
for (const g of D.GRAMMAR) for (const [s, x] of g.qs) hueco(s, x);
for (const C of D.ANNO) for (const s of C.steps) for (const q of Object.values(s).filter(Array.isArray).flat()) if (q && q.q && q.q.includes('___')) add(q.q.replace('___', q.o[0]));
for (const f of D.FORMAS) f.p.forEach((x, i) => add(`${D.PERS[i].split(' /')[0]} ${x}`));
for (const v of D.VERBS) { v.p.forEach((x, i) => add(`${D.PERS[i].split(' /')[0]} ${x}`)); const E = v.aux === 'essere', st = v.part.slice(0, -1); ['io', 'tu', 'lui', 'lei', 'noi', 'loro'].forEach((p, i) => add(`${p} ${(E ? D.ESSERE : D.AVERE)[[0, 1, 2, 2, 3, 5][i]]} ${st}${E ? 'oooaii'[i] : 'o'}`)); }
// Lo que dicen las personas desde el código: ['quién', 'italiano', 'español']
for (const f of ['mundo', 'viaje']) for (const m of rd(`js/${f}.js`).matchAll(/\[('[^']*'|[\w.]+), ('(?:[^'\\]|\\.)*'|`[^`]*`), ('(?:[^'\\]|\\.)*'|`[^`]*`)\]/g)) {
  if (!/ /.test(m[2]) || /\p{Extended_Pictographic}/u.test(m[0])) continue; const t = m[2].slice(1, -1), di = x => m[1][0] === "'" ? as(m[1].slice(1, -1), x) : (add(x), add(x, 'n'));
  if (t.includes('${z}')) Object.values(D.ZONAS).forEach(z => di(t.replace('${z}', z.name))); else if (t.includes('${food[0]}')) Object.values(D.PASTI).flat().forEach(p => di(t.replace('${food[0]}', p[0]))); else if (t.includes('${C.st}')) Object.values(D.CIUDADES).forEach(c => di(t.replace('${C.st}', c.st))); else if (!t.includes('${')) di(t); else console.log('⚠ sin reunir: ' + t); }
for (const b of Object.values(D.BICHOS)) add(`${b.it[0].toUpperCase() + b.it.slice(1)} ha rubato una parola!`);
for (const s of D.SITUAZIONI) s.o.forEach(x => add(x)); for (const t of D.IDEE) add(t.it); for (const t of D.CONFRONTI) cast(t.l); for (const t of D.SFUMATURE) add(t.s.replace('___', t.o[0]));
for (const t of D.STORIE) for (const l of t.ls) add(l.it);
const visto = new Set(), coll = (x, who) => { if (x && typeof x === 'object') { if (visto.has(x)) return; visto.add(x); } if (Array.isArray(x)) x.forEach(y => coll(y, who)); else if (x && typeof x === 'object' && !(x instanceof RegExp)) { if (x.it) as(who, x.it); for (const [k, y] of Object.entries(x)) if (k === 'models') y.forEach(m => add(m.it)); else coll(y, who); } }; for (const c of D.COLLOQUI) coll(c, c.who);
for (const t of D.TEMI) t.model.forEach(m => add(m.it)); for (const t of D.TACCUINO) if (t) add(t[0]); for (const t of Object.values(D.PASTI).flat()) add(t[0]);
for (const c of Object.values(D.CIUDADES)) add(`Il treno regionale per ${c.st},`); for (let i = 1; i <= 21; i++) { add(`delle ore ${i}`); add(`partirà dal binario ${i},`); } for (const i of [5, 10, 15, 20, 25, 30, 35, 40, 60]) { add(`e ${i},`); add(`con un ritardo di ${i} minuti.`); } add('Ci scusiamo per il disagio.'); add('Prossima fermata…'); add('Preferisce il finestrino o il corridoio?');
add('Ciao! Benvenuti a Roma.'); add('Così va bene?'); add('Benvenuti in stazione.');
const L = [...out].flatMap(([k, v]) => [...v].map(x => ({ k, v: x }))); if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(L));
const n = {}; for (const l of L) { n[l.v] = n[l.v] || [0, 0]; n[l.v][0]++; n[l.v][1] += l.k.length; } console.log(L.length + ' audios', JSON.stringify(n));
if (process.argv[3]) console.log('mujeres:', Object.keys(whos).filter(w => whos[w]).join(', '), '\nhombres:', Object.keys(whos).filter(w => !whos[w]).join(', '));
