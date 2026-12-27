'use strict';
// ============================================================
//  CONVERSACIONES Y RELATOS (B1 y B2)
//  # id|nivel|persona del mapa (o nada)|quién habla|título|situación
//  < lo que te dicen|traducción        > lo que tienes que decir|respuesta modelo|otras válidas (« / »)
// ============================================================
const DIALOGHI = [];
`
# coinq|3|silvia|Silvia|Buscar habitación|Silvia busca a alguien para compartir piso. Ves el anuncio y vas a conocerla.
< Ciao! Sei qui per la stanza, vero?|¡Hola! Vienes por la habitación, ¿verdad?
> Di que sí y pregunta si todavía está libre.|Sì, è ancora libera?|Sì, la stanza è ancora libera?
< Sì, è quella in fondo. Da quanto tempo cerchi casa?|Sí, es la del fondo. ¿Desde cuándo buscas casa?
> Di que buscas desde hace un mes.|Cerco casa da un mese.|Da un mese. / Cerco da un mese.
< Ti capisco. Sono quattrocento euro al mese.|Te entiendo. Son cuatrocientos euros al mes.
> Pregunta si las facturas están incluidas.|Le bollette sono comprese?|Le bollette sono incluse? / Sono comprese le bollette?
< No, si pagano a parte. Hai qualche abitudine che devo sapere?|No, se pagan aparte. ¿Tienes alguna costumbre que deba saber?
> Di que te levantas temprano, pero que no haces ruido.|Mi alzo presto, ma non faccio rumore.|Mi alzo presto, però non faccio rumore. / Mi sveglio presto, ma non faccio rumore.
< Perfetto. Allora, che ne pensi?|Perfecto. Entonces, ¿qué te parece?
> Di que te gusta mucho y que le dices algo mañana.|Mi piace molto, ti faccio sapere domani.|Mi piace molto. Ti faccio sapere domani.
# medico|3|dottoressa|La dottoressa Neri|En la consulta|Llevas unos días mal y vas al médico. Trátala de usted.
< Buongiorno, mi dica: che cosa si sente?|Buenos días, dígame: ¿qué nota?
> Di que te duele la garganta y tienes fiebre.|Mi fa male la gola e ho la febbre.|Ho mal di gola e la febbre. / Ho mal di gola e ho la febbre.
< Da quando ha la febbre?|¿Desde cuándo tiene fiebre?
> Di que la tienes desde el lunes.|Ce l’ho da lunedì.|Da lunedì. / Ho la febbre da lunedì.
< Ha preso qualcosa?|¿Ha tomado algo?
> Di que sí, pero que no te ha hecho nada.|Sì, ma non mi ha fatto niente.|Sì, però non mi ha fatto niente. / Sì, ma non mi ha fatto nulla.
< È allergico o allergica a qualche medicina?|¿Es alérgico o alérgica a alguna medicina?
> Di que, que tú sepas, no.|No, che io sappia.|Che io sappia, no. / No, che io sappia no.
< Bene. Le scrivo una ricetta. Ha domande?|Bien. Le escribo una receta. ¿Tiene preguntas?
> Pregunta cuántas veces al día tienes que tomarla.|Quante volte al giorno devo prenderla?|Quante volte al giorno la devo prendere?
# giacca|3|signora|La signora Ferri|Cambiar una prenda|Has comprado una chaqueta y no te queda bien. Trátala de usted.
< Buongiorno, posso aiutarla?|Buenos días, ¿puedo ayudarle?
> Di que querrías cambiar esta chaqueta.|Vorrei cambiare questa giacca.|Buongiorno, vorrei cambiare questa giacca.
< Certo. Che problema c’è?|Claro. ¿Qué problema hay?
> Di que es demasiado estrecha de hombros.|È troppo stretta sulle spalle.|È troppo stretta di spalle.
< Ha lo scontrino?|¿Tiene el tique?
> Di que sí, que aquí está.|Sì, eccolo.|Sì, eccolo qui. / Sì, ecco lo scontrino.
< Purtroppo la taglia più grande è finita.|Por desgracia, la talla más grande se ha agotado.
> Pregunta si puedes tener el reembolso.|Posso avere il rimborso?|Potrei avere il rimborso? / È possibile avere il rimborso?
< Le posso fare un buono. Va bene?|Le puedo hacer un vale. ¿Está bien?
> Di que está bien y pregunta hasta cuándo es válido.|Va bene. Fino a quando è valido?|Va bene, fino a quando è valido?
# weekend|3|ragazzo|Davide|Quedar para el fin de semana|Davide te propone un plan. Contesta con naturalidad.
< Ehi! Che fai questo fine settimana?|¡Eh! ¿Qué haces este fin de semana?
> Di que todavía no lo sabes y pregunta por qué.|Non lo so ancora, perché?|Ancora non lo so, perché?
< Andiamo al mare con degli amici. Ti va di venire?|Vamos a la playa con unos amigos. ¿Te apetece venir?
> Di que con mucho gusto y pregunta a qué hora salís.|Volentieri! A che ora partiamo?|Volentieri, a che ora partiamo? / Volentieri! A che ora si parte?
< Alle sette di mattina, prima del traffico.|A las siete de la mañana, antes del tráfico.
> Di que es demasiado temprano y propón a las nueve.|È troppo presto. Che ne dici delle nove?|È troppo presto, che ne dici delle nove? / È troppo presto. Facciamo alle nove?
< Facciamo alle otto. Puoi portare qualcosa da mangiare?|Quedemos a las ocho. ¿Puedes traer algo de comer?
> Di que de la comida te encargas tú.|Al cibo ci penso io.|Ci penso io. / Ci penso io al cibo.
< Grande! E se piove?|¡Genial! ¿Y si llueve?
> Di que si llueve, os quedáis en casa a ver una película.|Se piove, restiamo a casa a guardare un film.|Se piove, restiamo a casa a vedere un film. / Se piove, stiamo a casa a guardare un film.
# viaggio|3|foto|Paolo|Contar un viaje|Paolo quiere que le cuentes tu último viaje. ¡Pasado!
< Allora, com’è andato il viaggio?|Bueno, ¿qué tal fue el viaje?
> Di que fue bien, pero que perdisteis el tren.|È andato bene, ma abbiamo perso il treno.|Bene, ma abbiamo perso il treno. / È andato bene, però abbiamo perso il treno.
< Oddio! E cosa avete fatto?|¡Ay, madre! ¿Y qué hicisteis?
> Di que esperasteis dos horas en la estación.|Abbiamo aspettato due ore in stazione.|Abbiamo aspettato due ore alla stazione. / Abbiamo aspettato per due ore in stazione.
< Che tempo faceva?|¿Qué tiempo hacía?
> Di que llovía y hacía frío.|Pioveva e faceva freddo.
< E avete visto il museo?|¿Y visteis el museo?
> Di que no, porque ya había cerrado.|No, perché aveva già chiuso.|No, perché era già chiuso.
< Peccato! Ci tornerai?|¡Qué pena! ¿Volverás?
> Di que esperas volver el año que viene.|Spero di tornarci l’anno prossimo.|Spero di tornare l’anno prossimo. / Spero di ritornarci l’anno prossimo.
# furto|3|vigile|La vigile Bruni|He perdido la mochila|Te han robado o has perdido la mochila. Explícalo de usted.
< Mi dica, che cosa è successo?|Dígame, ¿qué ha pasado?
> Di que ya no encuentras tu mochila.|Non trovo più il mio zaino.|Non trovo più lo zaino.
< Dov’era quando se n’è accorto?|¿Dónde estaba cuando se dio cuenta?
> Di que estabas en el autobús.|Ero sull’autobus.|Ero in autobus.
< Com’è lo zaino?|¿Cómo es la mochila?
> Di que es negra, con un bolsillo rojo.|È nero, con una tasca rossa.|È nero con una tasca rossa.
< Che cosa c’era dentro?|¿Qué había dentro?
> Di que había un libro y las llaves de casa.|C’erano un libro e le chiavi di casa.|Dentro c’erano un libro e le chiavi di casa. / C’era un libro e c’erano le chiavi di casa.
< Se lo troviamo, la chiamiamo.|Si la encontramos, le llamamos.
> Da las gracias y di que dejas tu número.|Grazie, le lascio il mio numero.|Grazie mille, le lascio il mio numero.
# consiglio|3|studentessa|Sofia|Dar un consejo|Sofia tiene un problema. Escúchala y aconséjala.
< Sono stanchissima: studio tutte le notti.|Estoy cansadísima: estudio todas las noches.
> Dile que debería descansar más.|Dovresti riposare di più.|Dovresti riposarti di più.
< Lo so, ma l’esame è fra tre giorni.|Lo sé, pero el examen es dentro de tres días.
> Pregunta por qué no estudiáis juntos.|Perché non studiamo insieme?
< Davvero? Mi aiuteresti?|¿En serio? ¿Me ayudarías?
> Di que claro, y que os podéis ver mañana.|Certo, possiamo vederci domani.|Certo! Ci possiamo vedere domani. / Certo, ci possiamo vedere domani.
< Ho paura di dimenticare tutto.|Tengo miedo de olvidarlo todo.
> Dile que no se preocupe, que todo irá bien.|Non preoccuparti, andrà tutto bene.|Non ti preoccupare, andrà tutto bene.
< Sei un tesoro. Come posso ringraziarti?|Eres un tesoro. ¿Cómo te lo puedo agradecer?
> Di que con un café es suficiente.|Basta un caffè.|Mi basta un caffè.
# lavoro1|3|stagista|Matteo|Hablar del trabajo|En la pausa, un compañero nuevo te pregunta por tu trabajo.
< Piacere, Matteo. Da quanto lavori qui?|Encantado, Matteo. ¿Desde cuándo trabajas aquí?
> Di que trabajas aquí desde hace dos años.|Lavoro qui da due anni.|Ci lavoro da due anni. / Da due anni.
< E prima che cosa facevi?|¿Y antes qué hacías?
> Di que antes trabajabas en una tienda.|Prima lavoravo in un negozio.|Lavoravo in un negozio.
< Perché hai cambiato?|¿Por qué cambiaste?
> Di que querías aprender algo nuevo.|Volevo imparare qualcosa di nuovo.|Perché volevo imparare qualcosa di nuovo.
< E com’è il capo?|¿Y cómo es el jefe?
> Di que es exigente, pero que uno se puede fiar de él.|È esigente, ma ci si può fidare di lui.|È esigente, però ci si può fidare di lui. / È esigente, ma ti puoi fidare di lui.
< Meno male! Pranziamo insieme?|¡Menos mal! ¿Comemos juntos?
> Di que hoy no puedes, pero que mañana sí.|Oggi non posso, ma domani sì.|Oggi non posso, domani sì. / Oggi non posso, però domani sì.
# colloquio|4|stagista|La responsabile|Entrevista de trabajo|Una entrevista de verdad. Trátala de usted.
< Prego, si accomodi. Mi parli un po’ di lei.|Adelante, siéntese. Hábleme un poco de usted.
> Di que trabajas en este sector desde hace cinco años.|Lavoro in questo settore da cinque anni.|Lavoro da cinque anni in questo settore.
< Perché vorrebbe cambiare azienda?|¿Por qué querría cambiar de empresa?
> Di que buscas un puesto en el que puedas crecer.|Cerco un posto in cui possa crescere.|Cerco un posto dove possa crescere. / Cerco un posto in cui io possa crescere.
< Qual è il suo difetto principale?|¿Cuál es su principal defecto?
> Di que te cuesta delegar, pero que estás aprendiendo.|Faccio fatica a delegare, ma sto imparando.|Faccio fatica a delegare, però sto imparando.
< E se dovesse trasferirsi all’estero?|¿Y si tuviera que trasladarse al extranjero?
> Di que no sería un problema, con tal de saberlo con antelación.|Non sarebbe un problema, purché lo sappia in anticipo.|Non sarebbe un problema, a patto di saperlo in anticipo. / Non sarebbe un problema, purché io lo sappia in anticipo.
< Ha qualche domanda per noi?|¿Tiene alguna pregunta para nosotros?
> Pregunta cuándo tomarán una decisión.|Quando prenderete una decisione?|Quando pensate di prendere una decisione?
# reclamo|4|capotreno|Ivo, il capotreno|Una reclamación|Tu tren llegó tres horas tarde y perdiste un enlace. Reclama con firmeza y educación.
< Buonasera, in che cosa posso esserle utile?|Buenas tardes, ¿en qué puedo ayudarle?
> Di que querrías presentar una reclamación.|Vorrei presentare un reclamo.|Vorrei fare un reclamo.
< Mi spieghi che cosa è successo.|Explíqueme qué ha pasado.
> Di que el tren llegó con tres horas de retraso y perdiste el enlace.|Il treno è arrivato con tre ore di ritardo e ho perso la coincidenza.
< Capisco, ma il maltempo non dipende da noi.|Entiendo, pero el mal tiempo no depende de nosotros.
> Di que lo entiendes, pero que nadie os avisó.|Lo capisco, ma nessuno ci ha avvisati.|Capisco, ma nessuno ci ha avvisati. / Lo capisco, ma nessuno ci ha avvisato.
< Le posso offrire uno sconto sul prossimo viaggio.|Le puedo ofrecer un descuento en el próximo viaje.
> Di que preferirías que te devolvieran el dinero.|Preferirei che mi restituiste i soldi.|Preferirei che mi restituissero i soldi. / Preferirei che mi rimborsaste.
< Va bene, compili questo modulo. Altro?|De acuerdo, rellene este formulario. ¿Algo más?
> Pregunta en cuánto tiempo recibirás una respuesta.|Entro quanto tempo riceverò una risposta?|In quanto tempo riceverò una risposta?
# litigio|4|marta|Marta|Aclarar un malentendido|Marta está dolida porque no fuiste a su cumpleaños.
< Ah, sei tu. Pensavo che non volessi più vedermi.|Ah, eres tú. Creía que ya no querías verme.
> Dile que lo sientes, que ha habido un malentendido.|Mi dispiace, c’è stato un malinteso.|Scusami, c’è stato un malinteso.
< Un malinteso? Ti ho aspettato tutta la sera!|¿Un malentendido? ¡Te esperé toda la noche!
> Di que si lo hubieras sabido, habrías ido.|Se l’avessi saputo, sarei venuto.|Se l’avessi saputo, sarei venuta. / Se lo avessi saputo, sarei venuto. / Se lo avessi saputo, sarei venuta.
< Ma io ti avevo mandato un messaggio.|Pero yo te había mandado un mensaje.
> Di que no te llegó y que pensabas que era el sábado.|Non mi è arrivato, pensavo che fosse sabato.|Non mi è arrivato: pensavo che fosse sabato. / Non mi è arrivato e pensavo che fosse sabato.
< Ci sono rimasta male, sai?|Me dolió, ¿sabes?
> Di que tiene razón y que en su lugar tú también te habrías enfadado.|Hai ragione, al posto tuo mi sarei arrabbiato anch’io.|Hai ragione, al posto tuo mi sarei arrabbiata anch’io.
< E adesso come rimedi?|¿Y ahora cómo lo arreglas?
> Propón invitarla a cenar para que te perdone.|Ti invito a cena per farmi perdonare.|Ti porto a cena per farmi perdonare.
# dibattito|4|irene|Irene, giornalista|Debate: ¿ciudades sin coches?|Irene te entrevista en la calle. Defiende tu opinión.
< Lei è favorevole a un centro senza macchine?|¿Está usted a favor de un centro sin coches?
> Di que en líneas generales estás a favor.|In linea di massima sono favorevole.|In linea di massima sì, sono favorevole.
< Eppure molti negozianti protestano.|Y sin embargo muchos comerciantes protestan.
> Di que entiendes su punto de vista, pero que no te convence.|Capisco il loro punto di vista, ma non mi convince.|Capisco il loro punto di vista, però non mi convince.
< Perché no?|¿Por qué no?
> Di que donde se ha hecho, la gente compra más.|Dove è stato fatto, la gente compra di più.|Dove si è fatto, la gente compra di più. / Dove l’hanno fatto, la gente compra di più.
< E chi abita lontano e non ha alternative?|¿Y quien vive lejos y no tiene alternativas?
> Di que habría que mejorar antes los autobuses.|Bisognerebbe prima migliorare gli autobus.|Prima bisognerebbe migliorare gli autobus. / Bisognerebbe migliorare prima gli autobus.
< Quindi, in conclusione?|Entonces, ¿en conclusión?
> Di que es una buena idea, con tal de que se haga poco a poco.|È una buona idea, purché si faccia poco a poco.|È una buona idea, a patto che si faccia poco a poco. / È una buona idea, purché si faccia gradualmente.
# affitto|4|giada|Il proprietario|Negociar una reparación|La calefacción lleva semanas rota. Habla con el propietario, de usted.
< Pronto? Chi parla?|¿Diga? ¿Quién habla?
> Preséntate como el inquilino (o la inquilina) del segundo piso.|Sono l’inquilino del secondo piano.|Sono l’inquilina del secondo piano. / Buongiorno, sono l’inquilino del secondo piano. / Buongiorno, sono l’inquilina del secondo piano.
< Ah, buongiorno. C’è qualche problema?|Ah, buenos días. ¿Hay algún problema?
> Di que la calefacción no funciona desde hace dos semanas.|Il riscaldamento non funziona da due settimane.|Da due settimane il riscaldamento non funziona.
< Ma l’ho fatto riparare un mese fa!|¡Pero si lo mandé arreglar hace un mes!
> Di que debe de haberse roto otra vez.|Dev’essersi rotto di nuovo.|Deve essersi rotto di nuovo. / Si dev’essere rotto di nuovo.
< In questi giorni non ho nessuno da mandare.|Estos días no tengo a nadie que mandar.
> Di que, si quiere, lo mandas arreglar tú y lo descuentas del alquiler.|Se vuole, lo faccio riparare io e lo tolgo dall’affitto.|Se vuole, lo faccio riparare io e lo scalo dall’affitto.
< Mi sembra giusto. Mi mandi la ricevuta.|Me parece justo. Mándeme el recibo.
> Di que se la mandas en cuanto la tengas.|Gliela mando appena ce l’ho.|Gliela mando non appena ce l’ho. / Gliela manderò appena ce l’avrò.
# film|4|goldoni|Carlo, regista|Hablar de una película|Sales del cine con Carlo. Opina con detalle.
< Allora, che te ne è parso?|Bueno, ¿qué te ha parecido?
> Di que, a decir verdad, te esperabas más.|A dire il vero, mi aspettavo di più.|A dir la verità, mi aspettavo di più.
< Davvero? A me è piaciuto da morire.|¿En serio? A mí me ha encantado.
> Di que los actores son buenos, pero que la trama no se sostiene.|Gli attori sono bravi, ma la trama non sta in piedi.|Gli attori sono bravi, però la trama non sta in piedi.
< In che senso?|¿En qué sentido?
> Di que se entiende enseguida quién es el culpable.|Si capisce subito chi è il colpevole.|Si capisce subito chi sia il colpevole.
< E il finale? Io non me l’aspettavo.|¿Y el final? Yo no me lo esperaba.
> Di que habrías preferido que terminara antes.|Avrei preferito che finisse prima.
< Sei proprio un critico! Lo consiglieresti?|¡Menudo crítico estás hecho! ¿Lo recomendarías?
> Di que sí, a quien le gusten las historias tristes.|Sì, a chi piacciono le storie tristi.|Sì, a chi ama le storie tristi.
# telefono|4||La segretaria|Una llamada formal|Llamas a un despacho. Sin gestos, todo por teléfono y de usted.
< Studio Conti, buongiorno.|Despacho Conti, buenos días.
> Saluda y di que querrías hablar con la abogada Conti.|Buongiorno, vorrei parlare con l’avvocata Conti.|Buongiorno, vorrei parlare con l’avvocato Conti. / Buongiorno, potrei parlare con l’avvocata Conti?
< In questo momento è in riunione. Vuole lasciare un messaggio?|Ahora mismo está reunida. ¿Quiere dejar un mensaje?
> Pregunta si puede pedirle que te devuelva la llamada.|Può chiederle di richiamarmi?|Potrebbe chiederle di richiamarmi? / Le può chiedere di richiamarmi?
< Certo. Mi dice di che cosa si tratta?|Claro. ¿Me dice de qué se trata?
> Di que se trata de la cita del jueves.|Si tratta dell’appuntamento di giovedì.|Riguarda l’appuntamento di giovedì.
< La linea è disturbata. Può ripetere?|Hay interferencias. ¿Puede repetir?
> Di que querrías aplazar la cita del jueves.|Vorrei rimandare l’appuntamento di giovedì.|Vorrei spostare l’appuntamento di giovedì.
< Ho capito. Glielo riferisco appena esce.|Entendido. Se lo digo en cuanto salga.
> Da las gracias por la disponibilidad y despídete.|Grazie della disponibilità, arrivederci.|Grazie per la disponibilità, arrivederci. / La ringrazio per la disponibilità, arrivederci.
# rimpianti|4|gemma|Gemma Conti|Decisiones y arrepentimientos|Charla tranquila sobre lo que habríais hecho de otra manera.
< Se potessi tornare indietro, cambieresti qualcosa?|Si pudieras volver atrás, ¿cambiarías algo?
> Di que habrías estudiado otra cosa.|Avrei studiato qualcos’altro.|Sì, avrei studiato qualcos’altro. / Avrei studiato un’altra cosa.
< Ah sì? Che cosa?|¿Ah, sí? ¿Qué?
> Di que siempre habrías querido ser músico.|Avrei sempre voluto fare il musicista.|Avrei sempre voluto fare la musicista. / Avrei voluto fare il musicista. / Avrei voluto fare la musicista.
< E perché non l’hai fatto?|¿Y por qué no lo hiciste?
> Di que tus padres querían que encontraras un trabajo estable.|I miei genitori volevano che trovassi un lavoro stabile.|I miei volevano che trovassi un lavoro stabile.
< E adesso saresti più felice, secondo te?|¿Y ahora serías más feliz, en tu opinión?
> Di que no necesariamente: si lo hubieras hecho, ahora no estarías aquí.|Non è detto: se l’avessi fatto, adesso non sarei qui.|Non necessariamente: se l’avessi fatto, adesso non sarei qui. / Non è detto: se l’avessi fatto, ora non sarei qui.
< Bella risposta. Non è mai troppo tardi, comunque.|Buena respuesta. De todas formas, nunca es demasiado tarde.
> Di que tienes intención de apuntarte a un curso.|Ho intenzione di iscrivermi a un corso.|Infatti ho intenzione di iscrivermi a un corso.
`.trim().split('\n').forEach(l => {
  const t = l.slice(2).split('|'), D = DIALOGHI[DIALOGHI.length - 1];
  if (l[0] === '#') DIALOGHI.push({ id: t[0], lvl: +t[1], at: t[2], who: t[3], title: t[4], sit: t[5], turns: [] });
  else if (l[0] === '<') D.turns.push({ it: t[0], es: t[1] });
  else Object.assign(D.turns[D.turns.length - 1], { task: t[0], ans: t[1], alt: t[2] ? t[2].split(' / ') : [] });
});
// Relatos: id|nivel|título|guion (tres puntos)|expresiones útiles|un ejemplo de lo que se podría decir
const RACCONTI = `
giornata|3|Un día que salió mal|Dónde estabas y qué hacías; Qué pasó de repente; Cómo terminó|mentre, all’improvviso, alla fine, per fortuna|Ieri mattina stavo andando al lavoro. Mentre aspettavo l’autobus, all’improvviso ha cominciato a piovere e non avevo l’ombrello. Sono arrivato in ufficio tutto bagnato. Alla fine, per fortuna, una collega mi ha prestato una giacca.
infanzia|3|Cuando eras pequeño|Dónde vivías; Qué hacías normalmente; Un recuerdo concreto|da piccolo, di solito, una volta, mi ricordo che|Da piccolo vivevo in un paese vicino al mare. Di solito, d’estate, giocavo in spiaggia fino a tardi. Una volta mi sono perso e mia nonna mi ha cercato per due ore. Mi ricordo che piangeva più di me.
citta|3|El lugar donde vives|Cómo es; Qué te gusta y qué no; Qué cambiarías|secondo me, invece, purtroppo, vorrei|Vivo in una città abbastanza grande e molto rumorosa. Mi piace perché c’è sempre qualcosa da fare. Purtroppo gli affitti sono cari. Secondo me ci vorrebbero più parchi e meno macchine.
piani|3|Tus planes para el año que viene|Qué quieres hacer; Por qué; Qué necesitas|spero di, ho intenzione di, prima di, se|L’anno prossimo ho intenzione di fare un viaggio in Italia. Prima di partire, vorrei migliorare il mio italiano, perché spero di parlare con la gente. Se riesco a risparmiare, resterò un mese intero.
persona|3|Una persona importante|Quién es y cómo la conociste; Cómo es; Por qué te importa|ci siamo conosciuti, assomiglia a, anche se, mi fido di|La mia migliore amica si chiama Elena. Ci siamo conosciute a scuola quindici anni fa. È sincera e un po’ testarda, anche se dice di no. Mi fido di lei perché c’è sempre quando ho bisogno.
opinione_cell|3|El móvil: ¿ayuda o molesta?|Tu opinión; Una ventaja y un problema; Tu conclusión|penso che, da una parte, dall’altra, insomma|Penso che il cellulare sia utile, ma che lo usiamo troppo. Da una parte ci aiuta a restare in contatto; dall’altra, a cena nessuno si guarda più. Insomma, basterebbe spegnerlo ogni tanto.
scelta|4|Una decisión difícil|Qué tenías que decidir; Qué habría pasado si…; Si lo volverías a hacer|se avessi, avrei, col senno di poi, tutto sommato|Tre anni fa mi hanno offerto un lavoro all’estero. Se avessi accettato, avrei guadagnato di più, ma sarei stato lontano dalla mia famiglia. Ho rifiutato. Col senno di poi, forse avrei dovuto provare; tutto sommato, però, non me ne pento.
telelavoro|4|¿Trabajar en casa o en la oficina?|Presenta el tema; Argumentos a favor y en contra; Tu postura, con condiciones|in linea di massima, è vero che, tuttavia, a patto che|Il telelavoro divide molte persone. È vero che si risparmia tempo e si è più autonomi; tuttavia, si rischia di restare soli e di non staccare mai. In linea di massima sono favorevole, a patto che si vada in ufficio almeno due giorni alla settimana.
notizia|4|Contar una noticia|Qué ha pasado, según quién; Qué dijeron los protagonistas; Qué piensas tú|secondo, ha detto che, sembra che, a mio avviso|Secondo il giornale locale, un cane avrebbe viaggiato da solo in treno per duecento chilometri. La padrona ha detto che lo cercava da tre giorni e che non ci credeva più. Sembra che ora stia benissimo. A mio avviso, è la notizia più bella della settimana.
ambiente|4|El medio ambiente y tú|Un problema que ves; Qué habría que hacer; Qué haces tú|bisognerebbe, nonostante, il che, se tutti|Nella mia città si spreca troppa plastica, nonostante ci siano le fontane pubbliche. Bisognerebbe vietare le bottigliette nelle scuole. Io porto sempre la borraccia, il che mi fa anche risparmiare. Se tutti facessero così, le strade sarebbero più pulite.
consiglio_libro|4|Recomendar un libro o una serie|De qué trata, sin contar el final; Qué lo hace especial; A quién se lo recomendarías|parla di, ciò che, non solo… ma anche, a chi|È un romanzo che parla di due sorelle separate dalla guerra. Ciò che mi ha colpito è il modo in cui si scrivono senza mai dirsi la verità. Non solo commuove, ma fa anche ridere. Lo consiglierei a chi ama le storie di famiglia.
equivoco|4|Un malentendido|Qué creías tú; Qué pasaba en realidad; Qué aprendiste|pensavo che, in realtà, mi sono reso conto, da allora|Appena arrivato in Italia pensavo che «salire» volesse dire uscire. Un vicino mi ha detto «sali!» e io sono rimasto in strada ad aspettarlo. In realtà mi stava invitando a cena. Quando me ne sono reso conto, la pasta era fredda. Da allora chiedo sempre.
`.trim().split('\n').map(l => { const [id, lvl, title, pts, exp, ej] = l.split('|'); return { id, lvl: +lvl, title, pts: pts.split('; '), exp: exp.split(', '), ej }; });
