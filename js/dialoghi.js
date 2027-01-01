'use strict';
// ============================================================
//  CONVERSACIONES Y RELATOS (de B1 a C2)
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
# intervista|5|morin|La dottoressa Morin|Una entrevista de trabajo exigente|La doctora Morin busca a alguien para su equipo. Sé convincente y trátala de usted.
< Il Suo percorso è insolito. Come lo riassumerebbe?|Su trayectoria es poco habitual. ¿Cómo la resumiría?
> Di que has cambiado de sector, pero que el hilo conductor son las personas.|Ho cambiato settore, ma il filo conduttore sono le persone.|Ho cambiato settore, però il filo conduttore sono le persone. / Ho cambiato settore, ma il filo conduttore sono sempre le persone.
< E perché dovremmo scegliere proprio Lei?|¿Y por qué tendríamos que elegirle precisamente a usted?
> Di que sabes escuchar y que no das nada por hecho.|Perché so ascoltare e non do nulla per scontato.|Perché so ascoltare e non do niente per scontato. / So ascoltare e non do nulla per scontato.
< Mi dica un difetto, e non mi risponda «sono troppo preciso».|Dígame un defecto, y no me conteste «soy demasiado perfeccionista».
> Di que te cuesta delegar, pero que estás trabajando en ello.|Faccio fatica a delegare, ma ci sto lavorando.|Fatico a delegare, ma ci sto lavorando. / Faccio fatica a delegare, però ci sto lavorando.
< Se un collega sbagliasse davanti a un cliente, che cosa farebbe?|Si un compañero se equivocara delante de un cliente, ¿qué haría?
> Di que lo ayudarías en el momento y que se lo dirías después, a solas.|Lo aiuterei sul momento e gliene parlerei dopo, a quattr’occhi.|Lo aiuterei sul momento e gliene parlerei dopo, in privato. / Lo aiuterei sul momento e poi gliene parlerei a quattr’occhi.
< Mi pare sensato. Ha domande?|Me parece sensato. ¿Tiene preguntas?
> Pregunta en qué se diferencia este equipo de los demás.|In che cosa si distingue questa squadra dalle altre?|In cosa si distingue questa squadra dalle altre? / In che cosa questa squadra si distingue dalle altre?
< Nel fatto che qui nessuno ha paura di farla, quella domanda. Le faremo sapere.|En que aquí nadie tiene miedo de hacerla, esa pregunta. Le diremos algo.
> Agradécele el tiempo que te ha dedicado.|La ringrazio del tempo che mi ha dedicato.|La ringrazio per il tempo che mi ha dedicato. / Grazie del tempo che mi ha dedicato.
# trattativa|5|piero|Piero|Negociar un encargo|Quieres encargar a Piero cincuenta vasos de vidrio. El precio es alto. Trátalo de usted.
< Cinquanta bicchieri soffiati a mano: fanno duemila euro.|Cincuenta vasos soplados a mano: son dos mil euros.
> Di que es un trabajo magnífico, pero que supera tu presupuesto.|È un lavoro magnifico, ma supera il mio budget.|È un lavoro magnifico, ma va oltre il mio budget. / È un lavoro splendido, ma supera il mio budget.
< La qualità si paga. Ogni pezzo mi porta via un’ora.|La calidad se paga. Cada pieza me lleva una hora.
> Di que no lo pones en duda y pregunta si habría margen.|Non lo metto in dubbio. Ci sarebbe un margine di trattativa?|Non lo metto in dubbio. Ci sarebbe un margine? / Non lo metto in dubbio, ma ci sarebbe un margine di trattativa?
< Dipende. Lei che cosa propone?|Depende. ¿Usted qué propone?
> Propón reducir la cantidad a cuarenta, con el mismo precio por pieza.|Potremmo scendere a quaranta, allo stesso prezzo al pezzo.|Potremmo ridurre la quantità a quaranta, allo stesso prezzo al pezzo. / Scenderei a quaranta, allo stesso prezzo al pezzo.
< Allora niente sconto: è solo meno lavoro. Però sulla consegna posso essere elastico.|Entonces no hay descuento: es solo menos trabajo. Pero en la entrega puedo ser flexible.
> Di que, si te los entregara en dos veces, aceptarías.|Se me li consegnasse in due volte, accetterei.|Se me li consegnasse in due volte, potrei accettare. / Accetterei, se me li consegnasse in due volte.
< In due volte, allora. La metà subito?|En dos veces, entonces. ¿La mitad ahora?
> Di que un treinta por ciento por adelantado y el resto contra entrega.|Il trenta per cento in anticipo e il resto alla consegna.|Un trenta per cento in anticipo e il resto alla consegna. / Il trenta per cento subito e il resto alla consegna.
< Affare fatto. Ma li tratti bene: il vetro ha memoria.|Trato hecho. Pero trátelos bien: el vidrio tiene memoria.
> Di que puede contar con ello y que te encargas tú de llevarlos.|Ci può contare: al trasporto penso io.|Può contarci: al trasporto penso io. / Ci può contare, del trasporto mi occupo io.
# dissenso|5|tommaso|Tommaso|Discrepar en una asamblea|Tommaso quiere prohibir todos los barcos de motor. Tú ves matices. Trátalo de tú.
< Basta barche a motore: o si vietano tutte o la laguna muore.|Se acabaron los barcos de motor: o se prohíben todos o la laguna muere.
> Di que compartes el objetivo, no el método.|Condivido l’obiettivo, non il metodo.|Condivido l’obiettivo, ma non il metodo.
< E quale sarebbe il metodo giusto, sentiamo?|¿Y cuál sería el método correcto, a ver?
> Di que empezarías por limitar la velocidad, que es lo que más daño hace.|Comincerei col limitare la velocità, che è ciò che fa più danni.|Comincerei dal limitare la velocità, che è quello che fa più danni. / Inizierei col limitare la velocità, che è ciò che fa più danni.
< I limiti ci sono già e nessuno li rispetta.|Los límites ya existen y nadie los respeta.
> Di que justo por eso una prohibición total correría el riesgo de quedarse en papel mojado.|Proprio per questo un divieto totale rischierebbe di restare sulla carta.|Appunto per questo un divieto totale rischierebbe di restare sulla carta. / Proprio per questo un divieto totale rischierebbe di rimanere sulla carta.
< E gli anziani, e i trasporti? Ci ho pensato, credi di no?|¿Y los mayores, y el transporte? Lo he pensado, ¿crees que no?
> Di que no lo dudas, y que por eso convendría prever excepciones.|Non ne dubito: per questo converrebbe prevedere delle eccezioni.|Non ne dubito, e per questo converrebbe prevedere delle eccezioni. / Non ne dubito: per questo bisognerebbe prevedere delle eccezioni.
< Con te si ragiona, almeno. Lo scriviamo insieme, il documento?|Contigo al menos se puede razonar. ¿Escribimos juntos el documento?
> Acepta, con la condición de que se escuche también a los pescadores.|Volentieri, a patto che si ascoltino anche i pescatori.|Volentieri, purché si ascoltino anche i pescatori. / Va bene, a patto che si ascoltino anche i pescatori.
# disservizio|5||L’impiegata|Una reclamación difícil|Te han cobrado dos veces el mismo viaje y la empleada te da largas. Firme, pero educado; de usted.
< Dal sistema risulta un solo addebito. Non posso farci niente.|En el sistema consta un solo cargo. No puedo hacer nada.
> Di que entiendes que no dependa de ella, pero que el extracto demuestra lo contrario.|Capisco che non dipenda da Lei, ma l’estratto conto dimostra il contrario.|Capisco che non dipenda da lei, però l’estratto conto dimostra il contrario. / Comprendo che non dipenda da Lei, ma l’estratto conto dimostra il contrario.
< Deve compilare il modulo online, allora.|Entonces tiene que rellenar el formulario en línea.
> Di que ya lo has hecho dos veces y que no has recibido respuesta.|L’ho già fatto due volte, senza ricevere risposta.|L’ho già fatto due volte e non ho ricevuto risposta. / L’ho già compilato due volte, senza ricevere risposta.
< I tempi sono quelli che sono.|Los plazos son los que son.
> Pide hablar con un responsable.|Vorrei parlare con un responsabile, per cortesia.|Vorrei parlare con un responsabile, per favore. / Potrei parlare con un responsabile, per cortesia?
< In questo momento è in riunione.|En este momento está reunido.
> Di que entonces le ruegas que ponga por escrito lo que te ha dicho.|Allora La prego di mettere per iscritto quello che mi ha detto.|Allora la prego di mettermi per iscritto quello che mi ha detto. / In tal caso La prego di mettere per iscritto ciò che mi ha detto.
< Aspetti… vedo qui una seconda operazione. In effetti…|Espere… veo aquí una segunda operación. En efecto…
> Agradécele que lo haya comprobado y pregunta cuándo recibirás el reembolso.|La ringrazio di aver controllato. Quando riceverò il rimborso?|La ringrazio per aver controllato. Quando riceverò il rimborso? / Grazie di aver controllato. Quando riceverò il rimborso?
# amicizia|5|ines|Ines|Una conversación delicada|Tu amiga Ines se ha distanciado. Habla con ella con tacto, de tú.
< Ultimamente ci vediamo poco, hai ragione. Sono stata occupata.|Últimamente nos vemos poco, tienes razón. He estado ocupada.
> Di que no es un reproche, que solo te preguntabas si te habías perdido algo.|Non è un rimprovero: mi chiedevo solo se mi fossi perso qualcosa.|Non è un rimprovero, mi chiedevo solo se mi fossi persa qualcosa. / Non è un rimprovero: mi chiedevo solo se mi fossi persa qualcosa.
< A dire il vero, quella sera ci sono rimasta male.|La verdad es que aquella noche me sentó mal.
> Di que no tenías ni idea y pídele que te lo cuente.|Non ne avevo idea. Raccontami, ti prego.|Non ne avevo la minima idea. Raccontami, ti prego. / Non ne avevo idea. Raccontamelo, ti prego.
< Hai scherzato sul mio lavoro davanti a tutti.|Bromeaste sobre mi trabajo delante de todos.
> Di que lo sientes de verdad: no querías quitarle importancia.|Mi dispiace davvero: non volevo sminuirti.|Mi dispiace davvero, non volevo sminuirti. / Mi dispiace davvero: non volevo sminuire il tuo lavoro.
< Lo so. Però avrei preferito che te ne accorgessi da solo.|Lo sé. Pero habría preferido que te dieras cuenta por ti mismo.
> Dale la razón y di que la próxima vez te lo diga enseguida.|Hai ragione. La prossima volta dimmelo subito.|Hai ragione, la prossima volta dimmelo subito. / Hai ragione. La prossima volta, però, dimmelo subito.
< D’accordo. Pace fatta?|De acuerdo. ¿Hacemos las paces?
> Di que hechas, y que esta noche invitas tú.|Pace fatta. E stasera offro io.|Pace fatta, e stasera offro io.
# conferenza|5|elisabetta|Elisabetta|Después de una conferencia|Elisabetta acaba de dar una conferencia sobre la Venecia del siglo XVI. Trátala de usted.
< Spero di non avervi annoiato con tutte quelle date.|Espero no haberles aburrido con todas esas fechas.
> Di que al contrario: te ha llamado la atención el relato de los mercaderes.|Al contrario: mi ha colpito il racconto dei mercanti.|Al contrario, mi ha colpito il racconto dei mercanti. / Tutt’altro: mi ha colpito il racconto dei mercanti.
< È la parte che preferisco. C’è qualcosa che non l’ha convinta?|Es la parte que prefiero. ¿Hay algo que no le haya convencido?
> Di que te preguntas si no se está idealizando un poco aquella época.|Mi chiedo se non si stia idealizzando un po’ quell’epoca.|Mi domando se non si stia idealizzando un po’ quell’epoca. / Mi chiedo se non si idealizzi un po’ quell’epoca.
< Obiezione legittima. Che cosa avrebbe aggiunto?|Objeción legítima. ¿Qué habría añadido usted?
> Di que habrías hablado más de quienes no dejaron documentos.|Avrei parlato di più di chi non ha lasciato documenti.|Avrei parlato di più di coloro che non hanno lasciato documenti. / Io avrei parlato di più di chi non ha lasciato documenti.
< È il grande cruccio di noi storici: il silenzio degli archivi.|Es la gran pena de los historiadores: el silencio de los archivos.
> Pregunta cómo se reconstruye una vida sin fuentes.|Come si ricostruisce una vita senza fonti?|Come si fa a ricostruire una vita senza fonti?
< Con pazienza, e ammettendo ciò che non si sa. Le interessa l’argomento?|Con paciencia, y admitiendo lo que no se sabe. ¿Le interesa el tema?
> Di que mucho, y pregunta si te podría recomendar alguna lectura.|Moltissimo. Potrebbe consigliarmi qualche lettura?|Molto. Potrebbe consigliarmi qualche lettura? / Moltissimo. Saprebbe consigliarmi qualche lettura?
# critica|6|goldoni|Carlo|Hablar de una obra que no te ha gustado|Carlo, director de escena, te pregunta por su estreno. No te ha gustado. Sé sincero con elegancia; de tú.
< Allora? E non dirmi «interessante», che mi offendo.|¿Y bien? Y no me digas «interesante», que me ofendo.
> Di que «interesante», lejos de ti: di que te ha dejado perplejo.|Lungi da me. Diciamo che mi ha lasciato perplesso.|Lungi da me. Diciamo che mi ha lasciata perplessa. / Lungi da me: diciamo che mi ha lasciato perplesso.
< Perplesso è peggio. Spara.|Perplejo es peor. Dispara.
> Di que la idea es potente, pero que se pierde por el camino.|L’idea è forte, ma si perde per strada.|L’idea è potente, ma si perde per strada. / L’idea è forte, però si perde per strada.
< Dove, esattamente? Nel secondo atto?|¿Dónde exactamente? ¿En el segundo acto?
> Di que, si hay que señalar un punto, es cuando todos hablan a la vez.|Se proprio devo indicare un punto, è quando parlano tutti insieme.|Se proprio devo indicare un punto, quando parlano tutti insieme. / Se devo proprio indicare un punto, è quando parlano tutti insieme.
< Era voluto: il caos come linguaggio.|Era a propósito: el caos como lenguaje.
> Di que no lo pones en duda, pero que desde la fila doce llegaba solo el caos.|Non lo metto in dubbio, ma in dodicesima fila arrivava solo il caos.|Non ne dubito, ma in dodicesima fila arrivava solo il caos. / Non lo metto in dubbio, ma alla dodicesima fila arrivava solo il caos.
< Ahi. E qualcosa da salvare c’è?|Ay. ¿Y hay algo que salvar?
> Di que el final, que por sí solo vale la entrada.|Il finale, che da solo vale il biglietto.|Il finale: da solo vale il biglietto. / Il finale, che da solo vale il prezzo del biglietto.
< Questa la prendo e la metto sul manifesto.|Esa me la quedo y la pongo en el cartel.
> Di que siempre que no omita el resto.|Purché tu non ometta il resto.|A patto che tu non ometta il resto. / Purché non ometta il resto.
# arbitrato|6|conti|Il giudice Barbarigo|Mediar entre dos vecinos|El juez te pide que le ayudes a mediar en un pleito absurdo por un gato. De usted.
< Il gatto mangia da entrambi e dorme da nessuno. Di chi è, a Suo avviso?|El gato come en las dos casas y no duerme en ninguna. ¿De quién es, a su juicio?
> Di que, bien mirado, son ellos los que son del gato.|A ben guardare, sono loro a essere del gatto.|A ben vedere, sono loro a essere del gatto. / A guardar bene, sono loro a essere del gatto.
< Spiritoso. Ma io devo scrivere una sentenza.|Ingenioso. Pero yo tengo que escribir una sentencia.
> Di que entonces convendría distinguir la propiedad de las costumbres.|Allora converrebbe distinguere la proprietà dalle abitudini.|Converrebbe allora distinguere la proprietà dalle abitudini. / In tal caso converrebbe distinguere la proprietà dalle abitudini.
< E il microchip? È intestato a una signora defunta.|¿Y el microchip? Está a nombre de una señora difunta.
> Di que eso complica las cosas, pero que no prejuzga la solución.|Il che complica le cose, ma non pregiudica la soluzione.|Questo complica le cose, ma non pregiudica la soluzione. / Ciò complica le cose, ma non pregiudica la soluzione.
< Quale soluzione proporrebbe, in concreto?|¿Qué solución propondría, en concreto?
> Propón que los gastos se repartan a medias, sea quien sea el dueño.|Che le spese vengano divise a metà, chiunque sia il proprietario.|Che si dividano le spese a metà, chiunque sia il proprietario. / Che le spese siano divise a metà, chiunque sia il proprietario.
< E se uno dei due non accettasse?|¿Y si uno de los dos no aceptara?
> Di que, en ese caso, lo perdería todo, incluido el gato.|In tal caso perderebbe tutto, gatto compreso.|In quel caso perderebbe tutto, gatto compreso. / In tal caso perderebbe tutto, compreso il gatto.
< Ha mai pensato di fare il mio mestiere?|¿Ha pensado alguna vez en dedicarse a mi oficio?
> Di que te faltaría la paciencia, no las opiniones.|Mi mancherebbe la pazienza, non le opinioni.|Mi mancherebbe la pazienza, non certo le opinioni.
# mascherata|6|arlecchino|Arlecchino|Un duelo de ironías|Arlecchino no dice nada en serio. Síguele el juego, de tú.
< Ti vedo pensieroso. Hai perso qualcosa? La testa, magari?|Te veo pensativo. ¿Has perdido algo? ¿La cabeza, quizá?
> Di que, si acaso, la has prestado, y que no te la han devuelto.|Semmai l’ho prestata, e non me l’hanno più restituita.|Semmai l’ho prestata, e non me l’hanno più ridata. / Semmai l’ho prestata e non me l’hanno restituita.
< Mai prestare ciò che serve poco: poi se ne sente la mancanza.|Nunca prestes lo que sirve de poco: luego se echa de menos.
> Di que habló el sabio que empeñó su sombra.|Ha parlato il saggio che ha impegnato la propria ombra.|Ha parlato il saggio che ha impegnato la sua ombra. / Senti chi parla: il saggio che ha impegnato la propria ombra.
< L’ombra pesa, e d’estate fa concorrenza agli alberi. Hai fame?|La sombra pesa, y en verano hace la competencia a los árboles. ¿Tienes hambre?
> Di que no es que te mueras de hambre, pero que no dirías que no.|Non è che muoia di fame, ma non direi di no.|Non è che io muoia di fame, ma non direi di no. / Non è che stia morendo di fame, ma non direi di no.
< Allora offri tu. Io porto l’appetito.|Entonces invitas tú. Yo pongo el apetito.
> Di que faltaría más: cada uno contribuye con lo que tiene.|Ci mancherebbe: ognuno contribuisce con quello che ha.|Ci mancherebbe! Ognuno contribuisce con quello che ha. / Ci mancherebbe: ciascuno contribuisce con ciò che ha.
< Mi piaci. Peccato che domani non mi ricorderò di te.|Me caes bien. Lástima que mañana no me acordaré de ti.
> Di que mejor así: te ahorrarás presentarte dos veces igual.|Meglio così: avrò il piacere di conoscerti due volte.|Tanto meglio: avrò il piacere di conoscerti due volte. / Meglio così, avrò il piacere di conoscerti due volte.
# memoria|6|nane|Nane|Recuerdos de un pescador|Nane habla poco y con rodeos. Tira del hilo con delicadeza; de usted.
< Un tempo qui si pescava a occhi chiusi. Adesso si pesca a mani vuote.|Antes aquí se pescaba con los ojos cerrados. Ahora se pesca con las manos vacías.
> Pregunta desde cuándo empezó a cambiar.|Quand’è che ha cominciato a cambiare?|Da quando ha cominciato a cambiare? / Quando è cominciato a cambiare tutto?
< Mah. Le cose non cominciano: uno se ne accorge dopo.|Bah. Las cosas no empiezan: uno se da cuenta después.
> Di que es verdad, y pregunta qué lo hizo darse cuenta a él.|È vero. E Lei, che cosa gliel’ha fatto capire?|È vero. E che cosa gliel’ha fatto capire? / È vero. A Lei che cosa gliel’ha fatto capire?
< Il silenzio. Una mattina non c’erano più i gabbiani dietro la barca.|El silencio. Una mañana ya no había gaviotas detrás de la barca.
> Di que debió de ser una mañana larga.|Dev’essere stata una mattina lunga.|Deve essere stata una mattina lunga. / Sarà stata una mattina lunga.
< Lunga, sì. Mia moglie mi chiese com’era andata e le dissi: «Bene».|Larga, sí. Mi mujer me preguntó qué tal había ido y le dije: «Bien».
> Pregunta si nunca se lo contó.|E non gliel’ha mai raccontato?|Non gliel’ha mai raccontato? / E non gliene ha mai parlato?
< Lo sapeva. Quella sera mise un piatto in meno di parole in tavola.|Lo sabía. Aquella noche sirvió en la mesa un plato menos de palabras.
> Dale las gracias por habértelo contado a ti.|La ringrazio di averlo raccontato a me.|La ringrazio per averlo raccontato a me. / Grazie di averlo raccontato a me.
# elogio|6|caterina|Caterina|Rebatir a una experta|Caterina sostiene que los modelos ya lo predicen todo. Plantéale dudas con precisión; de usted.
< Con i nuovi modelli la marea non ha più segreti.|Con los nuevos modelos la marea ya no tiene secretos.
> Di que no querrías ser aguafiestas, pero que el martes pasado se equivocaron.|Non vorrei fare il guastafeste, ma martedì scorso hanno sbagliato.|Non vorrei fare la guastafeste, ma martedì scorso hanno sbagliato. / Non vorrei fare il guastafeste, ma martedì scorso si sono sbagliati.
< Di soli otto centimetri! È un margine accettabile.|¡Solo ocho centímetros! Es un margen aceptable.
> Di que aceptable para quien vive en un segundo piso.|Accettabile per chi abita al secondo piano.|Accettabile, per chi abita al secondo piano. / Accettabile per chi vive al secondo piano.
< Touché. Ma l’errore zero non esiste.|Touché. Pero el error cero no existe.
> Di que nadie lo pretende: bastaría con que se comunicara la incertidumbre.|Nessuno lo pretende: basterebbe che si comunicasse l’incertezza.|Nessuno lo pretende: basterebbe comunicare l’incertezza. / Nessuno lo pretende, basterebbe che si comunicasse l’incertezza.
< La gente vuole un numero, non una forchetta di valori.|La gente quiere un número, no una horquilla de valores.
> Di que quizá, pero que tratarla como a un niño no ayuda.|Può darsi, ma trattarla come un bambino non aiuta.|Può darsi, però trattarla come un bambino non aiuta. / Sarà, ma trattarla come un bambino non aiuta.
< Lei dovrebbe venire alla prossima riunione. Anzi, no: mi rovinerebbe la presentazione.|Usted debería venir a la próxima reunión. Mejor dicho, no: me estropearía la presentación.
> Di que razón de más para invitarte.|Ragione di più per invitarmi.|Una ragione di più per invitarmi. / Motivo di più per invitarmi.
# congedo|6|silvia|Silvia|Una despedida|Silvia se va de Venecia para siempre. Encuentra las palabras; de tú.
< Ho chiuso l’ultima scatola. Non dire niente di profondo, per favore.|He cerrado la última caja. No digas nada profundo, por favor.
> Di que lejos de ti: solo ibas a preguntar quién se queda la cafetera.|Lungi da me: volevo solo sapere chi si tiene la caffettiera.|Lungi da me, volevo solo sapere chi si tiene la caffettiera. / Lungi da me: volevo solo sapere chi si tiene la moka.
< Tu. Ma non cambiare la guarnizione: il caffè buono viene da lì.|Tú. Pero no le cambies la goma: el café bueno sale de ahí.
> Di que no te atreverías jamás.|Non oserei mai.|Non mi permetterei mai. / Non mi azzarderei mai.
< Sai, pensavo che andarsene fosse più difficile.|¿Sabes? Pensaba que irse era más difícil.
> Di que lo difícil vendrá después, cuando nadie pronuncie bien tu calle.|Il difficile verrà dopo, quando nessuno saprà pronunciare la tua via.|Il difficile viene dopo, quando nessuno saprà pronunciare la tua via. / Il difficile verrà dopo, quando nessuno saprà pronunciare il nome della tua via.
< Ecco, lo sapevo. Avevi promesso.|Lo sabía. Lo habías prometido.
> Di que no has podido evitarlo: es más fuerte que tú.|Non ho potuto farne a meno: è più forte di me.|Non ho potuto farne a meno, è più forte di me. / Non ho saputo resistere: è più forte di me.
< Verrai a trovarmi?|¿Vendrás a verme?
> Di que ni hace falta decirlo, y que llevarás la cafetera.|Non c’è nemmeno bisogno di dirlo: porterò la caffettiera.|Non c’è neanche bisogno di dirlo: porterò la caffettiera. / Non c’è nemmeno bisogno di dirlo, e porterò la caffettiera.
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
svolta|5|El día que cambiaste de idea|Qué defendías antes; Qué o quién te hizo dudar; Qué piensas ahora y qué te queda de antes|ero convinto che, a poco a poco, dover ammettere, resta il fatto che|Per anni ero convinto che chi lasciava il paese tradisse qualcosa. Poi mia sorella si è trasferita a Torino e, a poco a poco, le sue telefonate mi hanno smontato ogni argomento. Ho dovuto ammettere che partire può essere un modo di restare fedeli a sé stessi. Resta il fatto che la domenica, a tavola, la sua sedia vuota la guardiamo tutti.
tradizione|5|Una tradición que defenderías (o abolirías)|En qué consiste; Qué dicen los que piensan lo contrario; Por qué te posicionas así|consiste nel, c’è chi sostiene, per quanto, in fin dei conti|Nel mio quartiere ogni settembre si mangia tutti insieme in mezzo alla strada. La festa consiste nel portare un piatto e nel sedersi accanto a chi non si conosce. C’è chi sostiene che blocchi il traffico e faccia rumore. Per quanto sia vero, in fin dei conti è l’unica sera dell’anno in cui so come si chiamano i miei vicini.
progetto_fallito|5|Un proyecto que fracasó|Cuál era la idea y quién estaba; En qué momento se torció; Qué harías de otra manera|sulla carta, è venuto meno, col senno di poi, avremmo dovuto|Con due amici volevo aprire un cinema all’aperto. Sulla carta tutto tornava: lo spazio, il proiettore, perfino le sedie. Poi è piovuto per tre sabati di fila ed è venuto meno l’entusiasmo, prima ancora dei soldi. Col senno di poi, avremmo dovuto cominciare con una sola serata. Ci è rimasto il proiettore, e una certa diffidenza verso le nuvole.
tecnologia|5|¿Nos hace más libres la tecnología?|Plantea la pregunta con un ejemplo; Un argumento de cada lado; Tu respuesta, con matices|quanto più, da un lato, d’altro canto, a mio avviso|Il navigatore mi porta ovunque, eppure non so più tornare a casa senza. È il paradosso di molti strumenti: quanto più ci aiutano, tanto meno ci esercitiamo. Da un lato ci liberano da compiti noiosi; d’altro canto decidono per noi la strada, e non solo in automobile. A mio avviso la libertà non sta nell’apparecchio, ma nel saperlo spegnere.
maestro|5|Alguien que te enseñó algo sin querer|Quién era y dónde lo veías; La escena concreta; Qué aprendiste y cuándo lo entendiste|senza volerlo, come se, solo anni dopo, mi sono reso conto|Il portiere del mio palazzo salutava tutti, anche chi non rispondeva. Una mattina un signore lo insultò per un pacco smarrito, e lui gli tenne aperta la porta come se niente fosse. A me sembrò debolezza. Solo anni dopo mi sono reso conto che, senza volerlo, mi aveva mostrato che cosa vuol dire non lasciarsi cambiare dagli altri.
citta_ideale|5|La ciudad que construirías|Qué conservarías de la tuya; Qué regla insólita pondrías; A quién le molestaría|fossi io a decidere, farei sì che, a costo di, qualora|Fossi io a decidere, terrei i mercati e le panchine, e toglierei metà dei semafori. Farei sì che ogni scuola avesse un orto e ogni via un posto dove sedersi senza comprare niente, a costo di scontentare i bar. Qualora qualcuno protestasse, lo inviterei a sedersi: di solito la rabbia, da seduti, dura meno.
bugia|6|Elogio de una mentira|Qué mentira fue y a quién; Por qué la verdad habría sido peor; Qué hiciste con ella después|a fin di bene, che fosse falso, tanto valeva, sicché|Mia nonna chiedeva ogni giorno del suo cane, morto da un pezzo. «Sta dormendo», le dicevo, a fin di bene. Che fosse falso, lo sapevamo in due; ma la verità l’avrebbe uccisa daccapo ogni mattina, sicché tanto valeva lasciarlo dormire. Da allora diffido di chi si vanta di essere sempre sincero: di solito gli manca la memoria, o la nonna.
oggetto|6|Biografía de un objeto|De dónde salió; Por qué manos pasó; Dónde está ahora y qué sabe de vosotros|si dà il caso che, di mano in mano, a suo modo, chissà|Si dà il caso che in casa mia ci sia un cucchiaio con un’iniziale che non è di nessuno. Arrivò con un trasloco, una guerra fa, e da allora è passato di mano in mano senza che nessuno osasse reclamarlo. Ha servito minestre, sciroppi e cemento. A suo modo, conosce la famiglia meglio di noi. Chissà chi, da qualche parte, mangia da ottant’anni con un cucchiaio in meno.
equilibrio|6|Defiende lo indefendible|Elige una mala costumbre y preséntala; Rebate la objeción evidente; Termina concediendo algo|lungi da me, checché se ne dica, se non altro, sia pure|Arrivo in ritardo, e lungi da me il chiedere scusa. Checché se ne dica, il ritardatario è un benefattore: regala agli altri dieci minuti di vita non programmata. Se non altro, offre un argomento di conversazione a chi non ne avrebbe. Concedo, sia pure a malincuore, che il chirurgo e il capotreno dovrebbero astenersi.
silenzio|6|Un silencio que lo dijo todo|Quién estaba y qué se esperaba oír; Cómo fue el silencio; Qué cambió desde entonces|fu allora che, non una parola, come a dire, da quel giorno|Mio padre lesse la lettera in piedi, accanto alla finestra. Tutti aspettavamo una sfuriata. Invece, non una parola: piegò il foglio in quattro, poi in otto, come a dire che la cosa doveva diventare sempre più piccola. Fu allora che capii quanto gli costava. Da quel giorno, quando tace, gli preparo un caffè e non faccio domande.
lingua_mia|6|La lengua en la que eres otro|Cómo eres en tu lengua y cómo en italiano; Una palabra que no tiene traducción; Qué ganas y qué pierdes|quanto a me, non c’è verso di, ci si accorge, in cambio|In spagnolo interrompo; in italiano, per forza di cose, ascolto. Ci si accorge così che il carattere è in parte una questione di grammatica. Non c’è verso di tradurre «magari», che spera e dubita nello stesso fiato. Quanto a me, nella nuova lingua ho perso la battuta pronta; in cambio ho guadagnato il tempo di pensare se valeva la pena farla.
ultimo_giorno|6|Último día de un lugar|Un local que cierra, sin decir aún por qué; Los que pasan a despedirse; El gesto final|e tutti a, per l’ultima volta, non senza, detto fatto|La merceria avrebbe chiuso alle sette. Entrarono in molti a comprare bottoni di cui non avevano bisogno, non senza un certo imbarazzo. Un bambino chiese perché piangesse la signora della cassa, e tutti a cercare qualcosa negli scaffali. «Chi spegne la luce?», disse lei. Detto fatto, la spense il bambino, in punta di piedi, per l’ultima volta. Fuori, i lampioni si accesero come se avessero aspettato quel segnale.
`.trim().split('\n').map(l => { const [id, lvl, title, pts, exp, ej] = l.split('|'); return { id, lvl: +lvl, title, pts: pts.split('; '), exp: exp.split(', '), ej }; });
