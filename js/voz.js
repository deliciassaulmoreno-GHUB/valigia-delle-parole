'use strict';
// ============================================================
//  VOZ Y EFECTOS. Suenan las voces grabadas del juego (audio/, índice en js/voci.js); si falta una, la italiana del dispositivo.
//  Nunca se lee italiano con voz de otro idioma.
// ============================================================
let AC = null; const TTS = { list: [], best: null, dev: null, on: false, n: 0 };
// ---------- Voces grabadas ----------
// js/voci.js: por cada paquete de audio/, «#nombre» y luego «huella tamaño» de cada audio, en orden. La huella sale de «voz|lo que se dice».
// Voces: p y s de mujer, n y m de hombre. Cada paquete se descarga la primera vez que hace falta y se guarda en el dispositivo.
const VOCI = new Map(), PACCHI = [], PACCO_DIM = [], VOCI_CACHE = 'valigia-voci', GRABADAS = { name: 'Voces del juego', lang: 'it-IT', localService: true, rec: true };
const huella = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 0x01000193); h ^= h >>> 15; } h = Math.imul(h ^ h >>> 16, 0x85ebca6b); return ((h ^ h >>> 13) >>> 0).toString(36); };
if (typeof VOCI_INDEX === 'string') for (const l of VOCI_INDEX.trim().split('\n')) {
  const [name, ...x] = l.split(' '), i = PACCHI.push(name) - 1; let off = 0; for (let j = 0; j < x.length; j += 2) { const n = parseInt(x[j + 1], 36); VOCI.set(x[j], [i, off, n]); off += n; } PACCO_DIM.push(off);
}
const paccoURL = i => `audio/${PACCHI[i]}.bin`; let pacchi = {}, paccoUso = [];
// Un paquete solo vale entero: si llega cortado, ni se usa ni se guarda. En memoria, los últimos usados
function pacco(i) {
  paccoUso = [...paccoUso.filter(x => x !== i), i]; while (paccoUso.length > 12) delete pacchi[paccoUso.shift()];
  return pacchi[i] = pacchi[i] || (async () => {
    const c = window.caches ? await caches.open(VOCI_CACHE).catch(() => null) : null, u = paccoURL(i), r = c && await c.match(u).catch(() => null);
    if (r) { const b = await r.arrayBuffer(); if (b.byteLength === PACCO_DIM[i]) return b; await c.delete(u); }
    const w = await fetch(u); if (!w.ok) throw new Error('voces ' + w.status); const b = await w.arrayBuffer(); if (b.byteLength !== PACCO_DIM[i]) throw new Error('voces incompletas');
    if (c) await c.put(u, new Response(b.slice(0))).catch(() => { }); return b;
  })().catch(e => { delete pacchi[i]; throw e; });
}
// Los paquetes que ya no se usan (de versiones anteriores) se borran
if (PACCHI.length && window.caches && location.protocol === 'https:') setTimeout(async () => { try { if (!await caches.has(VOCI_CACHE)) return; const c = await caches.open(VOCI_CACHE), ok = new Set(PACCHI.map((_, i) => new URL(paccoURL(i), location.href).href)); for (const r of await c.keys()) if (!ok.has(r.url)) await c.delete(r); } catch (e) { } }, 5000);
// El audio de un texto: la voz pedida, si no una del mismo sexo, y si no la que haya
const voceDi = (t, o = {}) => { const k = voxKey(t); for (const v of (o.slot || '') + (esDonna(o.who) ? 'psnm' : 'nmps')) { const a = VOCI.get(huella(v + '|' + k)); if (a) return a; } return null; };
// Los anuncios de tren cambian cada vez: suenan uniendo sus trozos
const trozos = t => { const m = voxKey(t).match(/^(Il treno regionale per .+?,) (delle ore \d+) (e \d+,) (partirà dal binario \d+,) (con un ritardo di \d+ minuti\.) (Ci scusiamo per il disagio\.)$/), l = m && m.slice(1).map(x => voceDi(x)); return l && l.every(Boolean) ? l : null; };
const VOX = new Audio(); let voxURL = '', voxFin = null; VOX.preservesPitch = VOX.webkitPreservesPitch = VOX.mozPreservesPitch = true;
const voxStop = () => { const f = voxFin; voxFin = null; try { VOX.pause(); } catch (e) { } if (f) f(false); };
// true al terminar, false si lo cortan, null si no se ha podido (entonces habla el dispositivo)
async function suona(a, rate, n) {
  try {
    const b = await Promise.race([pacco(a[0]), new Promise((_, no) => setTimeout(() => no(new Error('lento')), 8000))]); if (TTS.n !== n) return false;
    if (voxURL) URL.revokeObjectURL(voxURL); VOX.src = voxURL = URL.createObjectURL(new Blob([b.slice(a[1], a[1] + a[2])], { type: 'audio/mpeg' })); VOX.defaultPlaybackRate = VOX.playbackRate = rate;
    return await new Promise((res, no) => { voxFin = res; VOX.onended = () => { voxFin = null; res(true); }; VOX.onerror = () => { if (voxFin !== res) return; voxFin = null; no(new Error('audio')); }; VOX.play().catch(e => { if (voxFin === res) { voxFin = null; no(e); } }); });
  } catch (e) { return TTS.n === n ? null : false; }
}
function voiceScore(v) {
  if (v.rec) return 1e3; const n = v.name.toLowerCase(); let s = /it[-_]it/i.test(v.lang) ? 5 : 0;
  if (/premium/.test(n)) s += 50; if (/enhanced|migliorat|mejorad|ottimizzat/.test(n)) s += 40; if (/natural|neural|online/.test(n)) s += 45; if (/siri/.test(n)) s += 40; if (/google/.test(n)) s += 30;
  if (/alice|federica|emma|paola|luca|elsa|isabella|diego|cosimo/.test(n)) s += 10;
  if (/eddy|flo\b|grandma|grandpa|nonn|reed|rocko|sandy|shelley|espeak|compact|robosoft/.test(n)) s -= 60;       // las robóticas, solo si no hay otra
  if (!v.localService && !navigator.onLine) s -= 100;
  return s;
}
function loadVoices() { try { TTS.list = speechSynthesis.getVoices().filter(v => /^it/i.test(v.lang || '')).sort((a, b) => voiceScore(b) - voiceScore(a)); } catch (e) { TTS.list = []; } TTS.dev = TTS.list[0] || null; if (VOCI.size) TTS.list.unshift(GRABADAS); const w = S && S.opts.vname; TTS.best = TTS.list.find(v => v.name === w && voiceScore(v) > -40) || TTS.list[0] || null; }
loadVoices(); if (window.speechSynthesis) { try { speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch (e) { speechSynthesis.onvoiceschanged = loadVoices; } }
addEventListener('online', loadVoices); addEventListener('offline', loadVoices);
const canHear = () => !!TTS.best && S && S.opts.voice;
const hush = keep => { if (!keep && typeof stopAmb === 'function') stopAmb(); TTS.n++; TTS.on = false; voxStop(); try { speechSynthesis.cancel(); } catch (e) { } };
const voxKey = t => String(t).replace(/’/g, "'").replace(/_+/g, '…').replace(/\s+/g, ' ').trim();
const esDonna = w => !w || !/^(Il|Lo|Un|Signor|Professor|Turista|Luca|Andrea|Nicola|La voce di Pasquino)(?![\wàèéìòù])/i.test(w) && /a$|trice$|Nives|Irene|Alice|Ines|Zoe|Agnese|^(La|L[’']avvocata|Una|Signora|Bea|Insegnante|Giudice|Voce|Moglie|Critica|Guía)(?![\wàèéìòù])|Mujer|Madre|Ponente/.test(w.split(',')[0]);
const vociDi = L => { const c = {}, n = { f: 0, m: 0 }; for (const w of L) if (w && !c[w]) c[w] = esDonna(w) ? 'ps'[n.f++ % 2] : 'nm'[n.m++ % 2]; return c; };
const WOMEN = /Giulia|Nonna|vigile|Chiara|signora|Sofia|Emma|Viola|Rita|dottoressa|Carla|Lucia|Mamma|Mirella/;
// Promesa que se cumple al terminar de hablar (true) o si no se ha podido (false)
function speak(t, o = {}) {
  if (!TTS.best) loadVoices(); const v = TTS.best && TTS.best.rec && voceDi(t, o), a = v ? [v] : TTS.best && TTS.best.rec && trozos(t); if (!a) return speakDev(t, o);
  hush(o.keep); const n = TTS.n; TTS.on = true;
  const rate = o.rate || (S && S.opts.slow ? .76 : S && S.level >= 2 ? 1 : .9);
  return (async () => { let r = null; for (const x of a) { r = await suona(x, rate, n); if (!r) break; } return r; })().then(r => { if (r === null) return speakDev(t, o); if (TTS.n === n) TTS.on = false; return r && TTS.n === n; });
}
function speakDev(t, o = {}) {
  const best = TTS.best && TTS.best.rec ? TTS.dev : TTS.best; if (!window.speechSynthesis) return Promise.resolve(false);
  if (!best) { TTS.on = false; if (TTS.best) { if (!speak.falta) { speak.falta = 1; toast('🔇 No se ha podido descargar la voz. Cuando haya conexión, volverá a sonar.', 5000); } return Promise.resolve(false); } if (!speak.told) { speak.told = 1; toast('🔇 Este dispositivo no tiene voz italiana. Mira Opciones → Voz.', 5000); } return Promise.resolve(false); }
  hush(o.keep); const n = TTS.n, u = new SpeechSynthesisUtterance(String(t).replace(/’/g, "'").replace(/_+/g, '…')); u.voice = o.voice || best; u.lang = u.voice.lang || 'it-IT';
  u.rate = o.rate || (S && S.opts.slow ? .72 : S && S.level >= 2 ? .95 : .85); u.pitch = o.pitch || (o.who && !WOMEN.test(o.who) && /alice|federica|elsa|isabella|google|emma|paola/i.test(best.name) ? .82 : 1); TTS.on = true;
  return new Promise(res => { const end = ok => { clearTimeout(T); if (TTS.n === n) TTS.on = false; res(ok && TTS.n === n); }, T = setTimeout(() => end(false), 2500 + u.text.length * 160 / u.rate); u.onend = () => end(true); u.onerror = () => end(false); TTS.u = u; setTimeout(() => { if (TTS.n === n) speechSynthesis.speak(u); else end(false); }, 30); });
}
const SFX = { sel: [[880, .04]], ok: [[660, .08], [880, .08], [1320, .14]], ko: [[220, .14], [150, .22]], hit: [[300, .05], [150, .08]], learn: [[523, .08], [659, .08], [784, .08], [1047, .16]], heal: [[523, .1], [659, .1], [784, .1], [1047, .1], [1319, .22]], enc: [[440, .06], [330, .06], [440, .06], [330, .06], [523, .14]], stamp: [[392, .1], [523, .1], [659, .1], [784, .32]], bump: [[90, .06]], door: [[180, .05], [240, .07]] };
function sfx(type) {
  if (S && !S.opts.sound) return;
  try { audioCtx(); let t = AC.currentTime; for (const [f, d] of SFX[type] || []) { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d); t += d * .9; } } catch (e) { }
}
// iOS solo deja hablar si la voz se activa dentro de un toque
let voiceReady = false;
if (TOUCH) document.addEventListener('touchend', () => { if (voiceReady) return; voiceReady = true; if (VOCI.size && VOX.paused && !VOX.src) { VOX.src = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA=='; VOX.play().catch(() => { }); } if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } }, { passive: true });
