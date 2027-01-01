'use strict';
// ============================================================
//  ESCUCHA REAL: escenas de la calle a velocidad natural y con ruido, y cómo se acorta el italiano al hablar
//  @nivel · #lugar // título // situación (lo que ya sabes antes de escuchar)
//  Quién: italiano // español // corto = completo; corto = completo
//  ?pregunta // correcta // mala // mala // mala // explicación
//  {c’ho|ciò}: lo que se escribe | cómo hay que pasárselo a la voz para que suene bien
//  Añadir siempre al final de cada nivel: el orden da el identificador que guarda la partida.
// ============================================================
const VIVO_TEXT = `
@1
#bar // Un café en la barra // Una clienta pide en un bar lleno, por la mañana.
Camarero: Buongiorno! Prego, mi dica. // ¡Buenos días! Dígame. // mi dica = che cosa desidera?
Clienta: Un caffè e un cornetto, per favore. // Un café y un cruasán, por favor.
Camarero: Il cornetto vuoto o alla crema? // ¿El cruasán solo o con crema?
Clienta: Vuoto, grazie. Quant’è? // Solo, gracias. ¿Cuánto es? // Quant’è? = Quanto è?
Camarero: Due e cinquanta. // Dos cincuenta. // Due e cinquanta = Due euro e cinquanta centesimi
?¿Cómo quiere el cruasán? // Sin nada dentro // Con crema // Con chocolate // Con mermelada // «Vuoto» es vacío: sin relleno.
?¿Cuánto paga? // 2,50 € // 2,15 € // 12,50 € // 2,05 € // «Due e cinquanta»: dos euros con cincuenta.
#stazione // El tren cambia de andén // Estás en la estación. Suena la megafonía.
Megafonía: Attenzione. Il treno per Firenze delle nove e dieci è in arrivo al binario sei. // Atención. El tren para Florencia de las nueve y diez va a llegar a la vía seis.
Megafonía: Il treno parte dal binario sei, e non dal binario tre. // El tren sale de la vía seis y no de la tres.
Megafonía: Allontanarsi dalla linea gialla. // Aléjense de la línea amarilla. // Allontanarsi = Si prega di allontanarsi
?¿De qué vía sale el tren? // De la 6 // De la 3 // De la 9 // De la 10 // Dice las dos, pero sale «dal binario sei, e non dal binario tre».
?¿Qué tren es? // El de las 9:10 a Florencia // El de las 9:10 a Roma // El de las 10:09 a Florencia // El de las 6:03 a Florencia // «Il treno per Firenze delle nove e dieci».
#mercato // Dos kilos de tomates // Un señor compra en un puesto del mercado.
Vendedora: Dica, a chi tocca? // Dígame, ¿a quién le toca? // Dica = Mi dica
Cliente: A me! Due chili di pomodori, per favore. // ¡A mí! Dos kilos de tomates, por favor.
Vendedora: Ecco qua. Altro? // Aquí tiene. ¿Algo más? // Altro? = Vuole altro?
Cliente: Sì, un po’ di basilico. // Sí, un poco de albahaca. // un po’ = un poco
Vendedora: Il basilico lo regalo io! Quattro euro. // ¡La albahaca la regalo yo! Cuatro euros.
?¿Qué pasa con la albahaca? // No la cobra // No queda // Cuesta cuatro euros // No es fresca // «Lo regalo io»: la regala ella.
?¿Qué pregunta la vendedora con «Altro?»? // Si quiere algo más // Si quiere otro tomate // Si quiere una bolsa // Si es el siguiente // «Vuole altro?»: ¿quiere algo más?
#strada // ¿Dónde está la farmacia? // Un chico pregunta el camino en una calle con tráfico.
Chico: Scusi, c’è una farmacia qui vicino? // Perdone, ¿hay una farmacia por aquí cerca?
Señora: Sì, vede quel bar? Gira a sinistra dopo il bar. // Sí, ¿ve ese bar? Gira a la izquierda después del bar.
Chico: È lontana? // ¿Está lejos?
Señora: No no, due minuti a piedi. // No, qué va, dos minutos andando.
Chico: Grazie mille! // ¡Muchas gracias!
?¿Qué hay que hacer después del bar? // Girar a la izquierda // Girar a la derecha // Seguir recto // Cruzar la calle // «Gira a sinistra dopo il bar».
?¿Está lejos la farmacia? // No, a dos minutos // Sí, a doce minutos // Sí, hay que ir en metro // No, está dentro del bar // «Due minuti a piedi».
#telefono // Un mensaje de Chiara // Tienes un mensaje de voz.
Chiara: Ciao, sono Chiara! Senti, sono sull’autobus, arrivo alle otto e mezza. // ¡Hola, soy Chiara! Oye, estoy en el autobús, llego a las ocho y media. // Senti = Ascolta
Chiara: Il ristorante si chiama Da Nino, in via Dante. // El restaurante se llama Da Nino, en la calle Dante.
Chiara: Prendi tu il tavolo? Siamo in quattro. A dopo! // ¿Coges tú la mesa? Somos cuatro. ¡Hasta luego! // A dopo! = Ci vediamo dopo!
?¿A qué hora llega Chiara? // A las 8:30 // A las 7:30 // A las 8:00 // A las 9:30 // «Alle otto e mezza».
?¿Qué tienes que hacer? // Coger mesa para cuatro // Ir a buscarla al autobús // Llamar a Nino // Llevar cuatro sillas // «Prendi tu il tavolo? Siamo in quattro».
#ristorante // La cuenta // Una pareja termina de cenar.
Camarero: Tutto bene? Un dolce, un caffè? // ¿Todo bien? ¿Un postre, un café? // Tutto bene? = È andato tutto bene?
Clienta: No, grazie, basta così. Il conto, per favore. // No, gracias, ya está bien. La cuenta, por favor. // basta così = non vogliamo altro
Camarero: Subito. Insieme o separati? // Enseguida. ¿Junto o por separado? // Insieme o separati? = Pagate insieme o separati?
Clienta: Insieme. Posso pagare con la carta? // Junto. ¿Puedo pagar con tarjeta?
Camarero: Certo, signora. // Por supuesto, señora.
?¿Qué más toman? // Nada // Un postre // Dos cafés // Un café y un postre // «Basta così»: con esto es suficiente.
?¿Cómo pagan? // Juntos y con tarjeta // Separados y con tarjeta // Juntos y en efectivo // Cada uno lo suyo // «Insieme» y «con la carta».
#casa // ¿Y mis llaves? // Una madre y su hijo, por la mañana, en la cocina.
Hijo: Mamma, dove sono le chiavi? // Mamá, ¿dónde están las llaves?
Madre: Sul tavolo, vicino al pane. // En la mesa, al lado del pan. // Sul tavolo = Sono sul tavolo
Hijo: Non ci sono! // ¡No están!
Madre: Allora guarda nella giacca. // Entonces mira en la chaqueta.
Hijo: Ah, eccole! Ciao mamma, è tardi! // ¡Ah, aquí están! ¡Adiós, mamá, es tarde! // eccole! = le chiavi sono qui!
?¿Dónde estaban las llaves? // En la chaqueta // En la mesa // Al lado del pan // En la puerta // En la mesa no están; las encuentra en la «giacca».
?¿Por qué tiene prisa el hijo? // Porque es tarde // Porque lo esperan abajo // Porque tiene hambre // Porque llueve // «È tardi!».
#parco // Un perro simpático // Dos personas se conocen en el parque.
Hombre: Che bello! Come si chiama? // ¡Qué bonito! ¿Cómo se llama?
Chica: Si chiama Pepe. Ha tre anni. // Se llama Pepe. Tiene tres años.
Hombre: È buono? // ¿Es bueno? // È buono? = È tranquillo?
Chica: Sì, ma ha sempre fame! // Sí, ¡pero siempre tiene hambre!
Hombre: Anch’io ho un cane. Viene qui la domenica. // Yo también tengo un perro. Viene aquí los domingos. // Anch’io = Anche io
?¿Cuántos años tiene Pepe? // Tres // Seis // Trece // Dos // «Ha tre anni».
?¿Qué cuenta el hombre? // Que también tiene perro // Que quiere comprar un perro // Que le dan miedo los perros // Que viene todos los días // «Anch’io ho un cane».
@2
#stazione // Huelga de trenes // Vas a coger un tren y suena un aviso.
Megafonía: Informiamo i viaggiatori che oggi, a causa di uno sciopero, alcuni treni potrebbero essere cancellati. // Informamos a los viajeros de que hoy, debido a una huelga, algunos trenes podrían cancelarse.
Megafonía: I treni regionali sono garantiti fino alle nove e dalle diciotto alle ventuno. // Los trenes regionales están garantizados hasta las nueve y de las seis de la tarde a las nueve de la noche.
Megafonía: Ci scusiamo per il disagio. // Disculpen las molestias.
?¿Por qué hay problemas? // Por una huelga // Por el mal tiempo // Por una avería // Por obras // «Sciopero» es huelga.
?Son las once de la mañana. ¿Cuándo tienes un tren regional seguro? // A partir de las 18:00 // Dentro de una hora, a las 12:00 // Ahora mismo // Mañana por la mañana // Garantizados: hasta las nueve y de dieciocho a veintiuna.
#mercato // Probarse una chaqueta // En un puesto de ropa del mercado.
Clienta: Scusi, ce l’ha una taglia più grande? // Perdone, ¿la tiene en una talla más grande? // ce l’ha = ha
Vendedor: Quella blu no, è finita. C’è la verde. // La azul no, se ha acabado. Está la verde. // Quella blu no = Quella blu non c’è
Clienta: Mmm… e quanto costa? // Mmm… ¿y cuánto cuesta?
Vendedor: Trenta. Per lei, venticinque. // Treinta. Para usted, veinticinque.
Clienta: Va be’, la provo. // Bueno, me la pruebo. // Va be’ = Va bene
?¿Qué problema hay con la chaqueta azul? // No queda su talla // Es muy cara // Está rota // No le gusta el color // «È finita»: se ha acabado.
?¿Cuánto le costaría la verde? // 25 € // 30 € // 35 € // 20 € // Cuesta treinta, pero «per lei, venticinque».
#telefono // Cita en el dentista // Una llamada a una consulta.
Recepcionista: Studio dentistico, buongiorno. // Clínica dental, buenos días.
Paciente: Buongiorno, ho un appuntamento domani alle dieci, ma non posso venire. // Buenos días, tengo cita mañana a las diez, pero no puedo ir.
Recepcionista: Allora vediamo… giovedì alle quattro le va bene? // A ver entonces… ¿el jueves a las cuatro le viene bien? // vediamo = guardiamo l’agenda
Paciente: Giovedì lavoro fino alle cinque. // El jueves trabajo hasta las cinco.
Recepcionista: Alle cinque e mezza, allora. // A las cinco y media, entonces.
Paciente: Perfetto, grazie mille. // Perfecto, muchas gracias.
?¿Por qué llama el paciente? // Para cambiar la cita // Para pedir la primera cita // Porque le duele una muela // Para preguntar un precio // No puede ir mañana y busca otro día.
?¿Cuándo es la nueva cita? // El jueves a las 17:30 // El jueves a las 16:00 // Mañana a las 10:00 // El jueves a las 17:00 // A las cuatro trabaja; quedan en «alle cinque e mezza».
#treno // ¿Está libre? // Dos viajeros en un tren casi lleno.
Viajera: Scusi, è libero qui? // Perdone, ¿está libre aquí? // è libero qui? = è libero questo posto?
Viajero: No, mi dispiace, c’è mia moglie. È andata al bar. // No, lo siento, está mi mujer. Ha ido al bar.
Viajera: Ah, scusi. E quello vicino al finestrino? // Ah, perdone. ¿Y ese de la ventana? // E quello = E quel posto
Viajero: Quello sì, prego. Aspetti, tolgo lo zaino. // Ese sí, adelante. Espere, quito la mochila.
?¿Dónde está la mujer del viajero? // En el bar del tren // En el baño // En otro vagón // En la estación // «È andata al bar».
?¿Dónde se sienta la viajera? // Junto a la ventana // Junto al pasillo // En otro vagón // No se sienta // «Quello vicino al finestrino»: ese sí está libre.
#pioggia // ¿Compartimos paraguas? // Dos amigos salen del cine y llueve mucho.
Sara: Oddio, guarda come piove! // ¡Madre mía, mira cómo llueve! // Oddio = Oh Dio
Marco: Tranquilla, {c’ho|ciò} l’ombrello. // Tranquila, tengo paraguas. // c’ho = ho
Sara: Meno male! La macchina dov’è? // ¡Menos mal! ¿Dónde está el coche? // dov’è = dove è
Marco: Lontano… l’ho lasciata dietro la chiesa. // Lejos… lo he dejado detrás de la iglesia.
Sara: Allora prendiamo un gelato e aspettiamo. // Entonces tomamos un helado y esperamos.
?¿Dónde está el coche? // Detrás de la iglesia // Delante del cine // En un garaje // No han venido en coche // «Dietro la chiesa».
?¿Qué propone Sara? // Esperar tomando un helado // Correr hasta el coche // Llamar a un taxi // Volver al cine // «Prendiamo un gelato e aspettiamo».
#ristorante // Una reserva perdida // Un cliente llega a un restaurante un sábado por la noche.
Cliente: Buonasera, ho prenotato per le nove. Rossi. // Buenas noches, he reservado para las nueve. Rossi. // Rossi = A nome Rossi
Camarera: Rossi… Non la trovo. Quando ha chiamato? // Rossi… No la encuentro. ¿Cuándo llamó?
Cliente: Ieri pomeriggio, ho parlato con un ragazzo. // Ayer por la tarde, hablé con un chico.
Camarera: Ah, eccola: l’ha scritta per domani! Aspetti dieci minuti e vi trovo un tavolo fuori. // Ah, aquí está: ¡la apuntó para mañana! Espere diez minutos y les busco una mesa fuera. // eccola = la prenotazione è qui
?¿Qué ha pasado con la reserva? // La apuntaron para otro día // El cliente no llamó // Otro cliente ocupa la mesa // Está a otro nombre // «L’ha scritta per domani».
?¿Cómo se arregla? // Esperan y cenan fuera // Vuelven mañana // Van a otro restaurante // Cenan en la barra // «Dieci minuti e vi trovo un tavolo fuori».
#strada // Me han robado la bici // Un chico habla con un vigilante.
Chico: Scusi, mi hanno rubato la bici! // ¡Perdone, me han robado la bici! // bici = bicicletta
Vigilante: Dov’era? // ¿Dónde estaba? // Dov’era? = Dove era?
Chico: Qui, davanti alla banca. Sono entrato cinque minuti. // Aquí, delante del banco. He entrado cinco minutos.
Vigilante: Una bici rossa? L’hanno portata via i miei colleghi: qui non si può. // ¿Una bici roja? Se la han llevado mis compañeros: aquí no se puede. // qui non si può = qui non si può parcheggiare
Chico: Ah… E dove la trovo? // Ah… ¿Y dónde la encuentro?
?¿Qué le ha pasado a la bici? // Se la han llevado los guardias // Se la ha llevado un ladrón // La ha prestado a un amigo suyo // Se ha roto // «L’hanno portata via i miei colleghi».
?¿Por qué? // Porque ahí está prohibido dejarla // Porque parecía abandonada hacía días // Porque no tenía luces // Porque era robada // «Qui non si può».
#aeroporto // Una maleta de más // En el mostrador de un aeropuerto.
Empleada: Buongiorno. Quante valigie ha? // Buenos días. ¿Cuántas maletas lleva?
Viajero: Una, più lo zaino. // Una, más la mochila.
Empleada: La valigia pesa ventisei chili. Il massimo è ventitré. // La maleta pesa veintiséis kilos. El máximo es veintitrés.
Viajero: E adesso? // ¿Y ahora? // E adesso? = E adesso che cosa faccio?
Empleada: O paga, o mette qualcosa nello zaino. // O paga, o pone algo en la mochila.
Viajero: Allora tolgo i libri… // Entonces quito los libros…
?¿Cuál es el problema? // La maleta pesa demasiado // Lleva demasiadas maletas // Ha perdido el billete // Llega tarde // Pesa 26 kilos y el máximo son 23.
?¿Qué decide hacer? // Pasar los libros a la mochila // Pagar el exceso de equipaje en la caja // Dejar la mochila // Regalar los libros // «Tolgo i libri»: de la maleta, para meterlos en la mochila.
@3
#ufficio // Un favor de última hora // Dos compañeros, un viernes por la tarde.
Marta: Senti, {c’hai|ciai} un minuto? // Oye, ¿tienes un minuto? // c’hai = hai
Compañero: Dimmi, ma veloce che sto uscendo. // Dime, pero rápido, que estoy saliendo. // veloce che = veloce, perché
Marta: Mi si è bloccato il computer e devo mandare ’sta relazione entro le sei. // Se me ha bloqueado el ordenador y tengo que mandar este informe antes de las seis. // ’sta = questa
Compañero: Usa il mio, la password è sul foglietto. Però spegnilo, quando hai finito. // Usa el mío, la contraseña está en el papelito. Pero apágalo cuando acabes.
Marta: Mi hai salvato la vita! // ¡Me has salvado la vida!
?¿Qué necesita Marta? // Enviar un informe antes de las seis // Salir antes de las seis // Una contraseña nueva // Que le corrijan el informe entre dos // «Devo mandare ’sta relazione entro le sei».
?¿Qué le pide el compañero? // Que apague el ordenador al acabar // Que no toque el papelito de la mesa // Que le mande el informe // Que lo espere // «Spegnilo, quando hai finito».
#vaporetto // Nos hemos equivocado de línea // Dos turistas en un vaporetto, en Venecia.
Turista: Ma siamo sicuri che va a Burano? // ¿Pero seguro que va a Burano? // siamo sicuri che va = siamo sicuri che vada
Marinero: Signori, questo va al Lido! Per Burano dovevate prendere il dodici. // Señores, ¡este va al Lido! Para Burano tenían que coger el doce. // il dodici = la linea dodici
Turista: E adesso come facciamo? // ¿Y ahora qué hacemos?
Marinero: Scendete alla prossima, tornate indietro e cambiate. Mezz’oretta e ci siete. // Bajen en la próxima, vuelvan atrás y cambien. En media horita están allí. // alla prossima = alla prossima fermata; Mezz’oretta = Circa mezz’ora
Turista: Va be’, almeno c’è il panorama. // Bueno, al menos están las vistas. // Va be’ = Va bene
?¿Qué error han cometido? // Han cogido la línea equivocada // Se han pasado de parada // Van sin billete // Han perdido las maletas // Van hacia el Lido y querían ir a Burano.
?¿Qué les aconseja el marinero? // Bajar en la siguiente y volver // Seguir hasta el Lido y preguntar // Coger un taxi // Esperar doce minutos // «Scendete alla prossima, tornate indietro e cambiate».
#telefono // El fontanero no llega // Una señora llama a un fontanero.
Señora: Pronto? Guardi che la sto aspettando da stamattina! // ¿Oiga? ¡Mire que lo estoy esperando desde esta mañana! // Guardi che = Le faccio notare che
Fontanero: Signora, ha ragione, sono rimasto bloccato da un altro cliente. // Señora, tiene razón, me he quedado atascado en casa de otro cliente.
Señora: Sì, ma io {c’ho|ciò} l’acqua in cucina! // ¡Sí, pero yo tengo agua en la cocina! // c’ho = ho
Fontanero: Allora chiuda il rubinetto generale, è sotto il lavandino. Fra un’ora sono lì. // Entonces cierre la llave general, está debajo del fregadero. En una hora estoy allí. // Fra un’ora = Tra un’ora
Señora: Un’ora vera o un’ora sua? // ¿Una hora de verdad o una hora de las suyas?
?¿Qué tiene que hacer la señora mientras tanto? // Cerrar la llave del agua // Llamar a otro fontanero // Recoger el agua // Abrir el grifo // «Chiuda il rubinetto generale».
?¿Qué da a entender con su última frase? // Que no se fía de la hora que dice // Que una hora le parece muy poco tiempo // Que no tiene reloj // Que prefiere mañana // «Un’ora sua»: de las que se alargan.
#bar // El partido de anoche // Dos amigos discuten en el bar.
Amigo: Hai visto la partita? Che schifo! // ¿Viste el partido? ¡Qué asco!
Camarero: Ma dai, hanno giocato bene, è stata solo sfortuna. // Venga ya, jugaron bien, solo fue mala suerte. // Ma dai = Non dire così
Amigo: Sfortuna? Hanno tirato in porta due volte in tutto! // ¿Mala suerte? ¡Tiraron a puerta dos veces en total!
Camarero: Be’, mancava il portiere titolare. // Bueno, faltaba el portero titular. // Be’ = Bene
Amigo: E che c’entra? Il portiere mica fa i gol! // ¿Y eso qué tiene que ver? ¡El portero no mete los goles! // mica fa = non fa
?¿Qué opina el camarero? // Que el equipo tuvo mala suerte // Que el equipo jugó fatal // Que ganaron por suerte // Que no vio el partido // «È stata solo sfortuna».
?¿De qué se queja el amigo? // De que casi no atacaron // Del árbitro // Del portero titular // Del precio de la entrada // «Hanno tirato in porta due volte in tutto».
#radio // Tráfico y tiempo // Un boletín de la radio, a las siete de la mañana.
Locutora: Buongiorno a tutti. Traffico intenso sul raccordo per un incidente all’uscita quattordici. // Buenos días a todos. Tráfico intenso en la circunvalación por un accidente en la salida catorce. // Traffico intenso = C’è traffico intenso
Locutora: Chi può, prenda la metropolitana: la linea A è di nuovo regolare dopo i problemi di ieri. // Quien pueda, que coja el metro: la línea A vuelve a funcionar con normalidad tras los problemas de ayer.
Locutora: Il tempo: sole in mattinata, temporali dal pomeriggio. Portatevi l’ombrello, anche se adesso vi sembra inutile. // El tiempo: sol por la mañana, tormentas desde la tarde. Llévense el paraguas, aunque ahora les parezca inútil.
?¿Cómo funciona hoy la línea A? // Con normalidad // Está cortada // Con retrasos // Solo por la tarde // «È di nuovo regolare»: los problemas fueron ayer.
?¿Por qué hay que llevar paraguas? // Porque habrá tormentas por la tarde // Porque ya está lloviendo en el centro // Porque hará mucho sol // Porque nevará por la noche // «Temporali dal pomeriggio».
#casa // ¿Qué cenamos? // Una pareja, delante de la nevera.
Marido: Che si mangia? // ¿Qué se come? // Che si mangia? = Che cosa si mangia?
Mujer: Boh, non {c’ho|ciò} voglia di cucinare. Ordiniamo una pizza? // Ni idea, no tengo ganas de cocinar. ¿Pedimos una pizza? // Boh = Non lo so; non c’ho = non ho
Marido: L’abbiamo mangiata l’altro ieri… E se finissimo la pasta al forno? // La comimos anteayer… ¿Y si nos acabamos la pasta al horno?
Mujer: Quella se l’è portata al lavoro tuo figlio. // Esa se la ha llevado al trabajo tu hijo.
Marido: Ah, quando fa così è mio figlio! Va be’, due uova e via. // ¡Ah, cuando hace eso es mi hijo! Bueno, dos huevos y listo. // e via = e abbiamo risolto
?¿Por qué no comen la pasta al horno? // Porque se la ha llevado el hijo // Porque la comieron anteayer // Porque está mala // Porque no les gusta // «Se l’è portata al lavoro tuo figlio».
?¿Qué cenan al final? // Huevos // Pizza // Pasta // Nada // «Due uova e via».
#sala // Visita con sorpresa // Una guía habla a su grupo en un museo.
Guía: Allora, mi seguite tutti? Vi chiedo di non usare il flash. // A ver, ¿me siguen todos? Les pido que no usen el flash.
Guía: La sala dei disegni purtroppo è chiusa per restauro, quindi facciamo il giro al contrario. // La sala de los dibujos por desgracia está cerrada por restauración, así que hacemos el recorrido al revés.
Guía: Cominciamo dal secondo piano e finiamo qui, dove c’è il quadro che aspettate tutti. // Empezamos por la segunda planta y acabamos aquí, donde está el cuadro que todos esperan.
Guía: Chi si perde, mi trova alle cinque davanti alla libreria. // Quien se pierda, me encontrará a las cinco delante de la librería. // Chi si perde = Se qualcuno si perde
?¿Qué cambia en la visita? // El orden del recorrido // La hora de salida // El precio // La guía // «Facciamo il giro al contrario».
?¿Qué hace quien se pierda? // Ir a las cinco a la librería // Subir a la segunda planta // Esperar junto al cuadro // Llamar a la guía // «Alle cinque davanti alla libreria».
#spiaggia // La sombrilla equivocada // En una playa de pago, en agosto.
Bañista: Scusi, guardi che questo è il nostro ombrellone. // Perdone, mire, esta es nuestra sombrilla.
Señor: Impossibile, io {c’ho|ciò} il ventidue. // Imposible, yo tengo la veintidós. // c’ho = ho
Bañista: Appunto: questo è il trentadue, il ventidue è in prima fila. // Precisamente: esta es la treinta y dos, la veintidós está en primera fila.
Señor: Ma dai! E io che mi lamentavo di non vedere il mare! // ¡No me diga! ¡Y yo que me quejaba de no ver el mar! // Ma dai! = Davvero?
Bañista: Ci è andata bene a tutti e due, allora. // Entonces hemos salido ganando los dos.
?¿Qué ha pasado? // El señor se ha equivocado de sombrilla // La bañista se ha equivocado de playa // Han vendido dos veces el sitio // No quedan sombrillas // Él tiene la 22 y está en la 32.
?¿Por qué le viene bien al señor? // Porque la suya está en primera fila // Porque le van a devolver el dinero // Porque tendrá más sombra // Porque se marcha ya // Se quejaba de no ver el mar y su sitio está delante.
@4
#ufficio // El proyecto se retrasa // Una jefa y un empleado, antes de una reunión.
Jefa: Allora, a che punto siamo? // Bueno, ¿en qué punto estamos?
Empleado: Mah, saremmo quasi pronti, se non fosse che il fornitore ci ha dato buca. // Pues estaríamos casi listos si no fuera porque el proveedor nos ha dejado tirados. // ci ha dato buca = non si è presentato
Jefa: Di nuovo? E me lo dici adesso, che fra dieci minuti arriva il cliente? // ¿Otra vez? ¿Y me lo dices ahora, que dentro de diez minutos llega el cliente? // adesso, che = adesso, quando
Empleado: Se te lo dicevo ieri, ti rovinavo il compleanno. // Si te lo decía ayer, te estropeaba el cumpleaños. // Se te lo dicevo = Se te lo avessi detto; ti rovinavo = ti avrei rovinato
Jefa: Che pensiero gentile. Al cliente diciamo due settimane, non una di più. // Qué detalle. Al cliente le decimos dos semanas, ni una más.
?¿Por qué no está listo el proyecto? // Por culpa del proveedor // Por el cumpleaños de la jefa // Porque el cliente lo ha cambiado // Porque falta dinero // «Il fornitore ci ha dato buca».
?¿Cómo suena «Che pensiero gentile»? // Irónico: está molesta // Sincero: está agradecida // Triste: está decepcionada // Neutro: cambia de tema // Le habría gustado saberlo antes.
#treno // Revisión de billetes // Un revisor y una pasajera en un tren regional.
Revisor: Biglietti, prego. Signorina, questo non è convalidato. // Billetes, por favor. Señorita, este no está validado.
Pasajera: La macchinetta era rotta, ho provato due volte! // ¡La máquina estaba rota, lo intenté dos veces! // macchinetta = macchina per convalidare
Revisor: In questi casi bisogna cercare subito il personale, prima di sedersi. // En esos casos hay que buscar enseguida al personal, antes de sentarse.
Pasajera: L’avrei fatto, ma il treno stava partendo! // Lo habría hecho, ¡pero el tren estaba saliendo!
Revisor: Guardi, per stavolta ci scrivo io l’ora a penna. La prossima volta le faccio la multa. // Mire, por esta vez le apunto yo la hora a bolígrafo. La próxima vez le pongo la multa. // stavolta = questa volta
?¿Qué se supone que debía haber hecho la pasajera? // Avisar al personal antes de sentarse // Comprar otro billete en la máquina de al lado // Escribir la hora a mano // Bajarse del tren // «Bisogna cercare subito il personale».
?¿Cómo acaba la cosa? // Sin multa por esta vez // Con una multa // Tiene que bajarse // Paga la diferencia // «Per stavolta ci scrivo io l’ora a penna».
#telefono // Atención al cliente // Un cliente llama a su compañía de internet.
Cliente: È una settimana che sono senza internet e nessuno mi sa dire niente! // ¡Llevo una semana sin internet y nadie sabe decirme nada! // È una settimana che = Da una settimana
Operadora: Capisco il disagio. Dal sistema risulta che il tecnico è passato martedì. // Entiendo la molestia. En el sistema consta que el técnico pasó el martes.
Cliente: Martedì ero a casa tutto il giorno: non si è visto nessuno. // El martes estuve en casa todo el día: no apareció nadie. // non si è visto nessuno = non è venuto nessuno
Operadora: Allora apro una nuova segnalazione e le tolgo il canone di questo mese. // Entonces abro una nueva incidencia y le quito la cuota de este mes.
Cliente: Il canone mi va bene, però io voglio un appuntamento, non una segnalazione. // Lo de la cuota me parece bien, pero yo quiero una cita, no una incidencia.
?¿En qué no coinciden? // En si fue el técnico // En el precio // En la dirección // En el día de hoy // El sistema dice que pasó; él asegura que no.
?¿Qué sigue pidiendo el cliente? // Una cita concreta // Darse de baja // Que le devuelvan el dinero // Hablar con el técnico // «Voglio un appuntamento, non una segnalazione».
#strada // Aparcar en Roma // Dos vecinos hablan en una calle ruidosa.
Vecino: Ancora a cercare parcheggio? // ¿Todavía buscando aparcamiento? // Ancora a cercare = Stai ancora cercando
Vecina: Tre quarti d’ora! La macchina la vendo, giuro. // ¡Tres cuartos de hora! El coche lo vendo, te lo juro. // La macchina la vendo = Vendo la macchina
Vecino: Lo dici ogni settimana. Vieni che ti faccio vedere un posto. // Lo dices cada semana. Ven, que te enseño un sitio. // Vieni che = Vieni, così
Vecina: Ma quello è davanti al garage! // ¡Pero ese está delante de un garaje!
Vecino: Il garage è il mio, e la macchina non ce l’ho più: l’ho venduta. Io sì. // El garaje es mío, y ya no tengo coche: lo he vendido. Yo sí. // non ce l’ho = non ho
?¿Por qué puede aparcar ella ahí? // Porque el garaje es de él y no lo usa // Porque a esas horas no pasa ningún guardia // Porque es de noche // Porque es solo un minuto // Él vendió su coche y el garaje está libre.
?¿Qué insinúa el vecino con «Io sì»? // Que ella siempre lo dice y no lo hace // Que él sí sabe aparcar en sitios difíciles // Que él sí tiene coche // Que le compra el suyo // Él sí lo ha vendido de verdad.
#ristorante // Una crítica en la mesa // Dos amigas cenan en un restaurante de moda.
Amiga: Scusa, ma ’sta porzione la chiamano risotto? Saranno tre cucchiai. // Perdona, ¿a esta ración la llaman risotto? Serán tres cucharadas. // ’sta = questa
Compañera: È cucina d’autore, non si mangia per riempirsi. // Es cocina de autor, no se come para llenarse.
Amiga: A me mi sembra più che altro un prezzo d’autore. // A mí me parece más bien un precio de autor. // A me mi sembra = A me sembra
Compañera: Dai, che il sapore è notevole. // Venga, que el sabor es notable. // Dai, che = Dai, perché
Amiga: Notevole, sì. Infatti dopo ci facciamo una pizza. // Notable, sí. De hecho, luego nos tomamos una pizza. // ci facciamo = mangiamo
?¿De qué se queja la amiga? // De la cantidad y el precio // Del sabor y la presentación // Del servicio // Del ruido // Tres cucharadas y «prezzo d’autore».
?¿Qué quiere decir al proponer una pizza? // Que se ha quedado con hambre // Que el risotto estaba frío // Que prefiere cenar en casa // Que invita ella // Es una broma: con eso no ha cenado.
#aeroporto // Embarque cancelado // Los pasajeros esperan junto a una puerta.
Megafonía: Si avvisano i passeggeri del volo per Madrid che l’imbarco è sospeso a causa della nebbia. // Se avisa a los pasajeros del vuelo a Madrid de que el embarque queda suspendido a causa de la niebla.
Megafonía: Un aggiornamento sarà fornito alle quindici e trenta. Si prega di non allontanarsi dall’uscita. // Se dará nueva información a las quince treinta. Se ruega no alejarse de la puerta.
Megafonía: Chi avesse una coincidenza può rivolgersi al banco informazioni, al piano inferiore. // Quien tenga un enlace puede dirigirse al mostrador de información, en la planta inferior. // Chi avesse = Se qualcuno avesse
?¿Qué se sabe del vuelo? // Que habrá noticias a las 15:30 // Que sale a las 15:30 sin falta // Que se ha cancelado // Que cambia de puerta // «Un aggiornamento sarà fornito»: información, no salida.
?¿Quién tiene que bajar a información? // Quien deba coger otro vuelo // Todos los pasajeros del vuelo // Quien viaje con niños // Quien haya facturado // «Coincidenza» es aquí un enlace, no una casualidad.
#parco // Hijos y pantallas // Dos padres vigilan a los niños en el parque.
Padre: Il tuo {c’ha|cià} già il telefono? // ¿El tuyo ya tiene móvil? // c’ha = ha
Madre: Macché! Glielo do alle medie, e forse. // ¡Qué va! Se lo doy en secundaria, y quizá. // Macché! = Assolutamente no!
Padre: Il mio dice che ce l’hanno tutti tranne lui. // El mío dice que lo tienen todos menos él. // ce l’hanno = lo hanno
Madre: Anche il mio. Cioè, ognuno dice che gli altri ce l’hanno. // El mío también. O sea, cada uno dice que los demás lo tienen.
Padre: Mi sa che ci stanno prendendo in giro. // Me parece que nos están tomando el pelo. // Mi sa che = Credo che
?¿Qué descubren los padres? // Que los niños los engañan con lo mismo // Que todos los niños de clase tienen móvil // Que el colegio lo exige // Que sus hijos no se hablan // Cada uno dice que solo él no tiene.
?¿Cuándo piensa dárselo la madre? // En secundaria, y no es seguro // En cuanto cumpla los seis años // Ya se lo ha dado // Nunca // «Alle medie, e forse».
#radio // Una oyente en antena // Un programa de radio sobre el trabajo.
Locutora: Abbiamo in linea Paola da Bologna. Paola, lei ha lasciato il posto fisso: pentita? // Tenemos al teléfono a Paola, de Bolonia. Paola, usted dejó un puesto fijo: ¿arrepentida? // pentita? = si è pentita?
Paola: Pentita no, spaventata sì. Guadagno la metà, però dormo il doppio. // Arrepentida no, asustada sí. Gano la mitad, pero duermo el doble.
Locutora: E in famiglia come l’hanno presa? // ¿Y cómo se lo tomaron en casa? // come l’hanno presa? = come hanno reagito?
Paola: Mia madre ancora racconta alle amiche che sono in ferie. Da due anni. // Mi madre todavía les cuenta a sus amigas que estoy de vacaciones. Desde hace dos años.
?¿Cómo se siente Paola? // Con miedo, pero contenta del cambio // Arrepentida de irse // Satisfecha porque ahora gana más // Cansada de dormir mal // «Pentita no, spaventata sì».
?¿Qué hace su madre? // Oculta que dejó el trabajo // Le busca otro trabajo // Está orgullosa y lo cuenta // No le habla desde hace dos años // Dice a las amigas que está de vacaciones.
@5
#mercato // En un mercado de Roma // Un vendedor romano atiende a una clienta.
Vendedor: Ahó, signo’, guardi che robba, so’ freschi de stamattina! // ¡Eh, señora, mire qué género, son de esta mañana! // signo’ = signora; so’ = sono; de = di
Clienta: L’altra volta le zucchine erano tutte acqua. // La otra vez los calabacines eran todo agua.
Vendedor: Ma quale acqua! Quelle mica erano le mie. // ¡Pero qué agua! Esos no eran los míos. // mica erano = non erano
Clienta: Guardi che me le ha date lei, con quella stessa faccia. // Mire que me los dio usted, con esa misma cara.
Vendedor: E va be’, mo’ je faccio lo sconto, così famo pace. // Bueno, pues ahora le hago un descuento y así hacemos las paces. // mo’ = adesso; je = le; famo = facciamo
?¿Cómo reacciona el vendedor a la queja? // Primero lo niega y luego ofrece un descuento // Le devuelve el dinero sin decir una palabra // Se enfada y no le vende // Reconoce el error enseguida // «Mica erano le mie»… y luego «je faccio lo sconto».
?¿Qué quiere decir «so’ freschi de stamattina»? // Que son de esta mañana // Que están fríos // Que llegan mañana // Que son los últimos // «So’» = sono; «de» = di.
#casa // Junta de vecinos // Una reunión de vecinos que se calienta.
Administradora: Passiamo al punto tre: l’ascensore. Il preventivo ammonta a quarantamila euro. // Pasamos al punto tres: el ascensor. El presupuesto asciende a cuarenta mil euros.
Vecino: Io abito al piano terra: non vedo perché dovrei scucire un centesimo. // Yo vivo en la planta baja: no veo por qué tendría que soltar un céntimo. // scucire = tirare fuori
Administradora: Perché la legge prevede che contribuisca, sia pure in misura ridotta. // Porque la ley prevé que contribuya, aunque sea en menor medida.
Vecino: Ah, e allora quando m’è entrata l’acqua in cantina, perché ho pagato solo io? // Ah, ¿y entonces cuando me entró agua en el sótano por qué pagué solo yo? // m’è entrata = mi è entrata
Administradora: Quello non è all’ordine del giorno. // Eso no está en el orden del día.
?¿Qué defiende el vecino? // Que no le corresponde pagar el ascensor // Que el ascensor es demasiado lento // Que hay que arreglar antes el sótano // Que falta otro presupuesto // Vive en la planta baja y no lo usa.
?¿Cómo responde la administradora a lo del sótano? // Esquiva el tema // Le da la razón // Promete pagarlo // Le pide facturas // «Non è all’ordine del giorno».
#telefono // Una entrevista incómoda // Una periodista llama a un concejal.
Periodista: Assessore, conferma che i lavori sono fermi da marzo? // Concejal, ¿confirma que las obras están paradas desde marzo?
Concejal: Fermi è una parola grossa. Diciamo che hanno subìto un rallentamento fisiologico. // Paradas es mucho decir. Digamos que han sufrido una ralentización natural. // è una parola grossa = è esagerato
Periodista: Nel cantiere ci cresce l’erba, l’ho fotografata ieri. // En la obra crece la hierba, la fotografié ayer.
Concejal: Il verde pubblico è sempre stato una nostra priorità. // Las zonas verdes siempre han sido una prioridad nuestra.
Periodista: Posso virgolettarla, questa? // ¿Puedo citar esa frase textualmente? // virgolettarla = riportarla tra virgolette
?¿Qué intenta el concejal con «rallentamento fisiologico»? // Suavizar que las obras están paradas // Anunciar que ya las han terminado todas // Culpar a la periodista // Pedir más dinero // Es un eufemismo.
?¿Por qué quiere citarlo la periodista? // Porque la respuesta lo deja en ridículo // Porque le da la razón en lo de las obras // Porque es un dato nuevo // Porque se lo ha pedido él // Presenta la hierba de la obra como una política verde.
#treno // Conversación en el pasillo // Dos conocidos coinciden en un tren nocturno.
Profesora: Guarda chi si vede! Anche tu esule al nord? // ¡Mira quién está aquí! ¿También tú exiliado en el norte? // Guarda chi si vede! = Che sorpresa vederti!
Ingeniero: Da dieci anni. Torno giù per le feste, giusto il tempo di ingrassare. // Desde hace diez años. Bajo para las fiestas, lo justo para engordar. // Torno giù = Torno al sud
Profesora: E non ti viene mai voglia di mollare tutto e rientrare? // ¿Y nunca te dan ganas de dejarlo todo y volver? // mollare = lasciare
Ingeniero: Ogni volta che mi siedo a tavola. Poi mi alzo e mi ricordo che lì un lavoro come il mio non c’è. // Cada vez que me siento a la mesa. Luego me levanto y recuerdo que allí un trabajo como el mío no existe.
Profesora: È che si parte per scelta e si resta via per abitudine. // Es que uno se va por elección y se queda fuera por costumbre. // È che = Il fatto è che
?¿Qué le impide volver al ingeniero? // Que allí no hay trabajo de lo suyo // Que su familia también se fue de allí // Que no le gusta la comida // Que odia viajar // «Lì un lavoro come il mio non c’è».
?¿Cuándo le entran ganas de quedarse? // Cuando come con la familia // Cuando sube al tren // Cuando trabaja de noche // Cuando acaban las fiestas // «Ogni volta che mi siedo a tavola».
#strada // Un florentino da indicaciones // Un turista pregunta en el Oltrarno, en Florencia.
Turista: Scusi, per Santo Spirito vado bene di qui? // Perdone, ¿para Santo Spirito voy bien por aquí?
Florentino: No no, tu se’ fòri strada! Torna addietro fino al ponte. // ¡No, no, vas mal! Vuelve atrás hasta el puente. // tu se’ fòri = sei fuori; addietro = indietro
Turista: E poi sempre dritto? // ¿Y luego todo recto?
Florentino: ’Un tu puoi sbagliare: quando tu senti i’ profumo di lampredotto, tu se’ arrivato. // No tiene pérdida: cuando huelas a lampredotto, ya has llegado. // ’Un tu puoi = Non puoi; i’ = il
Turista: Il profumo di che? // ¿El olor a qué?
?¿Qué tiene que hacer el turista? // Volver atrás hasta el puente // Seguir recto hasta la plaza // Cruzar el río // Coger un autobús // «Torna addietro fino al ponte».
?¿Qué señal le da el florentino? // Un olor a comida // El sonido de una campana // Un cartel // Una fuente // El lampredotto es un bocadillo típico de Florencia.
#sala // Turno de preguntas // Al final de una conferencia sobre lenguas.
Moderadora: C’è tempo per un’ultima domanda. Breve, mi raccomando. // Hay tiempo para una última pregunta. Breve, por favor. // mi raccomando = la prego
Oyente: Più che una domanda, la mia è una riflessione in quattro punti. // Más que una pregunta, la mía es una reflexión en cuatro puntos.
Moderadora: Facciamo uno. // Que sea uno. // Facciamo uno = Ne scelga uno solo
Oyente: Allora: non trova che difendere i dialetti nei convegni, in italiano, sia un po’ come imbalsamarli? // Pues bien: ¿no cree que defender los dialectos en congresos, en italiano, es un poco como disecarlos?
Ponente: Trovo che lei abbia ragione, e che avrebbe dovuto dirmelo un’ora fa. // Creo que tiene razón, y que debería habérmelo dicho hace una hora.
?¿Qué critica la persona del público? // Que se hable de los dialectos sin usarlos // Que se defiendan lenguas que nadie habla // Que la charla sea larga // Que no haya traducción // «Imbalsamarli»: conservarlos, pero muertos.
?¿Cómo responde la ponente? // Con humor, dándole la razón // Ofendida, casi sin contestar // Con datos en contra // Aplazando la respuesta // «Avrebbe dovuto dirmelo un’ora fa».
#radio // Consultorio del consumidor // Un abogado responde en la radio.
Locutora: Ci scrive una signora: il negozio le rifiuta la garanzia perché ha buttato la scatola. // Nos escribe una señora: la tienda le niega la garantía porque tiró la caja.
Abogado: È un classico. La scatola non c’entra un bel niente: conta la prova d’acquisto. // Es un clásico. La caja no tiene nada que ver: cuenta la prueba de compra. // non c’entra un bel niente = non c’entra niente
Locutora: E se ha perso pure lo scontrino? // ¿Y si ha perdido también el tique? // pure = anche
Abogado: Può bastare l’estratto conto della carta. Quel che non deve fare è arrendersi al primo no. // Puede bastar el extracto de la tarjeta. Lo que no debe hacer es rendirse al primer no. // Quel che = Quello che
?Según el abogado, ¿qué importa para la garantía? // Poder demostrar la compra // Conservar la caja // Ir con un abogado // Reclamar el mismo día // «Conta la prova d’acquisto».
?¿Y si no hay tique? // Puede servir el extracto de la tarjeta // No hay nada que hacer sin ese papel // Hay que pedir otra caja // Hay que pagar la reparación // «Può bastare l’estratto conto».
#ufficio // Una evaluación con rodeos // Un director habla con una empleada.
Directora: Lei è indubbiamente una risorsa preziosa, su questo non ci piove. // Usted es sin duda un activo valioso, de eso no hay discusión. // non ci piove = non c’è dubbio
Empleado: Però… // Pero…
Directora: Però il momento è quello che è, e l’aumento dovrà slittare. // Pero el momento es el que es, y la subida tendrá que aplazarse. // il momento è quello che è = il momento è difficile
Empleado: Slittare a quando? L’anno scorso era slittato a quest’anno. // ¿Aplazarse a cuándo? El año pasado se aplazó a este año.
Directora: Apprezzo la sua memoria. Ne riparliamo a settembre. // Aprecio su memoria. Lo volvemos a hablar en septiembre.
?¿Qué le comunican al empleado? // Que no habrá subida por ahora // Que lo ascienden en septiembre // Que lo despiden // Que cambia de puesto // «L’aumento dovrà slittare»: se aplaza.
?¿Por qué menciona el año pasado? // Porque ya se lo aplazaron entonces // Porque entonces cobraba más // Porque trabajó en septiembre // Porque hubo otra directora // No es la primera vez: desconfía.
@6
#vaporetto // Dos venecianos refunfuñan // En un vaporetto lleno, dos vecinos de toda la vida.
Veneciano: Ciò, anca ancuo semo come le sardele. // Oye, también hoy vamos como sardinas. // anca ancuo = anche oggi; semo = siamo
Veneciana: E siamo a novembre! Una volta a novembre ghe gera solo la nebbia. // ¡Y estamos en noviembre! Antes en noviembre solo había niebla. // ghe gera = c’era
Veneciano: La nebbia almeno non si fa le foto. // La niebla al menos no se hace fotos.
Veneciana: Mio nipote l’ha affittata ai turisti, la casa. E sta a Mestre, lui. // Mi nieto se la ha alquilado a los turistas, la casa. Y él vive en Mestre. // l’ha affittata ai turisti, la casa = ha affittato la casa ai turisti
Veneciano: Ecco: ci lamentiamo dell’acqua alta e intanto tiriamo noi il tappo. // Ahí está: nos quejamos del agua alta y mientras tanto somos nosotros los que quitamos el tapón.
?¿Qué reprocha el veneciano al final? // Que los propios vecinos contribuyen al problema // Que el ayuntamiento no hace nada con el agua // Que los turistas no pagan // Que el agua sube cada año // «Tiriamo noi il tappo»: con pisos como el del nieto.
?¿Qué se dice de la niebla? // Que molestaba menos que los turistas // Que ya no existe por culpa del clima // Que asustaba a los niños // Que impedía navegar // «Almeno non si fa le foto».
#sala // En el juicio // Una abogada interroga a un testigo.
Abogada: Lei ha dichiarato di aver riconosciuto l’imputato «senz’ombra di dubbio». Era buio, mi pare. // Usted declaró haber reconocido al acusado «sin sombra de duda». Estaba oscuro, me parece. // mi pare = se non sbaglio
Testigo: C’era il lampione. // Estaba la farola.
Abogada: Il lampione che, stando al verbale del comune, era guasto dal giorno prima? // ¿La farola que, según el acta del ayuntamiento, estaba averiada desde el día anterior? // stando al = secondo il
Testigo: Be’, l’ho riconosciuto dalla voce, più che altro. // Bueno, lo reconocí por la voz, más que nada.
Abogada: Dalla voce. Di un uomo che, lei stesso dice, non aprì bocca. Non ho altre domande. // Por la voz. De un hombre que, usted mismo lo dice, no abrió la boca. No hay más preguntas.
?¿Qué consigue la abogada? // Que el testigo se contradiga dos veces // Que el acusado confiese ante el juez // Que cambien la farola // Que se aplace el juicio // Ni había luz ni el hombre habló.
?¿Por qué no pudo ver con la farola? // Porque estaba averiada // Porque estaba lejos // Porque era de día // Porque llovía // «Era guasto dal giorno prima».
#telefono // Una tía muy indirecta // Una tía llama a su sobrino.
Tía: No, ma figurati, io non ti disturbo mica. Volevo solo sentire se eri vivo. // No, hijo, si no te molesto. Solo quería saber si estabas vivo. // non ti disturbo mica = non voglio disturbarti
Sobrino: Zia, ci siamo sentiti domenica. // Tía, hablamos el domingo.
Tía: Appunto, è giovedì. Comunque il pranzo di Natale lo fa tua cugina, io non dico niente. // Pues eso, es jueves. En fin, la comida de Navidad la hace tu prima, yo no digo nada.
Sobrino: E invece mi sa che qualcosa la stai dicendo. // Pues me parece que algo sí estás diciendo.
Tía: Io? Per carità. Dico solo che i tortellini comprati sono una scelta. Coraggiosa. // ¿Yo? Por favor. Solo digo que los tortellini comprados son una elección. Valiente. // Per carità = Assolutamente no
?¿Qué le molesta en realidad a la tía? // Que la prima no haga los tortellini a mano // Que el sobrino no vaya a la comida de Navidad // Que no la inviten a comer // Que el sobrino haya llamado tarde // «I tortellini comprati sono una scelta. Coraggiosa».
?¿Cómo habla la tía? // Dice que calla mientras critica // Con franqueza y sin rodeos // Con miedo a ofender // Con entusiasmo // «Io non dico niente»… y lo dice todo.
#radio // Una crítica teatral // Una crítica opina en un programa cultural.
Locutor: Allora, questo «Amleto» ambientato in un supermercato? // ¿Y bien, este «Hamlet» ambientado en un supermercado? // questo «Amleto» = che cosa pensa di questo «Amleto»
Crítica: Guardi, l’idea non è peregrina: il dubbio davanti agli scaffali lo conosciamo tutti. // Mire, la idea no es descabellada: la duda ante las estanterías la conocemos todos. // non è peregrina = non è assurda
Locutor: Sento arrivare un «ma». // Oigo venir un «pero».
Crítica: Ma tre ore e mezza di dubbio, senza intervallo, mettono alla prova anche chi il principe lo ama. // Pero tres horas y media de duda, sin descanso, ponen a prueba incluso a quien ama al príncipe. // chi il principe lo ama = chi ama il principe
Locutor: La consiglierebbe? // ¿La recomendaría?
Crítica: A chi ha già fatto la spesa. // A quien ya haya hecho la compra.
?¿Qué le parece la idea de partida? // Tiene sentido // Es absurda // Está muy vista // Es ofensiva // «Non è peregrina».
?¿Qué reprocha a la obra? // Que dura demasiado // Que los actores gritan // Que cambia el final // Que cuesta cara // «Tre ore e mezza di dubbio, senza intervallo».
#bar // Política de barra // Dos jubilados en un bar, el día después de las elecciones.
Jubilado: Hai visto? Hanno vinto tutti, come al solito. // ¿Has visto? Han ganado todos, como siempre.
Jubilada: Tranne quelli che sono rimasti a casa, che poi sono la maggioranza. // Menos los que se quedaron en casa, que además son la mayoría. // che poi = i quali, tra l’altro,
Jubilado: Io ci sono andato, turandomi il naso. // Yo fui, tapándome la nariz. // ci sono andato = sono andato a votare
Jubilada: E io la scheda l’ho lasciata bianca, che almeno non si sporcava. // Y yo dejé la papeleta en blanco, que así al menos no se ensuciaba. // che almeno = perché così almeno
Jubilado: Bella roba. Poi però il marciapiede rotto te lo tieni. // Vaya cosa. Pero luego la acera rota te la quedas. // Bella roba = Che bel risultato
?¿Cómo votó él? // Sin ganas, por el menos malo // Con ilusión por el cambio // En blanco // No fue a votar // «Turandomi il naso»: tapándose la nariz.
?¿Qué le reprocha a ella? // Que así no puede quejarse de nada // Que no le avisó para ir a votar juntos // Que rompió la acera // Que ensució la papeleta // Quien no elige se queda con los problemas.
#strada // Romano cerrado // Un fontanero romano y un cliente, junto a una obra.
Fontanero: A dotto’, qua c’è da rifà tutto: ’sti tubi so’ der dopoguera! // Oiga, jefe, aquí hay que rehacerlo todo: ¡estos tubos son de la posguerra! // rifà = rifare; ’sti = questi; so’ der = sono del
Cliente: E quanto mi verrebbe a costare? // ¿Y cuánto me vendría a costar?
Fontanero: Mo’ nun se spaventi… facciamo che prima se pija un caffè. // A ver, no se asuste… hagamos una cosa: primero se toma un café. // Mo’ nun se = Adesso non si; pija = prende
Cliente: Se devo sedermi, la cifra l’ho già capita. // Si tengo que sentarme, ya he entendido la cifra.
Fontanero: Lei è ’na perzona intelliggente: je faccio er prezzo da amico. // Usted es una persona inteligente: le hago precio de amigo. // ’na = una; je = le; er = il
?¿Qué dice el fontanero de las tuberías? // Que son viejísimas y hay que cambiarlas todas // Que se arreglan en una tarde, sin cambiar nada // Que las puso él // Que son de buena calidad // «Der dopoguera»: de la posguerra.
?¿Por qué le ofrece antes un café? // Porque el precio lo va a asustar // Porque tiene que ir a por piezas // Porque quiere ser su amigo // Porque hace frío // «Nun se spaventi».
#ufficio // Reunión llena de jerga // Una consultora presenta un plan; alguien no lo ve claro.
Consultora: L’obiettivo è mettere a terra una strategia condivisa, facendo leva sulle sinergie. // El objetivo es aterrizar una estrategia compartida, apoyándonos en las sinergias. // mettere a terra = realizzare
Responsable: Tradotto? // ¿Traducido? // Tradotto? = Che cosa significa in parole semplici?
Consultora: Ottimizzare i processi, piuttosto che le risorse, piuttosto che i flussi. // Optimizar los procesos, o los recursos, o los flujos. // piuttosto che = oppure
Responsable: Ho capito: volete tagliare tre persone e darci un software. // Ya entiendo: quieren echar a tres personas y darnos un programa.
Consultora: Non la metterei in questi termini. // Yo no lo diría en esos términos.
Responsable: Lo immagino. Infatti la metto io. // Me lo imagino. Por eso lo digo yo.
?¿Qué hay detrás del plan, según el responsable? // Despidos // Una subida de sueldos // Una mudanza // Más contrataciones // «Tagliare tre persone e darci un software».
?¿La consultora lo niega? // No: solo rechaza la forma de decirlo // Sí, con rotundidad y algo ofendida // Sí, y enseña datos // No lo ha oído // «Non la metterei in questi termini» no es un no.
#parco // Dos viejos amigos // Un profesor jubilado y una antigua alumna se reencuentran.
Alumna: Professore! Si ricorda di me? Terza fila, sempre con la testa fra le nuvole. // ¡Profesor! ¿Se acuerda de mí? Tercera fila, siempre en las nubes. // Terza fila = Ero seduta in terza fila
Profesor: Come no! Lei mi consegnò un tema in bianco con su scritto «ci sto ancora pensando». // ¡Cómo no! Usted me entregó una redacción en blanco en la que ponía «todavía lo estoy pensando». // con su scritto = con scritto sopra
Alumna: E lei mi mise sette. Non ho mai capito perché. // Y usted me puso un siete. Nunca entendí por qué.
Profesor: Perché era l’unico sincero. Gli altri avevano scritto quattro pagine senza pensarci affatto. // Porque era el único sincero. Los demás habían escrito cuatro páginas sin pensarlo en absoluto.
Alumna: Be’, professore: dopo trent’anni l’ho finito. È uscito la settimana scorsa, in libreria. // Pues, profesor: después de treinta años lo he terminado. Salió la semana pasada, en librerías.
?¿Por qué le puso buena nota? // Porque fue sincera // Porque escribió mucho // Por pena // Por error // «Era l’unico sincero».
?¿Qué quiere decir «l’ho finito»? // Que ha publicado un libro // Que ha vuelto a estudiar // Que ha encontrado la redacción // Que se ha jubilado // «È uscito la settimana scorsa, in libreria».
`;
// #corto // completo // nivel // explicación
// -lo que se oye // español // forma completa // mala // mala // mala
const CORTE_TEXT = `
#com’è, dov’è, cos’è // come è, dove è, che cosa è // 1 // Delante de «è» la vocal se cae siempre: suena todo junto, como una sola palabra.
-Com’è il caffè? // ¿Qué tal está el café? // Come è il caffè? // Dove è il caffè? // Che cosa è il caffè? // Chi è al caffè?
-Dov’è la fermata? // ¿Dónde está la parada? // Dove è la fermata? // Dove va la fermata? // Come è la fermata? // Quando è la fermata?
-Cos’è quello? // ¿Qué es eso? // Che cosa è quello? // Chi è quello? // Come è quello? // Dove è quello?
#cosa?, che? // che cosa? // 1 // «Che cosa» casi nunca se dice entero: en el norte se oye más «cosa» y en el sur «che».
-Cosa prendi? // ¿Qué tomas? // Che cosa prendi? // Quale casa prendi? // Chi prendi? // Quando prendi?
-Che fai stasera? // ¿Qué haces esta noche? // Che cosa fai stasera? // Con chi sei stasera? // Dove vai stasera? // Perché esci stasera?
-Cosa vuol dire? // ¿Qué quiere decir? // Che cosa vuole dire? // Chi vuole dirlo? // Che cosa vuole fare? // A chi vuole dirlo?
#va be’, vabbè // va bene // 1 // No es un «va bene» alegre: suele querer decir «bueno, da igual» o «en fin».
-Va be’, non importa. // Bueno, no importa. // Va bene, non importa. // Va via, non importa. // Sto bene, non importa. // È bello, ma non importa.
-Va be’, ci vediamo domani. // Bueno, nos vemos mañana. // Va bene, ci vediamo domani. // Non va bene domani. // Vado via, torno domani. // Ci siamo visti ieri.
-Vabbè, pago io. // Venga, pago yo. // Va bene, pago io. // Va bene, paghi tu. // Vado a pagare. // Non pago io.
#’sto, ’sta, ’sti // questo, questa, questi // 1 // Entre amigos «questo» pierde la primera mitad. Solo al hablar y en confianza.
-Di chi è ’sto zaino? // ¿De quién es esta mochila? // Di chi è questo zaino? // Di chi è il tuo zaino? // Dove sta lo zaino? // Di chi è quello zaino là?
-Quanto costa ’sta borsa? // ¿Cuánto cuesta este bolso? // Quanto costa questa borsa? // Quanto costa la stessa borsa? // Quanto costano le borse? // Quanto è costata la tua borsa?
-Bellissimi, ’sti fiori! // ¡Preciosas, estas flores! // Bellissimi, questi fiori! // Bellissimi, i tuoi fiori! // Bellissimi, gli stessi fiori! // Bellissimi, tutti i fiori!
#m’ha, t’ho, s’è // mi ha, ti ho, si è // 2 // Los pronombres pierden la vocal delante de «ho», «ha», «è»: el pasado se oye pegado.
-M’ha chiamato Luca. // Me ha llamado Luca. // Mi ha chiamato Luca. // Ho chiamato Luca. // Ti ha chiamato Luca. // Mi chiama Luca.
-T’ho visto ieri al mercato. // Te vi ayer en el mercado. // Ti ho visto ieri al mercato. // Mi hai visto ieri al mercato. // L’ho visto ieri al mercato. // Ti vedo spesso al mercato.
-S’è fatto tardi. // Se ha hecho tarde. // Si è fatto tardi. // Ci siamo svegliati tardi. // È sempre tardi. // Si fa tardi domani.
#di’, fa’, da’, sta’ // dici, fai, dai, stai (órdenes) // 2 // Son órdenes de una sola sílaba, cortas y secas. Con pronombre doblan la consonante: dimmi, fammi.
-Di’ la verità! // ¡Di la verdad! // Devi dire la verità! // Hai detto la verità! // Lui dice la verità! // Dico la verità!
-Fa’ presto! // ¡Date prisa! // Devi fare presto! // Ha fatto presto! // È troppo presto! // Faccio presto!
-Dammi una mano! // ¡Échame una mano! // Devi darmi una mano! // Mi hai dato una mano! // Ti do una mano! // Dagli una mano!
#far, aver, andar, son // fare, avere, andare, sono // 2 // La última vocal se cae delante de otra palabra, para que la frase corra.
-Non so cosa far stasera. // No sé qué hacer esta noche. // Non so che cosa fare stasera. // Non so che cosa fai stasera. // Non so che cosa ho fatto ieri sera. // Non so chi viene stasera.
-Son già le dieci! // ¡Ya son las diez! // Sono già le dieci! // Erano già le dieci! // Siamo già in dieci! // Sono solo le dieci!
-Vuoi andar via? // ¿Quieres irte? // Vuoi andare via? // Vuoi venire via? // Vuoi mandarlo via? // Devi andare via?
#’giorno, ’sera, ’notte // buongiorno, buonasera, buonanotte // 2 // El saludo rápido de la mañana en el bar: del «buon» apenas queda nada.
-’Giorno, il solito? // Buenos días, ¿lo de siempre? // Buongiorno, il solito? // Ogni giorno il solito? // Un giorno insolito? // Di giorno, da solo?
-’Sera a tutti! // ¡Buenas noches a todos! // Buonasera a tutti! // Stasera tutti! // Una sera con tutti! // Buon viaggio a tutti!
-’Notte, a domani. // Buenas noches, hasta mañana. // Buonanotte, a domani. // Di notte, domani. // Questa notte, non domani. // Buongiorno, a domani.
#c’ho, c’hai, c’ha // ho, hai, ha // 3 // Al hablar se añade un «ci» vacío al verbo «avere». Suena «ciò», «ciai», «cià». No se escribe en textos formales.
-{C’ho|Ciò} fame! // ¡Tengo hambre! // Ho fame! // Hai fame? // Avevo fame! // Ha fame!
-{C’hai|Ciai} da accendere? // ¿Tienes fuego? // Hai da accendere? // Ha da accendere? // Hai acceso? // Devi accendere?
-{C’ha|Cià} sempre ragione lui. // Él siempre tiene razón. // Ha sempre ragione lui. // Ho sempre ragione io. // Aveva ragione lui. // Non ha mai ragione lui.
#’spetta, ’scolta, ’ndiamo // aspetta, ascolta, andiamo // 3 // La primera vocal desaparece en las palabras que más se usan para llamar la atención.
-’Spetta un attimo! // ¡Espera un momento! // Aspetta un attimo! // Aspettava un attimo! // Spetta a te! // Ho aspettato un attimo!
-’Scolta, ti devo dire una cosa. // Escucha, tengo que decirte una cosa. // Ascolta, ti devo dire una cosa. // Ascolto, mi devi dire una cosa. // Scusa, non ti dico niente. // Ha ascoltato e ha detto una cosa.
-’Ndiamo, dai! // ¡Venga, vamos! // Andiamo, dai! // Andavamo, dai! // Andate, dai! // Andiamo domani, dai!
#gliel’ho, ce l’ho, me l’ha // glielo ho, lo ho, me lo ha // 3 // Dos pronombres y el verbo en una sola palabra al oído. Ojo: «ce l’ho» es, sin más, «lo tengo».
-Gliel’ho già detto. // Ya se lo he dicho. // Glielo ho già detto. // Glielo dico dopo. // Me lo ha già detto. // Ve lo ho già detto.
-Il biglietto ce l’ho io. // El billete lo tengo yo. // Ho io il biglietto. // Ha lui il biglietto. // C’è un biglietto per me. // Avevo io il biglietto.
-Me l’ha regalato mia zia. // Me lo ha regalado mi tía. // Me lo ha regalato mia zia. // Glielo ha regalato mia zia. // L’ho regalato a mia zia. // Me lo regala mia zia.
#mica // non // 3 // «Mica» niega o refuerza la negación: «non è mica male». Al principio de una pregunta es «por casualidad».
-Mica male! // ¡No está nada mal! // Non è per niente male! // È molto male! // Mi fa male! // È andata male!
-Non sono mica arrabbiata. // No estoy enfadada, ¿eh? // Non sono affatto arrabbiata. // Sono molto arrabbiata. // Ero arrabbiata con la mia amica. // Non ero arrabbiata.
-Mica hai visto le mie chiavi? // ¿No habrás visto mis llaves? // Per caso hai visto le mie chiavi? // Dove hai messo le mie chiavi? // Hai perso le mie chiavi? // Hai visto le chiavi della mia amica?
#se lo sapevo, venivo // se lo avessi saputo, sarei venuto // 4 // El imperfecto sustituye a las dos formas largas. Es correcto al hablar; en un examen, mejor la completa.
-Se lo sapevo, venivo prima. // Si lo llego a saber, vengo antes. // Se lo avessi saputo, sarei venuto prima. // Lo sapevo e sono venuto prima. // Quando lo saprò, verrò prima. // Se lo sapessi, verrei prima.
-Potevi dirmelo! // ¡Me lo podrías haber dicho! // Avresti potuto dirmelo! // Puoi dirmelo! // Potrai dirmelo! // Me lo hai detto tu!
-Se mi chiamavi, ti aiutavo. // Si me hubieras llamado, te habría ayudado. // Se mi avessi chiamato, ti avrei aiutato. // Se mi chiami, ti aiuto. // Mi chiamavi e ti aiutavo sempre. // Se mi chiamerai, ti aiuterò.
#vieni che… // vieni, così / perché… // 4 // Un solo «che» vale por «así», «porque», «cuando»… El tono y la situación dicen cuál es.
-Vieni che ti spiego. // Ven, que te lo explico. // Vieni, così ti spiego. // Vieni a spiegarmelo. // Vieni quando ti spiego. // Viene chi ti spiega.
-Sbrigati, che è tardi! // ¡Date prisa, que es tarde! // Sbrigati, perché è tardi! // Sbrigati, anche se è tardi! // Ti sbrighi sempre tardi! // Sbrigati, prima che sia tardi!
-Il giorno che ci siamo conosciuti pioveva. // El día que nos conocimos llovía. // Il giorno in cui ci siamo conosciuti pioveva. // Ci conosciamo da un giorno di pioggia. // Il giorno in cui ci conosceremo pioverà. // Il giorno dopo la pioggia ci siamo conosciuti.
#gli // le, a loro // 4 // «Gli» vale al hablar para él, para ellos y, cada vez más, para ella. Para «a ella» la norma prefiere «le».
-Ho visto i tuoi e gli ho dato le chiavi. // He visto a tus padres y les he dado las llaves. // Ho visto i tuoi e ho dato loro le chiavi. // Ho visto i tuoi e mi hanno dato le chiavi. // Ho visto i tuoi e ti ho dato le chiavi. // Ho visto i tuoi con le loro chiavi.
-Se vedi Anna, digli che la cerco. // Si ves a Anna, dile que la busco. // Se vedi Anna, dille che la cerco. // Se vedi Anna, dimmi che mi cerca. // Se vedi Anna, cercala. // Se Anna ti vede, ti cerca.
-Ai bambini gli piace. // A los niños les gusta. // Ai bambini piace. // I bambini piacciono a lui. // Ai bambini è piaciuto. // Ai bambini non piace.
#il pane lo compro io // compro io il pane // 4 // Lo importante se pone delante y luego se repite con un pronombre. Muy natural al hablar.
-Il pane lo compro io. // El pan lo compro yo. // Compro io il pane. // Comprami il pane. // Il pane lo ha comprato lui. // Non compro il pane.
-L’hai chiamata, tua madre? // ¿Has llamado a tu madre? // Hai chiamato tua madre? // Ti ha chiamato tua madre? // Chiami tua madre? // Chi ha chiamato tua madre?
-Di soldi non ne ho. // Dinero, lo que se dice dinero, no tengo. // Non ho soldi. // Non ho i suoi soldi. // Non ho bisogno di soldi. // Non avevo soldi.
#so’, annamo, nun (Roma) // sono, andiamo, non // 5 // Romano: «so’» vale por «sono», «nun» por «non» y «nd» pasa a «nn». Basta con entenderlo; no hace falta imitarlo.
-So’ stanco morto. // Estoy muerto de cansancio. // Sono stanco morto. // So che è stanco. // Sei stanco morto. // Non sono stanco.
-Annamo, che è tardi! // ¡Vamos, que es tarde! // Andiamo, perché è tardi! // Andavamo troppo tardi! // Hanno fatto tardi! // Andate, perché è tardi!
-Nun ce penso proprio. // Ni se me ocurre. // Non ci penso proprio. // Ci penso proprio ora. // Non ci pensa lui. // Ne penso bene.
#magnà, dormì, fà (Roma, sur) // mangiare, dormire, fare // 5 // El infinitivo pierde la última sílaba y carga el acento al final.
-Che se po’ fà? // ¿Qué se puede hacer? // Che cosa si può fare? // Che cosa si è fatto? // Che cosa si può dire? // Chi può farlo?
-Vado a dormì. // Me voy a dormir. // Vado a dormire. // Ho dormito. // Vado a casa di Mimì. // Sto dormendo.
-Damme da magnà! // ¡Dame de comer! // Dammi da mangiare! // Dammi la mano! // Ti do da mangiare! // Ha già mangiato!
#mo’ // adesso // 5 // Del latín «modo». Vive en el centro y el sur: «mo’ vengo» es «ahora voy», aunque no siempre enseguida.
-Mo’ arrivo! // ¡Ya voy! // Adesso arrivo! // Non arrivo! // Sono arrivato! // Arrivo domani!
-E mo’ che facciamo? // ¿Y ahora qué hacemos? // E adesso che cosa facciamo? // E domani che cosa facciamo? // E noi che cosa abbiamo fatto? // E prima che cosa facevamo?
-Mo’ basta, però! // ¡Bueno, ya está bien! // Adesso basta, però! // Non basta, però! // Mi basta, però! // Bastava poco, però!
#’un, i’, tu vai (Florencia) // non, il, vai // 5 // Florentino: «non» queda en «’un», «il» en «i’» y el «tu» se dice casi siempre. La c entre vocales suena a jota suave.
-’Un lo so. // No lo sé. // Non lo so. // Uno lo sa. // Lo so bene. // Non lo sa.
-Icché tu fai? // ¿Qué haces? // Che cosa fai? // Chi sei? // Che cosa ha fatto? // Perché lo fai?
-Passami i’ pane. // Pásame el pan. // Passami il pane. // Passami i piatti. // Ti passo il pane. // Mi è passata la fame.
#piuttosto che // oppure // 6 // En el norte se usa con el valor de «o». Muchos lo critican, porque en la norma significa «en lugar de».
-Possiamo vederci lunedì piuttosto che martedì. // Podemos vernos el lunes o el martes. // Possiamo vederci lunedì oppure martedì. // Possiamo vederci lunedì, ma non martedì. // Non possiamo vederci né lunedì né martedì. // Dobbiamo vederci sia lunedì sia martedì.
-Ci trovi vino, piuttosto che birra, piuttosto che succhi. // Allí encuentras vino, cerveza o zumos. // Ci trovi vino, oppure birra, oppure succhi. // Ci trovi solo vino, niente birra né succhi. // Ci trovi più vino che birra e succhi. // Non ci trovi né vino, né birra, né succhi.
-Andrei a piedi piuttosto che salire in macchina con lui. // Iría a pie antes que subir al coche con él. // Andrei a piedi pur di non salire in macchina con lui. // Andrei a piedi oppure in macchina con lui. // Andrei a piedi dopo essere salito in macchina con lui. // Andrei a piedi, se lui non avesse la macchina.
#figurati se…, hai voglia! // certo che non…, certo che sì! // 6 // Dicen lo contrario de lo que parecen: «figurati se viene» es «no viene ni loco»; «hai voglia!» es «¡ya lo creo!».
-Figurati se mi ascolta. // Ni por asomo me hace caso. // Sicuramente non mi ascolta. // Immagina che mi ascolti sempre. // Forse mi ascolta. // Chiedigli se mi ascolta.
-Se ce n’è ancora? Hai voglia! // ¿Que si queda? ¡Ya lo creo! // Ce n’è ancora moltissimo. // Ne hai voglia anche tu? // Non ce n’è più. // Ce n’era, ma è finito.
-Sì, ciao! E chi lo ritrova più? // ¡Sí, claro! ¿Y quién lo encuentra ahora? // Ormai non lo ritroveremo. // Salutalo, quando lo ritrovi. // Lo ritroveremo presto. // Chi lo ha ritrovato ci saluta.
#xe, ghe xe, ’ndemo (Venecia) // è, c’è, andiamo // 6 // Veneciano: «xe» (suena «se», con s sonora) vale por «è» y «sono». Es otra lengua, no un italiano mal dicho.
-{Xe tardi, ’ndemo|Se tardi, ndemo}! // ¡Es tarde, vamos! // È tardi, andiamo! // È presto, aspettiamo! // Era tardi e siamo andati! // Non è tardi, andate!
-{Ghe xe|Ghe se} acqua alta. // Hay agua alta. // C’è l’acqua alta. // Non c’è l’acqua alta. // C’era l’acqua alta. // Gli serve dell’acqua.
-{Cossa xe|Cossa se} successo? // ¿Qué ha pasado? // Che cosa è successo? // Chi ha avuto successo? // Dove è successo? // Che cosa succederà?
#ci sta, anche no, tanta roba // è giusto, preferisco di no, è eccezionale // 6 // Lenguaje joven. «Ci sta» aprueba algo; «anche no» es un no educado e irónico.
-Ci sta, hai fatto bene. // Me parece bien, has hecho bien. // È giusto, hai fatto bene. // C’è posto, hai fatto bene. // Lui abita lì, hai fatto bene. // Non è giusto, hai fatto male.
-Un karaoke con i colleghi? Anche no. // ¿Un karaoke con los compañeros? Mejor no. // Un karaoke con i colleghi? Preferisco di no. // Un karaoke con i colleghi? Vengo anch’io. // Un karaoke con i colleghi? Forse sì. // Un karaoke senza i colleghi? Neanche.
-Il finale? Tanta roba! // ¿El final? ¡Una pasada! // Il finale è eccezionale! // Il finale è troppo lungo! // Nel finale ci sono molti oggetti! // Il finale è confuso!
`;
const VIVO = [], CORTE = [];
{
  let lvl = 1, t, g;
  for (const l of VIVO_TEXT.trim().split('\n')) {
    if (l[0] === '@') { lvl = +l.slice(1); continue; }
    const p = l.replace(/^[#?]/, '').split(' // ');
    if (l[0] === '#') VIVO.push(t = { id: `R${lvl}_${VIVO.filter(o => o.lvl === lvl).length + 1}`, lvl, place: p[0], es: p[1], sit: p[2], ls: [], qs: [] });
    else if (l[0] === '?') t.qs.push({ q: p[0], o: p.slice(1, 5), why: p[5] });
    else { const m = p[0].match(/^([^:{]+): (.*)$/); t.ls.push({ who: m[1], it: m[2], es: p[1], cut: p[2] ? p[2].split('; ').map(x => x.split(' = ')) : [] }); }
  }
  for (const l of CORTE_TEXT.trim().split('\n')) {
    const p = l.slice(1).split(' // ');
    if (l[0] === '#') CORTE.push(g = { k: p[0], full: p[1], lvl: +p[2], es: p[3], l: [] });
    else { const n = CORTE.length + g.l.length; g.l.push({ it: p[0], es: p[1], o: p.slice(2, 6), who: ['Chiara', 'Marco', 'Sara', 'Pietro'][n % 4] }); }
  }
}
// lo que se ve y lo que se le pasa a la voz: sin llaves ni apóstrofo delante («’sto» se lee «sto»)
const vivoTxt = s => s.replace(/\{([^|}]+)\|[^}]+\}/g, '$1'), vivoVoz = s => s.replace(/\{[^|}]+\|([^}]+)\}/g, '$1').replace(/(^|[\s«(])’(?=\p{L})/gu, '$1');
