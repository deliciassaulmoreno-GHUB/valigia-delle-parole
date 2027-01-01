'use strict';
// ============================================================
//  FRASES HECHAS Y MOLDES para hablar sin traducir (de B1 a C2). nivel|italiano|español|otras formas que también valen (separadas por « / »)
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
@Discrepar sin romper (C1)
5|Capisco il Suo punto di vista, ma non lo condivido.|Entiendo su punto de vista, pero no lo comparto. (de usted)|Comprendo il Suo punto di vista, ma non lo condivido.
5|Su questo mi permetto di dissentire.|En esto me permito discrepar.|Mi permetto di dissentire su questo.
5|Non la metterei in questi termini.|Yo no lo plantearía en esos términos.|Io non la metterei in questi termini.
5|Mi sembra che stiamo perdendo di vista il problema.|Me parece que estamos perdiendo de vista el problema.|Ho l’impressione che stiamo perdendo di vista il problema.
5|Fino a un certo punto sono d’accordo.|Hasta cierto punto estoy de acuerdo.|Sono d’accordo fino a un certo punto.
5|Veniamoci incontro.|Lleguemos a un punto medio.|Cerchiamo di venirci incontro.
5|Ammetto di aver sottovalutato la questione.|Admito que subestimé la cuestión.|Ammetto di avere sottovalutato la questione.
5|Lasciamo perdere, non ne vale la pena.|Dejémoslo, no merece la pena.|Lasciamo stare, non ne vale la pena.
@Hablar en público y en el trabajo (C1)
5|Se non vi dispiace, vorrei aggiungere una cosa.|Si no os importa, querría añadir una cosa.|Se non vi dispiace, aggiungerei una cosa.
5|Riassumendo, le strade possibili sono due.|En resumen, los caminos posibles son dos.|In sintesi, le strade possibili sono due.
5|Su questo torneremo più avanti.|Sobre esto volveremos más adelante.|Ci torneremo più avanti.
5|Mi riservo di rispondere domani.|Me reservo la respuesta para mañana.|Mi riservo di risponderle domani.
5|Possiamo rimandare la decisione a lunedì?|¿Podemos aplazar la decisión al lunes?|Possiamo rinviare la decisione a lunedì?
5|Me ne occupo io, non preoccupatevi.|Me encargo yo, no os preocupéis.|Ci penso io, non preoccupatevi.
5|Resto a disposizione per qualsiasi chiarimento.|Quedo a su disposición para cualquier aclaración.|Resto a disposizione per ogni chiarimento.
5|Mi scuso per il ritardo con cui rispondo.|Pido disculpas por el retraso en contestar.|Mi scuso per il ritardo nella risposta.
@Matizar lo que se siente (C1)
5|Mi mette a disagio parlarne.|Me incomoda hablar de ello.|Parlarne mi mette a disagio.
5|Ci ho messo un po’ a rendermene conto.|Me costó un poco darme cuenta.|Ci ho messo un po’ ad accorgermene.
5|Non me la sento di giudicarlo.|No me veo capaz de juzgarlo.|Non mi sento di giudicarlo.
5|Tutto sommato, poteva andare peggio.|Al fin y al cabo, podía haber ido peor.|Tutto sommato, sarebbe potuta andare peggio.
5|Per quanto ci provi, non riesco a dimenticarlo.|Por más que lo intento, no consigo olvidarlo.|Per quanto io ci provi, non riesco a dimenticarlo.
5|Mi ha preso alla sprovvista.|Me pilló desprevenido. (habla un hombre)|Mi ha colto alla sprovvista. / Mi ha colto di sorpresa.
5|Più ci penso e meno ci credo.|Cuanto más lo pienso, menos me lo creo.|Più ci penso, meno ci credo.
5|Ho preferito non farne parola con nessuno.|Preferí no decirle una palabra a nadie.|Ho preferito non parlarne con nessuno.
@Ironía y sobreentendidos (C2)
6|Figuriamoci se mi ha ringraziato.|Como si fuera a darme las gracias.|Figurati se mi ha ringraziato.
6|Bella roba, complimenti!|¡Pues vaya, enhorabuena! (con ironía)|Bella roba, tanti complimenti!
6|Non è che morissi dalla voglia di andarci.|No es que me muriera de ganas de ir.|Non è che morissi dalla voglia di andare.
6|Se non altro, ci siamo fatti due risate.|Al menos nos hemos echado unas risas.|Almeno ci siamo fatti due risate.
6|Ci mancherebbe altro!|¡Faltaría más!|Ci mancherebbe!
6|Chi vivrà vedrà.|El tiempo lo dirá.|Staremo a vedere.
6|Tanto valeva restarsene a casa.|Para eso, más valía quedarse en casa.|Tanto valeva restare a casa.
6|L’hai voluta la bicicletta? Adesso pedala.|Tú te lo has buscado, ahora apechuga.|Hai voluto la bicicletta? Adesso pedala. / Hai voluto la bicicletta? E adesso pedala!
@Precisar con elegancia (C2)
6|Lungi da me voler fare polemica.|Lejos de mí querer polemizar.|Lungi da me l’intenzione di fare polemica.
6|A onor del vero, nessuno ce l’aveva chiesto.|En honor a la verdad, nadie nos lo había pedido.|A dire il vero, nessuno ce l’aveva chiesto.
6|Sia detto fra parentesi, non sono il solo a pensarlo.|Dicho sea entre paréntesis, no soy el único que lo piensa.|Detto fra parentesi, non sono il solo a pensarlo.
6|Checché se ne dica, è un’opera riuscita.|Digan lo que digan, es una obra lograda.|Qualunque cosa se ne dica, è un’opera riuscita.
6|Mi limito a constatare che mancano i dati.|Me limito a constatar que faltan los datos.|Mi limito a constatare la mancanza dei dati.
6|Non vorrei essere frainteso.|No querría que se me malinterpretara. (habla un hombre)|Non vorrei essere fraintesa.
6|È tutt’altro che scontato.|Está muy lejos de ser evidente.|Non è affatto scontato.
6|Il che non toglie che avesse ragione lui.|Lo cual no quita que tuviera razón él.|Ciò non toglie che avesse ragione lui.
@Contar con arte (C2)
6|E chi s’è visto s’è visto.|Y si te he visto, no me acuerdo.
6|Detto fatto, prese il cappello e uscì.|Dicho y hecho: cogió el sombrero y salió.|Detto, fatto: prese il cappello e uscì.
6|Non feci in tempo a sedermi che suonarono alla porta.|No me había dado tiempo a sentarme cuando llamaron a la puerta.|Non avevo fatto in tempo a sedermi che suonarono alla porta.
6|Era come parlare al muro.|Era como hablarle a la pared.|Era come parlare a un muro.
6|Ne è passata di acqua sotto i ponti.|Ha llovido mucho desde entonces.|Ne è passata, di acqua, sotto i ponti.
6|Fu allora che capii di aver sbagliato tutto.|Fue entonces cuando comprendí que me había equivocado en todo.|Fu in quel momento che capii di aver sbagliato tutto.
6|Per farla breve, non se ne fece nulla.|Resumiendo, al final quedó en nada.|Per farla breve, non se ne fece niente.
6|Da quel giorno non ci fu più verso di parlargli.|Desde aquel día no hubo manera de hablar con él.|Da quel giorno non ci fu più modo di parlargli.
`;
const FRASES = [];
{ let sit = ''; const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '_').replace(/^_|_$/g, '');
  const add = (lvl, it, es, alt, s) => FRASES.push({ id: 'f_' + slug(it), lvl, sit: s, it, es, alt: alt ? alt.split(' / ') : [] });
  for (const f of FRASI) add(f.lvl, f.it, f.es, '', 'De viaje');
  for (const l of FRASES_TEXT.trim().split('\n')) { if (l[0] === '@') { sit = l.slice(1); continue; } const [n, it, es, alt] = l.split('|'); add(+n, it, es, alt, sit); } }
