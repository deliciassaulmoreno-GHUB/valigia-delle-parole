'use strict';
// ============================================================
//  MÁS LECTURAS (L) Y ESCUCHAS (E), de A1 a B1 (las de B2 a C2, en letture2.js). Textos propios.
//  @nivel · #tipo // título · [quién: ]italiano // español
//  ?pregunta // correcta // mala // mala // mala // explicación
//  Añadir siempre al final de cada tipo y nivel: el orden da el identificador que guarda la partida.
// ============================================================
const LETTURE_TEXT = `
@1
#L // La mia famiglia
Mi chiamo Elena e ho ventidue anni. Abito a Bologna con la mia famiglia. // Me llamo Elena y tengo veintidós años. Vivo en Bolonia con mi familia.
Mio padre è cuoco e mia madre è infermiera. Lei lavora anche di notte. // Mi padre es cocinero y mi madre es enfermera. Ella trabaja también de noche.
Ho un fratello piccolo, Tommaso. Ha otto anni e gioca sempre a calcio. // Tengo un hermano pequeño, Tommaso. Tiene ocho años y siempre juega al fútbol.
La domenica mangiamo tutti insieme: cucina papà, naturalmente! // Los domingos comemos todos juntos: ¡cocina papá, claro!
?¿En qué trabaja la madre? // Es enfermera // Es cocinera // Es profesora // Es futbolista // «Mia madre è infermiera». El cocinero es el padre.
?¿Qué pasa los domingos? // Comen todos juntos // La madre trabaja de noche // Van todos al fútbol // Cocina Elena // «La domenica mangiamo tutti insieme».
#L // Un messaggio di Marco
Ciao Ana! Oggi non vengo a scuola, sono malato. // ¡Hola, Ana! Hoy no voy a clase, estoy enfermo.
Ho mal di gola e un po’ di febbre. // Me duele la garganta y tengo un poco de fiebre.
Mi mandi i compiti di italiano, per favore? // ¿Me mandas los deberes de italiano, por favor?
Il mio libro è nel tuo zaino! A domani, spero. // ¡Mi libro está en tu mochila! Hasta mañana, espero.
?¿Por qué no va Marco a clase? // Porque está enfermo // Porque no tiene el libro // Porque es fiesta // Porque está de viaje // «Sono malato».
?¿Dónde está su libro? // En la mochila de Ana // En su mochila // En la escuela // En casa de Marco // «Il mio libro è nel tuo zaino»: en la tuya, la de Ana.
#L // Il menù del giorno
Trattoria Da Pina. Menù del giorno: quindici euro. // Casa de comidas Da Pina. Menú del día: quince euros.
Primo: pasta al pomodoro o zuppa di verdure. // De primero: pasta con tomate o sopa de verduras.
Secondo: pollo con patate o pesce del giorno. // De segundo: pollo con patatas o pescado del día.
L’acqua è compresa, il vino e il caffè no. // El agua está incluida; el vino y el café, no.
Siamo chiusi il lunedì. // Cerramos los lunes.
?¿Qué está incluido en el precio? // El agua // El vino // El café // El postre // «L’acqua è compresa, il vino e il caffè no».
?Una persona no come carne ni pescado. ¿Qué puede tomar? // La sopa de verduras // El pollo con patatas // El pescado del día // Nada del menú // «Zuppa di verdure» es sopa de verduras.
#L // La mia giornata
Mi alzo alle sei e mezza, perché lavoro in una panetteria. // Me levanto a las seis y media, porque trabajo en una panadería.
Faccio colazione al lavoro: il pane caldo è buonissimo! // Desayuno en el trabajo: ¡el pan caliente está buenísimo!
Finisco alle due e torno a casa in bicicletta. // Termino a las dos y vuelvo a casa en bicicleta.
Il pomeriggio studio inglese e la sera guardo un film. // Por la tarde estudio inglés y por la noche veo una película.
Vado a letto presto, alle dieci. // Me acuesto pronto, a las diez.
?¿Dónde desayuna? // En la panadería // En su casa // En un bar // En la escuela // «Faccio colazione al lavoro», y trabaja en una panadería.
?¿Cómo vuelve a casa? // En bicicleta // A pie // En autobús // En coche // «Torno a casa in bicicletta».
#L // Cercasi gatto
Cerchiamo Briciola, una gatta bianca e nera. // Buscamos a Briciola, una gata blanca y negra.
È piccola e ha gli occhi verdi. // Es pequeña y tiene los ojos verdes.
Non è a casa da martedì. Ha paura delle macchine. // No está en casa desde el martes. Le dan miedo los coches.
Abitiamo in via Verdi, al numero cinque. Telefono: 333 555 0142. // Vivimos en la calle Verdi, número cinco. Teléfono: 333 555 0142.
?¿De qué color es la gata? // Blanca y negra // Blanca y verde // Toda negra // Gris // «Bianca e nera». Verdes son los ojos.
?¿Desde cuándo no está? // Desde el martes // Desde el jueves // Desde ayer // Desde hace cinco días // «Da martedì». Martedì es martes.
#L // Una camera per te
Affitto una camera vicino all’università. // Alquilo una habitación cerca de la universidad.
La camera è grande e ha un letto, una scrivania e un armadio. // La habitación es grande y tiene una cama, un escritorio y un armario.
Nella casa abitano due studentesse e un cane tranquillo. // En la casa viven dos estudiantes y un perro tranquilo.
Costa trecento euro al mese. Non si può fumare. // Cuesta trescientos euros al mes. No se puede fumar.
?¿Quién vive en la casa? // Dos chicas y un perro // Dos perros y una chica // Nadie // Una familia // «Due studentesse e un cane tranquillo».
?¿Qué está prohibido? // Fumar // Tener animales // Cocinar // Estudiar de noche // «Non si può fumare».
#L // Cartolina dal mare
Cari nonni, siamo al mare in Puglia! // Queridos abuelos: ¡estamos en la playa, en Apulia!
Fa molto caldo e l’acqua è bellissima. // Hace mucho calor y el agua está preciosa.
La mattina andiamo in spiaggia e il pomeriggio dormiamo. // Por la mañana vamos a la playa y por la tarde dormimos.
Papà è rosso come un pomodoro! // ¡Papá está rojo como un tomate!
Torniamo sabato. Un bacio, Giulio. // Volvemos el sábado. Un beso, Giulio.
?¿Qué le pasa al padre? // Se ha quemado con el sol // Está enfadado // Ha comido demasiados tomates // Duerme todo el día // «Rosso come un pomodoro»: por el sol.
?¿Cuándo vuelven? // El sábado // El domingo // Por la mañana // Mañana por la tarde // «Torniamo sabato».
#L // Il mercatino della scuola
Domenica dieci maggio c’è il mercatino della scuola. // El domingo diez de mayo es el mercadillo del colegio.
Vendiamo libri, giochi e vestiti usati. Tutto costa da uno a cinque euro. // Vendemos libros, juegos y ropa usada. Todo cuesta de uno a cinco euros.
Potete portare una torta: la mangiamo insieme alle undici. // Podéis llevar una tarta: nos la comemos juntos a las once.
Con i soldi compriamo una lavagna nuova. // Con el dinero compramos una pizarra nueva.
?¿Para qué es el dinero? // Para comprar una pizarra // Para comprar libros nuevos // Para hacer un viaje // Para la fiesta de mayo // «Con i soldi compriamo una lavagna nuova».
?¿Qué pueden llevar las familias? // Una tarta // Una silla // Cinco euros // Un cuaderno // «Potete portare una torta».
#E // Alla cassa del supermercato
Cassiera: Buonasera. Ha la tessera del supermercato? // Buenas tardes. ¿Tiene la tarjeta del supermercado?
Cliente: No, non ce l’ho. // No, no la tengo.
Cassiera: Vuole un sacchetto? // ¿Quiere una bolsa?
Cliente: Sì, uno grande, grazie. // Sí, una grande, gracias.
Cassiera: Sono diciotto euro e quaranta. // Son dieciocho euros con cuarenta.
?¿Qué no tiene el cliente? // La tarjeta de la tienda // Dinero // Una bolsa grande para la compra // El tique // «Ha la tessera? — No, non ce l’ho».
?¿Cuánto paga? // 18,40 € // 8,40 € // 18,14 € // 28,40 € // Diciotto = 18; quaranta = 40.
#E // Che ore sono?
Nina: Scusa, che ore sono? // Perdona, ¿qué hora es?
Paolo: Sono le quattro meno un quarto. // Son las cuatro menos cuarto.
Nina: Oh no! Il film comincia alle quattro! // ¡Oh, no! ¡La película empieza a las cuatro!
Paolo: Il cinema è qui vicino. Andiamo di corsa! // El cine está aquí cerca. ¡Vamos corriendo!
?¿Qué hora es? // Las 15:45 // Las 16:15 // Las 16:45 // Las 15:15 // «Le quattro meno un quarto»: falta un cuarto de hora para las cuatro.
?¿Por qué corren? // Porque empieza la película // Porque llueve // Porque sale el autobús // Porque cierra el cine // «Il film comincia alle quattro».
#E // Un regalo per la nonna
Commesso: Buongiorno, posso aiutarla? // Buenos días, ¿puedo ayudarla?
Irene: Cerco un regalo per mia nonna. // Busco un regalo para mi abuela.
Commesso: Questa sciarpa rossa è di lana. // Esta bufanda roja es de lana.
Irene: È bella, ma lei preferisce il blu. // Es bonita, pero ella prefiere el azul.
Commesso: C’è anche blu. Costa venti euro. // También la hay azul. Cuesta veinte euros.
Irene: Perfetto, la prendo! // ¡Perfecto, me la llevo!
?¿Qué compra Irene? // Una bufanda azul // Una bufanda roja // Un vestido azul // Nada // La abuela prefiere el azul y «la prendo».
?¿Para quién es? // Para su abuela // Para su madre // Para ella // Para una amiga // «Un regalo per mia nonna».
#E // Il primo giorno di corso
Insegnante: Benvenuti! Io sono Laura. E tu, come ti chiami? // ¡Bienvenidos! Yo soy Laura. Y tú, ¿cómo te llamas?
Kenji: Mi chiamo Kenji, sono giapponese. // Me llamo Kenji, soy japonés.
Insegnante: Perché studi l’italiano? // ¿Por qué estudias italiano?
Kenji: Perché mia moglie è di Napoli. Voglio parlare con i suoi genitori! // Porque mi mujer es de Nápoles. ¡Quiero hablar con sus padres!
Insegnante: Che bello! Allora, cominciamo. // ¡Qué bonito! Bueno, empezamos.
?¿De dónde es la mujer de Kenji? // De Nápoles // De Japón // De Roma // No está casado // «Mia moglie è di Napoli».
?¿Con quién quiere hablar en italiano? // Con sus suegros // Con sus hijos // Con la profesora // Con sus vecinos // «I suoi genitori»: los padres de ella.
#E // Dal dottore
Dottoressa: Buongiorno. Che cosa si sente? // Buenos días. ¿Qué le pasa?
Signor Neri: Ho mal di schiena da tre giorni. // Me duele la espalda desde hace tres días.
Dottoressa: Che lavoro fa? // ¿En qué trabaja?
Signor Neri: Sono autista, sono sempre seduto. // Soy conductor, estoy siempre sentado.
Dottoressa: Deve camminare mezz’ora al giorno. // Tiene que caminar media hora al día.
?¿Qué le duele? // La espalda // La cabeza // Una pierna // El estómago // «Mal di schiena»: dolor de espalda.
?¿Qué le aconseja la doctora? // Andar media hora al día // Dormir más // Cambiar pronto de trabajo // Estar sentado // «Deve camminare mezz’ora al giorno».
#E // Alla fermata dell’autobus
Signora: Scusa, questo autobus va in centro? // Perdona, ¿este autobús va al centro?
Ragazzo: No, signora. Deve prendere il sessantaquattro. // No, señora. Tiene que coger el sesenta y cuatro.
Signora: E quando passa? // ¿Y cuándo pasa?
Ragazzo: Fra cinque minuti. Lo prendo anch’io. // Dentro de cinco minutos. Yo también lo cojo.
Signora: Grazie, allora aspettiamo insieme. // Gracias, entonces esperamos juntos.
?¿Qué autobús va al centro? // El 64 // El 74 // El 46 // El 5 // Sessantaquattro = 64.
?¿Adónde va el chico? // También al centro // A su casa, a pie // A la estación // No lo sabe // «Lo prendo anch’io»: coge el mismo.
#E // Che tempo fa?
Luca: Ciao Marta, com’è il tempo a Milano? // Hola, Marta, ¿qué tiempo hace en Milán?
Marta: Brutto! Fa freddo e piove. // ¡Malo! Hace frío y llueve.
Luca: Qui a Palermo c’è il sole. Sono in maglietta! // Aquí en Palermo hace sol. ¡Estoy en camiseta!
Marta: Beato te! Domani vengo a trovarti. // ¡Qué suerte! Mañana voy a verte.
?¿Qué tiempo hace en Milán? // Frío y lluvia // Sol y calor // Nieve // Viento // «Fa freddo e piove».
?¿Dónde está Luca? // En Palermo // En Milán // En el tren // En casa de Marta // «Qui a Palermo c’è il sole».
#E // Invito a una festa
Bea: Sabato faccio una festa a casa mia. Vieni? // El sábado hago una fiesta en mi casa. ¿Vienes?
Omar: Certo! A che ora? // ¡Claro! ¿A qué hora?
Bea: Alle nove. Porti qualcosa da bere? // A las nueve. ¿Traes algo de beber?
Omar: Va bene. Posso venire con mia sorella? // Vale. ¿Puedo ir con mi hermana?
Bea: Sì, più siamo e meglio è! // ¡Sí, cuantos más, mejor!
?¿Qué tiene que llevar Omar? // Bebidas // Un postre // Música // Nada // «Qualcosa da bere»: algo de beber.
?¿Con quién va? // Con su hermana // Con su hermano // Con Bea // Va solo // «Posso venire con mia sorella?».
@2
#L // Un fine settimana a Napoli
Il mese scorso sono andata a Napoli con due amiche. // El mes pasado fui a Nápoles con dos amigas.
Il primo giorno abbiamo visitato il centro e abbiamo mangiato la pizza più buona della mia vita. // El primer día visitamos el centro y comimos la mejor pizza de mi vida.
Il secondo giorno volevamo salire sul Vesuvio, ma pioveva troppo e siamo andate al museo archeologico. // El segundo día queríamos subir al Vesubio, pero llovía demasiado y fuimos al museo arqueológico.
Sulla strada del ritorno ho dimenticato l’ombrello in treno. Per fortuna era quello di mia sorella! // En el camino de vuelta me olvidé el paraguas en el tren. ¡Por suerte era el de mi hermana!
?Perché non sono salite sul Vesuvio? // Per la pioggia // Per il prezzo // Perché erano stanche // Perché era chiuso // «Pioveva troppo».
?Che cosa ha perso? // L’ombrello della sorella // Il suo ombrello // Il biglietto del treno // La borsa di un’amica // «Era quello di mia sorella»: lo de «por suerte» es una broma.
#L // Ricetta: la pasta di mezzanotte
Questa ricetta è perfetta quando torni tardi e il frigo è vuoto. // Esta receta es perfecta cuando vuelves tarde y la nevera está vacía.
Metti l’acqua sul fuoco e, quando bolle, aggiungi il sale e gli spaghetti. // Pon el agua al fuego y, cuando hierva, añade la sal y los espaguetis.
Intanto scalda l’olio con due spicchi d’aglio e un po’ di peperoncino. Attenzione: l’aglio non deve diventare scuro! // Mientras tanto, calienta el aceite con dos dientes de ajo y un poco de guindilla. Cuidado: ¡el ajo no debe oscurecerse!
Scola la pasta, mettila nella padella e mescola per un minuto. Servila subito. // Escurre la pasta, échala en la sartén y remueve un minuto. Sírvela enseguida.
?Quando si mette il sale? // Quando l’acqua bolle // Prima di accendere il fuoco // Alla fine, nella padella // Insieme all’aglio // «Quando bolle, aggiungi il sale e gli spaghetti».
?A che cosa bisogna stare attenti? // A non bruciare l’aglio // A non usare troppo olio // A non mescolare la pasta // A non mettere peperoncino // «L’aglio non deve diventare scuro».
#L // Regole della piscina
Benvenuti alla piscina comunale. Prima di entrare in acqua è obbligatorio fare la doccia. // Bienvenidos a la piscina municipal. Antes de entrar en el agua es obligatorio ducharse.
In piscina si entra solo con la cuffia e le ciabatte. Chi non ha la cuffia può comprarla alla cassa. // A la piscina solo se entra con gorro y chanclas. Quien no tenga gorro puede comprarlo en la caja.
I bambini sotto i dieci anni devono essere accompagnati da un adulto. // Los niños menores de diez años tienen que ir acompañados de un adulto.
È vietato correre, mangiare vicino all’acqua e fare foto. // Está prohibido correr, comer junto al agua y hacer fotos.
?Un signore ha dimenticato la cuffia. Che cosa può fare? // Comprarne una all’ingresso // Entrare senza // Chiederla a un bambino // Fare solo la doccia // «Può comprarla alla cassa».
?Chi può entrare senza un adulto? // Una ragazza di dodici anni // Un bambino di nove anni // Una bambina di sei anni // Nessun minorenne // Solo los menores de diez necesitan acompañante.
#L // Cambio di lavoro
Cara Silvia, ho una grande notizia: ho cambiato lavoro! // Querida Silvia: tengo una gran noticia: ¡he cambiado de trabajo!
Prima lavoravo in un ufficio e guardavo l’orologio ogni dieci minuti. // Antes trabajaba en una oficina y miraba el reloj cada diez minutos.
Adesso lavoro in un negozio di piante. Guadagno un po’ meno, ma le giornate passano in fretta. // Ahora trabajo en una tienda de plantas. Gano un poco menos, pero los días pasan deprisa.
Il mio capo è simpatico e parla con i fiori. All’inizio ridevo, adesso ci parlo anch’io! // Mi jefe es simpático y habla con las flores. Al principio me reía; ¡ahora hablo con ellas yo también!
?Che cosa c’è di peggio nel nuovo lavoro? // Lo stipendio // Il capo // L’orario // La distanza da casa // «Guadagno un po’ meno».
?Perché prima guardava l’orologio? // Perché si annoiava // Perché arrivava tardi // Perché era un regalo // Perché il capo lo voleva // Miraba el reloj cada diez minutos: se le hacía largo.
#L // Vendo bicicletta
Vendo bicicletta da donna, colore verde, usata solo due estati. // Vendo bicicleta de mujer, color verde, usada solo dos veranos.
Ho cambiato le gomme a marzo. I freni funzionano bene, la luce davanti invece è da sostituire. // Cambié las ruedas en marzo. Los frenos funcionan bien; la luz delantera, en cambio, hay que cambiarla.
La vendo perché mi sono trasferita in collina e qui servirebbe un motore! // La vendo porque me he mudado a una colina y aquí haría falta un motor.
Prezzo: novanta euro, compresi il cestino e il lucchetto. Solo ritiro a mano. // Precio: noventa euros, cesta y candado incluidos. Solo recogida en mano.
?Che cosa non funziona? // La luce // I freni // Le gomme // Il lucchetto // «La luce davanti invece è da sostituire».
?Perché la vende? // Perché ora abita in salita // Perché ha comprato un motorino // Perché è troppo vecchia // Perché ha bisogno di soldi // «Mi sono trasferita in collina».
#L // La biblioteca dei vicini
Nel nostro palazzo è nata una piccola biblioteca. Si trova al piano terra, accanto alle cassette della posta. // En nuestro edificio ha nacido una pequeña biblioteca. Está en la planta baja, junto a los buzones.
L’idea è semplice: prendi un libro e ne lasci un altro. // La idea es sencilla: coges un libro y dejas otro.
All’inizio c’erano dieci romanzi; adesso ce ne sono più di duecento. // Al principio había diez novelas; ahora hay más de doscientas.
Il signor Conti del terzo piano li ha messi in ordine alfabetico. Prima non salutava nessuno, adesso consiglia libri a tutti. // El señor Conti, del tercero, las ha puesto por orden alfabético. Antes no saludaba a nadie; ahora recomienda libros a todos.
?Come funziona la biblioteca? // Si scambiano i libri // Si pagano i libri // Si chiedono al signor Conti // Si leggono solo lì // «Prendi un libro e ne lasci un altro».
?Com’è cambiato il signor Conti? // È diventato più gentile // Ha cambiato piano // Non saluta più nessuno // Ha smesso di leggere // Antes no saludaba; ahora recomienda libros.
#L // Avviso ai condomini
Si avvisano i signori condomini che martedì 14 mancherà l’acqua dalle nove alle tredici. // Se avisa a los señores vecinos de que el martes 14 no habrá agua de nueve a una.
L’interruzione è necessaria per riparare un tubo in cantina. // El corte es necesario para reparar una tubería del sótano.
Consigliamo di riempire qualche bottiglia la sera prima. // Aconsejamos llenar alguna botella la noche anterior.
Durante i lavori l’ascensore funzionerà normalmente. // Durante las obras, el ascensor funcionará con normalidad.
?Che cosa succederà martedì mattina? // Non ci sarà acqua // Non ci sarà luce // L’ascensore sarà fermo // Ci sarà una riunione // «Mancherà l’acqua dalle nove alle tredici».
?Che cosa conviene fare lunedì sera? // Mettere da parte dell’acqua // Scendere in cantina // Chiamare l’idraulico // Chiudere l’ascensore del palazzo // «Riempire qualche bottiglia la sera prima».
#L // Il diario di Pietro
Oggi è stata una giornata strana. Mi sono svegliato tardi perché la sveglia era scarica. // Hoy ha sido un día raro. Me he despertado tarde porque el despertador no tenía batería.
Sono uscito di corsa e ho preso l’autobus sbagliato. // He salido corriendo y he cogido el autobús equivocado.
Mentre cercavo la strada, ho incontrato Anna, la mia compagna di banco delle elementari! // Mientras buscaba el camino, ¡me he encontrado con Anna, mi compañera de pupitre de primaria!
Abbiamo preso un caffè e abbiamo riso per un’ora. Al lavoro ho detto che era colpa dell’autobus. In fondo è vero. // Nos hemos tomado un café y nos hemos reído durante una hora. En el trabajo he dicho que la culpa era del autobús. En el fondo es verdad.
?Perché si è svegliato tardi? // La sveglia non ha suonato // È andato a letto tardi // Era domenica // Stava male // «La sveglia era scarica»: sin batería.
?Come ha incontrato Anna? // Per caso, dopo un errore // Al lavoro, come sempre // Sull’autobus giusto // A scuola, a una festa // Había cogido el autobús equivocado y buscaba el camino.
#E // In farmacia
Farmacista: Buongiorno, mi dica. // Buenos días, dígame.
Giorgio: Vorrei qualcosa per la tosse. Non dormo da due notti. // Querría algo para la tos. Llevo dos noches sin dormir.
Farmacista: È allergico a qualche medicina? // ¿Es alérgico a alguna medicina?
Giorgio: No, ma prendo già delle pastiglie per la pressione. // No, pero ya tomo unas pastillas para la tensión.
Farmacista: Allora le do questo sciroppo: un cucchiaio dopo cena. Se non passa in tre giorni, vada dal medico. // Entonces le doy este jarabe: una cucharada después de cenar. Si no se le pasa en tres días, vaya al médico.
?Quando deve prendere lo sciroppo? // Dopo cena // Prima di cena // Tre volte al giorno // La mattina // «Un cucchiaio dopo cena».
?Che cosa deve fare se ha ancora la tosse? // Andare dal medico // Tornare in farmacia // Prendere due cucchiai // Cambiare le pastiglie // «Se non passa in tre giorni, vada dal medico».
#E // Un tavolo per sei
Cameriera: Trattoria Il Pozzo, buonasera. // Trattoria Il Pozzo, buenas tardes.
Signor Riva: Buonasera, vorrei prenotare per sabato sera. Siamo in sei. // Buenas tardes, querría reservar para el sábado por la noche. Somos seis.
Cameriera: Sabato è quasi tutto pieno. Ho un tavolo alle sette e mezza o alle dieci. // El sábado está casi todo lleno. Tengo una mesa a las siete y media o a las diez.
Signor Riva: Con i bambini le dieci è tardi. Facciamo alle sette e mezza. // Con los niños, las diez es tarde. Quedamos a las siete y media.
Cameriera: Bene. Serve un seggiolone? // Bien. ¿Hace falta una trona?
Signor Riva: Sì, uno, grazie. // Sí, una, gracias.
?Perché sceglie le sette e mezza? // Perché ci sono dei bambini // Perché costa meno // Perché alle dieci è pieno // Perché abita lontano // «Con i bambini le dieci è tardi».
?Che cosa chiede in più? // Una sedia per un bimbo piccolo // Un tavolo all’aperto // Un menù speciale per i bambini // Una torta // «Seggiolone»: la trona.
#E // Messaggio della palestra
Voce: Ciao, qui è la palestra Movimento. Il tuo corso di yoga di giovedì è stato spostato. // Hola, aquí el gimnasio Movimento. Tu clase de yoga del jueves se ha cambiado.
Voce: L’insegnante ha l’influenza, quindi la lezione si farà venerdì alla stessa ora. // La profesora tiene gripe, así que la clase será el viernes a la misma hora.
Voce: Se non puoi venire, rispondi a questo messaggio con la parola «no» e ti restituiamo i soldi. // Si no puedes venir, responde a este mensaje con la palabra «no» y te devolvemos el dinero.
?Che cosa è cambiato? // Il giorno // L’ora // L’insegnante // La palestra // «Venerdì alla stessa ora».
?Che cosa succede se rispondi «no»? // Ricevi i soldi // Cambi corso // Perdi la lezione e i soldi // Ti telefonano // «Ti restituiamo i soldi».
#E // Com’è andato il viaggio?
Serena: Allora, com’è andata in Sardegna? // Bueno, ¿qué tal por Cerdeña?
Dario: Il mare era stupendo, ma la macchina si è rotta il secondo giorno. // El mar era estupendo, pero el coche se averió el segundo día.
Serena: No! E che cosa avete fatto? // ¡No! ¿Y qué hicisteis?
Dario: Siamo rimasti in un paesino per quattro giorni. Alla fine è stata la parte più bella! // Nos quedamos en un pueblecito cuatro días. ¡Al final fue lo mejor!
Serena: Davvero? // ¿De verdad?
Dario: Sì, il meccanico ci ha invitato al matrimonio di sua figlia! // Sí, ¡el mecánico nos invitó a la boda de su hija!
?Che problema hanno avuto? // Un guasto alla macchina // Il brutto tempo // Hanno perso la nave // L’albergo era pieno // «La macchina si è rotta».
?Perché è stata la parte più bella? // Sono stati a un matrimonio // Hanno visto più spiagge // Hanno comprato una casa // Hanno riposato in albergo // «Il meccanico ci ha invitato al matrimonio di sua figlia».
#E // All’ufficio oggetti smarriti
Impiegato: Buongiorno, che cosa ha perso? // Buenos días, ¿qué ha perdido?
Ragazza: Uno zaino grigio, ieri sera, sulla metro. // Una mochila gris, ayer por la noche, en el metro.
Impiegato: Che cosa c’era dentro? // ¿Qué había dentro?
Ragazza: Un portatile e un libro di poesie. // Un portátil y un libro de poemas.
Impiegato: Ne ho uno grigio, ma dentro c’è solo un panino. // Tengo una gris, pero dentro solo hay un bocadillo.
Ragazza: Allora non è il mio… Posso lasciare il numero? // Entonces no es la mía… ¿Puedo dejar mi número?
?Che cosa c’era nello zaino della ragazza? // Un computer e un libro // Un panino e un libro // Solo un computer // Vestiti e poesie // «Un portatile e un libro di poesie».
?Perché lo zaino trovato non è il suo? // Dentro c’è un’altra cosa // È di un altro colore // È troppo vecchio // Era sull’autobus // Es gris también, pero dentro hay un bocadillo.
#E // Previsioni del tempo
Annunciatrice: Ecco il tempo di domani. Al nord cielo coperto e nebbia in pianura, soprattutto al mattino. // Este es el tiempo de mañana. En el norte, cielo cubierto y niebla en la llanura, sobre todo por la mañana.
Annunciatrice: Al centro sole, con qualche nuvola nel pomeriggio. // En el centro, sol, con alguna nube por la tarde.
Annunciatrice: Al sud piogge forti e vento. Le navi per le isole potrebbero fermarsi. // En el sur, lluvias fuertes y viento. Los barcos a las islas podrían pararse.
Annunciatrice: Da giovedì le temperature scenderanno in tutta Italia. // Desde el jueves las temperaturas bajarán en toda Italia.
?Dove ci sarà il sole? // Al centro // Al nord // Al sud // Sulle isole // «Al centro sole, con qualche nuvola».
?Che cosa succede da giovedì? // Farà più freddo // Farà più caldo // Smetterà di piovere // Ripartiranno le navi // «Le temperature scenderanno».
#E // Un nuovo vicino
Amina: Ciao! Ti sei appena trasferito? // ¡Hola! ¿Te acabas de mudar?
Leo: Sì, da una settimana. Abito al secondo piano. // Sí, hace una semana. Vivo en el segundo.
Amina: Ah, sei tu che suoni il violino! // ¡Ah, eres tú quien toca el violín!
Leo: Scusa… dà fastidio? // Perdona… ¿molesta?
Amina: No, anzi! Però mio figlio dorme dalle due alle quattro. // ¡No, al contrario! Pero mi hijo duerme de dos a cuatro.
Leo: Perfetto, allora suono dopo le quattro. // Perfecto, entonces toco después de las cuatro.
?Quando non deve suonare Leo? // Tra le due e le quattro // Dopo le quattro del pomeriggio // La mattina // Mai // «Mio figlio dorme dalle due alle quattro».
?Ad Amina dà fastidio la musica? // No, le piace // Sì, moltissimo // Sì, ma non lo dice // Non l’ha mai sentita // «No, anzi!»: al contrario.
#E // Alla biglietteria del museo
Visitatrice: Due biglietti, per favore. Mio figlio ha quindici anni. // Dos entradas, por favor. Mi hijo tiene quince años.
Bigliettaio: I minori di diciotto anni entrano gratis. Dodici euro in tutto. // Los menores de dieciocho entran gratis. Doce euros en total.
Visitatrice: Si possono portare gli zaini? // ¿Se pueden llevar las mochilas?
Bigliettaio: No, li lasciate al guardaroba. Poi cominciate dal primo piano. // No, las dejan en el guardarropa. Luego empiecen por la primera planta.
Visitatrice: A che ora chiudete? // ¿A qué hora cierran?
Bigliettaio: Alle sette, ma l’ultimo ingresso è alle sei. // A las siete, pero la última entrada es a las seis.
?Quanto costa un biglietto per adulti? // Dodici euro // Sei euro // Diciotto euro // È gratis // El hijo entra gratis: los doce euros son de una sola entrada.
?Fino a che ora si può entrare? // Fino alle sei // Fino alle sette // Fino alle cinque // Fino a mezzogiorno // «L’ultimo ingresso è alle sei».
@3
#L // Vivere in quaranta metri quadrati
Quando io e Michele abbiamo deciso di trasferirci in un monolocale di quaranta metri quadrati, tutti ci hanno detto che avremmo litigato dopo una settimana. // Cuando Michele y yo decidimos mudarnos a un estudio de cuarenta metros cuadrados, todos nos dijeron que nos pelearíamos al cabo de una semana.
Sono passati tre anni e stiamo ancora insieme. Il segreto? Possedere poche cose e avere molti ganci alle pareti. // Han pasado tres años y seguimos juntos. ¿El secreto? Tener pocas cosas y muchos ganchos en las paredes.
Ogni volta che compriamo qualcosa, ne regaliamo un’altra. Così abbiamo scoperto che metà dei nostri oggetti non ci serviva. // Cada vez que compramos algo, regalamos otra cosa. Así descubrimos que no necesitábamos la mitad de nuestros objetos.
L’unico vero problema sono gli amici: vengono a cena e non vanno più via, perché dicono che qui si sta bene. // El único problema de verdad son los amigos: vienen a cenar y ya no se van, porque dicen que aquí se está a gusto.
?Che cosa pensavano gli altri? // Che la coppia avrebbe litigato // Che la casa costasse troppo // Che avrebbero comprato più cose // Che si sarebbero trasferiti di nuovo // «Tutti ci hanno detto che avremmo litigato».
?Quale regola seguono? // Una cosa entra, un’altra esce // Non comprano mai niente // Comprano solo oggetti usati // Regalano tutto a Natale // «Ogni volta che compriamo qualcosa, ne regaliamo un’altra».
?Com’è il tono dell’ultima frase? // Scherzoso // Arrabbiato // Triste // Preoccupato // Presenta como «problema» que los amigos estén a gusto.
#L // Un anno senza supermercato
Per dodici mesi ho fatto la spesa soltanto nei piccoli negozi del mio quartiere. All’inizio era una scommessa con mia figlia. // Durante doce meses hice la compra solo en las pequeñas tiendas de mi barrio. Al principio era una apuesta con mi hija.
È vero che ho speso un po’ di più per certi prodotti, ma ho buttato via molto meno cibo. Alla fine dell’anno i conti erano quasi uguali. // Es verdad que gasté un poco más en ciertos productos, pero tiré mucha menos comida. Al final del año las cuentas eran casi iguales.
Quello che è cambiato davvero è il tempo: ci mettevo il doppio, perché in ogni negozio si chiacchiera. // Lo que cambió de verdad fue el tiempo: tardaba el doble, porque en cada tienda se charla.
Ho imparato a cucinare i carciofi dal fruttivendolo e ho saputo del matrimonio dei vicini prima di loro. // Aprendí a cocinar alcachofas con el frutero y me enteré de la boda de los vecinos antes que ellos.
?Com’è andata con i soldi? // Ha speso più o meno lo stesso // Ha speso il doppio // Ha risparmiato moltissimo // Ha vinto dei soldi con la scommessa // «I conti erano quasi uguali».
?Perché ci metteva più tempo? // Perché parlava con i negozianti // Perché i negozi erano lontani // Perché c’era sempre la fila // Perché cucinava di più // «In ogni negozio si chiacchiera».
?Che cosa ha buttato di meno? // Il cibo // La plastica // I carciofi // I vestiti // «Ho buttato via molto meno cibo».
#L // Richiesta di rimborso
Gentile servizio clienti, vi scrivo a proposito dell’ordine numero 4471, che ho ricevuto ieri. // Estimado servicio de atención al cliente: les escribo a propósito del pedido número 4471, que recibí ayer.
Avevo ordinato una lampada da tavolo bianca; nel pacco, invece, ho trovato una lampada nera con il vetro rotto. // Había pedido una lámpara de mesa blanca; en el paquete, en cambio, encontré una lámpara negra con el cristal roto.
Vi allego due fotografie. Dal momento che mi serviva per un regalo, e la festa era stasera, non desidero un altro prodotto. // Les adjunto dos fotografías. Dado que la necesitaba para un regalo, y la fiesta era esta noche, no deseo otro producto.
Vi chiedo quindi il rimborso completo, comprese le spese di spedizione. Resto in attesa di una vostra risposta. Cordiali saluti, Franca Meli. // Les pido, por tanto, el reembolso completo, gastos de envío incluidos. Quedo a la espera de su respuesta. Un cordial saludo, Franca Meli.
?Quanti problemi aveva la lampada? // Due: colore e vetro // Uno: il colore // Uno: il vetro // Tre: colore, vetro e misura // Era negra y tenía el cristal roto.
?Perché non vuole un’altra lampada? // Perché ormai è tardi per il regalo // Perché ne ha comprata un’altra // Perché non si fida più del negozio // Perché il bianco non le piace // «La festa era stasera».
?Che cosa chiede? // Tutti i soldi, anche della spedizione // Solo i soldi della lampada // Uno sconto sul prossimo ordine // Una lampada bianca in regalo // «Il rimborso completo, comprese le spese di spedizione».
#L // Il nonno e il telefono nuovo
Per i suoi ottant’anni abbiamo regalato al nonno uno smartphone. Pensavamo che lo avrebbe lasciato in un cassetto. // Por sus ochenta años le regalamos al abuelo un móvil. Pensábamos que lo dejaría en un cajón.
Dopo due giorni, invece, ci ha mandato la foto di un piccione. Poi un’altra, e un’altra ancora. // A los dos días, en cambio, nos mandó la foto de una paloma. Luego otra, y otra más.
Oggi ha un profilo con tremila persone che seguono le avventure di Gino, il piccione zoppo di piazza Vittorio. // Hoy tiene un perfil con tres mil personas que siguen las aventuras de Gino, la paloma coja de la plaza Vittorio.
Quando gli chiediamo di spegnere il telefono a tavola, risponde: «Un attimo, ho del pubblico». // Cuando le pedimos que apague el teléfono en la mesa, contesta: «Un momento, tengo público».
?Che cosa si aspettava la famiglia? // Che non lo usasse // Che chiamasse tutti i giorni // Che lo perdesse // Che ne volesse uno migliore // «Pensavamo che lo avrebbe lasciato in un cassetto».
?Chi è Gino? // Un piccione // Il nonno // Un vicino // Un fotografo // «Gino, il piccione zoppo di piazza Vittorio».
?Qual è la situazione curiosa? // I ruoli si sono invertiti // Nessuno guarda le foto // Il nonno ha venduto il telefono // La famiglia è gelosa del piccione // Ahora es la familia quien pide al abuelo que deje el móvil.
#L // Perché dimentichiamo i nomi
Ti presentano una persona, stringi la mano e dopo dieci secondi non ricordi più come si chiama. Succede a tutti. // Te presentan a una persona, le das la mano y diez segundos después ya no recuerdas cómo se llama. Le pasa a todo el mundo.
Il motivo è semplice: un nome, da solo, non significa niente. Il viso, il lavoro o la città raccontano invece una storia, e la memoria ama le storie. // El motivo es sencillo: un nombre, por sí solo, no significa nada. La cara, el trabajo o la ciudad, en cambio, cuentan una historia, y a la memoria le encantan las historias.
Inoltre, in quel momento siamo distratti: pensiamo a che cosa dire e non ascoltiamo davvero. // Además, en ese momento estamos distraídos: pensamos en qué decir y no escuchamos de verdad.
Un trucco utile è ripetere subito il nome ad alta voce: «Piacere, Ludovica». E se lo dimentichi lo stesso, chiedilo di nuovo: farà piacere anche a lei. // Un truco útil es repetir enseguida el nombre en voz alta: «Encantado, Ludovica». Y si lo olvidas de todas formas, vuelve a preguntarlo: a ella también le gustará.
?Perché un nome è difficile da ricordare? // Perché non ha un significato // Perché è troppo lungo // Perché lo sentiamo troppe volte // Perché si pronuncia piano // «Un nome, da solo, non significa niente».
?A che cosa pensiamo durante le presentazioni? // A quello che dobbiamo dire // Al viso dell’altro // Al lavoro dell’altro // A come si stringe bene la mano // «Pensiamo a che cosa dire e non ascoltiamo davvero».
?Che cosa consiglia il testo? // Ripetere il nome a voce alta // Scrivere il nome sulla mano // Non chiedere mai due volte // Inventare un soprannome // «Ripetere subito il nome ad alta voce».
#L // Volontari cercasi
L’associazione Orti Aperti cerca volontari per trasformare un parcheggio abbandonato in un giardino di quartiere. // La asociación Orti Aperti busca voluntarios para convertir un aparcamiento abandonado en un jardín de barrio.
Non è necessaria alcuna esperienza: basta avere almeno sedici anni e due ore libere la settimana. I minorenni devono portare l’autorizzazione di un genitore. // No se necesita ninguna experiencia: basta con tener al menos dieciséis años y dos horas libres a la semana. Los menores deben traer la autorización de un padre o una madre.
Forniamo noi guanti e attrezzi; vi chiediamo solo di indossare scarpe chiuse. // Los guantes y las herramientas los ponemos nosotros; solo os pedimos que llevéis calzado cerrado.
Il primo incontro si terrà sabato 3 aprile alle dieci. In caso di pioggia ci vedremo lo stesso: gli orti ne hanno bisogno! // El primer encuentro será el sábado 3 de abril a las diez. Si llueve, nos veremos igualmente: ¡los huertos lo necesitan!
?Che cosa deve portare un volontario di diciassette anni? // Il permesso di un genitore // I guanti e gli attrezzi // Un certificato di esperienza // Una pianta per il giardino // «I minorenni devono portare l’autorizzazione».
?Che cosa succede se piove? // L’incontro si fa comunque // L’incontro è rimandato // Ci si vede al chiuso // Si cambia orario // «In caso di pioggia ci vedremo lo stesso».
?Che cosa c’era prima del giardino? // Un parcheggio // Una scuola // Un orto // Un mercato coperto // «Un parcheggio abbandonato».
#L // La lettera mai spedita
Mentre svuotavo la casa della zia Adele ho trovato una lettera chiusa, con il francobollo ma senza timbro. // Mientras vaciaba la casa de la tía Adele encontré una carta cerrada, con sello pero sin matasellos.
Era indirizzata a un certo Ettore, a Trieste. La data era del 1958. // Iba dirigida a un tal Ettore, en Trieste. La fecha era de 1958.
Non l’ho aperta. Ho cercato l’indirizzo su internet, ho scritto al comune e, dopo un mese, mi ha telefonato un signore di ottantanove anni. // No la abrí. Busqué la dirección en internet, escribí al ayuntamiento y, un mes después, me telefoneó un señor de ochenta y nueve años.
Gliel’ho portata di persona. L’ha letta in silenzio, poi ha sorriso: «Mi diceva di no. Meno male che non l’ha spedita: ho sperato per tutta la vita». // Se la llevé en persona. La leyó en silencio y luego sonrió: «Me decía que no. Menos mal que no la envió: he tenido esperanza toda la vida».
?Come si capisce che la lettera non era partita? // Non aveva il timbro // Non aveva il francobollo // Era aperta // Non aveva l’indirizzo // «Con il francobollo ma senza timbro».
?Che cosa ha fatto il narratore? // Ha cercato il destinatario // Ha letto la lettera // L’ha spedita per posta // L’ha buttata via // La llevó en persona a Ettore.
?Che cosa c’era scritto? // Un rifiuto // Una promessa di matrimonio // Una richiesta di soldi // Un invito a Trieste // «Mi diceva di no».
#L // Il treno di notte
Chi dice che il treno di notte sia scomodo ha ragione, ma dimentica tutto il resto. // Quien dice que el tren nocturno es incómodo tiene razón, pero se olvida de todo lo demás.
Si sale a Milano con la nebbia e ci si sveglia in Sicilia con il mare dal finestrino. A un certo punto il treno entra persino in una nave. // Se sube en Milán con niebla y se despierta uno en Sicilia con el mar en la ventanilla. En un momento dado el tren entra incluso en un barco.
Nello scompartimento si dividono arance, silenzi e qualche segreto che non si racconterebbe a un amico. // En el compartimento se comparten naranjas, silencios y algún secreto que no se le contaría a un amigo.
Con l’aereo arriverei in un’ora e mezza. Ma arriverei e basta. // En avión llegaría en una hora y media. Pero llegaría y ya está.
?Che cosa ammette l’autore? // Che il treno è scomodo // Che il treno è più caro // Che l’aereo è pericoloso // Che non ama la Sicilia // «Chi dice che… sia scomodo ha ragione».
?Come attraversa il mare il treno? // Dentro una nave // Su un ponte // In una galleria // Non lo attraversa // «Il treno entra persino in una nave».
?Che cosa vuole dire «arriverei e basta»? // Che mancherebbe l’esperienza del viaggio // Che arriverebbe troppo tardi per cenare in Sicilia // Che non tornerebbe più // Che l’aereo non fa fermate // En avión se llega, pero no se vive el viaje.
#E // Colloquio di lavoro
Signora Galli: Vedo che ha lavorato due anni in un albergo. Perché ha lasciato quel posto? // Veo que trabajó dos años en un hotel. ¿Por qué dejó ese puesto?
Andrea: Perché volevo finire l’università. Mi sono laureato a luglio. // Porque quería acabar la universidad. Me licencié en julio.
Signora Galli: Complimenti. Qui si lavora anche nei fine settimana, lo sa? // Enhorabuena. Aquí se trabaja también los fines de semana, ¿lo sabe?
Andrea: Sì, non è un problema, purché possa avere liberi due giorni di fila. // Sí, no es problema, siempre que pueda tener dos días libres seguidos.
Signora Galli: Su questo ci mettiamo d’accordo. Parla tedesco? // En eso nos ponemos de acuerdo. ¿Habla alemán?
Andrea: Lo capisco bene, ma lo parlo con qualche errore. // Lo entiendo bien, pero lo hablo con algún error.
?Perché Andrea ha lasciato l’albergo? // Per finire gli studi // Perché lo pagavano poco // Per andare in Germania // Perché l’albergo ha chiuso // «Volevo finire l’università».
?Che cosa chiede? // Due giorni liberi consecutivi // I fine settimana liberi // Uno stipendio un po’ più alto // Un corso di tedesco // «Due giorni di fila»: seguidos.
?Come parla il tedesco? // Non perfettamente // Come l’italiano // Per niente // Meglio di come lo capisce // «Lo parlo con qualche errore».
#E // Il problema del rumore
Ivana: Senta, non vorrei sembrare scortese, ma ieri notte la musica si sentiva fino alle due. // Oiga, no querría parecer descortés, pero anoche la música se oía hasta las dos.
Ragazzo: Mi dispiace tantissimo, era il mio compleanno. Credevo che i muri fossero più spessi. // Lo siento muchísimo, era mi cumpleaños. Creía que las paredes eran más gruesas.
Ivana: Lo credevamo tutti, quando abbiamo comprato casa. // Eso creíamos todos cuando compramos la casa.
Ragazzo: La prossima volta l’avverto prima. Anzi, venga anche lei! // La próxima vez la aviso antes. Es más, ¡venga usted también!
Ivana: Dipende. C’è la torta? // Depende. ¿Hay tarta?
Ragazzo: È rimasta metà. Gliela porto subito. // Ha quedado la mitad. Se la traigo enseguida.
?Di che cosa si lamenta Ivana? // Della musica di notte // Dei muri sporchi // Della festa a cui non è andata // Del prezzo della casa // «La musica si sentiva fino alle due».
?Che cosa promette il ragazzo? // Di avvisare la prossima volta // Di non fare più feste // Di cambiare casa // Di comprare una torta nuova // «La prossima volta l’avverto prima».
?Come finisce la discussione? // In modo amichevole // Con una denuncia // Con un litigio // Senza una risposta // Acaba con tarta.
#E // Guida audio: la torre
Voce: Benvenuti alla torre civica, costruita nel 1290. È alta sessantadue metri e ha trecentodieci gradini. // Bienvenidos a la torre municipal, construida en 1290. Mide sesenta y dos metros y tiene trescientos diez escalones.
Voce: Non c’è ascensore. Se avete problemi di cuore, vi consigliamo di fermarvi al primo piano, dove un video mostra il panorama. // No hay ascensor. Si tienen problemas de corazón, les aconsejamos que se queden en la primera planta, donde un vídeo muestra las vistas.
Voce: Durante la salita, guardate i muri: sono ancora visibili i nomi scritti dai prigionieri, perché per due secoli la torre fu una prigione. // Durante la subida, miren las paredes: todavía se ven los nombres escritos por los presos, porque durante dos siglos la torre fue una cárcel.
Voce: Attenzione: la campana suona a mezzogiorno. Se siete in cima, copritevi le orecchie! // Atención: la campana suena a mediodía. Si están arriba, ¡tápense los oídos!
?Che cosa può fare chi non riesce a salire? // Vedere il panorama in un video // Prendere l’ascensore // Chiedere il rimborso del biglietto // Aspettare in cima // «Un video mostra il panorama».
?Di chi sono i nomi sui muri? // Dei prigionieri // Dei costruttori // Dei turisti // Dei campanari // «I nomi scritti dai prigionieri».
?Perché bisogna coprirsi le orecchie? // Per il suono della campana // Per il vento forte // Per il freddo // Per il volume del video // «La campana suona a mezzogiorno».
#E // Una ricetta al telefono
Figlia: Mamma, il risotto è venuto una colla! Dove ho sbagliato? // Mamá, ¡el risotto me ha quedado como pegamento! ¿En qué me he equivocado?
Mamma: Hai messo il brodo tutto insieme? // ¿Has echado el caldo todo de golpe?
Figlia: Sì, per fare prima. // Sí, para acabar antes.
Mamma: Ecco. Va aggiunto poco per volta, e bisogna mescolare. E il riso, l’hai tostato? // Ahí está. Hay que añadirlo poco a poco, y hay que remover. Y el arroz, ¿lo has tostado?
Figlia: Nel tostapane?! // ¿¡En la tostadora!?
Mamma: Nella pentola, amore. Domenica vieni qui e lo facciamo insieme. // En la olla, cariño. El domingo vienes aquí y lo hacemos juntas.
?Qual è stato l’errore principale? // Ha aggiunto il brodo in una volta // Ha usato il riso sbagliato // Ha mescolato troppo // Ha dimenticato di mettere il sale // «Hai messo il brodo tutto insieme?».
?Che cosa non ha capito la figlia? // Che cosa vuol dire «tostare» il riso // Quanto brodo serve per quattro persone // Quando spegnere il fuoco // Quale pentola usare // Piensa en la tostadora.
?Che cosa propone la madre? // Di cucinare insieme domenica // Di comprare il risotto pronto // Di usare il tostapane // Di invitare degli amici // «Domenica vieni qui e lo facciamo insieme».
#E // Smettere di fumare
Valerio: Sono tre settimane che non fumo. // Llevo tres semanas sin fumar.
Collega: Bravo! E come ti senti? // ¡Muy bien! ¿Y cómo te encuentras?
Valerio: Nervoso. Però sento di nuovo i sapori. Non mi ricordavo che il caffè fosse così buono. // Nervioso. Pero vuelvo a notar los sabores. No recordaba que el café estuviera tan bueno.
Collega: E la voglia, quando ti viene? // ¿Y cuándo te entran las ganas?
Valerio: Soprattutto dopo pranzo. Allora esco lo stesso con i fumatori, ma mangio una mela. // Sobre todo después de comer. Entonces salgo igualmente con los fumadores, pero me como una manzana.
Collega: Quindi non hai perso la pausa! // ¡O sea, que no has perdido el descanso!
?Che vantaggio nota Valerio? // Sente meglio i sapori // Dorme di più // Ha più tempo libero // È più tranquillo // «Sento di nuovo i sapori».
?Quando è più difficile? // Dopo pranzo // Appena sveglio // La sera tardi // Durante le riunioni // «Soprattutto dopo pranzo».
?Che cosa fa durante la pausa? // Esce e mangia una mela // Resta alla scrivania // Beve tre caffè // Fuma di nascosto // «Esco lo stesso con i fumatori, ma mangio una mela».
#E // Notizie dal quartiere
Giornalista: Buone notizie per chi abita in zona stazione: da lunedì riapre il cinema Astra, chiuso da undici anni. // Buenas noticias para quien vive en la zona de la estación: el lunes reabre el cine Astra, cerrado desde hace once años.
Giornalista: A salvarlo sono stati gli abitanti, che hanno raccolto duecentomila euro vendendo torte, libri e biglietti in anticipo. // Lo han salvado los vecinos, que han reunido doscientos mil euros vendiendo tartas, libros y entradas por anticipado.
Giornalista: La prima sera si proietta lo stesso film che era in programma il giorno della chiusura: molti conservano ancora il biglietto, e sarà valido! // La primera noche se proyecta la misma película que estaba programada el día del cierre: muchos conservan todavía la entrada, ¡y será válida!
?Chi ha salvato il cinema? // Le persone del quartiere // Il comune // Una banca // Un regista famoso nato lì // «A salvarlo sono stati gli abitanti».
?Da quanto tempo era chiuso? // Da undici anni // Da quasi due anni // Da sei mesi // Da lunedì // «Chiuso da undici anni».
?Che cosa ha di speciale il film della prima sera? // È quello che non si era potuto vedere // È stato girato proprio nelle vie del quartiere // È gratis per tutti // Dura undici ore // El del día del cierre; las entradas antiguas valen.
#E // Consigli di viaggio
Cliente: Vorremmo fare una settimana in montagna, ma mio marito soffre di vertigini. // Querríamos pasar una semana en la montaña, pero mi marido tiene vértigo.
Agente di viaggi: Allora eviterei le Dolomiti più alte. Avete pensato all’Abruzzo? // Entonces yo evitaría los Dolomitas más altos. ¿Han pensado en los Abruzos?
Cliente: No, non ci sono mai stata. // No, nunca he estado.
Agente di viaggi: Ci sono sentieri larghi, paesi di pietra e, se siete fortunati, gli orsi. // Hay senderos anchos, pueblos de piedra y, si tienen suerte, osos.
Cliente: Fortunati?! // ¿¡Suerte!?
Agente di viaggi: Da lontano, signora. Da molto lontano. // De lejos, señora. De muy lejos.
?Perché l’agente sconsiglia le Dolomiti? // Il marito ha paura dell’altezza // Costano troppo // In quel periodo sono piene di turisti // Ci sono gli orsi // «Soffre di vertigini».
?Che cosa offre l’Abruzzo? // Percorsi facili e paesi antichi // Spiagge e locali // Piste da sci per sciatori esperti // Grandi città d’arte // «Sentieri larghi, paesi di pietra».
?Come reagisce la cliente agli orsi? // Con stupore // Con entusiasmo // Con indifferenza // Con rabbia // «Fortunati?!»: no lo ve como una suerte.
#E // Un messaggio dal condominio
Amministratore: Buonasera, sono l’amministratore. La chiamo perché dal suo balcone cade acqua su quello di sotto. // Buenas tardes, soy el administrador. La llamo porque de su balcón cae agua al de abajo.
Amministratore: Il signor Pace dice che succede ogni sera verso le otto, e che ormai non stende più il bucato. // El señor Pace dice que pasa cada noche hacia las ocho, y que ya no tiende la ropa.
Amministratore: Immagino che siano le piante. Basterebbe mettere un piattino sotto i vasi. // Supongo que serán las plantas. Bastaría con poner un platito debajo de las macetas.
Amministratore: Mi richiami domani, così evitiamo di parlarne in assemblea. Lì finisce sempre male! // Llámeme mañana, así evitamos hablarlo en la junta. ¡Allí siempre acaba mal!
?Qual è il problema? // Cade dell’acqua di sotto // Le piante sono troppo alte // Il bucato è sporco // Si è rotto un tubo // «Dal suo balcone cade acqua su quello di sotto».
?Quale soluzione propone? // Mettere dei piattini sotto i vasi // Togliere tutte le piante // Annaffiare la mattina // Stendere sempre il bucato dentro casa // «Basterebbe mettere un piattino sotto i vasi».
?Perché vuole una telefonata? // Per non discuterne in assemblea // Per mandare un idraulico a controllare // Per chiedere dei soldi // Per conoscere le piante // «Così evitiamo di parlarne in assemblea».
`;
