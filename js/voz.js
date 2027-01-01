'use strict';
// ============================================================
//  VOZ Y EFECTOS. La voz es la italiana del dispositivo: se elige la mejor y nunca se lee italiano con voz de otro idioma.
// ============================================================
let AC = null; const TTS = { list: [], best: null, on: false, n: 0 };
function voiceScore(v) {
  const n = v.name.toLowerCase(); let s = /it[-_]it/i.test(v.lang) ? 5 : 0;
  if (/premium/.test(n)) s += 50; if (/enhanced|migliorat|mejorad|ottimizzat/.test(n)) s += 40; if (/natural|neural|online/.test(n)) s += 45; if (/siri/.test(n)) s += 40; if (/google/.test(n)) s += 30;
  if (/alice|federica|emma|paola|luca|elsa|isabella|diego|cosimo/.test(n)) s += 10;
  if (/eddy|flo\b|grandma|grandpa|nonn|reed|rocko|sandy|shelley|espeak|compact|robosoft/.test(n)) s -= 60;       // las robóticas, solo si no hay otra
  if (!v.localService && !navigator.onLine) s -= 100;
  return s;
}
function loadVoices() { try { TTS.list = speechSynthesis.getVoices().filter(v => /^it/i.test(v.lang || '')).sort((a, b) => voiceScore(b) - voiceScore(a)); } catch (e) { TTS.list = []; } const w = S && S.opts.vname; TTS.best = TTS.list.find(v => v.name === w && voiceScore(v) > -40) || TTS.list[0] || null; }
if (window.speechSynthesis) { loadVoices(); try { speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch (e) { speechSynthesis.onvoiceschanged = loadVoices; } }
addEventListener('online', loadVoices); addEventListener('offline', loadVoices);
const canHear = () => !!TTS.best && S && S.opts.voice;
const hush = keep => { if (!keep && typeof stopAmb === 'function') stopAmb(); TTS.n++; TTS.on = false; try { speechSynthesis.cancel(); } catch (e) { } };
const WOMEN = /Giulia|Nonna|vigile|Chiara|signora|Sofia|Emma|Viola|Rita|dottoressa|Carla|Lucia|Mamma|Mirella/;
// Promesa que se cumple al terminar de hablar (true) o si no se ha podido (false)
function speak(t, o = {}) {
  if (!window.speechSynthesis) return Promise.resolve(false); if (!TTS.best) loadVoices();
  if (!TTS.best) { if (!speak.told) { speak.told = 1; toast('🔇 Este dispositivo no tiene voz italiana. Mira Opciones → Voz.', 5000); } return Promise.resolve(false); }
  hush(o.keep); const n = TTS.n, u = new SpeechSynthesisUtterance(String(t).replace(/’/g, "'").replace(/_+/g, '…')); u.voice = o.voice || TTS.best; u.lang = u.voice.lang || 'it-IT';
  u.rate = o.rate || (S && S.opts.slow ? .72 : S && S.level >= 2 ? .95 : .85); u.pitch = o.pitch || (o.who && !WOMEN.test(o.who) && /alice|federica|elsa|isabella|google|emma|paola/i.test(TTS.best.name) ? .82 : 1); TTS.on = true;
  return new Promise(res => { const end = ok => { clearTimeout(T); if (TTS.n === n) TTS.on = false; res(ok && TTS.n === n); }, T = setTimeout(() => end(false), 2500 + u.text.length * 160 / u.rate); u.onend = () => end(true); u.onerror = () => end(false); TTS.u = u; setTimeout(() => { if (TTS.n === n) speechSynthesis.speak(u); else end(false); }, 30); });
}
const SFX = { sel: [[880, .04]], ok: [[660, .08], [880, .08], [1320, .14]], ko: [[220, .14], [150, .22]], hit: [[300, .05], [150, .08]], learn: [[523, .08], [659, .08], [784, .08], [1047, .16]], heal: [[523, .1], [659, .1], [784, .1], [1047, .1], [1319, .22]], enc: [[440, .06], [330, .06], [440, .06], [330, .06], [523, .14]], stamp: [[392, .1], [523, .1], [659, .1], [784, .32]], bump: [[90, .06]], door: [[180, .05], [240, .07]] };
function sfx(type) {
  if (S && !S.opts.sound) return;
  try { audioCtx(); let t = AC.currentTime; for (const [f, d] of SFX[type] || []) { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d); t += d * .9; } } catch (e) { }
}
// iOS solo deja hablar si la voz se activa dentro de un toque
let voiceReady = false;
if (TOUCH) document.addEventListener('touchend', () => { if (voiceReady) return; voiceReady = true; if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } }, { passive: true });
