'use strict';
// ============================================================
//  ESCUCHAS CORTAS como las de los exámenes de italiano (material propio) y matices entre palabras parecidas
// ============================================================
// Qué decir: nivel|situación|respuesta buena|mala|mala (las respuestas solo se oyen)
const SITUAZIONI = `
1|Entras en una tienda por la mañana. ¿Qué dices?|Buongiorno!|Buonanotte!|Prego!
1|Alguien te da las gracias.|Prego!|Per favore!|Piacere!
1|Quieres pagar en el bar.|Il conto, per favore.|Ho il conto.|Quanto conto sei?
1|Te presentan a una persona.|Piacere, mi chiamo Ana.|Mi piace, sono Ana.|Per favore, Ana.
1|No has entendido lo que te dicen.|Scusi, non ho capito.|Scusi, non ho capelli.|Grazie, ho capito.
1|Buscas el baño en un restaurante.|Scusi, dov’è il bagno?|Scusi, quando è il bagno?|Scusi, chi è il bagno?
2|Quieres probarte unos zapatos del 40.|Posso provare il quaranta?|Posso approvare il quaranta?|Devo pesare quaranta?
2|Llegas tarde a una cita con un amigo.|Scusa il ritardo!|Scusa l’anticipo!|Complimenti per il ritardo!
2|Un amigo se va de viaje.|Buon viaggio!|Buon appetito!|Buon compleanno!
2|Quieres reservar para dos esta noche.|Vorrei prenotare un tavolo per due.|Vorrei preparare un tavolo da due anni.|Vorrei ordinare due tavoli.
2|En la farmacia, explicas que te duele la cabeza.|Ho mal di testa.|Ho la testa cattiva.|Mi piace la testa.
2|En el tren, ves un asiento libre.|Scusi, è libero questo posto?|Scusi, è gratis questa posta?|Scusi, è libera la posta?
3|Un compañero ha conseguido el trabajo que quería.|Complimenti, te lo meriti!|Condoglianze, mi dispiace!|Peccato, sarà per un’altra volta!
3|Te ofrecen más comida y no quieres.|No grazie, sono a posto così.|Sì grazie, basta per favore.|No grazie, sono al posto.
3|Quieres que tu amiga te avise cuando llegue a casa.|Fammi sapere quando arrivi.|Fammi imparare quando arrivi.|Ti faccio sapere quando arrivi.
3|Propones ir al cine sin insistir.|Ti andrebbe di andare al cine?|Devi andare al cinema con me!|Ti va bene il cinema da sola?
3|Has pisado a alguien en el autobús.|Mi scusi, non l’ho fatto apposta!|Mi scusi, l’ho fatto apposta!|Non fa niente, si figuri!
3|Alguien se disculpa contigo y no tiene importancia.|Non ti preoccupare, non fa niente.|Preoccupati, non fai niente.|Non mi importa di te.
4|Interrumpes una reunión para añadir algo.|Scusate se mi intrometto, vorrei aggiungere una cosa.|Scusate, state zitti che parlo io.|Scusate se mi trasferisco, vorrei togliere una cosa.
4|Un amigo te cuenta que han roto con él.|Mi dispiace, dev’essere dura.|Era ora, te l’avevo detto.|Beato te, che fortuna!
4|Rechazas una oferta con educación.|La ringrazio, ma per ora devo rinunciare.|La ringrazio, ma lei deve rinunciare.|Mi ringrazi, ma non mi interessa niente.
4|No estás seguro de haber entendido una propuesta.|Se ho capito bene, dovremmo rimandare?|Se ha capito bene, si arrangi.|Ho capito benissimo, lasci stare.
4|Quieres pedirle a tu jefa un día libre.|Volevo chiederle se fosse possibile avere un giorno di permesso.|Le concedo un giorno di permesso.|Mi dia un giorno e basta.
4|Animas a alguien antes de un examen.|In bocca al lupo!|Tanti auguri di pronta guarigione!|Alla buon’ora!
5|Pides formalmente que te confirmen por escrito.|Le sarei grato se volesse darmene conferma scritta.|Me lo scriva, che poi si dimentica.|Mi sarebbe grato se le dessi conferma.
5|Matizas una crítica a un compañero.|Il lavoro è solido; forse si potrebbe snellire la premessa.|Il lavoro è solido, ma da buttare.|Il lavoro è liquido; si potrebbe asciugare.
5|Reconoces un error ante un cliente.|Ce ne assumiamo la piena responsabilità.|Se ne assuma la responsabilità.|Non ce ne può importare di meno.
5|Quieres cerrar un debate que se alarga.|Direi che possiamo tirare le somme.|Direi che possiamo fare la somma dei presenti.|Direi di ricominciare da capo.
6|Un amigo da vueltas sin ir al grano.|Non menare il can per l’aia.|Non portare il cane fuori.|Non cercare il pelo nell’uovo.
6|Alguien critica un detalle ridículo.|Stai cercando il pelo nell’uovo.|Stai cadendo dalle nuvole.|Stai reggendo il moccolo.
6|Reconoces que un proyecto está muy verde.|Siamo ancora in alto mare.|Siamo già in porto.|Siamo al settimo cielo.
6|Alguien se da por aludido sin que lo nombren.|Hai la coda di paglia.|Hai sale in zucca.|Hai le mani bucate.
`.trim().split('\n').map(l => { const [n, es, ...o] = l.split('|'); return { lvl: +n, es, o }; });
// Idea general: se oye un monólogo sin saber la pregunta. nivel|título|texto|pregunta|buena|mala|mala|mala|traducción
const IDEE = `
2|Annuncio al supermercato|Gentili clienti, il supermercato chiude tra quindici minuti. Vi preghiamo di andare alle casse. Domani, domenica, siamo aperti solo la mattina, dalle nove all’una.|Che cosa dice l’annuncio?|Il negozio sta per chiudere|Ci sono sconti la domenica|Le casse non funzionano|Domani è sempre chiuso|Estimados clientes, el supermercado cierra en quince minutos. Les rogamos que vayan a las cajas. Mañana, domingo, abrimos solo por la mañana, de nueve a una.
2|Un messaggio della nonna|Ciao tesoro, sono la nonna. Ho fatto le lasagne, ma sono troppe per me. Passa stasera, così le porti anche a tuo fratello. Non comprare niente, ho tutto io.|Perché chiama la nonna?|Per invitare il nipote a prendere del cibo|Per chiedere di fare la spesa|Perché è malata|Per parlare con il fratello|Hola, cielo, soy la abuela. He hecho lasaña, pero es demasiada para mí. Pásate esta noche y le llevas también a tu hermano. No compres nada, lo tengo todo.
3|Un vicino racconta|Da quando sono in pensione, tutti mi chiedono se mi annoio. All’inizio era vero: guardavo l’orologio ogni dieci minuti. Poi ho cominciato a dare una mano nell’orto del quartiere e adesso, se devo essere sincero, il tempo non mi basta mai.|Che cosa vuole dire l’uomo?|Che ha trovato un’occupazione che gli piace|Che vorrebbe tornare a lavorare|Che si annoia in pensione|Che l’orto è troppo faticoso|Desde que me jubilé, todos me preguntan si me aburro. Al principio era verdad: miraba el reloj cada diez minutos. Luego empecé a echar una mano en el huerto del barrio y ahora, si soy sincero, nunca me llega el tiempo.
3|Prima dell’esame|Ragazzi, un attimo di attenzione. So che siete preoccupati, ma avete studiato. Dormite bene stanotte, invece di ripassare fino alle tre. Un cervello stanco dimentica anche quello che sa.|Qual è il consiglio principale?|Riposare prima dell’esame|Ripassare tutta la notte|Studiare in gruppo|Rimandare l’esame|Chicos, un momento de atención. Sé que estáis preocupados, pero habéis estudiado. Dormid bien esta noche en vez de repasar hasta las tres. Un cerebro cansado olvida hasta lo que sabe.
4|Alla radio: le città e gli alberi|Si parla tanto di piantare nuovi alberi, ed è giusto. Ma un albero giovane impiega trent’anni per fare l’ombra di uno adulto. Prima di festeggiare le nuove piantine, chiediamoci perché continuiamo ad abbattere quelli che già ci sono.|Qual è l’opinione di chi parla?|Bisogna soprattutto proteggere gli alberi adulti|Piantare alberi è inutile|Gli alberi giovani fanno più ombra|In città ci sono troppi alberi|Se habla mucho de plantar árboles, y es justo. Pero un árbol joven tarda treinta años en dar la sombra de uno adulto. Antes de celebrar los nuevos plantones, preguntémonos por qué seguimos talando los que ya están.
4|Una cuoca si presenta|Mi chiedono sempre la ricetta segreta. Non esiste. Compro quello che c’è al mercato e decido dopo. Se avessi un menu fisso, cucinerei con la testa di sei mesi fa. Certo, qualche volta sbaglio: anche questo fa parte del piatto.|Che cosa caratterizza la sua cucina?|L’improvvisazione con prodotti di stagione|Una ricetta segreta|Un menu che non cambia|L’assenza di errori|Siempre me piden la receta secreta. No existe. Compro lo que hay en el mercado y decido después. Si tuviera un menú fijo, cocinaría con la cabeza de hace seis meses. Claro que a veces me equivoco: eso también forma parte del plato.
5|Lezione: la lingua cambia|C’è chi si indigna a ogni parola nuova, come se la lingua fosse un museo. Eppure molte parole che oggi difendiamo furono, a suo tempo, considerate barbarismi. Non che tutto vada accolto a occhi chiusi; ma l’uso, non l’indignazione, ha sempre avuto l’ultima parola.|Qual è la tesi del relatore?|È l’uso a decidere quali parole restano|Le parole nuove rovinano la lingua|Ogni novità va accettata|La lingua non cambia mai davvero|Hay quien se indigna con cada palabra nueva, como si la lengua fuera un museo. Y sin embargo muchas palabras que hoy defendemos se consideraron barbarismos en su día. No es que haya que acogerlo todo a ciegas; pero el uso, no la indignación, siempre ha tenido la última palabra.
6|Elogio dell’attesa|Abbiamo abolito l’attesa e, con essa, il desiderio. Tutto arriva prima ancora che si faccia in tempo a volerlo. Non rimpiango le code né le lettere smarrite, sia chiaro; rimpiango quel vuoto operoso in cui una cosa, non ancora avuta, era già nostra.|Che cosa rimpiange chi parla?|Il tempo in cui si desiderava una cosa|Le lettere di carta|Le code agli sportelli|Le cose che ha perduto|Hemos abolido la espera y, con ella, el deseo. Todo llega antes incluso de que dé tiempo a quererlo. No echo de menos las colas ni las cartas perdidas, que quede claro; echo de menos ese vacío laborioso en el que algo, aún no poseído, ya era nuestro.
`.trim().split('\n').map(l => { const [n, title, it, q, a, b, c, d, es] = l.split('|'); return { lvl: +n, title, it, q, o: [a, b, c, d], es }; });
// Comparar: dos opiniones y quién dice qué
const CONFRONTI = `
3|Vacanze in agosto|Laura|Io parto sempre ad agosto. È vero, costa di più, ma tutti i miei amici sono liberi e le serate sono bellissime.|Sergio|Ad agosto resto in città: è vuota, silenziosa e si parcheggia ovunque. Parto a settembre, quando il mare è ancora caldo e si spende la metà.|Su che cosa sono d’accordo?|Agosto è più caro|La città è noiosa|Il mare è freddo|È meglio partire con gli amici|Laura: siempre me voy en agosto. Es verdad que cuesta más, pero todos mis amigos están libres y las noches son preciosas. Sergio: en agosto me quedo en la ciudad: está vacía, silenciosa y se aparca en cualquier sitio. Me voy en septiembre, cuando el mar aún está caliente y se gasta la mitad.
4|Compiti a casa|La preside|I compiti servono, purché siano pochi e pensati bene. Un ragazzo che non si esercita da solo non scopre mai che cosa non ha capito.|Un padre|Da noi i compiti li fanno i genitori. Se proprio servono, che si facciano a scuola, dove qualcuno può spiegare gli errori.|In che cosa differiscono?|Nel luogo in cui si dovrebbero fare|Nell’utilità di esercitarsi|Nel numero di ragazzi per classe|Nella qualità degli insegnanti|La directora: los deberes sirven, siempre que sean pocos y bien pensados. Un chico que no practica solo nunca descubre qué no ha entendido. Un padre: en casa los deberes los hacen los padres. Si de verdad hacen falta, que se hagan en la escuela, donde alguien puede explicar los errores.
5|Musei gratuiti|L’assessora|Un museo gratuito è una biblioteca con le pareti dipinte: si entra anche solo per dieci minuti, e si torna. Il bilancio si può compensare altrove.|Il direttore|La gratuità attira chi già ci veniva. Con quegli introiti, invece, pagherei delle guide che andassero nelle scuole di periferia.|Che cosa hanno in comune?|Vogliono avvicinare più persone all’arte|Vogliono aumentare i biglietti|Pensano che il pubblico sia troppo|Difendono l’ingresso gratuito|La concejala: un museo gratuito es una biblioteca con las paredes pintadas: se entra aunque sea diez minutos, y se vuelve. El presupuesto se puede compensar en otra parte. El director: la gratuidad atrae a quien ya venía. Con esos ingresos, en cambio, yo pagaría guías que fueran a las escuelas de la periferia.
6|Tradurre o tradire|Prima voce|Una buona traduzione deve lasciar sentire che il testo viene da lontano. Se tutto scorre, qualcosa è stato addomesticato.|Seconda voce|L’inciampo non è fedeltà: è pigrizia travestita da rispetto. L’originale scorreva; che scorra anche la sua ombra.|Su che cosa verte il disaccordo?|Se la traduzione debba suonare naturale|Se si debba tradurre la poesia|Se l’originale sia di valore|Se i traduttori siano pigri|Primera voz: una buena traducción debe dejar sentir que el texto viene de lejos. Si todo fluye, algo se ha domesticado. Segunda voz: el tropiezo no es fidelidad: es pereza disfrazada de respeto. El original fluía; que fluya también su sombra.
`.trim().split('\n').map(l => { const [n, title, a, ta, b, tb, q, o1, o2, o3, o4, es] = l.split('|'); return { lvl: +n, title, l: [[a, ta], [b, tb]], q, o: [o1, o2, o3, o4], es }; });
// Matices: nivel|frase con ___|buena|mala|mala|por qué
const SFUMATURE = `
1|Non ___ Maria: chi è?|conosco|so|capisco|Conoscere: personas y lugares. Sapere: datos y habilidades.
1|___ nuotare molto bene.|So|Conosco|Posso di|Saber hacer algo: sapere + infinito.
2|Domani ___ io a casa tua.|vengo|vado|torno di|Hacia donde está quien escucha se usa venire, no andare: «mañana voy a tu casa».
2|Puoi ___ il pane quando torni?|portare|prendersi|andare|Portare es llevar y traer.
2|Ho ___ la radio tutta la mattina.|ascoltato|sentito di|udita|Ascoltare: con atención. Sentire: percibir sin querer.
2|Mi ___ venti euro per la spesa.|servono|serve|servo|Con plural: mi servono.
2|___ molta gente in piazza.|C’è|Ci sono|È|«Gente» es singular en italiano: c’è molta gente.
3|Ha ___ di fumare un anno fa.|smesso|finito|fermato|Dejar un hábito: smettere di.
3|Il film ___ due ore.|dura|dure|ci vuole|Durar: durare. Ci vogliono due ore = se tarda dos horas.
3|Ti ho ___ una cosa importante, ascolta.|da dire|di dire|a dire|Ho una cosa da dire: da + infinito indica lo que hay que hacer.
3|Non ho ___ mangiato.|ancora|già|più di|Non… ancora = todavía no.
3|Non ci vado ___: è troppo caro.|più|ancora|già|Non… più = ya no.
3|Ho ___ un amico per strada.|incontrato|trovato con|conosciuto già|Encontrarse con alguien: incontrare qualcuno, sin «con».
4|Mi sono ___ conto dell’errore tardi.|reso|dato|fatto|Darse cuenta: rendersi conto di.
4|Ha ___ una decisione difficile.|preso|fatto|dato|Prendere una decisione.
4|Mi ___ una domanda che non aspettavo.|ha fatto|ha chiesto|ha detto|Fare una domanda; chiedere ya lleva dentro la pregunta.
4|Il progetto è ___ buon punto.|a|in|di|Essere a buon punto = ir bastante avanzado.
4|Non ne ___ la pena.|vale|costa|merita|Valere la pena: non ne vale la pena.
4|Ha ___ a piovere.|cominciato|cominciata|iniziato di|Cominciare a + infinito.
5|Il governo ha ___ una nuova legge.|varato|eretto|sollevato|Varare una legge = sacarla adelante.
5|Ha ___ una severa critica al progetto.|mosso|messo|corso|Muovere una critica.
5|Le trattative sono ___ in corso.|tuttora|allora|qualora|Tuttora = todavía hoy, aún.
5|Occorre ___ in evidenza il problema.|mettere|fare|dare|Mettere in evidenza = destacar.
6|Il suo discorso ha ___ nel segno.|colto|colpito|raccolto|Cogliere nel segno = dar en el clavo.
6|È una ___ di lana caprina.|questione|causa|ragione|«Questione di lana caprina»: discusión inútil por minucias.
6|Mi ha risposto per le ___.|rime|righe|rive|Rispondere per le rime = replicar en el mismo tono.
`.trim().split('\n').map(l => { const [n, s, a, b, c, why] = l.split('|'); return { lvl: +n, s, o: [a, b, c], why }; });

// ---------- cómo se practican ----------
const nearLvl = (L, n, k = f => f.lvl) => shuffle(L.filter(x => k(x) <= S.level)).sort((a, b) => k(b) - k(a)).slice(0, Math.max(n * 2, n)).sort(() => Math.random() - .5).slice(0, n);
const needVoice = async () => { if (!TTS.best) loadVoices(); if (TTS.best) return true; await say(['Para esto hace falta una voz italiana en el dispositivo. En Opciones → Voz se explica cómo añadirla.']); return false; };
// Opciones que solo se oyen: A, B y C; se pueden volver a oír salvo en el examen
async function askHeard(f, o = {}) {
  const idx = shuffle([0, 1, 2]), L = 'ABC'; let chosen = -1, live = true;
  const play = async only => { for (const [i, k] of idx.entries()) { if (only !== undefined && only !== i) continue; if (!live) return; const e = document.querySelector(`.situa [data-b="o${i}"]`); if (e) e.classList.add('suena'); const ok = await speak(f.o[k]); if (e) e.classList.remove('suena'); if (!ok || only !== undefined) return; await sleep(350); } };
  const r = await panel('panel situa', (o.once ? '' : closeB) + `${o.header || ''}<div class="qp">Escucha las tres respuestas y elige la que dirías</div><div class="qbig">${esc(f.es)}</div><div class="hbtn sit">${idx.map((_, i) => `<button class="btn2" data-b="o${i}">${L[i]}</button>`).join('')}</div>${o.once ? '' : '<div class="hbtn"><button class="btn2" data-b="play">🔊 Otra vez</button></div>'}`, b => { if (b === 'play') { play(); return; } chosen = idx[+b[1]]; return true; }, { back: o.once ? 'nada' : 'x', open: () => { setTimeout(play, 250); } });
  live = false; hush(); if (r === 'x') return { flee: true }; const ok = chosen === 0; if (o.once) return { ok };
  sfx(ok ? 'ok' : 'ko'); await info('card', `<div class="ctitle">${ok ? 'Esatto! ✓' : 'Quasi! ✗'}</div><div class="gx">${esc(f.es)}</div>${f.o.map((t, i) => `<div class="exj">${i ? '✗' : '✓'} ${esc(t)} ${spkBtn(t)}</div>`).join('')}`); return { ok };
}
async function situazioni() { if (!await needVoice()) return; let ok = 0, n = 0; for (const f of nearLvl(SITUAZIONI, 5)) { const r = await askHeard(f); if (r.flee) break; n++; S.stats[r.ok ? 'ok' : 'ko']++; if (r.ok) ok++; } if (n) { planNote('E'); toast(`🎧 ${ok} de ${n} situaciones`); } }
// Audio entero sin ver la pregunta; en el examen se oye una sola vez
async function askLong(t, o = {}) {
  const l = t.l || [['', t.it]]; let live = true, played = false; const play = async () => { hush(); for (const [w, it] of l) { if (!live) return; if (!await speak(it, { who: w })) return; await sleep(300); } played = true; };
  const r = await panel('panel letter', (o.once ? '' : closeB) + `${o.header || ''}<h2>🎧 ${esc(t.title)}</h2><div class="scr txt"><p class="mean">${o.once ? 'Se oye una sola vez. Toma notas si quieres.' : 'Escucha sin leer. ¿Cuál es la idea?'}${l.length > 1 ? ` Hablan: <b>${l.map(x => esc(x[0])).join('</b> y <b>')}</b>.` : ''}</p></div><div class="hbtn">${o.once ? '' : '<button class="btn2" data-b="play">🔊 Otra vez</button>'}<button class="btn" data-b="go">Pregunta ▸</button></div>`, b => { if (b === 'play') { play(); return; } return true; }, { back: o.once ? 'nada' : 'x', open: a => { a.focus('go'); setTimeout(play, 250); } });
  live = false; hush(); if (r === 'x') return { flee: true };
  const q = await askQ({ prompt: esc(t.title), big: esc(t.q), opts: t.o.map(esc), explain: '' }, { full: true, quiet: !!o.once, header: o.header }); if (o.once) return q;
  await info('card', `<div class="ctitle">${esc(t.title)}</div>${l.map(([w, it]) => `<div class="gx">${w ? `<b>${esc(w)}:</b> ` : ''}${esc(it)} ${spkBtn(it, w)}</div>`).join('')}<div class="exe">${esc(t.es)}</div>`); return q;
}
async function ascoltaLungo(L) { if (!await needVoice()) return; const P = L.filter(t => t.lvl <= Math.max(S.level, L[0].lvl)), i = await choose(P.map(t => `🎧 ${esc(t.title)} ${S.reads['x_' + t.title] ? '✓' : ''}<small>${LEVELS[t.lvl]}</small>`), { cls: 'menu wide' }); if (i < 0) return; const r = await askLong(P[i]); if (r.flee) return; S.stats[r.ok ? 'ok' : 'ko']++; if (r.ok) S.reads['x_' + P[i].title] = 1; planNote('E'); save(); }
const sfumQ = f => ({ prompt: 'Elige la palabra justa', big: esc(f.s).replace('___', '<b class="gap">_____</b>'), opts: f.o.map(esc), explain: esc(f.why), after: f.s.replace('___', f.o[0]).replace(/’ /g, '’') });
// Contestar deprisa: ocho segundos por frase; si se acaba el tiempo, cuenta como fallo
async function rispostaRapida() {
  const L = nearLvl(DIALOGHI.flatMap(d => d.turns.map(t => ({ ...t, lvl: d.lvl, who: d.who }))).filter(t => S.level >= 3 || t.lvl === 3), 8), P = L.length ? L : shuffle(DIALOGHI.filter(d => d.lvl === 3).flatMap(d => d.turns.map(t => ({ ...t, lvl: 3, who: d.who })))).slice(0, 8); let ok = 0, n = 0;
  await say(['Te hablan y tienes <b>ocho segundos</b> para elegir la respuesta. No traduzcas: déjate llevar.']);
  for (const [i, t] of P.entries()) {
    if (S.opts.voice) await speak(t.it, { who: t.who }); const W = frWrongs(FR[t.id]); let out = false; const p = askQ({ prompt: esc(t.who), big: esc(t.it), opts: [t.ans, ...W.map(x => x.it)].map(esc), explain: '', after: t.ans }, { full: true, quit: true, header: `<div class="prog">Respuesta rápida · ${i + 1} de ${P.length}<div class="pbar tempo"><i></i></div></div>` });
    const mio = modals[modals.length - 1], T = setTimeout(() => { if (modals[modals.length - 1] !== mio) return; out = true; toast('⏰ ¡Tiempo!'); mio.key('b'); }, 8000), stop = () => { const b = document.querySelector('#quiz .tempo'); if (b) b.classList.add('parada'); };
    const el = $('#quiz'), obs = new MutationObserver(() => { if (el.querySelector('.fb')) { clearTimeout(T); stop(); } }); obs.observe(el, { childList: true }); const r = await p; obs.disconnect(); clearTimeout(T); if (r.flee && !out) break; n++; S.stats[r.ok ? 'ok' : 'ko']++; if (r.ok) ok++; else if (out) await info('card', `<div class="ctitle">Se podía decir…</div><div class="big fr">${esc(t.ans)} ${spkBtn(t.ans)}</div><div class="mean">${esc(t.it)}</div>`);
  }
  save(); if (n) { planNote('P'); toast(`⚡ ${ok} de ${n} a tiempo`); }
}
