'use strict';
// ============================================================
//  HISTORIAS CORTAS para leer mucho y fácil, de A1 a B1 (material propio). Las de B2 a C2, en storie2.js; el lector, en leggere.js.
//  «@nivel» · «#H título // traducción» · «frase // traducción» · «?pregunta // buena // mala // mala // mala // explicación»
//  palabra{entrada} dice a qué palabra del diccionario corresponde cuando hay duda; palabra{=texto} la explica sin que sea una entrada.
//  Añadir siempre al final de cada nivel: el orden da el identificador (H1_1…) que guarda la partida.
// ============================================================
const STORIE_TEXT = `
@1
#H L’ombrello rosso // El paraguas rojo
Oggi piove. Anna ha un ombrello rosso e va alla stazione. // Hoy llueve. Anna tiene un paraguas rojo y va a la estación.
Davanti alla stazione c’è una bambina. Non ha l’ombrello. // Delante de la estación hay una niña. No tiene paraguas.
«Prendi il mio», dice Anna. «Io prendo il treno.» // «Coge el mío», dice Anna. «Yo cojo el tren.»
La sera Anna torna. Piove ancora e lei non ha l’ombrello. // Por la tarde Anna vuelve. Sigue lloviendo y ella no tiene paraguas.
Ma davanti alla stazione c’è la bambina, con l’ombrello rosso e con la mamma. // Pero delante de la estación está la niña, con el paraguas rojo y con su madre.
«Grazie, signora! Dove abita?» «In via Verdi, al numero otto.» // «¡Gracias, señora! ¿Dónde vive?» «En la calle Verdi, en el número ocho.»
«Anche noi!», dice la mamma. E tornano a casa insieme. // «¡Nosotras también!», dice la madre. Y vuelven a casa juntas.
?Perché Anna dà l’ombrello alla bambina? // Perché la bambina non ha l’ombrello // Perché l’ombrello è vecchio // Perché non piove // Perché la bambina è sua figlia // «Non ha l’ombrello», y está lloviendo.
?Chi aspetta Anna la sera? // La bambina e la mamma // Solo la mamma // Il marito // Nessuno // «C’è la bambina, con l’ombrello rosso e con la mamma».
?Dove abita la bambina? // Nella via di Anna // Vicino al mare // In un’altra città // Nella stazione // «Anche noi!»: viven en la misma calle.
#H Il gatto del bar // El gato del bar
Nel bar di Paolo c’è un gatto nero. Dorme sempre sulla stessa sedia. // En el bar de Paolo hay un gato negro. Duerme siempre en la misma silla.
Un signore entra e chiede: «Come si chiama il gatto?» // Un señor entra y pregunta: «¿Cómo se llama el gato?».
«Si chiama Caffè», dice Paolo. // «Se llama Caffè», dice Paolo.
Il signore ride. «Bene. Allora un caffè, per favore!» // El señor se ríe. «Bien. ¡Entonces un café, por favor!»
Il gatto apre gli occhi e va sul tavolo del signore. // El gato abre los ojos y va a la mesa del señor.
«Ma io voglio un caffè da bere!», dice il signore. // «¡Pero yo quiero un café para beber!», dice el señor.
«Qui è sempre così», dice Paolo. «Lei chiede un caffè e arrivano due.» // «Aquí es siempre así», dice Paolo. «Usted pide un café y llegan dos.»
?Dove dorme il gatto? // Su una sedia // Sul tavolo // Per strada // Sotto il letto // «Dorme sempre sulla stessa sedia».
?Perché il gatto va dal signore? // Perché sente il suo nome // Perché ha fame // Perché il signore è suo amico // Perché vuole uscire // Se llama Caffè, y el señor pide «un caffè».
?Alla fine, che cosa arriva al tavolo? // Il gatto e un caffè // Due caffè da bere // Un tè // Niente // «Arrivano due»: el gato Caffè y el café de beber.
#H Il numero sbagliato // El número equivocado
Il telefono suona. Rosa risponde: «Pronto?» // Suena el teléfono. Rosa contesta: «¿Diga?».
«Ciao, nonna! Sono Luca. Oggi mangio da te?» // «¡Hola, abuela! Soy Luca. ¿Hoy como en tu casa?»
Rosa non ha un nipote. Ma oggi è domenica, è sola e ha molta pasta. // Rosa no tiene ningún nieto. Pero hoy es domingo, está sola y tiene mucha pasta.
«Il numero è sbagliato», dice. «Ma la pasta è pronta.» // «Te has equivocado de número», dice. «Pero la pasta está lista.»
Luca ride. «Mia nonna abita in via Roma. E Lei?» // Luca se ríe. «Mi abuela vive en la calle Roma. ¿Y usted?»
«Anch’io! Al numero dieci.» // «¡Yo también! En el número diez.»
A mezzogiorno Rosa apre la porta. Ci sono Luca, sua nonna e una torta. // A mediodía Rosa abre la puerta. Están Luca, su abuela y una tarta.
?Con chi vuole parlare Luca? // Sua nonna // Rosa // Un’amica // Il medico // «Ciao, nonna!»: cree que habla con su abuela.
?Com’è Rosa oggi? // Sola // Malata // Arrabbiata // In viaggio // «È domenica, è sola e ha molta pasta».
?Chi mangia da Rosa? // Luca e sua nonna // Solo Luca // Nessuno // Tutta la via // «Ci sono Luca, sua nonna e una torta».
#H La bicicletta di Marco // La bicicleta de Marco
Marco ha una bicicletta verde. È vecchia, ma a lui piace molto. // Marco tiene una bicicleta verde. Es vieja, pero a él le gusta mucho.
Ogni mattina va al lavoro in bicicletta. Oggi la bicicletta non c’è! // Todas las mañanas va al trabajo en bicicleta. ¡Hoy la bicicleta no está!
Marco cerca in strada, in piazza e davanti al bar. Niente. // Marco busca en la calle, en la plaza y delante del bar. Nada.
La sera torna a casa a piedi. È stanco e triste. // Por la tarde vuelve a casa a pie. Está cansado y triste.
Davanti alla porta c’è la bicicletta. È pulita e ha una luce nuova. // Delante de la puerta está la bicicleta. Está limpia y tiene una luz nueva.
C’è anche un biglietto: «Buon compleanno! Papà.» // También hay una nota: «¡Feliz cumpleaños! Papá».
?Com’è la bicicletta di Marco? // Verde e vecchia // Rossa e nuova // Verde e nuova // Nera e grande // «Una bicicletta verde. È vecchia…».
?Come torna a casa Marco? // A piedi // In autobus // In bicicletta // Con il papà // «Torna a casa a piedi».
?Chi ha la bicicletta durante il giorno? // Il papà // Un ladro // Il barista // La polizia // La nota es de su padre: la ha limpiado y le ha puesto una luz.
#H Una lezione di cucina // Una clase de cocina
Oggi John cucina{cucinare} per i suoi amici italiani. Vuole fare gli spaghetti. // Hoy John cocina para sus amigos italianos. Quiere hacer espaguetis.
Mette l’acqua, il sale e la pasta. Poi prende il ketchup. // Pone el agua, la sal y la pasta. Luego coge el kétchup.
«No!», dice Marta. «Il ketchup no!» // «¡No!», dice Marta. «¡Kétchup no!»
John apre il frigorifero e prende la panna. // John abre la nevera y coge la nata.
«No!», dicono tutti. «La panna no!» // «¡No!», dicen todos. «¡Nata no!»
«Allora che cosa metto?», chiede John. // «¿Entonces qué pongo?», pregunta John.
«Olio, aglio e pomodoro», dice Marta. «E adesso esci dalla cucina, per favore.» // «Aceite, ajo y tomate», dice Marta. «Y ahora sal de la cocina, por favor.»
?Che cosa vuole cucinare John? // Gli spaghetti // La pizza // Il pesce // La zuppa // «Vuole fare gli spaghetti».
?Che cosa NON va bene per gli amici? // Il ketchup e la panna // L’olio e l’aglio // Il pomodoro // L’acqua e il sale // Dicen «no!» dos veces: al kétchup y a la nata.
?Alla fine, chi cucina? // Marta // John // Nessuno // La mamma di John // Marta le pide que salga de la cocina: sigue ella.
#H La valigia blu // La maleta azul
Elena è all’aeroporto. Prende la sua valigia blu e va in albergo. // Elena está en el aeropuerto. Coge su maleta azul y va al hotel.
In camera apre la valigia. Ci sono scarpe da uomo e tre libri di matematica. // En la habitación abre la maleta. Hay zapatos de hombre y tres libros de matemáticas.
«Non è la mia!» Il telefono suona. // «¡No es la mía!» Suena el teléfono.
«Buonasera, sono Davide. Ho una valigia blu con un vestito giallo{giallo}.» // «Buenas noches, soy Davide. Tengo una maleta azul con un vestido amarillo.»
«Il vestito è mio! Dov’è Lei?» «All’albergo Sole.» // «¡El vestido es mío! ¿Dónde está usted?» «En el hotel Sole.»
«Anch’io! Camera venti.» «Io sono nella camera ventuno.» // «¡Yo también! Habitación veinte.» «Yo estoy en la habitación veintiuno.»
Elena apre la porta. Anche Davide apre la porta. // Elena abre la puerta. Davide también abre la puerta.
?Che cosa c’è nella valigia? // Scarpe e libri // Un vestito giallo // Niente // Un telefono // «Scarpe da uomo e tre libri di matematica».
?Che cosa ha Davide? // La valigia di Elena // Due valigie rosse // Il telefono di Elena // Il passaporto di Elena // El vestido amarillo es de Elena.
?Dove sono Elena e Davide? // Nello stesso albergo // In due città // All’aeroporto // In treno // Habitaciones veinte y veintiuno del hotel Sole.
#H Il compleanno del nonno // El cumpleaños del abuelo
Domani il nonno compie ottant’anni. La famiglia prepara una festa. // Mañana el abuelo cumple ochenta años. La familia prepara una fiesta.
«Nonno, che regalo vuoi?», chiede Sara. «Niente», dice lui. «Ho tutto.» // «Abuelo, ¿qué regalo quieres?», pregunta Sara. «Nada», dice él. «Lo tengo todo.»
Lo zio compra un orologio. La mamma compra una giacca. // El tío compra un reloj. La madre compra una chaqueta.
Sara ha sei anni e non ha soldi. Prende un foglio e scrive. // Sara tiene seis años y no tiene dinero. Coge una hoja y escribe.
Il giorno della festa il nonno apre i regali. «Belli, grazie.» // El día de la fiesta el abuelo abre los regalos. «Bonitos, gracias.»
Poi legge il foglio di Sara: «Un gelato con me ogni sabato.» // Luego lee la hoja de Sara: «Un helado conmigo todos los sábados».
Il nonno prende il cappello. «Oggi è sabato. Andiamo!» // El abuelo coge el sombrero. «Hoy es sábado. ¡Vamos!»
?Quanti anni ha il nonno? // Ottanta // Sessanta // Diciotto // Sei // «Compie ottant’anni» = cumple ochenta años.
?Qual è il regalo di Sara? // Un gelato insieme ogni sabato // Un orologio // Una giacca // Un cappello // Lo escribe en la hoja: un helado con ella.
?Che regalo piace di più al nonno? // Il foglio di Sara // L’orologio // La giacca // Nessuno // Coge el sombrero y sale enseguida.
#H Il treno per il mare // El tren que va al mar
Giulio lavora sempre. Anche oggi va in ufficio in treno. // Giulio trabaja siempre. Hoy también va a la oficina en tren.
Davanti a lui c’è una signora con un cappello grande e un libro. // Delante de él hay una señora con un sombrero grande y un libro.
«Va al mare?», chiede Giulio. «Sì. E Lei?» «No, io vado al lavoro.» // «¿Va usted a la playa?», pregunta Giulio. «Sí. ¿Y usted?» «No, yo voy al trabajo.»
«Strano», dice la signora. «Questo treno va solo al mare.» // «Qué raro», dice la señora. «Este tren solo va al mar.»
Giulio guarda il biglietto. Poi guarda dal finestrino: vede il sole e l’acqua blu. // Giulio mira el billete. Luego mira por la ventana: ve el sol y el agua azul.
Prende il telefono: «Pronto? Oggi non vengo. Ho un problema con il treno.» // Coge el teléfono: «¿Hola? Hoy no voy. Tengo un problema con el tren».
La signora ride e apre la borsa. «Vuole un panino?» // La señora se ríe y abre el bolso. «¿Quiere un bocadillo?»
?Dove vuole andare Giulio? // In ufficio // Al mare // A casa // In albergo // «Anche oggi va in ufficio in treno».
?Che problema c’è? // Giulio è sul treno sbagliato // Il treno non parte // La signora è malata // Giulio non ha il biglietto // «Questo treno va solo al mare».
?Che cosa fa Giulio alla fine? // Va al mare // Torna a casa // Va al lavoro a piedi // Dorme in treno // Llama para decir que hoy no va.
@2
#H Il cane del panettiere // El perro del panadero
Ogni mattina Bruno, il cane del panettiere, portava il pane alla signora Pina, che aveva novant’anni. // Todas las mañanas Bruno, el perro del panadero, le llevaba el pan a la señora Pina, que tenía noventa años.
Teneva il sacchetto in bocca e non mangiava mai niente. // Llevaba la bolsita en la boca y nunca se comía nada.
Un giorno il sacchetto è arrivato vuoto. Il panettiere si è arrabbiato: «Bruno, che cosa hai fatto?» // Un día la bolsita llegó vacía. El panadero se enfadó: «Bruno, ¿qué has hecho?».
La mattina dopo ha seguito il cane. Bruno ha girato a destra, è entrato nel parco e si è fermato sotto un albero. // A la mañana siguiente siguió al perro. Bruno giró a la derecha, entró en el parque y se paró debajo de un árbol.
Lì c’era una cagnolina magra con quattro cuccioli. Bruno ha aperto il sacchetto e ha lasciato il pane. // Allí había una perrita delgada con cuatro cachorros. Bruno abrió la bolsita y dejó el pan.
Il panettiere non ha detto niente. È tornato al negozio e ha preparato due sacchetti. // El panadero no dijo nada. Volvió a la tienda y preparó dos bolsitas.
Da quel giorno Bruno esce due volte. E la signora Pina ha preso un cucciolo. // Desde aquel día Bruno sale dos veces. Y la señora Pina se ha quedado con un cachorro.
?Che lavoro faceva Bruno? // Portava il pane a una signora // Vendeva il pane // Aiutava nel parco // Guardava la casa // «Portava il pane alla signora Pina».
?Perché il sacchetto era vuoto? // Bruno dava il pane a un’altra cagnolina // Bruno aveva mangiato il pane // Il panettiere aveva dimenticato il pane // Un ladro aveva preso il pane // Se lo dejaba a la perrita delgada y a sus cachorros.
?Che cosa ha fatto il panettiere quando ha capito? // Ha preparato un sacchetto in più // Ha chiuso Bruno in casa // Ha chiamato la polizia // Ha comprato un altro cane // «Ha preparato due sacchetti».
#H La lettera senza nome // La carta sin nombre
Teresa ha trovato una lettera nella cassetta della posta. Sulla busta non c’era nessun nome. // Teresa encontró una carta en el buzón. En el sobre no había ningún nombre.
Dentro c’era scritto: «Mi piace quando canti la mattina. Per favore, non smettere.» // Dentro ponía: «Me gusta cuando cantas por la mañana. Por favor, no lo dejes».
Teresa è diventata rossa. Cantava sempre sotto la doccia e pensava di essere sola. // Teresa se puso roja. Cantaba siempre en la ducha y creía que estaba sola.
Per una settimana non ha cantato. Poi è arrivata un’altra lettera: «Stai male? Il palazzo è triste.» // Durante una semana no cantó. Luego llegó otra carta: «¿Estás mala? El edificio está triste».
Il giorno dopo ha cantato una canzone allegra, molto forte. // Al día siguiente cantó una canción alegre, muy fuerte.
Dal piano di sopra qualcuno ha battuto le mani. Dal piano di sotto è arrivata la musica di una chitarra. // Desde el piso de arriba alguien aplaudió. Desde el de abajo llegó la música de una guitarra.
Adesso, alle otto, nel palazzo di Teresa c’è un concerto. // Ahora, a las ocho, en el edificio de Teresa hay un concierto.
?Che cosa chiedeva la lettera? // Di continuare a cantare // Di fare silenzio // Di cambiare casa // Di pagare la posta // «Non smettere» = no lo dejes.
?Perché Teresa è diventata rossa? // Non sapeva che la sentivano // Aveva troppo caldo // Era arrabbiata con il vicino // Non sapeva cantare // Creía que estaba sola cuando cantaba en la ducha.
?Che cosa succede adesso alle otto? // I vicini fanno musica insieme // Tutti dormono // Teresa scrive lettere // Arriva il postino // «C’è un concerto»: ella canta, otro toca la guitarra.
#H Il cliente delle tre // El cliente de las tres
Alle tre del pomeriggio un signore entrava sempre nel ristorante di Carla e ordinava due piatti di lasagne. // A las tres de la tarde un señor entraba siempre en el restaurante de Carla y pedía dos platos de lasaña.
Ne mangiava uno. L’altro restava davanti alla sedia vuota. // Se comía uno. El otro se quedaba delante de la silla vacía.
Carla era curiosa, ma non chiedeva niente. // Carla tenía curiosidad, pero no preguntaba nada.
Un giorno il signore ha detto: «Mia moglie amava le Sue lasagne. Venivamo qui insieme.» // Un día el señor dijo: «A mi mujer le encantaba su lasaña. Veníamos aquí juntos».
Il giorno dopo Carla ha portato i due piatti, si è tolta il grembiule e si è seduta sulla sedia vuota. // Al día siguiente Carla llevó los dos platos, se quitó el delantal y se sentó en la silla vacía.
«Oggi non ho ancora pranzato», ha detto. «Posso?» // «Hoy todavía no he comido», dijo. «¿Puedo?»
Il signore ha sorriso per la prima volta. «Prego. Ma attenta: scottano{=queman}.» // El señor sonrió por primera vez. «Adelante. Pero cuidado: queman.»
?Perché il signore ordinava due piatti? // Per ricordare la moglie // Perché aveva molta fame // Per un amico in ritardo // Perché costavano poco // Iba allí con su mujer, a la que le encantaba la lasaña.
?Che cosa ha fatto Carla? // Ha pranzato con lui // Ha chiuso il ristorante // Gli ha portato il conto // Ha tolto la sedia // Se sentó en la silla vacía y comió con él.
?Carla aveva davvero bisogno di pranzare lì? // Forse no: voleva fargli compagnia // Sì, non c’era un altro tavolo // Sì, il signore l’aveva invitata prima // No, era una cliente // No lo dice, pero se quita el delantal y se sienta con él justo al saber la historia.
#H Due regali uguali // Dos regalos iguales
Paola e Franco sono sposati da vent’anni. A Natale non sanno mai che cosa regalare. // Paola y Franco llevan veinte años casados. En Navidad nunca saben qué regalar.
Quest’anno Paola ha comprato a Franco un libro giallo. Lui, di nascosto, ha comprato un libro giallo per lei. // Este año Paola le compró a Franco una novela policíaca. Él, a escondidas, compró una novela policíaca para ella.
La sera del ventiquattro hanno aperto i pacchi. Era lo stesso libro! // La noche del veinticuatro abrieron los paquetes. ¡Era el mismo libro!
«Domani ne cambio{cambiare} uno», ha detto Franco. «No, aspetta», ha risposto Paola. // «Mañana cambio uno», dijo Franco. «No, espera», respondió Paola.
Si sono seduti sul divano, ognuno con il suo libro, e hanno cominciato a leggere nello stesso momento. // Se sentaron en el sofá, cada uno con su libro, y empezaron a leer al mismo tiempo.
«È stato il cuoco!», diceva lei. «Macché, è stata la sorella!», diceva lui. // «¡Ha sido el cocinero!», decía ella. «¡Qué va, ha sido la hermana!», decía él.
Alle quattro di notte hanno finito. Nessuno dei due aveva ragione, ma era tanto tempo che non ridevano così. // A las cuatro de la madrugada acabaron. Ninguno de los dos tenía razón, pero hacía mucho que no se reían así.
?Che cosa hanno scoperto a Natale? // Avevano comprato lo stesso libro // Avevano perso i regali // Il libro era già aperto // Non c’erano regali // «Era lo stesso libro!».
?Perché Paola non voleva cambiarne uno? // Voleva leggere insieme a lui // Il negozio era chiuso per sempre // Il libro costava troppo // Non le piaceva leggere // Así cada uno tenía el suyo y leían a la vez.
?Chi ha indovinato il colpevole? // Nessuno // Paola // Franco // Tutti e due // «Nessuno dei due aveva ragione».
#H La foto sul muro // La foto de la pared
In vacanza a Napoli, Lucía è entrata in una vecchia pizzeria. Sul muro c’erano molte foto. // De vacaciones en Nápoles, Lucía entró en una vieja pizzería. En la pared había muchas fotos.
In una foto del 1962 un ragazzo con i baffi rideva con una pizza in mano. // En una foto de 1962 un chico con bigote se reía con una pizza en la mano.
Lucía si è avvicinata. Conosceva quel sorriso: era suo nonno! // Lucía se acercó. Conocía esa sonrisa: ¡era su abuelo!
«Sì, lavorava qui», ha detto il padrone. «Un giorno è partito per la Spagna. Diceva che tornava presto.» // «Sí, trabajaba aquí», dijo el dueño. «Un día se fue a España. Decía que volvía pronto.»
Lucía ha telefonato al nonno. «Nonno, sei{essere} mai stato a Napoli?» // Lucía llamó por teléfono a su abuelo. «Abuelo, ¿has estado alguna vez en Nápoles?»
Silenzio. Poi una voce piano piano: «C’è ancora il forno a destra?» // Silencio. Luego, una voz bajita: «¿Sigue el horno a la derecha?».
Un mese dopo il nonno era davanti a quel forno. Accanto alla vecchia foto adesso ce n’è una nuova. // Un mes después el abuelo estaba delante de aquel horno. Junto a la foto vieja ahora hay una nueva.
?Chi era il ragazzo della foto? // Il nonno di Lucía // Il padrone // Il padre di Lucía // Un attore // «Era suo nonno!».
?Che cosa faceva il nonno a Napoli? // Lavorava in pizzeria // Studiava // Era in vacanza // Faceva fotografie // «Lavorava qui».
?Che cosa è successo un mese dopo? // Il nonno è tornato a Napoli // La pizzeria ha chiuso // Lucía ha comprato la foto // Il padrone è partito per la Spagna // Estaba delante del horno, y hay una foto nueva.
#H Il taxi sotto la pioggia // El taxi bajo la lluvia
Pioveva molto e Irene era in ritardo per un colloquio di lavoro. Finalmente è arrivato un taxi. // Llovía mucho e Irene llegaba tarde a una entrevista de trabajo. Por fin llegó un taxi.
Nello stesso momento un ragazzo ha aperto l’altra porta. «L’ho visto prima{prima} io!» «No, io!» // En ese mismo momento un chico abrió la otra puerta. «¡Lo he visto yo antes!» «¡No, yo!»
«Dove dovete andare?», ha chiesto il tassista. «In via Manzoni», hanno risposto tutti e due. // «¿Adónde tienen que ir?», preguntó el taxista. «A la calle Manzoni», respondieron los dos.
Durante il viaggio hanno parlato. Anche lui aveva un colloquio, ed era molto nervoso. // Durante el trayecto hablaron. Él también tenía una entrevista y estaba muy nervioso.
Irene gli ha prestato il pettine. Lui le ha dato una caramella. // Irene le prestó el peine. Él le dio un caramelo.
Sono entrati nello stesso ufficio, nella stessa sala, e hanno capito: il posto era uno solo. // Entraron en la misma oficina, en la misma sala, y lo entendieron: había un solo puesto.
Il posto l’ha avuto Irene. Ma la sera, davanti alla porta, c’era il ragazzo con un ombrello. «Taxi?» // El puesto fue para Irene. Pero por la tarde, delante de la puerta, estaba el chico con un paraguas. «¿Taxi?»
?Perché Irene aveva fretta? // Aveva un colloquio // Partiva il treno // Il tassista era arrabbiato // Era il suo primo giorno di scuola // «In ritardo per un colloquio di lavoro».
?Che cosa hanno capito in ufficio? // Volevano lo stesso lavoro // Erano parenti // L’ufficio era chiuso // Avevano sbagliato via // «Il posto era uno solo».
?Come ha reagito il ragazzo alla fine? // Con gentilezza // Con rabbia // Non è più tornato // Ha pianto // La espera con un paraguas y una broma.
#H L’ufficio degli oggetti smarriti // La oficina de objetos perdidos
Sandro lavora alla stazione, nell’ufficio degli oggetti smarriti. La gente perde di tutto: chiavi, occhiali, perfino una torta. // Sandro trabaja en la estación, en la oficina de objetos perdidos. La gente pierde de todo: llaves, gafas, hasta una tarta.
Un martedì una bambina ha portato un orsetto. «L’ho trovato sul treno. È triste.» // Un martes una niña llevó un osito. «Lo he encontrado en el tren. Está triste.»
Sandro l’ha messo sullo scaffale più alto. Ogni sera gli diceva buonanotte. // Sandro lo puso en el estante más alto. Todas las noches le decía buenas noches.
Sono passati sei mesi e nessuno l’ha cercato. Dopo un anno si possono buttare le cose vecchie. // Pasaron seis meses y nadie lo buscó. Al cabo de un año se pueden tirar las cosas viejas.
Un pomeriggio è entrato un uomo alto e serio, con la cravatta. «Cerco… un orso», ha detto a bassa voce. // Una tarde entró un hombre alto y serio, con corbata. «Busco… un oso», dijo en voz baja.
«Per Suo figlio?» L’uomo ha guardato le scarpe. «No. È mio. Ha quarant’anni.» // «¿Para su hijo?» El hombre se miró los zapatos. «No. Es mío. Tiene cuarenta años.»
Sandro è salito sulla scala, ha preso l’orsetto e ha detto: «La stava aspettando.» // Sandro se subió a la escalera, cogió el osito y dijo: «Lo estaba esperando».
?Chi ha trovato l’orsetto? // Una bambina // Sandro // L’uomo con la cravatta // Il figlio di Sandro // «Una bambina ha portato un orsetto».
?Di chi era l’orsetto? // Dell’uomo serio // Di suo figlio // Della bambina // Di nessuno // «No. È mio.»
?Perché l’uomo parlava a bassa voce? // Si vergognava un po’ // Era malato // Dormiva qualcuno // Non parlava italiano // Un hombre serio, con corbata, que busca su osito.
#H Il posto libero // El asiento libre
Sull’autobus numero cinque c’era un posto libero, ma tutti restavano in piedi. // En el autobús número cinco había un asiento libre, pero todos se quedaban de pie.
Nico era nuovo in città e non capiva. «Scusi, perché nessuno si siede lì?» // Nico era nuevo en la ciudad y no lo entendía. «Perdone, ¿por qué nadie se sienta ahí?»
«Aspetti», ha risposto una donna. «Fra due fermate vede.» // «Espere», respondió una mujer. «Dentro de dos paradas lo verá.»
Alla seconda fermata è salita una ragazza molto stanca, con il camice da infermiera. // En la segunda parada subió una chica muy cansada, con la bata de enfermera.
Si è seduta al posto libero, ha appoggiato la testa al finestrino e si è addormentata subito. // Se sentó en el asiento libre, apoyó la cabeza en la ventanilla y se durmió enseguida.
«Lavora di notte all’ospedale», ha detto la donna. «Quando mio marito era malato, è stata sempre con lui.» // «Trabaja de noche en el hospital», dijo la mujer. «Cuando mi marido estaba enfermo, estuvo siempre con él.»
Alla fermata della ragazza l’autista ha chiamato piano{=bajito}: «Signorina, siamo arrivati.» E tutti hanno fatto silenzio. // En la parada de la chica el conductor llamó bajito: «Señorita, hemos llegado». Y todos guardaron silencio.
?Perché nessuno occupava il posto? // Era per l’infermiera // Era rotto // Era sporco // Era dell’autista // Todos lo dejaban libre para ella.
?Quando lavora la ragazza? // Di notte // La mattina // Solo la domenica // Il pomeriggio // «Lavora di notte all’ospedale».
?Che cosa sentono i passeggeri per lei? // Gratitudine // Paura // Invidia // Rabbia // Cuida de los enfermos, y ellos cuidan de su sueño.
@3
#H Vent’anni dopo // Veinte años después
Mentre preparava il trasloco, Marta ha trovato una scatola di latta. Dentro c’era una lettera che aveva scritto a dodici anni: «Da aprire nel futuro». // Mientras preparaba la mudanza, Marta encontró una caja de lata. Dentro había una carta que había escrito a los doce años: «Para abrir en el futuro».
«Cara Marta grande, spero che tu abbia un cavallo, una casa sul mare e molto coraggio.» // «Querida Marta mayor: espero que tengas un caballo, una casa en el mar y mucho valor.»
Marta si è guardata intorno. Il cavallo non c’era, e dalla finestra si vedeva un parcheggio. // Marta miró a su alrededor. El caballo no estaba, y por la ventana se veía un aparcamiento.
La lettera continuava: «Se non ce l’hai fatta, non fa niente. Però dimmi che disegni ancora.» // La carta seguía: «Si no lo has conseguido, no pasa nada. Pero dime que todavía dibujas».
Erano dieci anni che non prendeva in mano una matita. Diceva sempre di non avere tempo. // Hacía diez años que no cogía un lápiz. Siempre decía que no tenía tiempo.
Quella sera, seduta tra gli scatoloni, ha disegnato un cavallo che correva in un parcheggio, con il mare sullo sfondo. // Aquella noche, sentada entre las cajas, dibujó un caballo que corría por un aparcamiento, con el mar al fondo.
Poi ha preso un foglio pulito e ha cominciato: «Cara Marta vecchia…» // Luego cogió una hoja limpia y empezó: «Querida Marta vieja…».
?Quando aveva scritto la lettera? // Da bambina // Il giorno prima // Durante il trasloco // Dieci anni prima // «Aveva scritto a dodici anni».
?Che cosa era più importante per la Marta bambina? // Che continuasse a disegnare // Che avesse un cavallo // Che fosse ricca // Che cambiasse casa // «Non fa niente. Però dimmi che disegni ancora».
?Che cosa fa Marta alla fine? // Scrive alla sé stessa del futuro // Butta via la scatola // Compra una casa sul mare // Risponde a un’amica // «Cara Marta vecchia…»: repite el juego.
#H Il negozio che non chiudeva mai // La tienda que nunca cerraba
In fondo alla via c’era un negozio di bottoni con le luci sempre accese, anche a mezzanotte. // Al final de la calle había una tienda de botones con las luces siempre encendidas, incluso a medianoche.
«Chi compra bottoni a quest’ora?», si domandava Aldo, che tornava tardi dal lavoro. // «¿Quién compra botones a estas horas?», se preguntaba Aldo, que volvía tarde del trabajo.
Una notte è entrato con una scusa: gli mancava un bottone della giacca. La proprietaria, una donna sui settant’anni, gliel’ha cucito senza farlo pagare. // Una noche entró con una excusa: le faltaba un botón de la chaqueta. La dueña, una mujer de unos setenta años, se lo cosió sin cobrarle.
«Non vendo quasi niente», ha ammesso. «Ma anni fa, una sera, una ragazza che aveva paura di essere seguita è entrata qui perché era l’unica luce accesa.» // «No vendo casi nada», reconoció. «Pero hace años, una noche, una chica que tenía miedo de que la siguieran entró aquí porque era la única luz encendida.»
«Da allora non ho più avuto il coraggio di spegnere.» // «Desde entonces no he vuelto a tener valor para apagar.»
Quando la donna si è ammalata, i vicini si sono organizzati. Ognuno aveva il suo turno. // Cuando la mujer se puso enferma, los vecinos se organizaron. Cada uno tenía su turno.
Nessuno di loro sapeva distinguere un bottone dall’altro, ma la luce non si è spenta nemmeno una notte. // Ninguno de ellos sabía distinguir un botón de otro, pero la luz no se apagó ni una sola noche.
?Perché Aldo è entrato? // Per curiosità // Per paura // Per comprare una giacca // Per chiedere un lavoro // El botón era «una scusa».
?Perché la donna teneva la luce accesa? // Per chi poteva averne bisogno // Per vendere di più // Perché dormiva nel negozio // Per dimenticanza // Una chica asustada entró porque era la única luz.
?Che cosa hanno fatto i vicini? // Hanno tenuto aperto a turno // Hanno comprato il negozio // Hanno spento la luce // Hanno venduto i bottoni // «Ognuno aveva il suo turno».
#H La nonna e il navigatore // La abuela y el GPS
Per il suo compleanno abbiamo regalato alla nonna un navigatore. Lei guida da cinquant’anni e non si è mai persa. // Por su cumpleaños le regalamos a la abuela un GPS. Ella conduce desde hace cincuenta años y nunca se ha perdido.
«Tra duecento metri girate a sinistra», ha detto la voce. «Neanche per sogno», ha risposto la nonna, ed è andata dritta. // «En doscientos metros, giren a la izquierda», dijo la voz. «Ni en sueños», respondió la abuela, y siguió recto.
«Ricalcolo del percorso.» «Ricalcola, ricalcola, cara. Di là c’è il mercato.» // «Recalculando la ruta.» «Recalcula, recalcula, guapa. Por ahí está el mercado.»
Era vero: la strada a sinistra era bloccata dalle bancarelle. // Era verdad: la calle de la izquierda estaba cortada por los puestos.
Dopo un mese la nonna le parlava come a un’amica. Le raccontava chi abitava in ogni casa e dove facevano il pane migliore. // Al cabo de un mes la abuela le hablaba como a una amiga. Le contaba quién vivía en cada casa y dónde hacían el mejor pan.
Un giorno il navigatore si è rotto. Volevamo comprarne uno nuovo, ma lei non ha voluto. // Un día el GPS se estropeó. Queríamos comprar uno nuevo, pero ella no quiso.
«Non mi serviva per trovare la strada», ha detto. «Mi serviva perché qualcuno mi ascoltava.» Da allora, il sabato, la accompagno io. // «No me hacía falta para encontrar el camino», dijo. «Me hacía falta porque alguien me escuchaba.» Desde entonces, los sábados la acompaño yo.
?Perché la nonna non ha girato a sinistra? // Sapeva che c’era il mercato // Non aveva sentito la voce // Si era persa // Aveva fretta // «Di là c’è il mercato».
?A che cosa serviva davvero il navigatore? // A farle compagnia // A trovare la strada // A guidare più veloce // A telefonare // «Mi serviva perché qualcuno mi ascoltava».
?Che cosa ha capito il nipote? // Che la nonna aveva bisogno di compagnia // Che la nonna guidava male // Che il navigatore costava troppo // Che la nonna non lo ascoltava // Por eso ahora la acompaña los sábados.
#H Il ladro gentile // El ladrón amable
Quando i signori Bassi sono tornati dalle vacanze, la porta era aperta. Erano entrati i ladri! // Cuando los señores Bassi volvieron de vacaciones, la puerta estaba abierta. ¡Habían entrado ladrones!
Eppure non mancava niente: i gioielli erano al loro posto e il televisore pure. // Y sin embargo no faltaba nada: las joyas estaban en su sitio y el televisor también.
Anzi, le piante, che dovevano essere secche, erano verdissime. E il rubinetto della cucina, che perdeva da mesi, era stato riparato. // Es más, las plantas, que tenían que estar secas, estaban verdísimas. Y el grifo de la cocina, que goteaba desde hacía meses, estaba arreglado.
Sul tavolo c’era un biglietto: «Cercavo soldi, ma ho visto le vostre bollette. State peggio di me. Ho innaffiato le piante.» // En la mesa había una nota: «Buscaba dinero, pero he visto sus facturas. Están peor que yo. He regado las plantas».
Il signor Bassi voleva chiamare la polizia. La moglie, invece, rideva fino alle lacrime. // El señor Bassi quería llamar a la policía. Su mujer, en cambio, se reía a lágrima viva.
A Natale hanno lasciato sulla porta un panettone con un messaggio: «Per il ladro. Il rubinetto del bagno, se passa di qui, perde{=gotea} ancora.» // En Navidad dejaron en la puerta un panettone con un mensaje: «Para el ladrón. El grifo del baño, si pasa por aquí, todavía gotea».
La mattina dopo il panettone era sparito. E il rubinetto del bagno non perdeva più. // A la mañana siguiente el panettone había desaparecido. Y el grifo del baño ya no goteaba.
?Che cosa ha rubato il ladro la prima volta? // Niente // I gioielli // Il televisore // Le piante // «Non mancava niente».
?Perché non ha rubato? // Ha capito che avevano problemi di soldi // Ha sentito la polizia // Era un amico di famiglia // La casa era vuota // «Ho visto le vostre bollette. State peggio di me».
?Come si capisce che il ladro è tornato? // Il panettone è sparito e il bagno è riparato // Ha lasciato un biglietto // I vicini l’hanno visto // Mancavano i gioielli // Se llevó el dulce y arregló el segundo grifo.
#H La partita dell’ultimo minuto // El partido del último minuto
La squadra del paese non vinceva da due anni. Quella domenica il portiere aveva la febbre e non c’erano riserve. // El equipo del pueblo llevaba dos años sin ganar. Aquel domingo el portero tenía fiebre y no había suplentes.
«Gioca don Pietro», ha deciso l’allenatore. Il parroco aveva sessantadue anni e un ginocchio che gli faceva male. // «Juega don Pietro», decidió el entrenador. El párroco tenía sesenta y dos años y una rodilla que le dolía.
Nel primo tempo ha parato due tiri, uno con le mani e l’altro con la faccia. Il pubblico applaudiva. // En la primera parte paró dos tiros, uno con las manos y el otro con la cara. El público aplaudía.
All’ultimo minuto erano ancora zero a zero, quando l’arbitro ha fischiato un rigore contro di loro. // En el último minuto seguían cero a cero, cuando el árbitro pitó un penalti en contra.
L’attaccante avversario si è avvicinato alla palla. Don Pietro gli ha detto qualcosa sottovoce. // El delantero contrario se acercó al balón. Don Pietro le dijo algo en voz baja.
Il ragazzo è diventato bianco, ha tirato e la palla è finita sul tetto della chiesa. // El chico se puso blanco, tiró y el balón acabó en el tejado de la iglesia.
«Che cosa gli ha detto, padre?» «Niente di male. Che domenica scorsa non l’ho visto a messa.» // «¿Qué le ha dicho, padre?» «Nada malo. Que el domingo pasado no lo vi en misa.»
?Perché ha giocato il parroco? // Mancava il portiere // Era il più giovane // L’aveva chiesto l’arbitro // Era l’allenatore // El portero tenía fiebre y no había suplentes.
?Com’è finita la partita? // Zero a zero // Uno a zero // Due a zero // Non è finita // El penalti acabó en el tejado: nadie marcó.
?Perché l’attaccante ha sbagliato? // Le parole di don Pietro l’hanno agitato // Aveva male al ginocchio // Il pubblico fischiava // La palla era rotta // Se puso blanco cuando le recordó que no había ido a misa.
#H Il silenzio in biblioteca // El silencio en la biblioteca
La signora Neri dirigeva la biblioteca da trent’anni. Al minimo rumore alzava gli occhi, e tutti tacevano. // La señora Neri dirigía la biblioteca desde hacía treinta años. Al menor ruido levantaba la vista y todos callaban.
Un giorno è arrivato Omar, otto anni, che non parlava ancora bene l’italiano e leggeva a voce alta. // Un día llegó Omar, de ocho años, que todavía no hablaba bien italiano y leía en voz alta.
«Qui si legge in silenzio», gli ha detto lei. «Ma se non sento le parole, non le imparo», ha risposto lui. // «Aquí se lee en silencio», le dijo ella. «Pero si no oigo las palabras, no las aprendo», contestó él.
La signora Neri ci ha pensato tutto il pomeriggio. Poi gli ha dato la chiave di una stanza piena di vecchie sedie. // La señora Neri se lo pensó toda la tarde. Luego le dio la llave de un cuarto lleno de sillas viejas.
Il giorno dopo con Omar c’era la sua mamma. Poi sono venute due vicine e un signore che da bambino non era potuto andare a scuola. // Al día siguiente con Omar estaba su madre. Luego vinieron dos vecinas y un señor que de niño no había podido ir a la escuela.
Adesso ogni mercoledì, dalla stanza in fondo, si sentono venti voci che leggono insieme. // Ahora, cada miércoles, desde el cuarto del fondo se oyen veinte voces que leen juntas.
E la signora Neri? Tiene la porta un po’ aperta, e fa finta di non accorgersene. // ¿Y la señora Neri? Deja la puerta un poco abierta y hace como que no se da cuenta.
?Perché Omar leggeva a voce alta? // Così imparava meglio le parole // Voleva disturbare // Non vedeva bene // Glielo aveva chiesto la mamma // «Se non sento le parole, non le imparo».
?Che cosa ha fatto la signora Neri? // Gli ha dato una stanza // L’ha mandato via // Ha chiuso la biblioteca // Gli ha regalato un libro // Le dio la llave de un cuarto.
?Perché tiene la porta un po’ aperta? // Le piace sentirli // Fa caldo // Vuole controllare i libri // La chiave si è persa // «Fa finta di non accorgersene»: en realidad le gusta.
#H Il vino del professore // El vino del profesor
Ogni anno il professor Galli regalava una bottiglia di vino allo studente con il voto più alto. // Cada año el profesor Galli regalaba una botella de vino al estudiante con la nota más alta.
Quell’anno il voto migliore l’aveva preso Bianca, che era astemia. // Aquel año la mejor nota la había sacado Bianca, que no bebía alcohol.
Per non offenderlo, lei ha ringraziato e ha portato la bottiglia a casa, dove è rimasta in cucina per quindici anni. // Para no ofenderlo, ella dio las gracias y se llevó la botella a casa, donde se quedó en la cocina quince años.
Un giorno un amico esperto l’ha vista e per poco non è caduto dalla sedia: «Ma lo sai quanto vale?» // Un día un amigo entendido la vio y por poco se cae de la silla: «¿Pero tú sabes cuánto vale?».
Bianca ha cercato il professore, ormai in pensione, per restituirgliela. // Bianca buscó al profesor, ya jubilado, para devolvérsela.
Lui è scoppiato a ridere. «Lo sapevo. Gli altri l’hanno bevuta la sera stessa, con la pizza.» // Él se echó a reír. «Lo sabía. Los demás se la bebieron esa misma noche, con la pizza.»
«Era l’ultima lezione del corso: chi sa aspettare, vince. Solo che non la capiva mai nessuno.» // «Era la última lección del curso: quien sabe esperar, gana. Solo que nunca la entendía nadie.»
?Perché Bianca non ha bevuto il vino? // Non beveva alcol // Era troppo caro // L’aveva persa // Non le piaceva il professore // «Era astemia».
?Che cosa ha scoperto l’amico? // Che la bottiglia valeva molto // Che il vino era cattivo // Che la bottiglia era vuota // Che il professore era ricco // «Ma lo sai quanto vale?».
?Qual era l’ultima lezione? // Bisogna saper aspettare // Bisogna studiare di più // Il vino fa male // Non si accettano regali // «Chi sa aspettare, vince».
#H Una voce nel telefono // Una voz en el teléfono
Dopo il funerale del marito, Agnese ha continuato a pagare la bolletta del suo cellulare. // Después del funeral de su marido, Agnese siguió pagando la factura de su móvil.
Ogni tanto lo chiamava. «Risponde la segreteria di Tullio. Se è importante, richiamate; se non lo è, meglio così.» // De vez en cuando lo llamaba. «Este es el contestador de Tullio. Si es importante, vuelvan a llamar; si no lo es, mejor.»
Quel messaggio la faceva ridere sempre nello stesso punto. // Ese mensaje la hacía reír siempre en el mismo sitio.
Un giorno, dopo un cambio di gestore, la voce non c’era più. Agnese ha telefonato all’assistenza, quasi senza riuscire a parlare. // Un día, tras un cambio de compañía, la voz ya no estaba. Agnese llamó a la asistencia, casi sin poder hablar.
Le ha risposto un ragazzo di nome Ivan. «Signora, il sistema dice che è stata cancellata. Mi dia due giorni.» // Le contestó un chico llamado Ivan. «Señora, el sistema dice que se ha borrado. Deme dos días.»
Ivan non era un tecnico. Ma ha chiesto a un collega, che ha chiesto a un altro, finché qualcuno non ha trovato una vecchia copia. // Ivan no era técnico. Pero preguntó a un compañero, que preguntó a otro, hasta que alguien encontró una copia antigua.
Il terzo giorno il telefono ha squillato. «Signora Agnese? Provi a chiamarlo adesso.» // Al tercer día sonó el teléfono. «¿Señora Agnese? Pruebe a llamarlo ahora.»
?Perché Agnese chiamava il cellulare del marito? // Per sentire la sua voce // Per errore // Per lasciare messaggi di lavoro // Per disdire il contratto // El mensaje del contestador la hacía reír.
?Perché la voce era sparita? // Era cambiato il gestore // Agnese non aveva pagato // Il telefono era rotto // Ivan l’aveva cancellata per sbaglio // «Dopo un cambio di gestore».
?Che cosa ha fatto Ivan? // Ha cercato aiuto finché l’hanno trovata // Ha detto che era impossibile // Ha registrato un’altra voce // Ha regalato un telefono nuovo // Preguntó de compañero en compañero.
`;
