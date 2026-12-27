// node generar.js <proyecto> [pieza…]  → musica/<pieza>.mp3 y js/musica.js (duración del bucle y huella). Necesita ffmpeg.
const fs = require('fs'), path = require('path'), { spawnSync, spawn } = require('child_process'), crypto = require('crypto');
const S = require('./sinte.js'), T = require('./piezas.js'), P = process.argv[2], names = process.argv.slice(3), PRE = .2, POST = .4;
fs.mkdirSync(path.join(P, 'musica'), { recursive: true });
if (names[0] === '--indice') {
  const o = {}; for (const k in T) { const f = path.join(P, 'musica', k + '.mp3'), s = T[k], n = Math.round(s.bars * (s.bar || 8) * 30 / s.bpm * S.SR) / S.SR; o[k] = [+n.toFixed(5), crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0, 8)]; }
  fs.writeFileSync(path.join(P, 'js', 'musica.js'), `'use strict';\n// Generado por herramientas/musica/generar.js: pieza → [segundos del bucle, huella del archivo]. El bucle empieza en ${PRE} s.\nconst MUSIC_INDEX = ${JSON.stringify(o)};\n`);
} else for (const k of names) {
  S.setSeed(1234 + k.length * 7 + k.charCodeAt(0)); const t0 = Date.now(), { l, r, L, pk } = S.render(T[k]), n = l.length, a = Math.round(PRE * S.SR), m = n + a + Math.round(POST * S.SR), b = Buffer.alloc(m * 4);
  for (let i = 0; i < m; i++) { const q = ((i - a) % n + n) % n; b.writeInt16LE(Math.round(l[q] * 32000), i * 4); b.writeInt16LE(Math.round(r[q] * 32000), i * 4 + 2); }
  const f = path.join(P, 'musica', k + '.mp3'), x = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 's16le', '-ar', '44100', '-ac', '2', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '96k', '-joint_stereo', '1', '-f', 'mp3', f], { input: b, maxBuffer: 1e9 });
  if (x.status) throw new Error(String(x.stderr)); console.log(k, L.toFixed(1) + 's', 'pico', pk.toFixed(2), Math.round(fs.statSync(f).size / 1024) + 'KB', Date.now() - t0 + 'ms');
}
