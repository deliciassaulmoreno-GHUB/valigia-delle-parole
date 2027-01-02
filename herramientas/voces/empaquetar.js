// Junta los MP3 grabados en paquetes de unos 400 KB (audio/) y escribe el índice js/voci.js. Borra solo los paquetes que hizo antes.
// Uso: node herramientas/voces/empaquetar.js lista.json
'use strict';
const fs = require('fs'), path = require('path'), { createHash } = require('crypto'), R = path.join(__dirname, '../../'), L = JSON.parse(fs.readFileSync(process.argv[2])), sha = b => createHash('sha1').update(b).digest('hex');
const huella = new Function(fs.readFileSync(R + 'js/voz.js', 'utf8').split('\n').find(l => l.startsWith('const huella')) + ';return huella')();
const seen = new Map(), packs = []; let cur = [], size = 0, falta = [];
const cierra = () => { if (!cur.length) return; const b = Buffer.concat(cur.map(x => x.b)), name = sha(b).slice(0, 10); packs.push({ name, b, idx: cur.map(x => `${x.h} ${x.b.length.toString(36)}`).join(' ') }); cur = []; size = 0; };
for (const l of L) {
  const s = `${l.v}|${l.k}`, h = huella(s), f = `${R}.voci/mp3/${sha(s).slice(0, 16)}.mp3`; if (seen.has(h)) throw Error(`misma huella: ${s} / ${seen.get(h)}`); seen.set(h, s);
  if (!fs.existsSync(f)) { falta.push(s); continue; } const b = fs.readFileSync(f); if (size + b.length > 4e5) cierra(); cur.push({ h, b }); size += b.length;
}
cierra(); if (falta.length) { console.log('✗ faltan ' + falta.length + ': ' + falta.slice(0, 5).join(' / ')); if (!process.argv.includes('--parcial')) process.exit(1); }
fs.mkdirSync(R + 'audio', { recursive: true }); const ok = new Set(packs.map(p => p.name + '.bin')); for (const f of fs.readdirSync(R + 'audio')) if (/^[0-9a-f]{10}\.bin$/.test(f) && !ok.has(f)) fs.unlinkSync(`${R}audio/${f}`);
for (const p of packs) fs.writeFileSync(`${R}audio/${p.name}.bin`, p.b);
fs.writeFileSync(R + 'js/voci.js', `'use strict';\n// Índice de las voces grabadas de audio/ (generado con herramientas/voces). Voces: Piper «Paola» (datos CC0) y Kokoro-82M (Apache 2.0).\nconst VOCI_INDEX = \`\n${packs.map(p => `${p.name} ${p.idx}`).join('\n')}\n\`;\n`);
console.log(`✓ ${seen.size - falta.length} audios en ${packs.length} paquetes, ${(packs.reduce((a, p) => a + p.b.length, 0) / 1e6).toFixed(1)} MB; índice ${(fs.statSync(R + 'js/voci.js').size / 1e3).toFixed(0)} KB`);
