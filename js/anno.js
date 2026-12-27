'use strict';
// ============================================================
//  «UN ANNO IN ITALIA»: doce capítulos seguidos, un mes cada uno. B1 de septiembre a febrero; B2 de marzo a agosto
//  # id|nivel|mes|título|en una línea
//  V palabras que se aprenden antes, tal como están en el vocabulario, separadas por « ; »
//  T quién|italiano|traducción         párrafo de la lectura (los T seguidos forman una página)
//  ? pregunta|buena|mala|mala|mala|porqué
//  < quién|italiano|traducción          te hablan          > qué tienes que decir|modelo|otras válidas (« / »)
//  ! frase con ___|buena|mala|mala|mala|porqué
//  C clave|pregunta en español|opción a|opción b     decisión: cambia los párrafos marcados T[clave=a] o T[clave=b] y las líneas <[clave=a]
//  R título|punto; punto; punto|expresiones, con comas|ejemplo
// ============================================================
const ANNO = [];
`
# set|3|settembre|Le chiavi|Llegas a Florencia con una maleta y una habitación por ver.
V lo scatolone ; il pianerottolo ; il campanello ; il rumore
T Diario|Quando il treno è entrato in stazione, pioveva forte. Avevo due valigie, un indirizzo scritto su un foglio e nessun ombrello.|Cuando el tren entró en la estación llovía fuerte. Llevaba dos maletas, una dirección escrita en un papel y ningún paraguas.
T Diario|La casa era in una strada stretta di Oltrarno, al terzo piano, senza ascensore. Il campanello non funzionava, quindi ho cominciato a bussare. Nessuno rispondeva.|La casa estaba en una calle estrecha de Oltrarno, en el tercer piso, sin ascensor. El timbre no funcionaba, así que empecé a llamar con la mano. Nadie contestaba.
T Diario|Mentre aspettavo sul pianerottolo, si è aperta la porta di fronte. È uscita una signora di circa ottant’anni con un gatto grigio in braccio.|Mientras esperaba en el rellano, se abrió la puerta de enfrente. Salió una señora de unos ochenta años con un gato gris en brazos.
T La signora Pia|Cerchi Agnese? Dorme: fa l’infermiera e stanotte ha lavorato. Entra da me, che ti faccio un tè.|¿Buscas a Agnese? Está durmiendo: es enfermera y esta noche ha trabajado. Entra en mi casa, que te hago un té.
T Diario|Così, prima ancora di vedere la mia camera, conoscevo già tutta la vita del palazzo: chi litigava, chi non pagava, chi suonava il violino a mezzanotte. Il gatto si chiamava Garibaldi e mi guardava con sospetto.|Así, antes incluso de ver mi habitación, ya conocía toda la vida del edificio: quién discutía, quién no pagaba, quién tocaba el violín a medianoche. El gato se llamaba Garibaldi y me miraba con recelo.
T Diario|Verso le cinque Agnese ha aperto la porta, con i capelli in disordine e una tazza in mano. Ha guardato me, le valigie e l’acqua sul pavimento. Poi si è messa a ridere.|Hacia las cinco, Agnese abrió la puerta, despeinada y con una taza en la mano. Me miró a mí, las maletas y el agua del suelo. Después se echó a reír.
? Perché Agnese non apriva la porta?|Dormiva dopo una notte di lavoro|Non era in casa|Non voleva coinquilini|Stava parlando con la vicina|«Dorme: fa l’infermiera e stanotte ha lavorato».
? Come ha conosciuto la signora Pia?|Aspettando sul pianerottolo|Alla stazione|Suonando il violino|Al bar sotto casa|«Mentre aspettavo sul pianerottolo, si è aperta la porta di fronte».
? Che cosa sapeva prima di vedere la camera?|I pettegolezzi del palazzo|Il prezzo dell’affitto|Il nome del proprietario|La strada per il centro|«Conoscevo già tutta la vita del palazzo».
< Agnese|Scusami tanto! Aspetti da molto?|¡Perdóname! ¿Llevas mucho esperando?
> Di que no importa, que has conocido a la vecina.|Non importa, ho conosciuto la vicina.|Non fa niente, ho conosciuto la vicina. / Non c’è problema, ho conosciuto la vicina.
< Agnese|Ah, la Pia! Allora sai già tutto. Ti faccio vedere la casa?|¡Ah, la Pia! Entonces ya lo sabes todo. ¿Te enseño la casa?
> Di que sí y pregunta cuántas personas viven aquí.|Sì, grazie. Quante persone vivono qui?|Sì, quante persone vivono qui? / Sì, grazie. Quante persone abitano qui?
< Agnese|Solo noi due. E Garibaldi, che entra dalla finestra quando vuole.|Solo nosotros dos. Y Garibaldi, que entra por la ventana cuando quiere.
> Pregunta si hay ruido por la noche.|C’è rumore di notte?|Di notte c’è rumore? / C’è rumore la notte?
< Agnese|Dipende dalla camera. Ce ne sono due libere: scegli tu.|Depende de la habitación. Hay dos libres: elige tú.
! Mentre ___ sul pianerottolo, è uscita la vicina.|aspettavo|ho aspettato|aspetterò|aspetti|La acción de fondo va en imperfetto; lo que interrumpe, en passato prossimo.
! Quando il treno è arrivato, ___ forte.|pioveva|è piovuto|piove|pioverà|Escenario: imperfetto.
! Agnese ha guardato le valigie e ___ a ridere.|si è messa|si metteva|si mette|si metterà|Acción que ocurre de golpe: passato prossimo.
C camera|¿Qué habitación eliges?|La pequeña, silenciosa y con vistas al jardín|La grande, con balcón a una calle ruidosa
T[camera=a] Diario|Ho scelto la camera piccola. Ci stavano appena un letto e un tavolo, ma dalla finestra si vedeva un albero di fichi. La prima notte ho dormito dieci ore.|Elegí la habitación pequeña. Apenas cabían una cama y una mesa, pero por la ventana se veía una higuera. La primera noche dormí diez horas.
T[camera=b] Diario|Ho scelto la camera grande. Il balcone era bellissimo, ma sotto c’era un bar che chiudeva alle due. La prima notte ho imparato molte parole nuove, quasi tutte brutte.|Elegí la habitación grande. El balcón era precioso, pero debajo había un bar que cerraba a las dos. La primera noche aprendí muchas palabras nuevas, casi todas feas.
R Tu primer día en un sitio nuevo|Cómo era el lugar; Qué pasó al llegar; A quién conociste|mentre, quando, all’improvviso, alla fine|Quando sono arrivato in città era quasi notte e faceva freddo. Mentre cercavo la strada, all’improvviso il telefono si è spento. Un signore che portava a spasso il cane mi ha accompagnato fino alla porta. Alla fine abbiamo parlato per mezz’ora e il giorno dopo mi ha invitato a prendere un caffè.
# ott|3|ottobre|Il primo giorno|La librería de Renzo busca a alguien y tú buscas trabajo.
V la libreria ; lo scaffale ; il cliente ; esaurito
T Diario|In vetrina c’era un cartello scritto a mano: «Cercasi aiuto. Pazienza richiesta». La libreria si chiamava La Lanterna e dentro non c’era nessuno, a parte un uomo sulla settantina in cima a una scala.|En el escaparate había un cartel escrito a mano: «Se busca ayuda. Se exige paciencia». La librería se llamaba La Lanterna y dentro no había nadie, aparte de un hombre de unos setenta años subido a una escalera.
T Renzo|Se cerca i gialli, sono in fondo. Se cerca lavoro, mi passi quel libro rosso.|Si busca novela negra, está al fondo. Si busca trabajo, páseme ese libro rojo.
T Diario|Gliel’ho passato. Lui l’ha guardato, l’ha messo al posto sbagliato e mi ha detto che potevo cominciare subito. Il colloquio più breve della mia vita.|Se lo pasé. Él lo miró, lo puso en el sitio equivocado y me dijo que podía empezar enseguida. La entrevista más corta de mi vida.
T Diario|Nel pomeriggio ho conosciuto Idris, che lavora lì da tre anni e sa tutto. Mi ha spiegato che Renzo non usa il computer: scrive gli ordini su un quaderno e poi perde il quaderno.|Por la tarde conocí a Idris, que trabaja allí desde hace tres años y lo sabe todo. Me explicó que Renzo no usa el ordenador: apunta los pedidos en un cuaderno y luego pierde el cuaderno.
T Idris|Il segreto è semplice: quando un cliente chiede qualcosa, tu rispondi «ci penso io» e poi vieni da me.|El secreto es sencillo: cuando un cliente pide algo, tú contestas «yo me encargo» y luego vienes a buscarme.
T Diario|Alle sei è entrata una signora che cercava un romanzo. Non ricordava né il titolo né l’autore: sapeva solo che la copertina era blu. Ne abbiamo trovati quarantadue.|A las seis entró una señora que buscaba una novela. No recordaba ni el título ni el autor: solo sabía que la cubierta era azul. Encontramos cuarenta y dos.
? Com’è stato il colloquio di lavoro?|Brevissimo|Difficile|Lungo e noioso|Per telefono|«Il colloquio più breve della mia vita».
? Che problema ha Renzo con gli ordini?|Li scrive e poi perde il quaderno|Li fa sempre due volte|Non li legge nessuno|Il computer è rotto|«Scrive gli ordini su un quaderno e poi perde il quaderno».
? Che cosa sapeva la signora del romanzo?|Solo il colore della copertina|Il titolo|Il nome dell’autore|Il numero delle pagine|«Sapeva solo che la copertina era blu».
< Un cliente|Buonasera, avete l’ultimo libro della Moretti?|Buenas tardes, ¿tienen el último libro de Moretti?
> Di que está agotado, pero que puedes pedirlo.|È esaurito, ma posso ordinarlo.|È esaurito, ma lo posso ordinare. / È esaurito, però posso ordinarlo.
< Un cliente|Ah, peccato. E quanto ci vuole?|Ah, qué pena. ¿Y cuánto tarda?
> Di que hacen falta tres o cuatro días.|Ci vogliono tre o quattro giorni.|Tre o quattro giorni.
< Un cliente|Va bene. Allora intanto mi consiglia qualcosa?|De acuerdo. Mientras tanto, ¿me recomienda algo?
> Pregunta qué tipo de libros le gustan (de usted).|Che tipo di libri le piacciono?|Che genere di libri le piace? / Quali libri le piacciono?
< Un cliente|Mah, qualcosa che faccia ridere. Fuori piove da una settimana.|Pues algo que haga reír. Fuera lleva lloviendo una semana.
> Di que este es muy divertido y que lo leíste el año pasado.|Questo è molto divertente, l’ho letto l’anno scorso.|Questo è divertentissimo, l’ho letto l’anno scorso.
! Il libro rosso? ___ passato a Renzo.|Gliel’ho|Gli ho|Le ho|L’ho gli|Gli + lo se unen: glielo → gliel’ho.
! Di romanzi con la copertina blu ne abbiamo ___ quarantadue.|trovati|trovato|trovata|trovare|Con «ne», el participio concuerda con lo contado.
! Le chiavi della libreria? Le ha ___ Idris.|prese|preso|presa|presi|Con «le» delante, el participio va en femenino plural.
T Diario|Quando abbiamo chiuso, Renzo ha contato i soldi della cassa: ventisette euro. Ha detto che era una buona giornata. Idris mi ha guardato e non ha detto niente.|Cuando cerramos, Renzo contó el dinero de la caja: veintisiete euros. Dijo que era un buen día. Idris me miró y no dijo nada.
R Un trabajo que has tenido o que te gustaría tener|Qué se hace en ese trabajo; Lo mejor y lo peor; Una anécdota o un miedo|di solito, il bello è che, invece, una volta|Per due anni ho lavorato in un bar vicino alla stazione. Di solito cominciavo alle sei del mattino. Il bello è che conoscevo tutti; il sabato, invece, era un inferno. Una volta ho servito un cappuccino salato a un signore gentilissimo, che l’ha bevuto senza dire niente.
# nov|3|novembre|La febbre|El primer catarro serio lejos de casa y una lavadora que pierde agua.
V la lavatrice ; il rubinetto ; prestare ; bussare
T Diario|Tutto è cominciato con uno starnuto. Il giorno dopo avevo trentotto e mezzo di febbre, la gola in fiamme e nessuna voglia di parlare, in nessuna lingua.|Todo empezó con un estornudo. Al día siguiente tenía treinta y ocho y medio de fiebre, la garganta ardiendo y ninguna gana de hablar, en ningún idioma.
T Agnese|Non alzarti! Bevi molto, copriti e prendi questa ogni otto ore. E non guardare i sintomi su internet, ti prego.|¡No te levantes! Bebe mucho, tápate y tómate esto cada ocho horas. Y no mires los síntomas en internet, te lo ruego.
T Diario|Poi è andata al lavoro. Verso mezzogiorno ho sentito uno strano rumore in cucina, come se qualcuno camminasse nell’acqua. Era Garibaldi, che camminava nell’acqua.|Después se fue a trabajar. Hacia mediodía oí un ruido raro en la cocina, como si alguien anduviera por el agua. Era Garibaldi, que andaba por el agua.
T Diario|La lavatrice perdeva da tutte le parti. Con la febbre, in pigiama e con una scarpa sola, ho cercato di chiudere il rubinetto, ma girava a vuoto. Allora ho bussato alla porta della signora Pia.|La lavadora perdía por todas partes. Con fiebre, en pijama y con un solo zapato, intenté cerrar el grifo, pero giraba sin agarrar. Entonces llamé a la puerta de la señora Pia.
T La signora Pia|Torna subito a letto! Ci penso io. Mio marito era idraulico: in quarant’anni qualcosa l’ho imparato.|¡Vuelve ahora mismo a la cama! Yo me encargo. Mi marido era fontanero: en cuarenta años algo he aprendido.
T Diario|In dieci minuti ha chiuso l’acqua, ha asciugato il pavimento e ha messo sul fuoco una pentola di brodo. Quella sera ho capito che «sentirsi a casa» non dipende dalla casa.|En diez minutos cerró el agua, secó el suelo y puso al fuego una olla de caldo. Aquella noche entendí que «sentirse en casa» no depende de la casa.
? Che cosa consiglia Agnese?|Di riposare e bere molto|Di andare in ospedale|Di cercare i sintomi su internet|Di uscire a prendere aria|«Bevi molto, copriti». En imperativo: consejos.
? Da dove veniva il rumore?|Dal gatto nell’acqua|Da un ladro|Dal violino del vicino|Dalla pentola|«Era Garibaldi, che camminava nell’acqua».
? Perché Pia sa riparare i tubi?|Ha imparato dal marito|Lavora come idraulica|Ha chiamato un tecnico|L’ha letto in un libro|«Mio marito era idraulico».
< La signora Pia|Ho trovato il numero di un tecnico. Lo chiami tu, che io non ci sento bene?|He encontrado el número de un técnico. ¿Lo llamas tú, que yo no oigo bien?
> Di que claro y pídele que te preste el teléfono.|Certo, mi presti il telefono?|Certo, mi può prestare il telefono? / Certo, mi presta il telefono?
< Il tecnico|Pronto, mi dica.|Dígame.
> Di que la lavadora pierde agua desde esta mañana.|La lavatrice perde acqua da stamattina.|La mia lavatrice perde acqua da stamattina. / Da stamattina la lavatrice perde acqua.
< Il tecnico|Posso passare giovedì. Va bene?|Puedo pasar el jueves. ¿Le va bien?
> Pregunta si no podría venir antes.|Non potrebbe venire prima?|Non può venire prima? / Potrebbe venire prima?
< Il tecnico|Allora domani mattina alle otto, ma presto davvero, eh.|Entonces mañana a las ocho, pero pronto de verdad, ¿eh?
> Di que de acuerdo y que le esperas mañana.|D’accordo, la aspetto domani.|Va bene, la aspetto domani. / D’accordo, a domani.
! Hai la febbre: non ___!|alzarti|alzati|ti alzi|alzarsi|Imperativo negativo con tú: non + infinito.
! Signora, mi ___ il numero, per favore.|dia|dà|dai|dare|Imperativo de usted: dia.
! Mi ___ due asciugamani, subito!|servono|serve|servo|serviamo|El verbo concuerda con lo que hace falta.
R Un día en que alguien te ayudó|Qué te pasaba; Quién te ayudó y cómo; Qué pensaste después|per fortuna, all’inizio, ci ha pensato, da quel giorno|L’anno scorso ho perso il portafoglio in un paese dove non conoscevo nessuno. All’inizio ero disperato. Per fortuna la signora del bar mi ha prestato venti euro senza chiedermi niente; al resto ci ha pensato suo figlio, che mi ha portato in stazione. Da quel giorno le scrivo ogni Natale.
# dic|3|dicembre|Il pranzo di Natale|Os invitan a comer y no sabes dónde te metes.
V la vigilia ; il parente ; il brindisi ; gli avanzi
T Diario|Quando Agnese mi ha invitato a pranzo dai suoi, mi ha detto: «Saremo in pochi». Eravamo ventitré.|Cuando Agnese me invitó a comer con su familia, me dijo: «Seremos pocos». Éramos veintitrés.
T Diario|La nonna mi ha messo a sedere accanto a sé, che è un onore e anche un pericolo. Ogni volta che finivo il piatto, lei lo riempiva. Dopo la terza porzione di lasagne ho imparato una frase fondamentale: «Basta così, grazie, era buonissimo».|La abuela me sentó a su lado, que es un honor y también un peligro. Cada vez que terminaba el plato, ella lo llenaba. Después de la tercera ración de lasaña aprendí una frase fundamental: «Ya está, gracias, estaba buenísimo».
T La nonna|Come, basta? Ma se non hai mangiato niente!|¿Cómo que ya está? ¡Pero si no has comido nada!
T Diario|Poi sono arrivati l’arrosto, le verdure, i formaggi, la frutta e due panettoni, perché in famiglia c’è chi vuole i canditi e chi no, e su questo non si discute: si litiga.|Después llegaron el asado, las verduras, los quesos, la fruta y dos panettones, porque en la familia hay quien quiere fruta confitada y quien no, y eso no se discute: se pelea.
T Diario|Verso le cinque lo zio Franco ha tirato fuori la tombola. A ogni numero gridava una battuta che capivano tutti tranne me. Quando ho gridato «Tombola!», avevo sbagliato riga, ma mi hanno fatto vincere lo stesso.|Hacia las cinco el tío Franco sacó la tómbola. Con cada número gritaba una broma que entendían todos menos yo. Cuando grité «¡Tómbola!», me había equivocado de línea, pero me dejaron ganar igual.
T Diario|Prima di andare via, la nonna mi ha dato una borsa con gli avanzi. Bastavano per una settimana.|Antes de irnos, la abuela me dio una bolsa con las sobras. Daban para una semana.
? Quante persone c’erano a pranzo?|Molte più del previsto|Solo la famiglia stretta|Poche, come aveva detto Agnese|Nessuno|«Saremo in pochi»… y eran veintitrés.
? Perché ci sono due panettoni?|Non tutti vogliono i canditi|Uno è per la vicina|Uno è vecchio|La nonna ne ha comprato uno di troppo|«C’è chi vuole i canditi e chi no».
? Che cosa è successo con la tombola?|Ha vinto anche se aveva sbagliato riga|Ha perso tutti i soldi|Non ha voluto giocare|Lo zio si è arrabbiato|«Avevo sbagliato riga, ma mi hanno fatto vincere lo stesso».
< La nonna|Ancora un pezzettino di dolce?|¿Otro trocito de dulce?
> Rechaza con educación: di que estaba buenísimo, pero que no puedes más.|Era buonissimo, ma non ce la faccio più.|Grazie, era buonissimo, ma non ce la faccio più. / Era buonissimo, però non ce la faccio più.
< Lo zio Franco|E dalle tue parti, che si fa a Natale?|Y en tu tierra, ¿qué se hace en Navidad?
> Di que se cena en Nochebuena con toda la familia.|Si cena la vigilia con tutta la famiglia.|Ceniamo la vigilia con tutta la famiglia. / La vigilia si cena con tutta la famiglia.
< Lo zio Franco|Allora siamo parenti! E i regali?|¡Entonces somos parientes! ¿Y los regalos?
> Di que los niños los abren el seis de enero.|I bambini li aprono il sei gennaio.|I bambini li scartano il sei gennaio.
< Agnese|Facciamo un brindisi! Tocca a te.|¡Hagamos un brindis! Te toca.
> Brinda: da las gracias a todos por haberte invitado.|Grazie a tutti per avermi invitato!|Grazie a tutti per l’invito! / Grazie a tutti di avermi invitato! / Grazie a tutti per avermi invitata!
! La nonna ha continuato ___ riempire il piatto.|a|di|per|da|Continuare a; finire di.
! Stavamo ___ andare via quando ha portato il caffè.|per|a|di|da|Stare per + infinito: estar a punto de.
! Mi ___ aiutarvi in cucina. Posso?|piacerebbe|piacessi|piacere|piaccio|Condizionale para ofrecerse con educación.
C regalo|Renzo ha cerrado la librería por fiestas y le llevas un regalo. ¿Cuál?|Un cuaderno grueso, para que no pierda los pedidos|Su vieja radio, que has mandado arreglar
T[regalo=a] Diario|A Renzo ho portato un quaderno grande, con la copertina di pelle. L’ha aperto, ha scritto la data e l’ha chiuso a chiave nel cassetto. «Così non lo perdo», ha detto. Una settimana dopo aveva perso la chiave.|A Renzo le llevé un cuaderno grande, con la cubierta de piel. Lo abrió, escribió la fecha y lo guardó bajo llave en el cajón. «Así no lo pierdo», dijo. Una semana después había perdido la llave.
T[regalo=b] Diario|A Renzo ho portato la sua vecchia radio, che era muta da dieci anni. Quando si è accesa, trasmettevano una canzone del 1968. Lui si è girato verso gli scaffali e ha fatto finta di cercare un libro per cinque minuti.|A Renzo le llevé su vieja radio, que llevaba diez años muda. Cuando se encendió, ponían una canción de 1968. Él se volvió hacia los estantes y fingió buscar un libro durante cinco minutos.
R Una fiesta de tu tierra|Cuándo es y quién va; Qué se come y qué se hace; Un recuerdo tuyo|da noi, di solito, ogni anno, mi ricordo che|Da noi la festa più importante è a giugno. Di solito si accende un fuoco in piazza e si cena tutti insieme per strada. Ogni anno mia zia prepara un dolce diverso e ogni anno dice che è venuto male. Mi ricordo che da piccolo mi addormentavo sulle sedie mentre gli altri ballavano.
# gen|3|gennaio|La bolletta|Una factura enorme, dos versiones y una puerta cerrada de golpe.
V sistemare ; buttare ; stendere ; le pulizie
T Diario|La bolletta del riscaldamento era di trecentodieci euro. Agnese l’ha lasciata sul tavolo, in piedi contro la zuccheriera, come una fotografia di famiglia.|La factura de la calefacción era de trescientos diez euros. Agnese la dejó en la mesa, de pie contra el azucarero, como una foto de familia.
T[camera=a] Agnese|Non dico che sia colpa tua, ma la tua camera è piccola e sembra un forno. Penso che il termosifone resti acceso tutto il giorno.|No digo que sea culpa tuya, pero tu habitación es pequeña y parece un horno. Creo que el radiador se queda encendido todo el día.
T[camera=b] Agnese|Non dico che sia colpa tua, ma la tua camera è enorme e il balcone non chiude bene. Penso che scaldiamo mezza Firenze.|No digo que sea culpa tuya, pero tu habitación es enorme y el balcón no cierra bien. Creo que calentamos media Florencia.
T Diario|Ho risposto male. Ho detto che qualcuno lascia sempre i piatti nel lavandino e che le pulizie le faccio sempre io. Non era vero, almeno non del tutto.|Contesté mal. Dije que alguien deja siempre los platos en el fregadero y que la limpieza la hago siempre yo. No era verdad, al menos no del todo.
T Diario|Lei ha preso la giacca ed è uscita. Per due giorni ci siamo parlati con i bigliettini sul frigorifero. «È finito il latte.» «Lo so.» «Tocca a te.» «Lo so.»|Ella cogió la chaqueta y salió. Durante dos días nos hablamos con notitas en la nevera. «Se ha acabado la leche.» «Ya lo sé.» «Te toca a ti.» «Ya lo sé.»
T La signora Pia|È meglio che facciate pace prima di domenica, perché ho comprato tre bistecche e non ho intenzione di mangiarle da sola.|Más vale que hagáis las paces antes del domingo, porque he comprado tres filetes y no tengo intención de comérmelos sola.
T Diario|Il terzo giorno ho trovato Agnese in cucina alle sei del mattino, appena tornata dal turno di notte. Aveva la faccia di chi non ha voglia di vincere una discussione. Neanch’io ne avevo.|El tercer día encontré a Agnese en la cocina a las seis de la mañana, recién vuelta del turno de noche. Tenía la cara de quien no tiene ganas de ganar una discusión. Yo tampoco las tenía.
? Che cosa pensa Agnese della bolletta?|Che la camera consumi troppo|Che sia sbagliata|Che la debba pagare Pia|Che sia bassa|«Penso che…»: lo presenta como opinión, con congiuntivo.
? Quello che ha detto delle pulizie era vero?|Solo in parte|Sì, del tutto|No, per niente|Non si capisce|«Non era vero, almeno non del tutto».
? Come comunicavano dopo la lite?|Con dei bigliettini|Per telefono|Tramite la vicina|Gridando|«Ci siamo parlati con i bigliettini sul frigorifero».
< Agnese|Sei in piedi anche tu? Non riuscivi a dormire?|¿Tú también en pie? ¿No podías dormir?
> Di que querías pedirle perdón.|Volevo chiederti scusa.|No, volevo chiederti scusa. / Ti volevo chiedere scusa.
< Agnese|Anch’io. Ho esagerato, ero stanca morta.|Yo también. Me pasé, estaba muerta de cansancio.
> Di que tenía razón en lo de la calefacción.|Avevi ragione sul riscaldamento.|Sul riscaldamento avevi ragione. / Avevi ragione per il riscaldamento.
< Agnese|E tu sui piatti. Che facciamo con la bolletta?|Y tú con los platos. ¿Qué hacemos con la factura?
> Propón pagarla a medias y apagarla por la noche.|Paghiamo metà ciascuno e di notte lo spegniamo.|Facciamo a metà e di notte lo spegniamo. / Dividiamo a metà e di notte lo spegniamo.
< Agnese|Ci sto. E le pulizie, una settimana per uno?|Hecho. ¿Y la limpieza, una semana cada uno?
> Di que te parece una buena idea.|Mi sembra una buona idea.|Mi pare una buona idea. / Sì, mi sembra una buona idea.
! Penso che il termosifone ___ acceso tutto il giorno.|resti|resta|restare|resterebbe stato|Pensare che + congiuntivo.
! È meglio che voi ___ pace.|facciate|fate|farete|fare|È meglio che + congiuntivo.
! Penso ___ avere sbagliato.|di|che|a|per|Mismo sujeto: pensare di + infinito.
R Una discusión que acabó bien|Por qué empezó; Qué dijo cada uno; Cómo lo arreglasteis|secondo me, invece, avevo torto, alla fine|Una volta ho litigato con mio fratello per una bicicletta. Secondo me l’aveva rotta lui; lui, invece, diceva che era già rotta. Non ci siamo parlati per una settimana. Poi ho scoperto che avevo torto. Alla fine l’abbiamo riparata insieme e adesso la usiamo a turno.
# feb|3|febbraio|Il treno perso|Una excursión a Venecia en pleno carnaval, con un plan perfecto que falla en todo.
V la gita ; fare in tempo ; perdersi ; valere la pena
T Diario|Idris aveva preparato un itinerario perfetto: treno alle sette, maschere alle dieci, panini alle dodici e mezza, ritorno alle sei. Quando glielo abbiamo visto in mano, scritto al computer e con i colori, dovevamo capire che sarebbe andato tutto storto.|Idris había preparado un itinerario perfecto: tren a las siete, máscaras a las diez, bocadillos a las doce y media, vuelta a las seis. Cuando se lo vimos en la mano, escrito a ordenador y con colores, teníamos que haber entendido que todo saldría torcido.
T Diario|Alle sette e un minuto il treno era già partito e Agnese stava ancora comprando i cornetti. Abbiamo preso quello dopo, in piedi, fra un pirata e tre suore che forse non erano suore.|A las siete y un minuto el tren ya se había ido y Agnese todavía estaba comprando los cruasanes. Cogimos el siguiente, de pie, entre un pirata y tres monjas que quizá no eran monjas.
T Diario|A Venezia c’era così tanta gente che non si camminava: ci si lasciava portare. A un certo punto mi sono girat{o/a}, e gli altri non c’erano più. Il telefono, naturalmente, l’avevo lasciato nello zaino di Idris.|En Venecia había tanta gente que no se andaba: te dejabas llevar. En un momento dado me volví, y los demás ya no estaban. El teléfono, naturalmente, lo había dejado en la mochila de Idris.
T Diario|Ho camminato per due ore senza cartina. Ho attraversato ponti che non portavano da nessuna parte e campi dove i bambini giocavano a pallone vestiti da leoni. È stata la parte più bella della giornata.|Caminé dos horas sin plano. Crucé puentes que no llevaban a ninguna parte y plazas donde los niños jugaban al balón vestidos de leones. Fue la parte más bonita del día.
T Una signora in maschera|Ti sei pers{o/a}? Brav{o/a}. Chi non si perde a Venezia, non c’è mai stato davvero.|¿Te has perdido? Muy bien. Quien no se pierde en Venecia, no ha estado nunca de verdad.
T Diario|Li ho ritrovati per caso, alle cinque, davanti a una pasticceria. Idris aveva buttato l’itinerario in un cestino e mangiava una frittella con gli occhi chiusi. «Ne è valsa la pena», ha detto.|Los encontré por casualidad, a las cinco, delante de una pastelería. Idris había tirado el itinerario a una papelera y se comía un buñuelo con los ojos cerrados. «Ha merecido la pena», dijo.
? Perché hanno perso il primo treno?|Agnese comprava i cornetti|Idris si era sbagliato di binario|C’era sciopero|Era pieno|«Agnese stava ancora comprando i cornetti».
? Perché non poteva chiamare gli altri?|Il telefono era nello zaino di Idris|Non c’era campo|La batteria era scarica|Gliel’avevano rubato|«L’avevo lasciato nello zaino di Idris».
? Che cosa pensa di quelle due ore senza cartina?|Che sono state le migliori|Che sono state inutili|Che è colpa di Idris|Che ha avuto paura|«È stata la parte più bella della giornata».
< Il bigliettaio|Il treno per Firenze? È appena partito.|¿El tren para Florencia? Acaba de salir.
> Pregunta cuándo sale el próximo.|Quando parte il prossimo?|A che ora parte il prossimo? / E quando parte il prossimo?
< Il bigliettaio|Alle otto e un quarto, ma con cambio a Bologna.|A las ocho y cuarto, pero con transbordo en Bolonia.
> Pregunta cuánto se tarda.|Quanto ci vuole?|Quanto ci si mette? / E quanto ci vuole?
< Il bigliettaio|Circa tre ore. Quanti biglietti?|Unas tres horas. ¿Cuántos billetes?
> Pide tres billetes de ida.|Tre biglietti di sola andata, per favore.|Tre biglietti di andata, per favore. / Tre di sola andata, per favore. / Tre biglietti solo andata, per favore.
< Il bigliettaio|Ecco a lei. Sbrigatevi, il binario è lontano.|Aquí tiene. Dense prisa, el andén está lejos.
> Da las gracias y pregunta si os da tiempo a tomar un café.|Grazie. Facciamo in tempo a prendere un caffè?|Grazie, facciamo in tempo a prendere un caffè? / Grazie. Facciamo in tempo a bere un caffè?
! Quando siamo arrivati al binario, il treno ___ già partito.|era|è|ha|aveva|Anterior a otro pasado: trapassato, con essere.
! Per tornare a Firenze ci ___ volute tre ore.|sono|è|hanno|ha|Ci vogliono tre ore → ci sono volute tre ore.
! Il telefono l’avevo ___ nello zaino.|lasciato|lasciata|lasciare|lasciando|Il telefono, masculino: lasciato.
R Un viaje que no salió como esperabas|Cuál era el plan; Qué falló; Por qué mereció la pena, o no|avevamo deciso di, purtroppo, a un certo punto, ne è valsa la pena|Avevamo deciso di passare il fine settimana al mare. Purtroppo l’albergo aveva perso la prenotazione e ha cominciato a piovere. A un certo punto un pescatore ci ha offerto la sua casa vuota. Abbiamo cenato con pane e pomodori, a lume di candela. Ne è valsa la pena.
# mar|4|marzo|La lettera|Llega un sobre certificado a la librería y nadie quiere abrirlo.
V il proprietario ; il contratto ; la disdetta ; chiudere i battenti
T Diario|La raccomandata è rimasta tre giorni sul bancone. Renzo ci girava intorno come se fosse un animale addormentato. Alla fine l’ha aperta Idris, che non sopporta le buste chiuse.|La carta certificada se quedó tres días en el mostrador. Renzo daba vueltas a su alrededor como si fuera un animal dormido. Al final la abrió Idris, que no soporta los sobres cerrados.
T La lettera|Gentile signor Bandini, con la presente le comunichiamo che il contratto di locazione, in scadenza il 31 agosto, non sarà rinnovato. I locali dovranno essere liberati entro tale data.|Estimado señor Bandini: por la presente le comunicamos que el contrato de alquiler, que vence el 31 de agosto, no se renovará. El local deberá quedar libre antes de esa fecha.
T Diario|Renzo ha detto che se l’aspettava. Ha raccontato che il vecchio proprietario, prima di morire, gli aveva dato la sua parola: finché ci fosse stata una libreria, l’affitto non sarebbe aumentato. Ma una parola non si allega a un contratto.|Renzo dijo que se lo esperaba. Contó que el antiguo propietario, antes de morir, le había dado su palabra: mientras hubiera una librería, el alquiler no subiría. Pero una palabra no se adjunta a un contrato.
T Idris|E al posto nostro che cosa ci metteranno? Lasciami indovinare: calamite, limoncello e grembiuli con il David.|¿Y en nuestro lugar qué pondrán? Déjame adivinar: imanes, limoncello y delantales con el David.
T Diario|Nessuno ha riso. Quel pomeriggio Renzo ha servito i clienti con una gentilezza insolita, quasi solenne, come chi saluta. A una ragazza che non aveva abbastanza soldi ha regalato un dizionario.|Nadie se rio. Aquella tarde Renzo atendió a los clientes con una amabilidad insólita, casi solemne, como quien se despide. A una chica que no llevaba bastante dinero le regaló un diccionario.
T Diario|Prima di chiudere, l’ho sentito mormorare: «Quarantun anni». Poi ha spento la lanterna della vetrina, che di solito restava accesa tutta la notte.|Antes de cerrar, le oí murmurar: «Cuarenta y un años». Luego apagó la linterna del escaparate, que normalmente se quedaba encendida toda la noche.
? Che cosa comunica la lettera?|Che il contratto non sarà rinnovato|Che l’affitto è già aumentato|Che la libreria è stata venduta a Renzo|Che mancano dei documenti|«Il contratto… non sarà rinnovato».
? Perché la promessa del vecchio proprietario non serve?|Non era scritta nel contratto|Renzo l’ha dimenticata|Riguardava un’altra casa|Era falsa|«Una parola non si allega a un contratto».
? Che cosa fa capire lo stato d’animo di Renzo?|La gentilezza insolita e la lanterna spenta|Le urla con i clienti|Il fatto che resti a casa|Le battute su Idris|El texto no lo dice, lo muestra: atiende «come chi saluta».
? Quando Idris parla di calamite e limoncello, è…|ironico|entusiasta|curioso|indifferente|Se burla de las tiendas para turistas.
< Agnese|Che faccia! Che cosa è successo?|¡Qué cara! ¿Qué ha pasado?
> Di que el propietario no quiere renovar el contrato.|Il proprietario non vuole rinnovare il contratto.|Il proprietario non rinnova il contratto. / Il proprietario non vuole rinnovarci il contratto.
< Agnese|No! E Renzo che ha detto?|¡No! ¿Y qué ha dicho Renzo?
> Di que Renzo ha dicho que se lo esperaba.|Ha detto che se l’aspettava.|Ha detto che se lo aspettava. / Renzo ha detto che se l’aspettava.
< Agnese|Ma non gli avevano promesso qualcosa?|Pero ¿no le habían prometido algo?
> Di que le habían prometido que el alquiler no subiría.|Gli avevano promesso che l’affitto non sarebbe aumentato.|Sì, gli avevano promesso che l’affitto non sarebbe aumentato. / Gli avevano promesso che non avrebbero aumentato l’affitto.
< Agnese|Allora bisogna fare qualcosa. Tu che ne pensi?|Entonces hay que hacer algo. ¿Tú qué piensas?
> Di que habría que implicar a todo el barrio.|Bisognerebbe coinvolgere tutto il quartiere.|Secondo me bisognerebbe coinvolgere tutto il quartiere. / Dovremmo coinvolgere tutto il quartiere.
! Aveva promesso che l’affitto non ___.|sarebbe aumentato|aumenterebbe|aumenterà|aumenti|Futuro visto desde el pasado: condizionale passato.
! Girava intorno alla lettera come se ___ un animale.|fosse|sia|era|sarebbe|Come se + congiuntivo imperfetto o trapassato.
! I locali dovranno ___ liberati entro agosto.|essere|venire a|avere|stare|Pasiva con modal: dovere + essere + participio.
R Una mala noticia que tuviste que dar o recibir|Cómo te enteraste; Qué se dijo; Cómo reaccionaste|ha detto che, me l’aspettavo, sul momento, col senno di poi|Un lunedì il direttore ci ha riuniti e ha detto che l’ufficio avrebbe chiuso entro l’estate. In fondo me l’aspettavo: da mesi nessuno parlava più di progetti. Sul momento sono rimasto in silenzio. Col senno di poi, è stata una fortuna, perché da solo non avrei mai avuto il coraggio di cambiare.
# apr|4|aprile|L’assemblea|Todo el barrio cabe en la librería, pero no todas las opiniones.
V l'assemblea ; la proposta ; dire la propria ; venirsi incontro
T Diario|Avevamo messo venti sedie, convinti che ne sarebbero avanzate dieci. Alle nove la gente stava seduta sulle scale, sui libri d’arte e, nel caso di Garibaldi, sulla cassa.|Habíamos puesto veinte sillas, convencidos de que sobrarían diez. A las nueve la gente estaba sentada en las escaleras, en los libros de arte y, en el caso de Garibaldi, en la caja.
T Il barista|Con tutto il rispetto, qui i libri non li compra più nessuno. È triste, ma il mondo va così. Sarebbe più utile un locale che portasse gente.|Con todo respeto, aquí ya nadie compra libros. Es triste, pero el mundo es así. Sería más útil un local que trajera gente.
T La maestra|Non sono d’accordo. Benché la libreria venda poco, i miei alunni ci vengono ogni giovedì. Se chiude, dove li porto? Fra le calamite?|No estoy de acuerdo. Aunque la librería venda poco, mis alumnos vienen todos los jueves. Si cierra, ¿adónde los llevo? ¿Entre los imanes?
T Un signore in fondo|Io dico solo una cosa: firmare petizioni non costa niente, e infatti non serve a niente. A meno che non ci mettiamo dei soldi, stiamo perdendo tempo.|Yo solo digo una cosa: firmar peticiones no cuesta nada, y por eso no sirve de nada. A menos que pongamos dinero, estamos perdiendo el tiempo.
T Diario|A quel punto tutti hanno cominciato a parlare insieme. Il barista ha dato dell’ingenua alla maestra, la maestra ha dato del cinico al barista, e la signora Pia, che ha un udito selettivo, ha battuto il bastone sul pavimento.|En ese momento todos empezaron a hablar a la vez. El camarero llamó ingenua a la maestra, la maestra llamó cínico al camarero, y la señora Pia, que tiene un oído selectivo, golpeó el suelo con el bastón.
T La signora Pia|In questa libreria ho conosciuto mio marito. Cercavamo lo stesso libro e ce n’era una copia sola. Non vi chiedo di essere d’accordo: vi chiedo di parlare uno alla volta.|En esta librería conocí a mi marido. Buscábamos el mismo libro y solo había un ejemplar. No os pido que estéis de acuerdo: os pido que habléis de uno en uno.
? Che cosa sostiene il barista?|Che un altro locale sarebbe più utile|Che bisogna salvare la libreria|Che i libri costano troppo|Che la maestra ha ragione|«Sarebbe più utile un locale che portasse gente».
? Che argomento usa la maestra?|La libreria serve ai suoi alunni|La libreria vende molto|Il proprietario è cattivo|I libri sono un investimento|Concede que vende poco (benché…) y da su razón.
? Per il signore in fondo, che cosa serve davvero?|Metterci dei soldi|Firmare tutti|Aspettare|Parlare con il sindaco|«A meno che non ci mettiamo dei soldi, stiamo perdendo tempo».
? «Dare dell’ingenuo a qualcuno» significa…|chiamarlo ingenuo|credergli|aiutarlo|renderlo ingenuo|Dare del + adjetivo: llamar a alguien algo.
< Il barista|Siamo onesti: senza la libreria questa via cambierebbe così tanto?|Seamos sinceros: sin la librería, ¿esta calle cambiaría tanto?
> Di que entiendes su punto de vista, pero que no estás de acuerdo.|Capisco il tuo punto di vista, ma non sono d’accordo.|Capisco il suo punto di vista, ma non sono d’accordo. / Capisco il tuo punto di vista, però non sono d’accordo.
< Il barista|Sentiamo, allora. Perché?|A ver, entonces. ¿Por qué?
> Di que, si cerrara la librería, el barrio perdería un lugar de encuentro.|Se chiudesse la libreria, il quartiere perderebbe un luogo d’incontro.|Se la libreria chiudesse, il quartiere perderebbe un luogo d’incontro. / Se chiudesse la libreria, il quartiere perderebbe un punto d’incontro.
< Il barista|Bello. Ma i luoghi d’incontro non pagano l’affitto.|Muy bonito. Pero los lugares de encuentro no pagan el alquiler.
> Admite que es verdad y di que por eso tenéis una propuesta.|È vero, e proprio per questo abbiamo una proposta.|È vero, per questo abbiamo una proposta. / Hai ragione, e proprio per questo abbiamo una proposta.
< La signora Pia|Bene, qualcuno che viene al punto. Spiegacela.|Bien, alguien que va al grano. Explícanosla.
! Benché la libreria ___ poco, è importante per la scuola.|venda|vende|venderebbe|vendere|Benché + congiuntivo.
! A meno che non ___ dei soldi, non serve a niente.|ci mettiamo|ci mettessimo stati|ci metteremo|metterci|A meno che non + congiuntivo (igual al indicativo en «noi»).
! Se il locale ___ gente, sarebbe diverso.|portasse|porterebbe|porta|porti|Se + congiuntivo imperfetto, condizionale en la otra parte.
C piano|¿Qué propones a la asamblea?|Fundar una cooperativa: cada vecino, un socio|Una recaudación de fondos con una gran noche de libros
T[piano=a] Diario|Ho proposto una cooperativa: cinquanta soci, una quota piccola, le decisioni prese insieme. «Insieme?», ha chiesto il barista guardandosi intorno. «Con questi?» Poi, a malincuore, ha firmato per primo.|Propuse una cooperativa: cincuenta socios, una cuota pequeña, las decisiones tomadas entre todos. «¿Entre todos?», preguntó el camarero mirando a su alrededor. «¿Con estos?» Luego, a disgusto, firmó el primero.
T[piano=b] Diario|Ho proposto una raccolta fondi, con una notte intera di letture, musica e cucina in mezzo alla strada. «E il rumore?», ha chiesto il barista. «Lo faremo da te», ha risposto Pia. Lui, a malincuore, ha messo i primi cinquanta euro.|Propuse una recaudación de fondos, con una noche entera de lecturas, música y cocina en mitad de la calle. «¿Y el ruido?», preguntó el camarero. «Lo haremos en tu bar», respondió Pia. Él, a disgusto, puso los primeros cincuenta euros.
R Defiende algo que quieras conservar en tu barrio|Qué es y por qué importa; Qué dicen los que no están de acuerdo; Qué propones tú|è vero che, tuttavia, a meno che, propongo di|Nel mio quartiere vogliono chiudere il mercato coperto. È vero che è vecchio e che d’inverno ci fa freddo; tuttavia è l’unico posto dove gli anziani fanno due chiacchiere ogni giorno. A meno che il Comune non trovi un’alternativa vicina, chiuderlo sarebbe un errore. Propongo di ristrutturarlo a turni, senza spostare nessuno.
# mag|4|maggio|Il malinteso|Un periódico publica algo que tú no has dicho, o no así.
V fraintendere ; chiarire ; in buona fede ; il tono
T Diario|La giornalista era simpatica e aveva poco tempo. Le ho parlato per mezz’ora: del quartiere, della scuola, della lanterna. Alla fine mi ha chiesto del barista, e io ho detto che all’inizio era contrario, ma che adesso ci dava una mano.|La periodista era simpática y tenía poco tiempo. Le hablé media hora: del barrio, de la escuela, de la linterna. Al final me preguntó por el camarero, y yo dije que al principio estaba en contra, pero que ahora nos echaba una mano.
T Il giornale|«IL BAR CONTRO I LIBRI.» Guerra in Oltrarno: secondo chi lavora alla Lanterna, il titolare del locale vicino sarebbe contrario al salvataggio della libreria.|«EL BAR, CONTRA LOS LIBROS.» Guerra en Oltrarno: según quienes trabajan en La Lanterna, el dueño del local vecino estaría en contra de salvar la librería.
T Diario|Quella frase l’avevo detta. Metà, almeno. L’altra metà era stata tagliata, e senza l’altra metà diventava una bugia. Quando sono entrat{o/a} al bar, le tazzine hanno smesso di fare rumore.|Aquella frase la había dicho. La mitad, al menos. La otra mitad la habían cortado, y sin la otra mitad se convertía en una mentira. Cuando entré en el bar, las tacitas dejaron de hacer ruido.
T Il barista|Complimenti. Mia madre ha letto il giornale. Mia madre, capisci? Ha ottantasei anni e mi ha tolto il saluto.|Enhorabuena. Mi madre ha leído el periódico. Mi madre, ¿entiendes? Tiene ochenta y seis años y me ha retirado el saludo.
T Diario|Avrei voluto spiegare tutto in una volta, ma mi mancavano le parole, proprio quelle semplici. Idris dice che in una lingua straniera si perde prima la calma e poi il congiuntivo.|Me habría gustado explicarlo todo de golpe, pero me faltaban las palabras, justo las sencillas. Idris dice que en una lengua extranjera se pierde primero la calma y después el subjuntivo.
T Diario|Il giorno dopo siamo andati in redazione, il barista e io, e abbiamo chiesto una rettifica. È uscita a pagina ventitré, piccola come un francobollo. Lui l’ha ritagliata e l’ha appesa sopra la macchina del caffè.|Al día siguiente fuimos a la redacción, el camarero y yo, y pedimos una rectificación. Salió en la página veintitrés, pequeña como un sello. Él la recortó y la colgó encima de la máquina de café.
? Che cosa aveva detto davvero alla giornalista?|Che il barista all’inizio era contrario, ma ora aiutava|Che il barista odiava i libri|Che non conosceva il barista|Che la libreria era già salva|El artículo solo publicó la primera mitad.
? «Sarebbe contrario», nel giornale, indica…|una notizia non confermata|un desiderio|un consiglio|un fatto sicuro|Condizionale periodístico: se dice que, sin confirmarlo.
? Perché il barista è così arrabbiato?|Sua madre non lo saluta più|Ha perso i clienti|Deve pagare una multa|Vuole comprare la libreria|«Mi ha tolto il saluto».
? Che cosa si capisce dal finale?|Che i due hanno fatto pace|Che il barista chiude|Che il giornale non ha corretto niente|Che si sono denunciati|Van juntos y él cuelga la rectificación.
< Il barista|Allora? Che cosa hai da dire?|¿Y bien? ¿Qué tienes que decir?
> Di que te han malinterpretado y que quieres aclararlo.|Mi hanno frainteso e vorrei chiarire.|Sono stato frainteso e vorrei chiarire. / Sono stata fraintesa e vorrei chiarire. / Mi hanno frainteso e voglio chiarire.
< Il barista|Quindi quella frase non l’hai detta?|Entonces, ¿esa frase no la dijiste?
> Di que la dijiste, pero que cortaron la segunda parte.|L’ho detta, ma hanno tagliato la seconda parte.|Sì, l’ho detta, ma hanno tagliato la seconda parte. / L’ho detta, però hanno tagliato la seconda parte.
< Il barista|E quale sarebbe, la seconda parte?|¿Y cuál se supone que es la segunda parte?
> Di que sin su ayuda no lo habríais conseguido.|Senza il tuo aiuto non ce l’avremmo fatta.|Che senza il tuo aiuto non ce l’avremmo fatta. / Senza il suo aiuto non ce l’avremmo fatta.
< Il barista|Mah. Avresti potuto dirmelo prima.|Bah. Podrías habérmelo dicho antes.
> Dile que tiene razón y que no se lo tome a mal.|Hai ragione, ma non prendertela.|Hai ragione, non prendertela. / Hai ragione, ma non te la prendere. / Ha ragione, ma non se la prenda.
! L’altra metà della frase era ___ tagliata.|stata|stato|essere|avuta|Pasiva en trapassato: era stata tagliata.
! Se avessi letto l’articolo prima, ti ___.|avrei avvisato|avviserei|avessi avvisato|avviso stato|Hipótesis en el pasado: se avessi…, avrei…
! Non te la ___: non era contro di te.|prendere|fare|cavare|andare|Prendersela: tomárselo a mal.
R Un malentendido entre dos personas|Qué se dijo; Qué se entendió; Cómo se aclaró|in realtà, credevo che, se avessi, per chiarire|Avevo scritto a una collega «fai con calma», e lei ha creduto che la stessi criticando perché era lenta. Io invece credevo che fosse un messaggio gentile. Per chiarire siamo andati a pranzo insieme. In realtà nessuno dei due era arrabbiato: eravamo solo stanchi. Se avessi telefonato, invece di scrivere, non sarebbe successo.
# giu|4|giugno|Il bivio|Una oferta de trabajo en Milán llega en el peor momento, o en el mejor.
V il bivio ; esitare ; prendere tempo ; cogliere l'occasione
T Diario|Il messaggio è arrivato mentre incollavo etichette. Una casa editrice di Milano aveva letto la rettifica a pagina ventitré, si era incuriosita e voleva parlarmi. Certe carriere cominciano da un errore di stampa.|El mensaje llegó mientras pegaba etiquetas. Una editorial de Milán había leído la rectificación de la página veintitrés, había sentido curiosidad y quería hablar conmigo. Algunas carreras empiezan por una errata.
T La responsabile|Cerchiamo una persona che conosca bene lo spagnolo e che non abbia paura di dire quello che pensa. Lei, se non sbaglio, corrisponde alla descrizione. Avrebbe difficoltà a trasferirsi entro settembre?|Buscamos a una persona que conozca bien el español y que no tenga miedo de decir lo que piensa. Usted, si no me equivoco, encaja en la descripción. ¿Tendría problemas para trasladarse antes de septiembre?
T Diario|Un contratto vero, uno stipendio vero, una città vera, avrebbe detto mio padre. Ho chiesto una settimana per rifletterci. Pur essendo content{o/a}, non riuscivo a dirlo a nessuno.|Un contrato de verdad, un sueldo de verdad, una ciudad de verdad, habría dicho mi padre. Pedí una semana para pensármelo. Aunque me alegraba, no conseguía decírselo a nadie.
T Diario|Naturalmente lo sapevano già tutti. La signora Pia aveva visto la busta, Agnese aveva visto la mia faccia e Idris aveva visto lo schermo del computer.|Naturalmente ya lo sabían todos. La señora Pia había visto el sobre, Agnese había visto mi cara e Idris había visto la pantalla del ordenador.
T Renzo|Quando avevo la tua età mi offrirono un posto a Torino. Dissi di no per questa bottega. Se avessi accettato, oggi avrei una bella pensione. Non so se sarei contento, però: queste cose non si sanno mai, e chi ti dice il contrario vende qualcosa.|Cuando tenía tu edad me ofrecieron un puesto en Turín. Dije que no por esta tienda. Si hubiera aceptado, hoy tendría una buena pensión. No sé si estaría contento, eso sí: estas cosas no se saben nunca, y quien te diga lo contrario vende algo.
T Diario|È stato il discorso più lungo che gli abbia mai sentito fare. Poi mi ha dato tre scatole da portare in cantina, forse per evitare che gli rispondessi.|Fue el discurso más largo que le he oído nunca. Luego me dio tres cajas para bajar al sótano, quizá para evitar que le contestara.
? Come ha trovato il suo nome la casa editrice?|Grazie alla rettifica sul giornale|Tramite Idris|Con un annuncio|Per mezzo di Renzo|«Aveva letto la rettifica a pagina ventitré».
? Che tipo di persona cercano?|Qualcuno che sappia lo spagnolo e sia sincero|Qualcuno che abbia già vissuto a Milano|Qualcuno che costi poco|Qualcuno che venda libri|«Che conosca… e che non abbia paura»: requisitos, con congiuntivo.
? Che cosa vuole dire Renzo?|Che non si può sapere quale scelta sia migliore|Che a Torino si sta meglio|Che deve accettare subito|Che la pensione è tutto|«Queste cose non si sanno mai».
? «Mi offrirono», «dissi»: perché Renzo usa il passato remoto?|Parla di un tempo lontano|È arrabbiato|Parla del futuro|È un errore|Es de Toscana y habla de algo muy lejano; en el norte dirían «mi hanno offerto».
< La responsabile|Mi parli un po’ di lei. Perché dovremmo scegliere proprio lei?|Hábleme un poco de usted. ¿Por qué deberíamos elegirle justo a usted?
> Di que sabes trabajar en equipo y que no te echas atrás.|So lavorare in squadra e non mi tiro indietro.|Perché so lavorare in squadra e non mi tiro indietro. / So lavorare in gruppo e non mi tiro indietro.
< La responsabile|E un suo difetto?|¿Y un defecto suyo?
> Di que a veces dudas demasiado antes de decidir.|A volte esito troppo prima di decidere.|Qualche volta esito troppo prima di decidere. / A volte esito troppo prima di prendere una decisione.
< La responsabile|Quando potrebbe darci una risposta?|¿Cuándo podría darnos una respuesta?
> Pide una semana para pensarlo.|Vorrei una settimana per pensarci.|Avrei bisogno di una settimana per pensarci. / Mi servirebbe una settimana per pensarci.
< La responsabile|Certo. Ha domande per noi?|Claro. ¿Tiene preguntas para nosotros?
> Pregunta si sería posible trabajar a distancia algunos días.|Sarebbe possibile lavorare a distanza qualche giorno?|Sarebbe possibile lavorare da casa qualche giorno? / Sarebbe possibile qualche giorno lavorare a distanza?
! Se avessi accettato, oggi ___ una bella pensione.|avrei|avessi|avrò|avrei avuto stato|Hipótesis mixta: condición pasada, resultado presente.
! Cercano una persona che ___ bene lo spagnolo.|conosca|conosce|conoscerebbe|conoscere|Requisito: congiuntivo en la relativa.
! Pur ___ content{o/a}, non lo dicevo a nessuno.|essendo|essere|sia|stato|Pur + gerundio: aunque.
C milano|¿Qué le contestas a la editorial?|Aceptas: en septiembre te vas a Milán|Dices que no: te quedas en Florencia
T[milano=a] Diario|Ho scritto «accetto» alle undici di sera e sono rimast{o/a} a guardare lo schermo finché non si è spento. Il primo a saperlo è stato Garibaldi, che non ha fatto commenti.|Escribí «acepto» a las once de la noche y me quedé mirando la pantalla hasta que se apagó. El primero en saberlo fue Garibaldi, que no hizo comentarios.
T[milano=b] Diario|Ho scritto «vi ringrazio, ma resto» alle undici di sera. La risposta è arrivata il mattino dopo: se avessi voluto tradurre qualcosa per loro da Firenze, la porta restava aperta. Non ci avevo pensato: fra il sì e il no c’era spazio.|Escribí «se lo agradezco, pero me quedo» a las once de la noche. La respuesta llegó por la mañana: si quería traducir algo para ellos desde Florencia, la puerta seguía abierta. No lo había pensado: entre el sí y el no había sitio.
R Una decisión difícil|Entre qué tenías que elegir; Qué pesó en cada lado; Qué habría pasado con la otra opción|da una parte, dall’altra, se avessi, in ogni caso|A vent’anni dovevo scegliere fra restare al paese e andare all’università. Da una parte c’era il lavoro sicuro con mio zio; dall’altra, una città dove non conoscevo nessuno. Ho esitato per mesi e poi sono partito. Se avessi scelto diversamente, forse oggi avrei una casa più grande e meno storie da raccontare. In ogni caso, lo rifarei.
# lug|4|luglio|La notte dei libri|Ciento cincuenta personas, una calle cortada y nada sale según el guion.
V la scaletta ; l'ospite ; l'imprevisto ; rimboccarsi le maniche
T Diario|La scaletta diceva: alle nove, saluti; alle nove e un quarto, l’ospite d’onore; alle dieci, musica. Alle nove meno dieci l’ospite d’onore ha telefonato: era bloccato in autostrada dietro un camion di angurie.|El guion decía: a las nueve, saludos; a las nueve y cuarto, el invitado de honor; a las diez, música. A las nueve menos diez el invitado de honor llamó: estaba atascado en la autopista detrás de un camión de sandías.
T[piano=a] Diario|La strada era piena. I primi trenta soci della cooperativa giravano con un distintivo di carta e un’aria importantissima. Il barista spiegava lo statuto a chiunque ordinasse da bere.|La calle estaba llena. Los treinta primeros socios de la cooperativa se paseaban con una chapa de papel y un aire importantísimo. El camarero explicaba los estatutos a cualquiera que pidiera una bebida.
T[piano=b] Diario|La strada era piena. All’ingresso la maestra teneva la scatola delle offerte e scriveva ogni cifra su una lavagna. Il barista, che aveva dato cinquanta euro, controllava la lavagna ogni dieci minuti.|La calle estaba llena. En la entrada la maestra guardaba la caja de los donativos y escribía cada cifra en una pizarra. El camarero, que había dado cincuenta euros, vigilaba la pizarra cada diez minutos.
T[regalo=a] Diario|Poi è saltata la corrente. Buio totale. Al lume di una candela, Renzo ha aperto il quaderno di pelle, quello di Natale. Non c’erano ordini: c’erano le storie dei clienti, una per pagina, scritte da gennaio in poi.|Entonces se fue la luz. Oscuridad total. A la luz de una vela, Renzo abrió el cuaderno de piel, el de Navidad. No había pedidos: había historias de los clientes, una por página, escritas desde enero.
T[regalo=b] Diario|Poi è saltata la corrente. Buio totale. Nel silenzio si è sentita una canzone: la vecchia radio di Renzo, quella di Natale, andava a pile. Qualcuno ha cominciato a cantare. Poi Renzo ha abbassato il volume e ha raccontato le storie dei suoi clienti, una dopo l’altra.|Entonces se fue la luz. Oscuridad total. En el silencio se oyó una canción: la vieja radio de Renzo, la de Navidad, iba a pilas. Alguien empezó a cantar. Luego Renzo bajó el volumen y contó las historias de sus clientes, una tras otra.
T Renzo|1987. Un ragazzo ruba un libro di poesie. Lo vedo e non dico niente. Il giorno dopo lo riporta: «Non mi è piaciuto». Gliene do un altro. Oggi insegna letteratura a Pisa ed è seduto lì, in terza fila.|1987. Un chico roba un libro de poemas. Lo veo y no digo nada. Al día siguiente lo devuelve: «No me ha gustado». Le doy otro. Hoy da clases de literatura en Pisa y está sentado ahí, en la tercera fila.
T Diario|Quando la luce è tornata, qualcuno ha gridato: «Spegnetela!». L’ospite d’onore è arrivato a mezzanotte con un’anguria sotto il braccio. Nessuno gli ha chiesto di parlare, e credo che ne sia stato felicissimo.|Cuando volvió la luz, alguien gritó: «¡Apagadla!». El invitado de honor llegó a medianoche con una sandía bajo el brazo. Nadie le pidió que hablara, y creo que se alegró muchísimo.
? Perché l’ospite è arrivato tardi?|Era bloccato nel traffico|Aveva dimenticato la data|Non trovava la strada|Aveva perso il treno|«Bloccato in autostrada dietro un camion di angurie».
? Che cosa ha salvato la serata?|Il buio e le storie di Renzo|Il discorso dell’ospite|I soldi del barista|La musica del gruppo|Lo imprevisto resultó mejor que el guion.
? Che fine ha fatto il ragazzo del 1987?|È diventato professore|È finito in prigione|Ha aperto una libreria|È il barista|«Oggi insegna letteratura a Pisa».
? Perché gridano «Spegnetela!»?|Preferivano ascoltare al buio|La luce dava fastidio agli occhi|Avevano paura di un incendio|Volevano andare a dormire|«La» es la luz: querían seguir como estaban.
< Idris|L’ospite non arriva! E adesso che facciamo?|¡El invitado no llega! ¿Y ahora qué hacemos?
> Di que no pasa nada, que improvisaremos.|Niente panico, improvviseremo.|Non fa niente, improvviseremo. / Non c’è problema, improvviseremo. / Niente panico, improvvisiamo.
< Idris|Improvvisare? Io non ho mai improvvisato in vita mia!|¿Improvisar? ¡Yo no he improvisado en mi vida!
> Pídele que haga subir a Renzo al escenario.|Fai salire Renzo sul palco.|Fa’ salire Renzo sul palco. / Allora fai salire Renzo sul palco.
< Idris|Renzo? Non parlerebbe in pubblico nemmeno sotto tortura.|¿Renzo? No hablaría en público ni bajo tortura.
> Di que es la única persona que conoce todas las historias.|È l’unica persona che conosca tutte le storie.|È l’unico che conosca tutte le storie. / È l’unica persona che conosce tutte le storie.
< Idris|Hai ragione. Vado, prima che ci ripensi.|Tienes razón. Voy, antes de que me lo piense mejor.
! È la serata più bella che io ___ mai vissuto.|abbia|ho|avrei|avevo stato|Superlativo relativo + congiuntivo.
! Renzo ha fatto ___ tutti.|piangere|piangendo|pianto|di piangere|Fare + infinito: hacer que alguien haga algo.
! ___ la luce, qualcuno ha gridato.|Tornata|Tornato|Tornando di|Tornare|Participio absoluto: concuerda con «la luce».
R Una noche inolvidable|Qué estaba previsto; Qué imprevisto hubo; Qué ambiente quedó|era previsto che, proprio quando, invece di, il più bello che|Era previsto che cenassimo in terrazza per il compleanno di mia madre. Proprio quando arrivava la torta, è scoppiato un temporale. Invece di scappare, mia madre si è messa a ballare sotto la pioggia, e noi con lei. La torta è finita in piscina. È stato il compleanno più bello che io ricordi.
# ago|4|agosto|La valigia|Treinta y uno de agosto. Un año después, otra vez con una maleta en la mano.
V la svolta ; mettere radici ; a malincuore ; in ogni caso
T Diario|Il trentuno agosto, giorno in cui avremmo dovuto consegnare le chiavi, le chiavi sono rimaste nella tasca di Renzo.|El treinta y uno de agosto, día en que habríamos tenido que entregar las llaves, las llaves se quedaron en el bolsillo de Renzo.
T[piano=a] Diario|La cooperativa ha firmato un contratto di sei anni. I soci sono sessantaquattro e litigano su tutto, dal colore delle sedie al prezzo del caffè. Renzo dice che è la prova che la cosa funziona.|La cooperativa firmó un contrato de seis años. Los socios son sesenta y cuatro y discuten por todo, desde el color de las sillas hasta el precio del café. Renzo dice que es la prueba de que la cosa funciona.
T[piano=b] Diario|Con i soldi della notte dei libri abbiamo ottenuto altri tre anni. Non è una vittoria definitiva, ma Renzo dice che di definitivo, nella vita, ha visto solo le tasse. La notte si rifarà ogni luglio.|Con el dinero de la noche de los libros conseguimos otros tres años. No es una victoria definitiva, pero Renzo dice que definitivos, en la vida, solo ha visto los impuestos. La noche se repetirá cada julio.
T[milano=a] Diario|Il treno per Milano parte alle quattro. Le valigie sono tre: ne avevo due, ma la nonna di Agnese ha saputo che partivo. Pia mi ha dato la chiave del suo appartamento. «Così, se il campanello non funziona, entri», ha detto.|El tren para Milán sale a las cuatro. Las maletas son tres: tenía dos, pero la abuela de Agnese se enteró de que me iba. Pia me dio la llave de su piso. «Así, si el timbre no funciona, entras», dijo.
T[milano=b] Diario|Non parto. Sul tavolo ho il primo romanzo da tradurre, duecento pagine, consegna a dicembre. Pia mi ha dato la chiave del suo appartamento. «Così, se il campanello non funziona, entri», ha detto. Il campanello non ha mai funzionato.|No me voy. En la mesa tengo la primera novela por traducir, doscientas páginas, entrega en diciembre. Pia me dio la llave de su piso. «Así, si el timbre no funciona, entras», dijo. El timbre no ha funcionado nunca.
T[camera=a] Diario|Stamattina, dalla finestra della camera piccola, ho visto che i fichi erano maturi. Un anno fa, appena arrivat{o/a}, non sapevo neanche come si dicesse «fico». Oggi ne ho portato un cestino a tutto il palazzo.|Esta mañana, desde la ventana de la habitación pequeña, he visto que los higos estaban maduros. Hace un año, recién llegad{o/a}, no sabía ni cómo se decía «higo». Hoy he llevado una cestita a todo el edificio.
T[camera=b] Diario|Stamattina, dal balcone della camera grande, ho salutato il barista che apriva. Un anno fa quelle voci di notte erano solo rumore. Adesso riconosco chi parla, di chi parla, e quasi sempre so anche come va a finire.|Esta mañana, desde el balcón de la habitación grande, he saludado al camarero, que estaba abriendo. Hace un año aquellas voces de noche eran solo ruido. Ahora reconozco quién habla, de quién habla, y casi siempre sé también cómo acaba.
T Diario|Se quel giorno non avesse piovuto, se il campanello avesse funzionato, se Agnese non avesse dormito, forse non avrei mai bevuto quel tè. Certe vite cominciano da una porta che non si apre.|Si aquel día no hubiera llovido, si el timbre hubiera funcionado, si Agnese no hubiera estado durmiendo, quizá nunca me habría tomado aquel té. Algunas vidas empiezan por una puerta que no se abre.
T Diario|Stasera, passando davanti alla Lanterna, ho visto un cartello nuovo in vetrina, scritto a mano: «Cercasi aiuto. Pazienza richiesta». La lanterna era accesa.|Esta noche, al pasar por delante de La Lanterna, he visto un cartel nuevo en el escaparate, escrito a mano: «Se busca ayuda. Se exige paciencia». La linterna estaba encendida.
? Che cosa sarebbe dovuto succedere il 31 agosto?|La consegna delle chiavi del locale|La festa dei libri|La partenza di Renzo|L’arrivo di un nuovo gatto|«Avremmo dovuto consegnare le chiavi»: estaba previsto y no ocurrió.
? Che senso ha la chiave di Pia?|Per lei è come se fosse di famiglia|Vuole che pulisca la casa|Ha perso la sua|Vuole vendere l’appartamento|Una llave es confianza: ya es parte de la casa.
? Che cosa pensa della porta chiusa di un anno fa?|Che è stata una fortuna|Che è stata colpa di Agnese|Che si doveva riparare prima|Che non significava niente|Sin aquella puerta no habría conocido a Pia.
? Il cartello in vetrina ricorda…|il giorno in cui ha trovato lavoro|la lettera del proprietario|la notte dei libri|il titolo del giornale|Es el mismo texto que en octubre.
< Agnese|Te lo ricordi, un anno fa, tutt{o/a} bagnat{o/a} sul pianerottolo?|¿Te acuerdas, hace un año, con todo empapado en el rellano?
> Di que, si hubieras abierto enseguida, no habrías conocido a Pia.|Se avessi aperto subito, non avrei conosciuto Pia.|Se tu avessi aperto subito, non avrei conosciuto Pia. / Se avessi aperto subito, non avrei conosciuto la Pia.
< Agnese|Vedi? Dormire serve. E di quest’anno, che cosa ti resta?|¿Ves? Dormir sirve. Y de este año, ¿qué te queda?
> Di que aquí has echado raíces.|Qui ho messo radici.|Che qui ho messo radici. / Ho messo radici qui.
< Renzo|Non mi piacciono i discorsi. Però grazie, ecco.|No me gustan los discursos. Pero gracias, vaya.
> Dile que ha sido el año más bonito de tu vida.|È stato l’anno più bello della mia vita.|È stato il più bell’anno della mia vita.
< Renzo|Va bene, va bene. Adesso passami quel libro rosso.|Vale, vale. Ahora pásame ese libro rojo.
> Dáselo y dile que esta vez lo ponga en su sitio.|Eccolo. Stavolta mettilo al suo posto.|Eccolo, ma stavolta mettilo al suo posto. / Eccolo. Questa volta mettilo al suo posto.
! Se quel giorno non ___, non avrei conosciuto la vicina.|avesse piovuto|avrebbe piovuto|pioveva stato|piovesse stato|Se + congiuntivo trapassato (también vale «fosse piovuto»).
! Non sapevo come si ___ «fico».|dicesse|dica|dirà|dire|Interrogativa indirecta en pasado, registro cuidado.
! Il giorno in cui ___ consegnare le chiavi, siamo rimasti.|avremmo dovuto|dovremo|avessimo dovuto|dovessimo stati|Lo previsto que no se cumplió: condizionale passato.
R Un año de tu vida|Cómo empezó; El momento en que cambió algo; Qué te queda de él|un anno fa, se non avessi, da allora, in fondo|Un anno fa non sapevo cucinare nemmeno un uovo. Poi mia sorella è partita e la cucina è diventata mia. Se non avessi bruciato tre pentole, non avrei mai chiesto aiuto alla vicina, e se non avessi chiesto aiuto non avremmo aperto insieme una piccola trattoria. Da allora dormo poco. In fondo, però, non cambierei niente.
`.trim().split('\n').forEach(l => {
  const m = l.match(/^([#VT?<>!CR])(?:\[(\w+)=([ab])\])? (.*)$/), p = m[4].split('|'), C = ANNO[ANNO.length - 1], last = C && C.steps[C.steps.length - 1], add = (k, x) => (last && last.k === k ? last.l.push(x) : C.steps.push({ k, l: [x] })), se = m[2] ? [m[2], m[3]] : null;
  if (m[1] === '#') ANNO.push({ id: p[0], lvl: +p[1], mese: p[2], title: p[3], es: p[4], steps: [] });
  else if (m[1] === 'V') C.steps.push({ k: 'V', l: m[4].split(' ; ') });
  else if (m[1] === 'T') add('T', { who: p[0], it: p[1], es: p[2], se });
  else if (m[1] === '?') add('?', { q: p[0], o: p.slice(1, 5), why: p[5] });
  else if (m[1] === '!') add('!', { q: p[0], o: p.slice(1, 5), why: p[5] });
  else if (m[1] === '<') add('D', { who: p[0], it: p[1], es: p[2] });
  else if (m[1] === '>') Object.assign(last.l[last.l.length - 1], { task: p[0], ans: p[1], alt: p[2] ? p[2].split(' / ') : [] });
  else if (m[1] === 'C') C.steps.push({ k: 'C', key: p[0], q: p[1], o: p.slice(2, 4) });
  else C.steps.push({ k: 'R', id: 'anno_' + C.id, lvl: C.lvl, title: p[0], pts: p[1].split('; '), exp: p[2].split(', '), ej: p[3] });
});
// Los temas nuevos los enseña gente que ya estaba
{ const T = { silvia: 'convivere', poeta: 'libreria', nane: 'feste', capotreno: 'spostarsi', lapi: 'comunita', gemma: 'confronto', marta: 'scelte', goldoni: 'allestire' };
  for (const z of Object.values(ZONAS)) for (const n of z.npcs) if (T[n.id]) n.t = [...n.t, T[n.id]];
  for (const m of Object.values(MAPS)) for (const n of m.npcs) if (T[n.id]) n.t = ZONAS[m.id].npcs.find(x => x.id === n.id).t; }
