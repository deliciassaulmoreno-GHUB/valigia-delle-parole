'use strict';
// ============================================================
//  HABLAR EN VOZ ALTA: oír la frase, repetirla, grabarse y compararse. La grabación vive solo en memoria:
//  no se guarda ni se envía, y el micrófono se suelta al terminar cada toma. Sin micrófono se practica igual.
// ============================================================
const HAB = { rec: null, stream: null, url: null, audio: null, playing: false, n: 0,
  mic: () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder),
  free() { if (this.stream) this.stream.getTracks().forEach(t => t.stop()); this.stream = null; },                       // suelta el micrófono
  drop() { if (this.audio) { this.audio.pause(); this.audio = null; } this.playing = false; if (this.url) URL.revokeObjectURL(this.url); this.url = null; },
  stop() { this.n++; try { if (this.rec && this.rec.state !== 'inactive') { this.rec.onstop = null; this.rec.stop(); } } catch (e) { } this.rec = null; this.free(); this.drop(); G.music = G.music === 'silencio' ? null : G.music; },
  async start(done, ms = 12000) {
    this.drop(); hush(); const n = ++this.n; G.music = 'silencio';
    const st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); if (n !== this.n) { st.getTracks().forEach(t => t.stop()); return; }
    this.stream = st; const type = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)), r = this.rec = new MediaRecorder(st, type ? { mimeType: type } : {}), parts = [];
    r.onstart = () => { r.lista = true; }; r.ondataavailable = e => { if (e.data.size) parts.push(e.data); }; r.onstop = () => { this.free(); this.rec = null; if (n === this.n && parts.length) this.url = URL.createObjectURL(new Blob(parts, { type: r.mimeType })); done(); }; r.start(); setTimeout(() => { if (this.rec === r) this.end(); }, ms);
  },
  // para la toma: espera a que la grabadora haya arrancado y suelta el micrófono al entregarse el audio (soltarlo antes puede dejar la toma vacía)
  end() {
    const r = this.rec; if (!r || r.state === 'inactive') return; const para = () => { if (r.state !== 'inactive') r.stop(); };
    if (r.lista) para(); else { r.addEventListener('start', para, { once: true }); setTimeout(para, 1000); } setTimeout(() => { if (this.rec === r) this.free(); }, 2500);
  },
  play() { return new Promise(res => { if (!this.url) return res(false); const a = this.audio = new Audio(this.url), fin = ok => { if (this.audio === a) this.playing = false; res(ok); }; this.playing = true; a.onended = () => fin(true); a.onerror = () => fin(false); a.onpause = () => fin(false); a.play().catch(() => fin(false)); }); },
};
document.addEventListener('visibilitychange', () => { if (document.hidden && (HAB.rec || HAB.stream)) { HAB.end(); HAB.free(); } });
addEventListener('pagehide', () => HAB.stop());
const micMsg = e => e && (e.name === 'NotAllowedError' || e.name === 'SecurityError') ? 'No hay permiso para el micrófono. Puedes seguir igual: escucha, repite y valórate. (Se activa en los ajustes del navegador.)' : e && e.name === 'NotFoundError' ? 'No se encuentra ningún micrófono. Escucha, repite en voz alta y valórate.' : 'No se ha podido grabar. Escucha, repite en voz alta y valórate.';
async function speakList(list) {
  list = list.filter(x => x && x.it); if (!list.length) { toast('Aún no hay frases: habla antes con la gente.'); return; } let good = 0, i = 0;
  for (; i < list.length; i++) {
    const f = list[i], can = HAB.mic(); let state = 'idle', note = can ? 'Escucha, pulsa «Grabarme» y repite la frase.' : 'Aquí no se puede grabar. Escucha, repite en voz alta y valórate.', off = !can;
    const btns = () => `<div class="hbtn"><button class="btn2" data-b="hear" ${state === 'rec' ? 'disabled' : ''}>🔊 Modelo</button><button class="btn2" data-b="slow" ${state === 'rec' ? 'disabled' : ''}>🐢 Despacio</button>${state === 'rec' ? '' : '<button class="btn2" data-b="ombra">👥 A la vez</button>'}${off ? '' : `<button class="btn2 ${state === 'rec' ? 'recording' : ''}" data-b="rec">${state === 'rec' ? '⏹ Parar' : '🎙 Grabarme'}</button>`}${HAB.url && state !== 'rec' ? '<button class="btn2" data-b="cmp">👂 Comparar</button>' : ''}</div><div class="hbtn rate"><span class="small">¿Cómo te ha salido?</span><button class="btn2" data-b="r0">😕 Otra vez</button><button class="btn2" data-b="r1">🙂 Casi</button><button class="btn2" data-b="r2">😀 Bien</button></div>`;
    const view = () => `<div class="qp">Hablar en voz alta · ${i + 1} de ${list.length}</div><div class="hjp">${esc(f.it)}</div><div class="hes">${esc(f.es || '')}</div><div class="hnote">${state === 'rec' ? '<span class="rdot"></span> Grabando… habla ahora' : note}</div>${btns()}<div class="priv">🔒 Tu grabación no sale de aquí: se borra al pasar de frase.</div>`;
    const r = await panel('panel habla', closeB + '<div class="hbody"></div>', async (b, a) => {
      const draw = () => { if (a.el.isConnected) a.set('.hbody', view()); };
      if (b === 'hear' || b === 'slow') { HAB.audio && HAB.audio.pause(); speak(f.it, b === 'slow' ? { rate: .6 } : {}); return; }
      if (b === 'rec') { if (state === 'rec') { HAB.end(); return; } state = 'rec'; draw(); a.focus('rec');
        try { await HAB.start(() => { state = 'idle'; G.music = null; note = HAB.url ? 'Compara: primero el modelo y después tú.' : 'No se ha oído nada. Prueba otra vez.'; draw(); a.focus('cmp'); }); } catch (e) { HAB.stop(); state = 'idle'; off = true; note = micMsg(e); draw(); } return; }
      if (b === 'ombra') { HAB.audio && HAB.audio.pause(); for (const x of ['3', '2', '1', '¡Ahora, a la vez que la voz!']) { if (!a.el.isConnected || state === 'rec') return; note = x; draw(); if (x.length === 1) await sleep(550); } if (a.el.isConnected && state !== 'rec') speak(f.it, { rate: .8 }); return; }
      if (b === 'cmp') { const n = HAB.n; HAB.playing = true; await speak(f.it); if (n === HAB.n && a.el.isConnected) { await sleep(300); await HAB.play(); } HAB.playing = false; return; }
      if (b === 'r0') { HAB.stop(); state = 'idle'; note = 'Sin prisa: escúchala despacio y repite por trozos.'; draw(); speak(f.it, { rate: .6 }); return; }
      return true;
    }, { open: a => { a.set('.hbody', view()); a.focus('hear'); if (S.opts.voice) speak(f.it); } });
    HAB.stop(); hush(); if (r === 'x') break; const k = S.hab[f.it] || (S.hab[f.it] = { n: 0, b: 0 }); k.n++; logDay()[6]++; if (r === 'r2') { k.b++; good++; sfx('ok'); } save();
  }
  if (i) toast(`🎙 ${i} ${i === 1 ? 'frase dicha' : 'frases dichas'} en voz alta${good ? ` · ${good} bien` : ''}`);
}
async function speakMenu() {
  const said = f => (S.hab[f.it] || {}).b || 0, F = shuffle(FRASES.filter(f => f.lvl <= S.level)).sort((a, b) => said(a) - said(b) || b.lvl - a.lvl), K = shuffle(knownList(e => isWord(e) && e.ex.length < 60)).map(e => ({ it: e.ex, es: e.exEs })).sort((a, b) => said(a) - said(b));
  const i = await choose(['🧳 Frases para viajar y conversar', '📖 Frases de mis palabras'], { cls: 'wide' }); if (i >= 0) await speakList((i ? K : F).slice(0, 5));
}
