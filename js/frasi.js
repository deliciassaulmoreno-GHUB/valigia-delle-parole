'use strict';
// ============================================================
//  FRASES HECHAS Y MOLDES para hablar sin traducir (B1 y B2). nivel|italiano|español|otras formas que también valen (separadas por « / »)
//  La primera línea de cada grupo (@) dice para qué sirven. El id sale del texto italiano: no cambiarlo si ya está publicado.
// ============================================================
const FRASES_TEXT = `
@Ganar tiempo y reparar
3|Come si dice in italiano?|¿Cómo se dice en italiano?
3|Non mi viene la parola.|No me sale la palabra.|Non mi viene in mente la parola.
3|Aspetta, fammi pensare.|Espera, déjame pensar.|Aspetta, fammici pensare.
3|Può ripetere più lentamente, per favore?|¿Puede repetir más despacio, por favor? (de usted)|Può ripetere più piano, per favore?
3|Che cosa vuol dire esattamente?|¿Qué quiere decir exactamente?|Cosa vuol dire esattamente? / Che vuol dire esattamente? / Che cosa significa esattamente?
3|Volevo dire un’altra cosa.|Quería decir otra cosa.
3|Se ho capito bene, il treno è in ritardo.|Si he entendido bien, el tren va con retraso.
3|Mi sono spiegato male.|Me he explicado mal. (habla un hombre)|Mi sono spiegata male.
4|Come dire, è una situazione delicata.|Cómo decirlo, es una situación delicada.
4|In che senso, scusa?|¿En qué sentido, perdona?|Scusa, in che senso?
4|Lasciami finire, per favore.|Déjame terminar, por favor.|Fammi finire, per favore.
4|Ho perso il filo del discorso.|He perdido el hilo de la conversación.|Ho perso il filo.
4|Mi correggo: erano in tre, non in quattro.|Me corrijo: eran tres, no cuatro.
4|Detto in parole povere, non ci sono soldi.|Dicho en pocas palabras, no hay dinero.|In parole povere, non ci sono soldi.
@Opinar y matizar
3|Secondo me hai ragione.|En mi opinión tienes razón.|A mio parere hai ragione. / Per me hai ragione.
3|Non sono d’accordo con te.|No estoy de acuerdo contigo.
3|Dipende da quanto costa.|Depende de cuánto cueste.
3|Penso che sia una buona idea.|Creo que es una buena idea.|Credo che sia una buona idea.
3|Da una parte è comodo, dall’altra è caro.|Por una parte es cómodo, por otra es caro.
3|Per me va bene, e per te?|A mí me va bien, ¿y a ti?
3|Hai ragione, non ci avevo pensato.|Tienes razón, no lo había pensado.
4|Non la vedo così.|Yo no lo veo así.|Io non la vedo così.
4|Capisco il tuo punto di vista, però non mi convince.|Entiendo tu punto de vista, pero no me convence.|Capisco il tuo punto di vista, ma non mi convince.
4|A dire il vero, mi aspettavo di più.|A decir verdad, me esperaba más.|A dir la verità, mi aspettavo di più.
4|Non è detto che funzioni.|No está claro que funcione.
4|Su questo siamo d’accordo.|En esto estamos de acuerdo.
4|Fino a un certo punto è vero.|Hasta cierto punto es verdad.|È vero fino a un certo punto.
4|Che io sappia, non è ancora arrivato nessuno.|Que yo sepa, todavía no ha llegado nadie.
@Pedir, ofrecer y quedar
3|Ti va di prendere un caffè?|¿Te apetece tomar un café?|Hai voglia di prendere un caffè?
3|Mi potrebbe aiutare, per favore?|¿Me podría ayudar, por favor? (de usted)|Potrebbe aiutarmi, per favore?
3|Che ne dici di vederci alle otto?|¿Qué te parece si nos vemos a las ocho?|Che ne dici se ci vediamo alle otto?
3|Mi dispiace, stasera non posso.|Lo siento, esta noche no puedo.
3|Facciamo un’altra volta?|¿Lo dejamos para otra ocasión?
3|Ti faccio sapere domani.|Te digo algo mañana.
3|Se vuoi, ti do una mano.|Si quieres, te echo una mano.
3|Avrei bisogno di un’informazione.|Necesitaría una información.
4|Ti dispiacerebbe chiudere la finestra?|¿Te importaría cerrar la ventana?|Ti dispiace chiudere la finestra?
4|Mi faresti un favore enorme.|Me harías un favor enorme.
4|Vorrei che mi richiamasse entro domani.|Querría que me volviera a llamar mañana como muy tarde. (de usted)
4|Sarebbe possibile spostare l’appuntamento?|¿Sería posible cambiar la cita?|È possibile spostare l’appuntamento?
4|Non vorrei disturbare, ma è urgente.|No quisiera molestar, pero es urgente.
4|Al posto tuo, accetterei.|Yo en tu lugar, aceptaría.|Se fossi in te, accetterei. / Fossi in te, accetterei.
@Contar lo que pasó
3|Non ci crederai mai!|¡No te lo vas a creer!
3|Stavo per uscire quando è arrivato Luca.|Estaba a punto de salir cuando llegó Luca.
3|Mentre aspettavo, ha cominciato a piovere.|Mientras esperaba, empezó a llover.|Mentre aspettavo, è cominciato a piovere. / Mentre aspettavo, ha iniziato a piovere.
3|Alla fine è andato tutto bene.|Al final todo salió bien.|Alla fine tutto è andato bene.
3|Non lo sapevo, l’ho saputo ieri.|No lo sabía, me enteré ayer.
3|Da piccolo andavo spesso al mare.|De pequeño iba a menudo al mar.|Da bambino andavo spesso al mare. / Da piccola andavo spesso al mare.
3|È successo due anni fa.|Pasó hace dos años.
3|Vivo qui da tre anni.|Vivo aquí desde hace tres años.|Abito qui da tre anni.
4|Mi aveva detto che sarebbe venuto.|Me había dicho que vendría.
4|Se l’avessi saputo, ti avrei chiamato.|Si lo hubiera sabido, te habría llamado.
4|Avrei voluto dirtelo prima.|Habría querido decírtelo antes.|Te l’avrei voluto dire prima.
4|Pensavo che fosse già partita.|Pensaba que ella ya se había ido.|Credevo che fosse già partita.
4|Per farla breve, abbiamo perso l’aereo.|Para abreviar, perdimos el avión.
4|Sembrava che andasse tutto a rotoli.|Parecía que todo se iba al traste.|Sembrava che tutto andasse a rotoli.
4|Nel giro di un’ora era tutto finito.|En cuestión de una hora todo había terminado.
@Resolver problemas
3|Il telefono non funziona più.|El teléfono ya no funciona.|Il telefono non va più.
3|Ho perso il portafoglio, cosa devo fare?|He perdido la cartera, ¿qué tengo que hacer?|Ho perso il portafoglio, che cosa devo fare? / Ho perso il portafoglio, che devo fare?
3|C’è un errore nel conto.|Hay un error en la cuenta.
3|Quanto tempo ci vuole?|¿Cuánto tiempo hace falta?|Quanto ci vuole?
3|È da una settimana che mi fa male la testa.|Hace una semana que me duele la cabeza.|Mi fa male la testa da una settimana. / Ho mal di testa da una settimana.
3|Vorrei cambiare questa giacca, è troppo stretta.|Querría cambiar esta chaqueta, es demasiado estrecha.
4|Non era quello che avevamo concordato.|No era lo que habíamos acordado.|Non è quello che avevamo concordato.
4|Vorrei parlare con un responsabile.|Querría hablar con un responsable.
4|Dev’esserci stato un malinteso.|Debe de haber habido un malentendido.|Ci dev’essere stato un malinteso. / Deve esserci stato un malinteso.
4|Come pensa di risolvere il problema?|¿Cómo piensa resolver el problema? (de usted)
4|Pretendo il rimborso, non uno sconto.|Exijo el reembolso, no un descuento.
4|Troviamo una via di mezzo.|Busquemos un término medio.
@Sentir y reaccionar
3|Che peccato! Mi dispiace tanto.|¡Qué pena! Lo siento mucho.
3|Non vedo l’ora di vederti.|Tengo muchísimas ganas de verte.
3|Sono contento per te.|Me alegro por ti. (habla un hombre)|Sono contenta per te.
3|Mi sono arrabbiato, ma poi mi è passata.|Me enfadé, pero luego se me pasó. (habla un hombre)|Mi sono arrabbiata, ma poi mi è passata.
3|Figurati, non c’è di che.|No hay de qué, faltaría más. (de tú)
4|Mi dà fastidio che nessuno mi ascolti.|Me molesta que nadie me escuche.
4|Ci sono rimasto male.|Me sentó mal, me dolió. (habla un hombre)|Ci sono rimasta male.
4|Non te la prendere, stava scherzando.|No te lo tomes a mal, estaba bromeando.|Non prendertela, stava scherzando.
4|Meno male che ci sei tu!|¡Menos mal que estás tú!
4|Non ne posso più di questo rumore.|No aguanto más este ruido.
4|Me ne sono pentito subito.|Me arrepentí enseguida. (habla un hombre)|Me ne sono pentita subito.
4|Speriamo che vada tutto bene.|Esperemos que todo vaya bien.|Speriamo che tutto vada bene.
`;
const FRASES = [];
{ let sit = ''; const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '_').replace(/^_|_$/g, '');
  const add = (lvl, it, es, alt, s) => FRASES.push({ id: 'f_' + slug(it), lvl, sit: s, it, es, alt: alt ? alt.split(' / ') : [] });
  for (const f of FRASI) add(f.lvl, f.it, f.es, '', 'De viaje');
  for (const l of FRASES_TEXT.trim().split('\n')) { if (l[0] === '@') { sit = l.slice(1); continue; } const [n, it, es, alt] = l.split('|'); add(+n, it, es, alt, sit); } }
