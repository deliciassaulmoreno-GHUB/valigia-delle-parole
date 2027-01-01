'use strict';
// ============================================================
//  SEGUNDA TANDA DE LECTURAS (L) Y ESCUCHAS (E), de A1 a B1 (las de B2 a C2, en letture4.js). Mismo formato que letture.js.
// ============================================================
const LETTURE3_TEXT = `
@1
#L // Il mio cane Biscotto
Ho un cane. Si chiama Biscotto e ha quattro anni. // Tengo un perro. Se llama Biscotto y tiene cuatro años.
È marrone, con le orecchie lunghe. Mangia tutto, anche le scarpe! // Es marrón, con las orejas largas. ¡Se lo come todo, hasta los zapatos!
La mattina andiamo al parco insieme. // Por la mañana vamos juntos al parque.
Di notte dorme sul mio letto, ma mia madre non lo sa. // Por la noche duerme en mi cama, pero mi madre no lo sabe.
?¿Cómo tiene las orejas? // Largas // Blancas y cortas // Pequeñas // Marrones y cortas // «Con le orecchie lunghe».
?¿Qué no sabe la madre? // Dónde duerme el perro // Cómo se llama el perro // Cuántos años tiene // Que va al parque por la mañana // «Dorme sul mio letto, ma mia madre non lo sa».
#L // L’orario del negozio
Panificio Rossi. Siamo aperti dal martedì alla domenica. // Panadería Rossi. Abrimos de martes a domingo.
Dalle sette all’una e dalle cinque alle otto di sera. // De siete a una y de cinco a ocho de la tarde.
La domenica siamo aperti solo la mattina. // Los domingos abrimos solo por la mañana.
Ad agosto siamo in vacanza. Buon mare a tutti! // En agosto estamos de vacaciones. ¡Buena playa a todos!
?¿Qué día cierra siempre la panadería? // El lunes // El martes // El domingo entero // El sábado por la tarde // Abre «dal martedì alla domenica»: falta el lunes.
?Son las tres de la tarde de un jueves. ¿Está abierta? // No, abre a las cinco // Sí, hasta las ocho // No, los jueves cierra siempre // Sí, abre todo el día // Cierra de la una a las cinco.
#L // La nuova casa di Sara
Cara zia, ecco la mia nuova casa! È piccola ma bella. // Querida tía: ¡esta es mi nueva casa! Es pequeña pero bonita.
C’è una cucina gialla, un bagno e una camera. // Hay una cocina amarilla, un baño y una habitación.
Dalla finestra vedo un fiume e tre ponti. // Desde la ventana veo un río y tres puentes.
Non ho ancora le sedie: mangio sul divano! // Todavía no tengo sillas: ¡como en el sofá!
?¿De qué color es la cocina? // Amarilla // Azul // Blanca // Verde // «Una cucina gialla».
?¿Por qué come en el sofá? // No tiene sillas // La cocina es muy pequeña // Ve mejor el río // Le gusta ver la tele // «Non ho ancora le sedie».
#L // Il compleanno di Nico
Oggi Nico compie sette anni. // Hoy Nico cumple siete años.
Alla festa ci sono otto bambini e una torta al cioccolato. // En la fiesta hay ocho niños y una tarta de chocolate.
Il nonno gli regala una bicicletta rossa. // El abuelo le regala una bicicleta roja.
Nico è molto felice, ma la sua sorellina mangia la torta prima di tutti! // Nico está muy contento, pero su hermanita se come la tarta antes que nadie.
?¿Cuántos años cumple Nico? // Siete // Ocho // Seis // Diecisiete // «Compie sette anni». Ocho son los niños.
?¿Quién le regala la bicicleta? // Su abuelo // Su hermana pequeña // Sus padres // Los ocho niños // «Il nonno gli regala una bicicletta rossa».
#L // Lista della spesa
Per stasera: un chilo di pomodori, due cipolle e il basilico. // Para esta noche: un kilo de tomates, dos cebollas y la albahaca.
Mezzo chilo di pasta e il formaggio. // Medio kilo de pasta y el queso.
Niente latte: in frigo ce n’è tanto. // Nada de leche: en la nevera hay mucha.
E un gelato per te, amore. Grazie! // Y un helado para ti, cariño. ¡Gracias!
?¿Qué no hace falta comprar? // Leche // Cebollas // Queso // Albahaca // «Niente latte».
?¿Cuánta pasta tiene que comprar? // Medio kilo // Un kilo // Dos kilos // Un paquete pequeño // «Mezzo chilo di pasta».
#L // In treno con noi
Benvenuti a bordo! Questo treno va da Torino a Genova. // ¡Bienvenidos a bordo! Este tren va de Turín a Génova.
Il bar è nella carrozza numero tre. // El bar está en el vagón número tres.
Il bagno è in fondo a ogni carrozza. // El baño está al final de cada vagón.
Per favore, parlate piano al telefono. Buon viaggio! // Por favor, hablen bajo por teléfono. ¡Buen viaje!
?¿Dónde está el bar? // En el vagón tres // En todos los vagones // Al final del tren // En la estación de Génova // «Nella carrozza numero tre».
?¿Qué piden a los viajeros? // Hablar bajo // Apagar el teléfono // No ir al baño // Comer en el bar // «Parlate piano al telefono».
#L // La mia amica Lin
Lin è cinese e abita a Milano da due anni. // Lin es china y vive en Milán desde hace dos años.
Lavora in un ristorante e studia la sera. // Trabaja en un restaurante y estudia por la noche.
Parla tre lingue e balla benissimo il tango. // Habla tres idiomas y baila muy bien el tango.
Il sabato cuciniamo insieme: io faccio la pizza, lei i ravioli. // Los sábados cocinamos juntas: yo hago la pizza y ella los raviolis.
?¿Cuándo estudia Lin? // Por la noche // Los sábados // Por la mañana // No estudia // «Studia la sera».
?¿Qué cocina Lin? // Raviolis // Pizza // Arroz con verduras // Nada, trabaja demasiado // «Io faccio la pizza, lei i ravioli».
#L // Un cartello sulla porta
Torno subito! // ¡Vuelvo enseguida!
Sono al bar di fronte, prendo un caffè. // Estoy en el bar de enfrente, tomando un café.
Se hai fretta, chiama il 333 555 0178. // Si tienes prisa, llama al 333 555 0178.
Se non hai fretta, vieni a prendere un caffè anche tu. Gino // Si no tienes prisa, ven tú también a tomar un café. Gino
?¿Dónde está Gino? // En el bar // En su casa // Dentro, trabajando // De vacaciones // «Sono al bar di fronte».
?¿Qué hace quien tiene prisa? // Llamar por teléfono // Tomar un café // Entrar sin llamar // Volver otro día // «Se hai fretta, chiama».
#E // Ordinare un gelato
Gelataio: Ciao! Cono o coppetta? // ¡Hola! ¿Cucurucho o tarrina?
Lia: Un cono piccolo, per favore. // Un cucurucho pequeño, por favor.
Gelataio: Che gusti vuoi? // ¿Qué sabores quieres?
Lia: Limone e fragola. No, scusi: limone e cioccolato! // Limón y fresa. No, perdone: ¡limón y chocolate!
Gelataio: Ecco a te. Due euro e cinquanta. // Aquí tienes. Dos euros con cincuenta.
?¿Qué sabores elige al final? // Limón y chocolate // Limón y fresa // Fresa y chocolate // Solo limón // Cambia de idea: «No, scusi: limone e cioccolato».
?¿Cuánto cuesta? // 2,50 € // 2,15 € // 12,50 € // 5,20 € // «Due euro e cinquanta».
#E // Numero di telefono
Aldo: Mi dai il tuo numero? // ¿Me das tu número?
Greta: Certo: tre, quattro, sette, zero, zero, due. // Claro: tres, cuatro, siete, cero, cero, dos.
Aldo: Zero, zero, dodici? // ¿Cero, cero, doce?
Greta: No, due! Zero, zero, due. // ¡No, dos! Cero, cero, dos.
Aldo: Perfetto. Ti chiamo stasera. // Perfecto. Te llamo esta noche.
?¿Cómo termina el número de Greta? // En 002 // En 012 // En 0012 // En 200 // «Zero, zero, due».
?¿Cuándo la va a llamar? // Esta noche // Mañana por la noche // Ahora mismo // El domingo // «Ti chiamo stasera».
#E // Dove sono le chiavi?
Moglie: Amore, dove sono le chiavi della macchina? // Cariño, ¿dónde están las llaves del coche?
Marito: Sul tavolo, vicino al telefono. // En la mesa, al lado del teléfono.
Moglie: Non ci sono! // ¡No están!
Marito: Allora sono nella mia giacca. // Entonces están en mi chaqueta.
Moglie: E la giacca dov’è? // ¿Y dónde está la chaqueta?
Marito: In macchina… // En el coche…
?¿Dónde están las llaves? // En el coche, en la chaqueta // En la mesa, con el teléfono // Debajo de la mesa de la cocina // En el bolso de ella // Están en la chaqueta, y la chaqueta está en el coche.
?¿Qué buscan? // Las llaves del coche // Las llaves de casa // El teléfono // La chaqueta nueva // «Le chiavi della macchina».
#E // Al bar la mattina
Barista: Buongiorno, signor Aldo! Il solito? // ¡Buenos días, señor Aldo! ¿Lo de siempre?
Signor Aldo: No, oggi un tè, grazie. Dormo male. // No, hoy un té, gracias. Duermo mal.
Barista: E un cornetto? // ¿Y un cruasán?
Signor Aldo: Due! Uno per mia moglie. // ¡Dos! Uno para mi mujer.
?¿Qué bebe hoy? // Té // Café, como siempre // Leche // Nada // «Oggi un tè, grazie».
?¿Por qué pide dos cruasanes? // Uno es para su mujer // Tiene mucha hambre // Son muy pequeños // Uno es para mañana // «Uno per mia moglie».
#E // In taxi
Tassista: Buonasera, dove andiamo? // Buenas noches, ¿adónde vamos?
Turista: All’hotel Aurora, in via Dante. // Al hotel Aurora, en la calle Dante.
Tassista: Ma via Dante è qui! L’hotel è quello, a destra. // ¡Pero si la calle Dante es esta! El hotel es aquel, a la derecha.
Turista: Oh! Allora vado a piedi. Quant’è? // ¡Oh! Entonces voy andando. ¿Cuánto es?
Tassista: Niente, niente! Buona serata! // ¡Nada, nada! ¡Buenas noches!
?¿Dónde está el hotel? // Muy cerca, a la derecha // Lejos, hay que ir en taxi // En la calle de al lado // A la izquierda de la estación // «È quello, a destra».
?¿Cuánto paga el turista? // Nada // Diez euros // Dos euros // No se sabe // «Niente, niente!».
#E // La famiglia in foto
Ugo: Chi è questa signora con il cappello? // ¿Quién es esta señora del sombrero?
Dora: È mia nonna Ada. Ha novant’anni! // Es mi abuela Ada. ¡Tiene noventa años!
Ugo: E il ragazzo biondo? // ¿Y el chico rubio?
Dora: Mio cugino Max, abita a Berlino. // Mi primo Max, vive en Berlín.
Ugo: E tu dove sei? // ¿Y tú dónde estás?
Dora: Io faccio la foto! // ¡Yo hago la foto!
?¿Quién es Max? // Su primo // Su hermano // Su novio // Su tío de Berlín // «Mio cugino Max».
?¿Por qué no sale Dora? // Porque hace la foto // Porque está en Berlín // Porque lleva sombrero // Porque no le gustan las fotos // «Io faccio la foto!».
#E // Al mercato della frutta
Fruttivendolo: Prego, signora! // ¡Dígame, señora!
Signora: Un chilo di mele, per favore. Sono dolci? // Un kilo de manzanas, por favor. ¿Son dulces?
Fruttivendolo: Dolcissime! Ne provi una. // ¡Dulcísimas! Pruebe una.
Signora: Mmm, buona! Allora due chili. // Mmm, ¡qué buena! Entonces dos kilos.
Fruttivendolo: Sono quattro euro. // Son cuatro euros.
?¿Cuántos kilos compra? // Dos // Uno // Cuatro // Medio // Primero pide uno y, tras probarlas, dos.
?¿Por qué cambia de idea? // Están buenas // Están baratas // Vienen más invitados // No hay peras // «Mmm, buona! Allora due chili».
#E // Annuncio in spiaggia
Voce: Attenzione, attenzione! Al bar c’è un bambino che si chiama Teo. // ¡Atención, atención! En el bar hay un niño que se llama Teo.
Voce: Ha quattro anni, un costume verde e un cappello giallo. // Tiene cuatro años, un bañador verde y un gorro amarillo.
Voce: Mangia un gelato e aspetta la sua mamma. // Está comiendo un helado y espera a su mamá.
?¿De qué color es el bañador de Teo? // Verde // Amarillo // Rojo // Azul // «Un costume verde». Amarillo es el gorro.
?¿Dónde está Teo? // En el bar // En el agua // Con su madre // En el hotel // «Al bar c’è un bambino».
@2
#L // Una giornata senza telefono
Domenica ho lasciato il telefono a casa per tutto il giorno. Volevo fare una prova. // El domingo dejé el teléfono en casa todo el día. Quería hacer una prueba.
La mattina mi sentivo nervosa: lo cercavo sempre in tasca. // Por la mañana me sentía nerviosa: lo buscaba siempre en el bolsillo.
Poi ho chiesto la strada a una signora e abbiamo parlato per mezz’ora. // Luego pregunté el camino a una señora y hablamos media hora.
La sera avevo ventisette messaggi. Nessuno era importante! // Por la noche tenía veintisiete mensajes. ¡Ninguno era importante!
?Come si sentiva la mattina? // Nervosa // Molto tranquilla // Triste e sola // Stanca // «La mattina mi sentivo nervosa».
?Che cosa ha scoperto la sera? // Non aveva perso niente di importante // Aveva perso il telefono sulla strada di casa // Nessuno le aveva scritto // La signora l’aveva cercata per telefono // «Ventisette messaggi. Nessuno era importante».
#L // Istruzioni per il gatto
Ciao Fede, grazie perché ti occupi di Pallina! // Hola, Fede: ¡gracias por ocuparte de Pallina!
Deve mangiare due volte al giorno: la mattina le crocchette, la sera la scatoletta. // Tiene que comer dos veces al día: por la mañana las croquetas, por la noche la lata.
Non aprire mai la finestra della cucina: l’anno scorso è scappata sul tetto! // No abras nunca la ventana de la cocina: ¡el año pasado se escapó al tejado!
Se si nasconde sotto il letto, lasciala stare. Esce quando sente aprire il frigo. // Si se esconde debajo de la cama, déjala. Sale cuando oye abrir la nevera.
?Perché la finestra deve restare chiusa? // La gatta può scappare // Entra freddo in cucina // La finestra è rotta dall’anno scorso // Entrano altri gatti // «L’anno scorso è scappata sul tetto».
?Che cosa fa uscire Pallina da sotto il letto? // Il rumore del frigo // La voce di Fede // Una scatoletta vuota // La finestra aperta // «Esce quando sente aprire il frigo».
#L // Festa di quartiere
Sabato 20 giugno via dei Mille diventa una grande tavola! // ¡El sábado 20 de junio la calle dei Mille se convierte en una gran mesa!
Ogni famiglia porta un piatto da dividere con gli altri. Il comune offre le bevande. // Cada familia trae un plato para compartir con los demás. El ayuntamiento pone las bebidas.
Dalle nove ci sarà musica dal vivo e si potrà ballare fino a mezzanotte. // Desde las nueve habrá música en directo y se podrá bailar hasta medianoche.
Le macchine non potranno passare dalle sei di sera. Portate una sedia! // Los coches no podrán pasar desde las seis de la tarde. ¡Traed una silla!
?Che cosa deve portare ogni famiglia? // Del cibo e una sedia // Le bevande per tutti // Un tavolo e la musica // Dei soldi per il comune // «Un piatto da dividere» y «portate una sedia».
?Da che ora è chiusa la strada? // Dalle sei // Dalle nove // Da mezzanotte // Da mezzogiorno // «Le macchine non potranno passare dalle sei di sera».
#L // Come ho imparato a nuotare
Ho imparato a nuotare a trentacinque anni. Da bambino avevo paura dell’acqua. // Aprendí a nadar a los treinta y cinco años. De niño me daba miedo el agua.
Mia figlia, che ha sei anni, un giorno mi ha detto: «Papà, ti insegno io». // Mi hija, que tiene seis años, me dijo un día: «Papá, yo te enseño».
Siamo andati in piscina ogni sabato per tre mesi. Lei mi teneva la mano. // Fuimos a la piscina todos los sábados durante tres meses. Ella me daba la mano.
Adesso nuoto abbastanza bene, ma lei dice che devo ancora studiare! // Ahora nado bastante bien, ¡pero ella dice que todavía tengo que estudiar!
?Chi gli ha insegnato a nuotare? // Sua figlia // Un istruttore // Suo padre // Un amico della piscina // «Papà, ti insegno io».
?Perché non sapeva nuotare? // Aveva paura // Abitava lontano dal mare // Non aveva tempo per i corsi // Non gli piaceva lo sport // «Da bambino avevo paura dell’acqua».
#L // Mail all’albergo
Buongiorno, ho prenotato una camera doppia per due notti, dal 5 al 7 maggio. // Buenos días: he reservado una habitación doble para dos noches, del 5 al 7 de mayo.
Purtroppo il nostro volo arriva molto tardi, verso l’una di notte. È possibile entrare a quell’ora? // Por desgracia nuestro vuelo llega muy tarde, hacia la una de la madrugada. ¿Es posible entrar a esa hora?
Vorrei anche sapere se c’è un parcheggio e se accettate cani piccoli. // También querría saber si hay aparcamiento y si aceptan perros pequeños.
Grazie e a presto, Paola Ferri // Gracias y hasta pronto, Paola Ferri
?Qual è il problema di Paola? // Arriva di notte // Non ha prenotato // Vuole restare più giorni // Il suo volo è stato cancellato // «Verso l’una di notte».
?Con chi viaggia, forse, Paola? // Con un cane // Con un bambino piccolo // Con un gruppo di colleghi // Con i suoi genitori // Pregunta «se accettate cani piccoli».
#L // Oroscopo della settimana
Ariete: questa settimana sarai pieno di energia, ma dovrai dormire di più. // Aries: esta semana estarás lleno de energía, pero tendrás que dormir más.
Toro: riceverai una notizia da lontano. Controlla la posta! // Tauro: recibirás una noticia de lejos. ¡Mira el correo!
Gemelli: spenderai troppo. Lascia la carta a casa. // Géminis: gastarás demasiado. Deja la tarjeta en casa.
Cancro: qualcuno ti inviterà a cena. Porta un dolce e non parlare di lavoro. // Cáncer: alguien te invitará a cenar. Lleva un postre y no hables de trabajo.
?Chi deve fare attenzione ai soldi? // I Gemelli // L’Ariete // Il Toro // Il Cancro // «Spenderai troppo».
?Che cosa succederà al Cancro? // Mangerà da qualcuno // Cambierà lavoro // Riceverà una lettera da lontano // Cucinerà per gli amici // «Qualcuno ti inviterà a cena».
#L // La vecchia foto
In cucina c’è una foto del 1962. Mio nonno aveva vent’anni e lavorava in una fabbrica di Torino. // En la cocina hay una foto de 1962. Mi abuelo tenía veinte años y trabajaba en una fábrica de Turín.
Nella foto porta una giacca elegante, ma non era sua: l’aveva presa in prestito. // En la foto lleva una chaqueta elegante, pero no era suya: se la habían prestado.
Voleva mandare la foto a mia nonna, che viveva in Calabria, per fare bella figura. // Quería mandarle la foto a mi abuela, que vivía en Calabria, para quedar bien.
Lei ha risposto: «Bella giacca. Ma quando torni?». // Ella contestó: «Bonita chaqueta. Pero ¿cuándo vuelves?».
?Di chi era la giacca? // Di un’altra persona // Del nonno // Della nonna // Della fabbrica di Torino // «Non era sua: l’aveva presa in prestito».
?Che cosa interessava alla nonna? // Il suo ritorno // La giacca nuova // Il lavoro in fabbrica // Una foto più grande // «Ma quando torni?».
#L // Consigli per dormire bene
Vai a letto sempre alla stessa ora, anche il fine settimana. // Acuéstate siempre a la misma hora, también el fin de semana.
Dopo le quattro del pomeriggio non bere caffè. // Después de las cuatro de la tarde no tomes café.
La camera deve essere buia e fresca. Lascia il telefono in un’altra stanza. // La habitación debe estar oscura y fresca. Deja el teléfono en otra habitación.
Se dopo venti minuti non dormi, alzati e leggi qualcosa di noioso. Il manuale della lavatrice è perfetto! // Si después de veinte minutos no te duermes, levántate y lee algo aburrido. ¡El manual de la lavadora es perfecto!
?Quando si può bere il caffè? // La mattina // Prima di andare a letto // Verso le sei di sera // Mai // No después de las cuatro de la tarde.
?Perché il manuale della lavatrice è «perfetto»? // Perché è noioso // Perché è utile in casa // Perché è breve // Perché ha molte immagini // «Leggi qualcosa di noioso».
#E // Dal parrucchiere
Parrucchiere: Allora, che cosa facciamo oggi? // Bueno, ¿qué hacemos hoy?
Silvia: Vorrei tagliarli un po’, solo le punte. // Querría cortármelo un poco, solo las puntas.
Parrucchiere: Solo le punte? Con il suo viso starebbe bene corto! // ¿Solo las puntas? ¡Con su cara le quedaría bien corto!
Silvia: L’ultima volta mi ha detto la stessa cosa e ho pianto per una settimana. // La última vez me dijo lo mismo y lloré una semana.
Parrucchiere: Va bene, va bene: solo le punte. // Vale, vale: solo las puntas.
?Che cosa vuole Silvia? // Un taglio piccolo // I capelli molto corti // Un colore nuovo // Solo lavare i capelli // «Solo le punte».
?Com’è andata l’ultima volta? // Male // Benissimo // È venuta un’amica // Il parrucchiere era in vacanza // «Ho pianto per una settimana».
#E // Ritardo alla stazione
Altoparlante: Attenzione. Il treno regionale per Verona delle 16 e 20 viaggia con quaranta minuti di ritardo. // Atención. El tren regional a Verona de las 16:20 circula con cuarenta minutos de retraso.
Altoparlante: Partirà dal binario 2 e non dal binario 5. // Saldrá del andén 2 y no del andén 5.
Altoparlante: I viaggiatori per Brescia possono prendere l’autobus davanti alla stazione. // Los viajeros a Brescia pueden tomar el autobús delante de la estación.
?A che ora partirà, più o meno, il treno? // Alle cinque // Alle quattro e venti // Alle quattro e quaranta // Alle sei // 16:20 más cuarenta minutos son las 17:00.
?Che cosa è cambiato, oltre all’ora? // Il binario // La città di arrivo // Il prezzo del biglietto // Il tipo di treno // «Dal binario 2 e non dal binario 5».
#E // Che cosa facciamo stasera?
Gaia: Stasera andiamo al cinema? // ¿Esta noche vamos al cine?
Pietro: Ci siamo andati ieri! Perché non restiamo a casa? // ¡Fuimos ayer! ¿Por qué no nos quedamos en casa?
Gaia: A casa ci siamo sempre. E se andassimo a ballare? // En casa estamos siempre. ¿Y si fuéramos a bailar?
Pietro: Con questo ginocchio? Il medico mi ha detto di riposare. // ¿Con esta rodilla? El médico me ha dicho que descanse.
Gaia: Allora invitiamo i vicini e giochiamo a carte. // Entonces invitamos a los vecinos y jugamos a las cartas.
Pietro: Affare fatto! Ma stavolta non bari. // ¡Trato hecho! Pero esta vez no hagas trampas.
?Che cosa fanno alla fine? // Giocano a carte // Vanno a ballare // Tornano al cinema // Vanno dal medico // «Invitiamo i vicini e giochiamo a carte».
?Perché Pietro non vuole ballare? // Gli fa male il ginocchio // Ha ballato troppo ieri // Non sa ballare bene // Preferisce i film // «Con questo ginocchio?».
#E // All’ufficio postale
Impiegata: Il prossimo! Numero cinquantotto! // ¡El siguiente! ¡Número cincuenta y ocho!
Signor Landi: Eccomi. Vorrei spedire questo pacco in Argentina. // Aquí estoy. Querría enviar este paquete a Argentina.
Impiegata: Che cosa c’è dentro? // ¿Qué hay dentro?
Signor Landi: Un maglione e un salame. // Un jersey y un salami.
Impiegata: Il maglione sì, il salame no: la carne non si può spedire. // El jersey sí, el salami no: la carne no se puede enviar.
Signor Landi: Peccato. Lo vuole lei? // Lástima. ¿Lo quiere usted?
?Che cosa può spedire il signor Landi? // Solo il maglione // Solo il salame // Tutto il pacco // Niente // «Il maglione sì, il salame no».
?Che cosa fa con il salame? // Lo offre all’impiegata // Lo spedisce lo stesso // Lo mangia subito // Lo riporta a casa // «Lo vuole lei?».
#E // Il mio vicino famoso
Rita: Sai chi abita nel mio palazzo? Il signor Mori, quello della televisione! // ¿Sabes quién vive en mi edificio? ¡El señor Mori, el de la tele!
Enzo: Quello delle previsioni del tempo? // ¿El del tiempo?
Rita: Sì! Ieri l’ho incontrato in ascensore. Aveva l’ombrello, e io no. // ¡Sí! Ayer me lo encontré en el ascensor. Llevaba paraguas, y yo no.
Enzo: E ha piovuto? // ¿Y llovió?
Rita: Nemmeno una goccia! // ¡Ni una gota!
?Che lavoro fa il signor Mori? // Presenta il meteo // Vende ombrelli // Fa l’attore // Ripara ascensori // «Quello delle previsioni del tempo».
?Perché la storia è divertente? // L’esperto ha sbagliato // Rita si è bagnata // L’ascensore si è rotto // Mori non salutava // Llevaba paraguas y no cayó ni una gota.
#E // Comprare le scarpe
Commessa: Che numero porta? // ¿Qué número calza?
Ivo: Il quarantadue. Però queste mi stanno strette. // El cuarenta y dos. Pero estas me aprietan.
Commessa: Provi il quarantatré. Come vanno? // Pruebe el cuarenta y tres. ¿Qué tal?
Ivo: Molto meglio! Sono in sconto? // ¡Mucho mejor! ¿Están rebajadas?
Commessa: No, ma se ne compra due paia, il secondo costa la metà. // No, pero si compra dos pares, el segundo cuesta la mitad.
Ivo: Ho solo due piedi, grazie. // Solo tengo dos pies, gracias.
?Che numero va bene a Ivo? // Il 43 // Il 42 // Il 44 // Il 33 // «Provi il quarantatré. — Molto meglio!».
?Quante paia compra? // Uno // Due // Nessuno // Tre // «Ho solo due piedi»: no quiere el segundo par.
#E // Messaggio della maestra
Maestra: Buongiorno, sono la maestra Carla. Domani andiamo in gita al castello. // Buenos días, soy la maestra Carla. Mañana vamos de excursión al castillo.
Maestra: I bambini devono arrivare alle otto meno un quarto, non alle otto e mezza come sempre. // Los niños tienen que llegar a las ocho menos cuarto, no a las ocho y media como siempre.
Maestra: Servono un panino, una bottiglia d’acqua e le scarpe comode. // Hacen falta un bocadillo, una botella de agua y zapatos cómodos.
Maestra: Se piove, andremo al museo. Niente tablet, per favore! // Si llueve, iremos al museo. ¡Nada de tabletas, por favor!
?A che ora devono arrivare domani? // Alle 7:45 // Alle 8:30 // Alle 8:15 // Alle 8:00 // «Alle otto meno un quarto».
?Che cosa succede se piove? // Cambiano posto // Restano a casa // La gita è un altro giorno // Entrano nel castello // «Se piove, andremo al museo».
#E // Al telefono con l’idraulico
Signora Pini: Pronto? Ho un problema: il lavandino perde e c’è acqua dappertutto! // ¿Diga? Tengo un problema: ¡el lavabo pierde y hay agua por todas partes!
Idraulico: Ha chiuso il rubinetto generale? // ¿Ha cerrado la llave general?
Signora Pini: E dov’è? // ¿Y dónde está?
Idraulico: Di solito è sotto la cucina o in bagno. // Suele estar debajo de la cocina o en el baño.
Signora Pini: Trovato! Ecco, si è fermata. Quando può venire? // ¡Lo encontré! Ya, se ha parado. ¿Cuándo puede venir?
Idraulico: Tra un’ora. Intanto prenda uno straccio! // Dentro de una hora. Mientras tanto, ¡coja un trapo!
?Che cosa deve fare subito la signora? // Chiudere l’acqua // Cambiare il lavandino // Uscire di casa // Chiamare un altro idraulico // «Ha chiuso il rubinetto generale?».
?Quando arriva l’idraulico? // Fra un’ora // Subito // Domani mattina // Dopo cena // «Tra un’ora».
@3
#L // Il condominio dei gelsomini
Nel nostro palazzo, fino a due anni fa, ci si salutava appena. Poi la signora del primo piano ha piantato un gelsomino nel cortile, senza chiedere il permesso a nessuno. // En nuestro edificio, hasta hace dos años, apenas nos saludábamos. Luego la señora del primero plantó un jazmín en el patio sin pedir permiso a nadie.
In assemblea si è discusso per un’ora: c’era chi temeva le api e chi pensava alla bolletta dell’acqua. // En la junta se discutió una hora: unos temían a las abejas y otros pensaban en la factura del agua.
Intanto, però, la pianta cresceva, e la sera il profumo entrava da tutte le finestre, anche da quelle dei contrari. // Pero mientras tanto la planta crecía, y por la noche el aroma entraba por todas las ventanas, también por las de quienes estaban en contra.
Oggi i gelsomini sono sette. Li annaffiamo a turno e il più puntuale è proprio il signore che voleva chiamare l’avvocato. // Hoy los jazmines son siete. Los regamos por turnos y el más puntual es precisamente el señor que quería llamar al abogado.
?Che cosa ha fatto la signora? // Ha messo una pianta senza permesso // Ha chiamato l’avvocato del condominio // Ha tolto i fiori dal cortile comune // Ha pagato l’acqua di tutti // «Ha piantato un gelsomino… senza chiedere il permesso».
?Di che cosa avevano paura alcuni vicini? // Degli insetti // Del rumore // Dei ladri // Del profumo troppo forte // «C’era chi temeva le api».
?Che cosa è cambiato nel signore contrario? // Adesso cura i fiori // Ha lasciato il palazzo // Non viene più in assemblea // Ha piantato un albero più grande // Es el más puntual regando.
#L // Reclamo in biblioteca
Gentile biblioteca, ho ricevuto una lettera in cui mi chiedete di restituire «Il barone rampante», preso in prestito il 3 marzo. // Estimada biblioteca: he recibido una carta en la que me piden que devuelva «El barón rampante», prestado el 3 de marzo.
Credo che ci sia un errore, perché l’ho riportato due settimane fa e l’ho messo nella cassetta esterna, dato che eravate chiusi. // Creo que hay un error, porque lo devolví hace dos semanas y lo dejé en el buzón exterior, ya que estaban cerrados.
Vi prego quindi di controllare se per caso è finito sullo scaffale senza essere registrato: a me è già successo. // Les ruego, pues, que comprueben si por casualidad ha acabado en la estantería sin registrarse: ya me ha pasado.
Nel frattempo vorrei sapere se posso prendere altri libri. Cordiali saluti, Ivano Testa // Mientras tanto querría saber si puedo llevarme otros libros. Un cordial saludo, Ivano Testa
?Perché scrive Ivano? // Dice di aver già reso il libro // Ha perso il libro che cercavano // Vuole tenere il libro ancora un mese // Non ha mai preso quel libro in prestito // «L’ho riportato due settimane fa».
?Perché ha usato la cassetta esterna? // La biblioteca era chiusa // Aveva troppi libri // Aveva paura di una multa // Glielo aveva chiesto l’impiegata // «Dato che eravate chiusi».
?Che cosa suggerisce di fare? // Cercare il libro sullo scaffale // Comprare una copia nuova // Cambiare la cassetta esterna // Chiamare la polizia // «Controllare se per caso è finito sullo scaffale».
#L // Un mese da cameriera
Prima di cominciare l’università ho lavorato un mese in un ristorante sul lago. Pensavo che portare piatti fosse facile. // Antes de empezar la universidad trabajé un mes en un restaurante junto al lago. Pensaba que llevar platos era fácil.
Il primo giorno ho versato il vino sulla camicia di un cliente. Lui ha detto: «Meno male che era bianco». // El primer día derramé el vino en la camisa de un cliente. Él dijo: «Menos mal que era blanco».
Ho imparato a riconoscere le persone da come chiedono il conto: c’è chi fa un gesto, chi fischia e chi aspetta un’ora per educazione. // Aprendí a reconocer a las personas por cómo piden la cuenta: hay quien hace un gesto, quien silba y quien espera una hora por educación.
Con quello che ho guadagnato ho comprato un computer. Ma la cosa più utile che mi è rimasta è un’altra: lascio sempre la mancia. // Con lo que gané compré un ordenador. Pero lo más útil que me queda es otra cosa: siempre dejo propina.
?Come ha reagito il cliente bagnato? // Con umorismo // Con rabbia // Chiedendo i soldi della camicia // Andandosene senza pagare // «Meno male che era bianco».
?Da che cosa riconosceva le persone? // Da come chiedevano il conto // Dai piatti che ordinavano // Da quanta mancia lasciavano sul tavolo // Dalla camicia che portavano // «Da come chiedono il conto».
?Perché adesso lascia sempre la mancia? // Sa quanto è duro quel lavoro // Ha molti soldi da parte // È obbligatorio nei ristoranti sul lago // Glielo ha chiesto il suo vecchio capo // Lo aprendió trabajando allí.
#L // Il sentiero delle lanterne
Ogni ultimo venerdì di ottobre, nel paese di Montefosco, si spengono tutte le luci e si cammina nel bosco con le lanterne. // Cada último viernes de octubre, en el pueblo de Montefosco, se apagan todas las luces y se camina por el bosque con faroles.
La tradizione nasce da una storia vera: nel 1911 una bambina si perse nella nebbia e tutto il paese uscì a cercarla. // La tradición nace de una historia real: en 1911 una niña se perdió en la niebla y todo el pueblo salió a buscarla.
La ritrovarono all’alba, addormentata vicino a una fonte, con un cane che nessuno aveva mai visto. // La encontraron al amanecer, dormida junto a una fuente, con un perro que nadie había visto nunca.
Si cammina in silenzio fino alla fonte; lì si mangiano castagne e si lascia sempre qualcosa per il cane. // Se camina en silencio hasta la fuente; allí se comen castañas y siempre se deja algo para el perro.
?Che cosa si ricorda con questa festa? // La ricerca di una bambina // La fine della raccolta delle castagne // L’arrivo della luce elettrica // Un incendio nel bosco // «Una bambina si perse nella nebbia e tutto il paese uscì a cercarla».
?Che cosa c’era di misterioso? // Un cane sconosciuto // Una lanterna accesa // La fonte nel bosco // Una voce nella nebbia // «Un cane che nessuno aveva mai visto».
?Come si cammina? // Senza parlare // Cantando insieme // Di corsa // Con il proprio cane // «Si cammina in silenzio».
#L // Comprare usato: guida pratica
Comprare vestiti usati fa bene al portafoglio e all’ambiente, ma bisogna farlo con un po’ di metodo. // Comprar ropa usada es bueno para el bolsillo y para el medio ambiente, pero hay que hacerlo con un poco de método.
Prima di uscire, aprite l’armadio: così eviterete di comprare la quinta camicia azzurra. // Antes de salir, abrid el armario: así evitaréis comprar la quinta camisa azul.
In negozio guardate le cuciture, le zip e la zona sotto le braccia. Una macchia si può togliere, un tessuto consumato no. // En la tienda mirad las costuras, las cremalleras y la zona de las axilas. Una mancha se puede quitar; un tejido gastado, no.
Infine, fatevi la domanda più difficile: lo comprereste anche se costasse il doppio? Se la risposta è no, vi piace il prezzo, non il vestito. // Por último, haceos la pregunta más difícil: ¿lo compraríais aunque costara el doble? Si la respuesta es no, os gusta el precio, no la prenda.
?Perché bisogna guardare nell’armadio? // Per non comprare doppioni // Per fare spazio ai vestiti nuovi // Per scegliere che cosa vendere // Per trovare le macchie // «Eviterete di comprare la quinta camicia azzurra».
?Quale difetto è più grave? // Il tessuto consumato // Una macchia // Un bottone mancante // Un colore fuori moda // «Una macchia si può togliere, un tessuto consumato no».
?A che cosa serve l’ultima domanda? // A capire se il vestito piace davvero // A ottenere uno sconto maggiore dal negoziante // A calcolare il prezzo giusto // A scegliere la taglia // «Vi piace il prezzo, non il vestito».
#L // La scuola sull’isola
Sull’isola abitano ottanta persone e la scuola ha tre alunni: due fratelli e la figlia del farista. // En la isla viven ochenta personas y la escuela tiene tres alumnos: dos hermanos y la hija del farero.
La maestra arriva con la barca il lunedì e riparte il venerdì, se il mare lo permette. L’inverno scorso è rimasta bloccata per dodici giorni. // La maestra llega en barco el lunes y se va el viernes, si el mar lo permite. El invierno pasado se quedó aislada doce días.
Le lezioni di scienze si fanno sugli scogli e quelle di ginnastica dove c’è meno vento. // Las clases de ciencias se dan en las rocas y las de gimnasia donde hay menos viento.
Il ministero vorrebbe chiuderla perché costa troppo. «Se chiude la scuola», dice il sindaco, «dopo un anno chiude l’isola». // El ministerio querría cerrarla porque cuesta demasiado. «Si cierra la escuela», dice el alcalde, «un año después cierra la isla».
?Da che cosa dipende il ritorno a casa della maestra? // Dalle condizioni del mare // Dal numero degli alunni // Dal permesso del sindaco // Dall’orario delle lezioni di scienze // «Se il mare lo permette».
?Perché la scuola rischia di chiudere? // È troppo cara // Non ha insegnanti // L’edificio è pericoloso // Gli alunni si sono trasferiti // «Il ministero vorrebbe chiuderla perché costa troppo».
?Che cosa vuole dire il sindaco? // Senza scuola le famiglie partirebbero // L’isola sarà venduta al ministero // La scuola è l’edificio più bello dell’isola // I turisti non verrebbero più // Sin escuela, el pueblo se vaciaría.
#L // Forum: odio la palestra
Tommi88: Ragazzi, mi sono iscritto in palestra a gennaio e ci sono andato tre volte. Ho pagato per un anno. Che faccio? // Tommi88: Chicos, me apunté al gimnasio en enero y he ido tres veces. He pagado un año. ¿Qué hago?
Lunastorta: Smetti di fare i conti: quei soldi sono andati. Trova uno sport che ti diverta, altrimenti succederà di nuovo. // Lunastorta: Deja de echar cuentas: ese dinero ya se fue. Busca un deporte que te divierta; si no, volverá a pasar.
Nonno_Ezio: Io ho 74 anni e vado a ballare. Nessuno mi deve convincere. // Nonno_Ezio: Yo tengo 74 años y voy a bailar. Nadie tiene que convencerme.
Tommi88: Ezio, dove balli? Ho ancora le scarpe nuove. // Tommi88: Ezio, ¿dónde bailas? Todavía tengo las zapatillas nuevas.
?Qual è il problema di Tommi? // Paga una palestra che non usa // Non riesce a iscriversi in palestra // Si è fatto male facendo sport // Non trova scarpe adatte // Ha pagado un año y ha ido tres veces.
?Che cosa consiglia Lunastorta? // Scegliere un’attività piacevole // Chiedere indietro i soldi alla palestra // Andarci ogni giorno per abitudine // Fare meglio i conti // «Trova uno sport che ti diverta».
?Che cosa farà forse Tommi? // Andrà a ballare // Venderà le scarpe // Tornerà in palestra con Ezio // Lascerà il forum // «Ezio, dove balli?».
#L // Ritratto di un’inventrice
Da bambina Delia smontava le radio di casa. Ogni tanto riusciva anche a rimontarle. // De niña Delia desmontaba las radios de casa. De vez en cuando conseguía incluso volver a montarlas.
A cinquant’anni, mentre curava sua madre che non vedeva più bene, ha costruito un cucchiaio che vibra quando la pentola è troppo calda. // A los cincuenta, mientras cuidaba de su madre, que ya no veía bien, construyó una cuchara que vibra cuando la olla está demasiado caliente.
Le aziende a cui lo ha proposto hanno risposto che il mercato era piccolo. Lei lo ha messo online, spiegando a tutti come farlo in casa. // Las empresas a las que se lo propuso contestaron que el mercado era pequeño. Ella lo puso en internet, explicando a todos cómo hacerlo en casa.
Oggi lo usano in undici Paesi. Non ci ha guadagnato un euro, ma riceve molte cartoline. // Hoy se usa en once países. No ha ganado ni un euro, pero recibe muchas postales.
?Per chi ha creato il cucchiaio? // Per sua madre // Per un’azienda // Per i bambini // Per i cuochi dei ristoranti // «Mentre curava sua madre che non vedeva più bene».
?Che cosa hanno risposto le aziende? // Che pochi lo avrebbero comprato // Che il progetto era pericoloso // Che lo facevano già in undici Paesi // Che costava troppo produrlo // «Il mercato era piccolo».
?Come ha diffuso l’invenzione? // Regalando le istruzioni // Vendendola nei mercati // Aprendo una fabbrica // Con la pubblicità in televisione // «Spiegando a tutti come farlo in casa».
#E // Scegliere l’università
Padre: Hai deciso? Entro venerdì bisogna iscriversi. // ¿Te has decidido? Hay que matricularse antes del viernes.
Chiara: Sono indecisa tra biologia e cucina. // Dudo entre biología y cocina.
Padre: Cucina? Ma se bruci anche l’insalata! // ¿Cocina? ¡Pero si quemas hasta la ensalada!
Chiara: Appunto, lì imparerei. Biologia la studio già da sola. // Precisamente, allí aprendería. La biología ya la estudio por mi cuenta.
Padre: Non è un ragionamento stupido. E tua madre che ne pensa? // No es un razonamiento tonto. ¿Y qué opina tu madre?
Chiara: Dice che, qualunque cosa scelga, la domenica cucina lei. // Dice que, elija lo que elija, los domingos cocina ella.
?Fra che cosa è indecisa Chiara? // Scienze e cucina // Medicina e biologia // Lavoro e università // Due città diverse // «Tra biologia e cucina».
?Perché pensa di scegliere cucina? // Perché non la sa fare // Perché glielo consiglia la madre // Perché è più facile di biologia // Perché la studia già da sola // «Lì imparerei».
?Come risponde la madre? // Con una battuta // Con un divieto // Non risponde // Con un consiglio preciso // «Qualunque cosa scelga, la domenica cucina lei».
#E // Il telegiornale dei ragazzi
Conduttrice: Buongiorno a tutti! Oggi parliamo di una scuola di Bari dove i voti sono scomparsi. // ¡Buenos días a todos! Hoy hablamos de un colegio de Bari donde las notas han desaparecido.
Conduttrice: Non li ha rubati nessuno: gli insegnanti hanno deciso di scrivere, al loro posto, un commento per ogni compito. // No las ha robado nadie: los profesores han decidido escribir, en su lugar, un comentario para cada tarea.
Conduttrice: Secondo i ragazzi si impara di più, perché finalmente si legge che cosa si è sbagliato. Qualche genitore, invece, è preoccupato. // Según los chicos se aprende más, porque por fin se lee en qué te has equivocado. Algún padre, en cambio, está preocupado.
Conduttrice: L’esperimento durerà fino a giugno; poi decideranno gli stessi studenti, votando. Sì, votando: l’ironia non è sfuggita a nessuno! // El experimento durará hasta junio; luego decidirán los propios estudiantes, votando. Sí, votando: ¡la ironía no se le ha escapado a nadie!
?Che cosa ha cambiato la scuola? // Ha sostituito i voti con dei commenti // Ha tolto i compiti da fare a casa // Ha permesso agli alunni di dare i voti // Ha chiuso fino a giugno // «Al loro posto, un commento per ogni compito».
?Perché ai ragazzi piace? // Capiscono i propri errori // Studiano molto meno // I genitori sono contenti // Finiscono prima le lezioni // «Si legge che cosa si è sbagliato».
?Chi deciderà alla fine? // Gli alunni // I genitori // Gli insegnanti di Bari // Il ministero // «Decideranno gli stessi studenti».
#E // Un appuntamento al buio
Nadia: Allora? Com’era? // ¿Y bien? ¿Cómo era?
Elisa: Gentile, puntuale, simpatico… // Amable, puntual, simpático…
Nadia: Ma? C’è sempre un «ma». // ¿Pero? Siempre hay un «pero».
Elisa: Ha parlato della sua ex per due ore. Alla fine volevo conoscere lei. // Habló de su ex dos horas. Al final quería conocerla a ella.
Nadia: Poverino! Lo rivedrai? // ¡Pobrecillo! ¿Volverás a verlo?
Elisa: Come amico, sì. Gli ho consigliato di telefonarle. // Como amigo, sí. Le he aconsejado que la llame.
?Qual era il difetto dell’uomo? // Pensava ancora a un’altra // Era arrivato in ritardo // Non parlava quasi mai // Era poco educato // «Ha parlato della sua ex per due ore».
?Che cosa gli ha consigliato Elisa? // Di chiamare la ex // Di cercare un’amica nuova // Di parlare di meno // Di uscire con Nadia // «Gli ho consigliato di telefonarle».
?Che rapporto avranno? // Di amicizia // D’amore // Di lavoro // Nessuno // «Come amico, sì».
#E // Visita alla fabbrica di cioccolato
Guida: Mettete la cuffia, per favore. Qui dentro ci sono ventotto gradi, perché il cioccolato non deve diventare duro. // Pónganse el gorro, por favor. Aquí dentro hay veintiocho grados, porque el chocolate no debe endurecerse.
Visitatore: Quanto ne producete al giorno? // ¿Cuánto producen al día?
Guida: Circa due tonnellate. Ma a dicembre il doppio. // Unas dos toneladas. Pero en diciembre, el doble.
Visitatore: E chi lavora qui può mangiarne? // ¿Y quien trabaja aquí puede comer?
Guida: Quanto ne vuole. Dopo la prima settimana non ne vuole più nessuno. // Todo lo que quiera. Después de la primera semana ya no quiere nadie.
Visitatore: Io resisterei almeno un mese! // ¡Yo aguantaría por lo menos un mes!
?Perché fa caldo? // Per tenere morbido il cioccolato // Perché è dicembre // Perché le macchine sono vecchie // Per far asciugare le cuffie // «Il cioccolato non deve diventare duro».
?Quanto cioccolato si produce a dicembre? // Quattro tonnellate al giorno // Due tonnellate al giorno // Ventotto tonnellate al giorno // Due tonnellate al mese // El doble de dos toneladas.
?Che cosa succede ai lavoratori? // Si stancano del cioccolato // Ingrassano tutti in un mese // Lo portano a casa di nascosto // Non possono assaggiarlo // «Dopo la prima settimana non ne vuole più nessuno».
#E // Segreteria del medico
Voce: Avete chiamato lo studio della dottoressa Sala. Lo studio è chiuso fino a lunedì. // Han llamado a la consulta de la doctora Sala. La consulta está cerrada hasta el lunes.
Voce: Per le ricette, mandate una mail indicando nome, cognome e medicina: saranno pronte entro due giorni. // Para las recetas, envíen un correo indicando nombre, apellidos y medicamento: estarán listas en dos días.
Voce: Per i casi urgenti ma non gravi, rivolgetevi alla guardia medica di via Po, aperta anche di notte. // Para casos urgentes pero no graves, acudan al servicio de guardia de la calle Po, abierto también por la noche.
Voce: Se è grave, non lasciate un messaggio: chiamate subito il 118. // Si es grave, no dejen mensaje: llamen enseguida al 118.
?Come si chiede una ricetta? // Per posta elettronica // Lasciando un messaggio in segreteria // Andando in via Po // Telefonando lunedì // «Mandate una mail».
?Che cosa fa chi sta male di notte, ma non è grave? // Va in via Po // Chiama il 118 // Aspetta fino a lunedì // Scrive alla dottoressa // «Rivolgetevi alla guardia medica di via Po».
?Quando sono pronte le ricette? // In due giorni al massimo // Ogni lunedì mattina // Il giorno stesso // Dopo una settimana // «Entro due giorni».
#E // Il coinquilino ordinato
Stefano: Fabio, possiamo parlare dei piatti? // Fabio, ¿podemos hablar de los platos?
Fabio: Quali piatti? // ¿Qué platos?
Stefano: Quelli che sono nel lavandino da mercoledì. Ormai hanno una vita loro. // Los que llevan en el fregadero desde el miércoles. Ya tienen vida propia.
Fabio: Li stavo lasciando in ammollo! // ¡Los estaba dejando en remojo!
Stefano: Per cinque giorni? Senti, facciamo così: chi cucina non lava. // ¿Cinco días? Mira, hagamos una cosa: quien cocina no friega.
Fabio: Perfetto! Da domani cucino sempre io. // ¡Perfecto! Desde mañana cocino siempre yo.
Stefano: …L’ultima volta hai bruciato l’acqua del tè. // …La última vez quemaste el agua del té.
?Di che cosa si lamenta Stefano? // Dei piatti sporchi // Della cena cattiva // Del rumore in cucina // Dei soldi della spesa // Llevan en el fregadero desde el miércoles.
?Quale regola propone? // Lava chi non ha cucinato // Ognuno lava i suoi piatti // Si lava subito dopo cena // Si cucina un giorno per uno // «Chi cucina non lava».
?Che cosa fa capire l’ultima battuta? // Fabio cucina malissimo // Stefano ama lavare i piatti // Fabio non vuole più cucinare // Stefano vuole cambiare casa // «Hai bruciato l’acqua del tè»: exagera para decir que no sabe cocinar.
#E // Radio: l’uomo che cammina
Giornalista: Lei ha attraversato l’Italia a piedi, da Trieste a Trapani. Quanto ci ha messo? // Usted ha cruzado Italia a pie, de Trieste a Trapani. ¿Cuánto ha tardado?
Camminatore: Centododici giorni. Ne avevo previsti novanta. // Ciento doce días. Había previsto noventa.
Giornalista: Che cosa l’ha rallentata? // ¿Qué lo ha retrasado?
Camminatore: I pranzi. In Abruzzo, se dici di no, si offendono. // Las comidas. En los Abruzos, si dices que no, se ofenden.
Giornalista: Ha mai pensato di smettere? // ¿Pensó alguna vez en dejarlo?
Camminatore: Una volta, sotto la pioggia. Poi una signora mi ha asciugato i calzini sulla stufa, e ho ricominciato. // Una vez, bajo la lluvia. Luego una señora me secó los calcetines en la estufa, y volví a empezar.
?Perché ci ha messo più del previsto? // La gente lo invitava a mangiare // Si è ammalato durante il viaggio // Ha sbagliato strada in Abruzzo // Ha piovuto per tre settimane // «I pranzi».
?Quanti giorni aveva calcolato? // Novanta // Centododici // Cento // Ventidue // «Ne avevo previsti novanta».
?Che cosa lo ha convinto a continuare? // Un gesto gentile // Il sole del sud // Una telefonata della famiglia // Un paio di scarpe nuove // La señora que le secó los calcetines.
#E // Cambio di prenotazione
Impiegata: Compagnia Volabene, sono Marta. Come posso aiutarla? // Compañía Volabene, soy Marta. ¿En qué puedo ayudarle?
Signor Dossi: Dovrei spostare il volo dal 12 al 15 luglio. // Tendría que cambiar el vuelo del 12 al 15 de julio.
Impiegata: Con la sua tariffa il cambio costa sessanta euro, più la differenza di prezzo. // Con su tarifa el cambio cuesta sesenta euros, más la diferencia de precio.
Signor Dossi: Ma il biglietto l’ho pagato quarantacinque! // ¡Pero si el billete me costó cuarenta y cinco!
Impiegata: In effetti le conviene comprarne uno nuovo. Il 15 ce n’è uno a cinquanta. // En efecto, le conviene comprar uno nuevo. El 15 hay uno por cincuenta.
Signor Dossi: Lei è onesta. Non so se la compagnia ne sarà contenta. // Es usted honesta. No sé si la compañía estará contenta.
?Perché non conviene cambiare il biglietto? // Costa più di uno nuovo // Il 15 luglio non ci sono voli // La compagnia non lo permette // Il volo è già partito // Cambiarlo son sesenta euros; uno nuevo, cincuenta.
?Quanto aveva pagato il signor Dossi? // 45 euro // 60 euro // 50 euro // 15 euro // «L’ho pagato quarantacinque».
?Perché dice che Marta è onesta? // Gli fa risparmiare dei soldi // Gli regala il biglietto // Ammette un errore della compagnia // Gli restituisce la differenza // Le aconseja lo más barato, aunque la compañía gane menos.
`;
