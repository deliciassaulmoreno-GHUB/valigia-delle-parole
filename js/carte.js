'use strict';
// ============================================================
//  COSAS REALES: papeles, carteles y pantallas como los que se encuentran en Italia (se dibujan en js/reali.js)
//  @nivel · #formato // título // en español // situación
//  = titular · - línea · . letra pequeña · ! aviso destacado · | fila | de | tabla (la primera es la cabecera)
//  $ izquierda | derecha (precios, datos) · _ casilla | valor (formularios) · > quién: mensaje · < mensaje propio
//  Todas terminan en « // traducción». + palabra // español
//  ?pregunta // correcta // mala // mala // mala // explicación
//  Textos propios; marcas, empresas y personas inventadas. Añadir siempre al final de cada nivel: el orden da el identificador guardado.
// ============================================================
const CARTE_TEXT = `
@1
#carta // Il listino del bar // La lista de precios de un bar // Son las nueve de la mañana. Tienes cuatro euros y no piensas sentarte.
= Bar Girasole // Bar Girasole
| Cosa | Al banco | Al tavolo // Producto, en la barra, en la mesa
| Caffè | 1,20 € | 2,50 € // Café: 1,20 en la barra, 2,50 en la mesa
| Cappuccino | 1,60 € | 3,50 € // Capuchino: 1,60 en la barra, 3,50 en la mesa
| Cornetto | 1,40 € | 2,00 € // Cruasán: 1,40 en la barra, 2 en la mesa
| Spremuta d’arancia | 3,50 € | 5,00 € // Zumo de naranja natural: 3,50 en la barra, 5 en la mesa
! Si paga prima alla cassa. // Se paga antes, en la caja.
+ al banco // en la barra, de pie
+ la cassa // la caja
+ la spremuta // el zumo recién exprimido
?¿Qué puedes tomar con cuatro euros? // Capuchino y cruasán // Zumo y cruasán // Zumo y café // Dos capuchinos y un café // Al banco: 1,60 + 1,40 = 3 euros. Las demás combinaciones pasan de cuatro.
?¿Qué haces primero? // Ir a la caja y pagar // Pedir al camarero de la barra // Buscar una mesa libre // Esperar la cuenta // «Si paga prima alla cassa»: pagas y enseñas el ticket en la barra.
#cartel // Gli orari del panificio // El horario de la panadería // Es jueves, son las cinco de la tarde y necesitas pan.
= Panificio Spiga d’Oro // Panadería Spiga d’Oro
$ lunedì – venerdì | 7:30 – 13:30 // De lunes a viernes, de 7:30 a 13:30
$ e anche | 17:00 – 19:30 // y también, de 17:00 a 19:30
$ sabato | 7:30 – 13:00 // Sábado, de 7:30 a 13:00
! Giovedì pomeriggio chiuso // Jueves por la tarde, cerrado
. Il pane è anche al bar di fronte, tutti i giorni. // También hay pan en el bar de enfrente, todos los días.
+ il pomeriggio // la tarde
+ chiuso // cerrado
+ di fronte // enfrente
?¿Dónde compras el pan hoy? // En el bar de enfrente // En la panadería, ahora // En la panadería, a las siete // En ningún sitio // «Giovedì pomeriggio chiuso», pero el bar di fronte tiene pan tutti i giorni.
?¿Cuándo abre el sábado? // Solo por la mañana // Solo por la tarde // Mañana y tarde // No abre // Sabato: 7:30 – 13:00.
#chat // I messaggi di Chiara // Los mensajes de Chiara // Chiara te escribe para quedar esta noche.
> Chiara: Ciao! Stasera pizza? // ¡Hola! ¿Pizza esta noche?
< Sì, volentieri! A che ora? // ¡Sí, con mucho gusto! ¿A qué hora?
> Chiara: Il tavolo è per le otto e mezza. // La mesa es para las ocho y media.
> Chiara: Ci vediamo alle otto davanti al cinema e andiamo insieme a piedi! // ¡Nos vemos a las ocho delante del cine y vamos juntos andando!
< Perfetto! // ¡Perfecto!
> Chiara: Ah, porta i contanti: non prendono la carta. // Ah, trae efectivo: no aceptan tarjeta.
+ davanti a // delante de
+ i contanti // el dinero en efectivo
+ a piedi // andando
?¿Dónde y cuándo tienes que estar? // A las 20:00 en el cine // A las 20:30 en el cine // A las 20:00 en la pizzería // A las 20:30 en la pizzería // «Ci vediamo alle otto davanti al cinema». A las ocho y media es la mesa.
?¿Qué debes llevar? // Dinero en efectivo // Las entradas del cine // La tarjeta // Una pizza // «Porta i contanti: non prendono la carta».
#cartel // Le regole del parco // Las normas del parque // Vas al parque con tu perro, una pelota y un bocadillo.
= Parco dei Pini // Parque de los Pinos
- Aperto dalle 7 al tramonto. // Abierto de 7 a la puesta de sol.
- I cani sono benvenuti, con il guinzaglio. // Los perros son bienvenidos, con correa.
! Vietato giocare a pallone. // Prohibido jugar a la pelota.
! Vietato calpestare le aiuole. // Prohibido pisar los parterres.
- I tavoli sono per tutti: buon picnic! // Las mesas son para todos: ¡buen picnic!
. I rifiuti vanno nei cestini all’uscita. // La basura va en las papeleras de la salida.
+ vietato // prohibido
+ il guinzaglio // la correa
+ il cestino // la papelera
?¿Qué no puedes hacer aquí? // Jugar con la pelota // Pasear al perro con correa // Comer el bocadillo // Sentarte a una mesa // «Vietato giocare a pallone».
?Has terminado de comer. ¿Dónde tiras el papel? // En las papeleras de la salida // En la bolsa, para tirarlo en casa // En el parterre // Debajo de la mesa // «I rifiuti vanno nei cestini all’uscita».
#recibo // Lo scontrino // El ticket del supermercado // Miras el ticket de lo que acabas de comprar.
= Alimentari Da Nino // Ultramarinos Da Nino
- martedì 8 aprile, ore 18:15 // Martes 8 de abril, 18:15
$ Pane 1 kg | 3,80 € // Pan, 1 kg
$ 2 latte fresco | 3,40 € // 2 leches frescas
$ Pomodori | 2,10 € // Tomates
$ Sacchetto | 0,20 € // Bolsa
$ TOTALE | 9,50 € // Total
$ Contanti | 10,00 € // Efectivo
$ Resto | 0,50 € // Cambio
. Grazie e arrivederci! // ¡Gracias y hasta pronto!
+ il resto // el cambio, la vuelta
+ il sacchetto // la bolsa
+ lo scontrino // el ticket de compra
?¿Cuánto dinero te tienen que devolver? // 50 céntimos // 9,50 euros // 20 céntimos // Nada // «Resto» es el cambio: 10 − 9,50. No significa «el resto».
?¿Cuánto cuesta una leche? // 1,70 euros // 3,40 euros // 2,10 euros // 3,80 euros // «2 latte fresco»: dos por 3,40.
#billete // Il biglietto del treno // El billete de tren // Estás en el andén con este billete en papel y buscas tu sitio.
= Roma Termini → Firenze S. M. Novella // De Roma Termini a Florencia Santa Maria Novella
- sabato 10 maggio // Sábado 10 de mayo
$ Partenza | 9:10 // Salida
$ Arrivo | 10:46 // Llegada
$ Carrozza | 7 // Coche
$ Posto | 12A, finestrino // Asiento, ventanilla
! Posto riservato // Asiento reservado
. Il bar è nella carrozza 3. // El bar está en el coche 3.
+ la carrozza // el coche, el vagón
+ il posto // el asiento
+ il finestrino // la ventanilla
?¿A qué coche subes? // Al 7 // Al 12 // Al 3 // Al 10 // «Carrozza 7». El 12A es el posto; en la 3 está el bar.
?¿A qué hora llegas? // A las 10:46 // A las 9:10 // A las 10:10 // A las 12:00 // «Arrivo». La «partenza» es la salida.
#tabla // I corsi di italiano // Los horarios de los cursos // Estás empezando y solo tienes libres las mañanas.
= Scuola Parole Nuove – corsi di ottobre // Escuela Parole Nuove: cursos de octubre
| Corso | Giorni | Orario // Curso, días, horario
| Principianti A | lunedì e giovedì | 10:00 – 11:30 // Principiantes A: lunes y jueves, 10:00–11:30
| Principianti B | martedì e venerdì | 19:00 – 20:30 // Principiantes B: martes y viernes, 19:00–20:30
| Intermedio | mercoledì | 10:00 – 12:00 // Intermedio: miércoles, 10:00–12:00
. Il libro non serve il primo giorno. // El libro no hace falta el primer día.
+ i principianti // los principiantes
+ il corso // el curso
+ serve // hace falta
?¿Qué curso te conviene? // Principianti A // Principianti B // Intermedio // Ninguno // Es el único para empezar que da clase por la mañana.
?¿Qué pasa el primer día? // No hace falta el libro // Hay un examen de nivel // No hay clase // Se paga el libro // «Il libro non serve»: ojo, servire aquí es «hacer falta».
#etiqueta // I panini del forno // Las etiquetas de los bocadillos // Tienes hambre. No comes carne ni pescado.
= Panini di oggi // Bocadillos de hoy
$ Prosciutto crudo e mozzarella | 5,00 € // Jamón curado y mozzarella
$ Tonno e pomodoro | 4,50 € // Atún y tomate
$ Verdure grigliate e pecorino | 4,50 € // Verduras a la plancha y queso de oveja
$ Salame e burro | 4,00 € // Salami y mantequilla
! Dopo le 18 tutto a metà prezzo // Después de las 18, todo a mitad de precio
. Possiamo scaldare il panino: basta chiedere! // Podemos calentar el bocadillo: ¡basta con pedirlo!
+ le verdure // las verduras
+ il burro // la mantequilla (falso amigo: no es «burro»)
+ scaldare // calentar
?¿Cuál puedes comer? // El de verduras // El de tonno // El de salame // El de prosciutto // Tonno es atún; prosciutto y salame llevan carne. Pecorino es queso.
?¿Cuánto te cuesta a las siete de la tarde? // 2,25 euros // 4,50 euros // 2 euros // 9 euros // «Dopo le 18 tutto a metà prezzo»: la mitad de 4,50.
#nota // Il biglietto sul frigo // La nota en la nevera // Vuelves a casa a las seis. Tu compañera de piso ha dejado una nota.
- Ciao! Sono da mia sorella, torno alle nove. // ¡Hola! Estoy en casa de mi hermana, vuelvo a las nueve.
- In frigo c’è la pasta al forno: è per te! // En la nevera hay pasta al horno: ¡es para ti!
! Il tiramisù NO: è per la festa di domani. // El tiramisú NO: es para la fiesta de mañana.
- Puoi dare da mangiare al gatto alle sette? // ¿Puedes dar de comer al gato a las siete?
- Grazie, un bacio! Giulia // Gracias, ¡un beso! Giulia
+ torno // vuelvo
+ il frigo // la nevera
+ la festa // la fiesta
?¿Qué puedes cenar? // La pasta // El tiramisú // Las dos cosas // Nada, hay que esperar // «È per te» la pasta al forno; el tiramisù es para mañana.
?¿Qué tienes que hacer a las siete? // Dar de comer al gato // Ir a casa de la hermana // Preparar la fiesta // Recoger a Giulia // «Dare da mangiare al gatto».
@2
#tabla // La raccolta differenziata // El calendario de la basura // Es jueves por la noche. Tienes botellas de plástico y restos de comida.
= Calendario dei rifiuti – Zona 4 // Calendario de la basura: zona 4
| Giorno | Cosa si raccoglie // Día, qué se recoge
| lunedì e venerdì | organico // Lunes y viernes: orgánico
| martedì | carta e cartone // Martes: papel y cartón
| mercoledì | plastica e lattine // Miércoles: plástico y latas
| giovedì | indifferenziato // Jueves: resto, lo que no se recicla
! Mettere fuori i sacchetti dalle 20 alle 24 del giorno prima. // Saque las bolsas de las 20 a las 24 del día anterior.
. Il vetro va nella campana verde in piazza. // El vidrio va en el contenedor verde de la plaza.
+ i rifiuti // la basura, los residuos
+ l’indifferenziato // el resto, lo que no se recicla
+ il vetro // el vidrio
?¿Qué sacas esta noche? // Los restos de comida // Las botellas de plástico // Las dos cosas // Nada // Mañana es viernes: organico, y se saca la noche anterior.
?¿Cuándo sacarás el plástico? // El martes por la noche // El miércoles por la noche // El miércoles por la mañana // El jueves por la noche // Se recoge el miércoles, y la bolsa sale «il giorno prima».
#papel // L’avviso di giacenza // Aviso de un paquete // Al volver a casa encuentras este papel en el buzón. Es lunes por la tarde.
= Avviso di mancata consegna // Aviso de entrega fallida
- Gentile cliente, oggi alle 11:20 siamo passati, ma non c’era nessuno. // Estimado cliente: hoy a las 11:20 hemos pasado, pero no había nadie.
$ Mittente | Libreria Il Gatto Blu // Remitente: Librería Il Gatto Blu
$ Tipo | pacco // Tipo: paquete
! Il pacco si ritira da domani, dopo le 10:30, all’ufficio postale di via Verdi 12. // El paquete se recoge desde mañana, después de las 10:30, en la oficina de correos de via Verdi 12.
- Portare questo avviso e un documento d’identità. // Traiga este aviso y un documento de identidad.
. L’ufficio tiene il pacco per dieci giorni, poi lo rimanda al mittente. // La oficina guarda el paquete diez días y luego lo devuelve al remitente.
+ ritirare // recoger (no «retirar»)
+ il mittente // el remitente
+ la consegna // la entrega
?¿Cuándo puedes recoger el paquete? // Mañana a las once // Hoy antes de las ocho // Mañana a las nueve // Dentro de diez días // «Da domani, dopo le 10:30».
?¿Qué llevas? // El aviso y el documento // Solo el aviso // Solo el documento // El dinero del envío // «Portare questo avviso e un documento d’identità».
#papel // La ricetta del dottore // Las indicaciones del médico // Vienes del médico con tos y 37 grados. Vas a cenar.
= Terapia per la signora Ana Ruiz // Tratamiento para la señora Ana Ruiz
$ Sciroppo per la tosse | 3 volte al giorno // Jarabe para la tos: 3 veces al día
- Un cucchiaio dopo i pasti, per cinque giorni. // Una cucharada después de las comidas, durante cinco días.
$ Compresse per la febbre | solo sopra i 38,5 // Comprimidos para la fiebre: solo por encima de 38,5
- Almeno sei ore tra una compressa e l’altra. // Al menos seis horas entre un comprimido y otro.
! Lo sciroppo dà sonnolenza: non guidare. // El jarabe da sueño: no conducir.
. Se la tosse non passa, tornare dopo una settimana. // Si la tos no se pasa, volver al cabo de una semana.
+ lo sciroppo // el jarabe
+ i pasti // las comidas
+ guidare // conducir (no «guiar»)
?¿Qué tomas esta noche? // Jarabe después de cenar // Un comprimido antes de cenar // Jarabe y un comprimido // Jarabe antes de cenar // «Dopo i pasti». El comprimido, solo «sopra i 38,5».
?¿Qué no debes hacer? // Conducir // Trabajar // Beber agua // Salir a la calle // «Dà sonnolenza: non guidare».
#cartel // Le regole dell’ostello // Las normas del albergue // Llegas al albergue a las nueve de la noche. Mañana tu tren sale a las seis.
= Ostello La Chiocciola // Albergue La Chiocciola
$ Reception | 8:00 – 22:00 // Recepción, de 8 a 22
$ Colazione | 7:30 – 9:30 // Desayuno, de 7:30 a 9:30
- La cucina è a disposizione di tutti: lavate i piatti, per favore. // La cocina está a disposición de todos: fregad los platos, por favor.
! Silenzio dalle 23 alle 7. // Silencio de 23 a 7.
- Chi parte prima delle 8 paga la sera e lascia la chiave nella cassetta rossa. // Quien se va antes de las 8 paga por la noche y deja la llave en el buzón rojo.
. Gli asciugamani si noleggiano: 2 euro. // Las toallas se alquilan: 2 euros.
+ la colazione // el desayuno (falso amigo: no es «colación»)
+ l’asciugamano // la toalla
+ noleggiare // alquilar (objetos, coches)
?¿Cuándo pagas? // Esta noche // Mañana a las ocho // Al desayunar // Al llegar a casa, por internet // «Chi parte prima delle 8 paga la sera».
?¿Qué haces con la llave? // Dejarla en la cassetta rossa // Dársela a la recepcionista // Dejarla en la puerta // Llevártela // Cuando sales, la recepción está cerrada.
#formulario // La tessera della biblioteca // El carné de la biblioteca // Te llamas Ana Ruiz, naciste en Sevilla y vives en Roma. Rellenas el formulario.
= Richiesta della tessera // Solicitud del carné
_ Cognome | ① // Apellido
_ Nome | ② // Nombre
_ Luogo di nascita | ③ // Lugar de nacimiento
_ Residenza | ④ // Domicilio
_ Firma | ⑤ // Firma
- La tessera è gratuita e vale tre anni. // El carné es gratuito y vale tres años.
! Scrivere in stampatello. // Escriba en mayúsculas de imprenta.
. Si possono prendere in prestito cinque libri per trenta giorni. // Se pueden sacar en préstamo cinco libros durante treinta días.
+ il cognome // el apellido
+ lo stampatello // la letra de imprenta
+ il prestito // el préstamo
?¿Qué escribes en la primera casilla? // RUIZ // ANA // SEVILLA // ROMA // «Cognome» es el apellido; «nome», el nombre de pila.
?¿Qué escribes en la ③? // SEVILLA // ROMA // SPAGNOLA // ANA // «Luogo di nascita» es el lugar donde naciste.
#tabla // L’orario dell’autobus // El horario del autobús // Es domingo, son las 9:20 y quieres ir al hospital.
= Linea 64 – Fermata Piazza Mazzini // Línea 64, parada Piazza Mazzini
| Ore | Feriali | Festivi // Hora, laborables, festivos
| 8 | 05 · 25 · 45 | 15 // A las 8
| 9 | 05 · 25 · 45 | 15 · 55 // A las 9
| 10 | 10 · 40 | 35 // A las 10
! Il biglietto non si vende a bordo. // El billete no se vende a bordo.
- Comprare il biglietto dal tabaccaio e convalidarlo appena saliti. // Compre el billete en el estanco y valídelo nada más subir.
. Le corse festive non fermano in centro; fermano all’ospedale. // Los servicios de festivo no paran en el centro; paran en el hospital.
+ feriale // laborable (falso amigo: no es «de feria»)
+ festivo // domingo o festivo
+ convalidare // validar, picar el billete
?¿A qué hora sale el próximo autobús? // A las 9:55 // A las 9:25 // A las 9:45 // A las 10:10 // En domingo vale la columna «Festivi». «Feriali» son los días laborables.
?¿Qué haces antes de subir? // Comprar el billete en el estanco // Preparar monedas para el conductor // Validar el billete en la parada // Ir al centro // «Non si vende a bordo»; se valida después, «appena saliti».
#chat // Il gruppo del lavoro // El grupo del trabajo // Trabajas los sábados en una cafetería. Tu encargada escribe al grupo.
> Marta: Ragazzi, sabato arriva un gruppo di trenta persone alle 10. // Chicos, el sábado llega un grupo de treinta personas a las 10.
> Marta: Potete venire un’ora prima? Apriamo alle 8 invece che alle 9. // ¿Podéis venir una hora antes? Abrimos a las 8 en vez de a las 9.
> Paolo: Io non posso, accompagno mio figlio a scuola. Arrivo alle 9. // Yo no puedo, llevo a mi hijo al colegio. Llego a las 9.
> Marta: Va bene, Paolo. Chi può, metta un 👍. Chi non può, mi chiami. // Vale, Paolo. Quien pueda, que ponga un 👍. Quien no, que me llame.
> Marta: L’ora in più è pagata, naturalmente! // ¡La hora extra se paga, claro!
+ invece che // en vez de
+ in più // de más, extra
+ accompagnare // acompañar, llevar
?Puedes ir antes. ¿Qué haces? // Poner un 👍 // Llamar a Marta // Escribir a Paolo // No contestar // «Chi può, metta un 👍». Llaman los que no pueden.
?¿A qué hora empiezas el sábado? // A las 8 // A las 9 // A las 10 // A las 7 // «Apriamo alle 8 invece che alle 9».
#folleto // I biglietti del museo // Las entradas del museo // Es primer domingo de mes. Vais dos adultos y una niña de diez años, y queréis ver también la torre.
= Museo del Mare // Museo del Mar
$ Intero | 12 € // Entrada normal
$ Ridotto (18 – 25 anni) | 6 € // Reducida (de 18 a 25 años)
$ Sotto i 18 anni | gratis // Menores de 18, gratis
$ Torre, per persona | 3 € // Torre, por persona
! La prima domenica del mese il museo è gratuito per tutti. // El primer domingo de mes el museo es gratis para todos.
- La torre si paga sempre, anche per i bambini. // La torre se paga siempre, también para los niños.
. Ultimo ingresso un’ora prima della chiusura (18:00). // Última entrada, una hora antes del cierre (18:00).
+ ridotto // reducido
+ l’ingresso // la entrada
+ la chiusura // el cierre
?¿Cuánto pagáis en total? // 9 euros // 24 euros // 33 euros // Nada // El museo es gratis hoy; la torre, tres euros cada uno, también la niña.
?¿Hasta qué hora podéis entrar? // Hasta las 17:00 // Hasta las 18:00 // Hasta las 19:00 // Hasta las 12:00 // «Un’ora prima della chiusura (18:00)».
#aviso // L’ascensore è guasto // Obras en el ascensor // Vives en el sexto piso. El miércoles por la tarde te traen una lavadora.
= Avviso ai condomini // Aviso a los vecinos
- Mercoledì 14 e giovedì 15 l’ascensore è fermo per lavori. // El miércoles 14 y el jueves 15 el ascensor está parado por obras.
$ Mercoledì | 9:00 – 18:00 // Miércoles, de 9 a 18
$ Giovedì | 9:00 – 12:00 // Jueves, de 9 a 12
! Durante i lavori usare le scale. // Durante las obras, usen las escaleras.
- Chi ha bisogno di aiuto con la spesa può chiamare il portiere. // Quien necesite ayuda con la compra puede llamar al portero.
. Ci scusiamo per il disagio. L’amministratore // Disculpen las molestias. El administrador
+ i condomini // los vecinos de una comunidad
+ la spesa // la compra
+ il disagio // la molestia
?¿Qué haces con la lavadora? // Pedir que la traigan el jueves por la tarde // Dejarlo como está // Pedir que la traigan el jueves a las diez // Llamar al portero para que la suba // El jueves el ascensor vuelve a funcionar a las 12.
?¿En qué puede ayudar el portero? // A subir la compra // A arreglar el ascensor // A pagar las obras // A cambiar la fecha // «Aiuto con la spesa»: spesa es la compra, no el gasto.
@3
#anuncio // Cercasi cameriere // Una oferta de trabajo // Buscas trabajo. Estudias por las mañanas y nunca has sido camarera. Hablas inglés.
= Cercasi personale di sala // Se busca personal de sala
- La trattoria Il Pozzo cerca un cameriere o una cameriera per la sera. // La trattoria Il Pozzo busca un camarero o una camarera para las noches.
$ Orario | 18:30 – 23:30, cinque sere a settimana // Horario: de 18:30 a 23:30, cinco noches a la semana
$ Contratto | sei mesi, rinnovabile // Contrato: seis meses, renovable
- Non è richiesta esperienza: ti formiamo noi. // No se pide experiencia: te formamos nosotros.
- È indispensabile la conoscenza dell’inglese; gradita una terza lingua. // Es imprescindible saber inglés; se valora una tercera lengua.
! Presentarsi di persona con il curriculum, dalle 16 alle 18, escluso il lunedì. // Preséntese en persona con el currículum, de 16 a 18, excepto el lunes.
. Non si risponde alle telefonate. // No se atienden llamadas.
+ gradito // se valora, es bienvenido
+ rinnovabile // renovable
+ richiesto // exigido, que se pide
?¿Te conviene el puesto? // Sí, cumples todo lo necesario // No, piden experiencia // No, es por la mañana // No, falta una tercera lengua // La tercera lengua es «gradita», no «indispensabile».
?¿Cómo te presentas? // Ir el martes a las cinco // Llamar por teléfono // Mandar un correo // Ir el lunes a las cinco // «Di persona… dalle 16 alle 18, escluso il lunedì».
#web // La situazione dei treni // El estado de los trenes // Son las 8:10 y esperas el regional a Orte. Tienes que llegar antes de las diez.
= Info circolazione – aggiornato alle 8:05 // Información del tráfico: actualizado a las 8:05
| Linea | Stato | Note // Línea, estado, notas
| Roma – Orte | sospesa | guasto alla linea elettrica // Roma–Orte: suspendida, avería en la línea eléctrica
| Roma – Viterbo | ritardi fino a 20 minuti | maltempo // Roma–Viterbo: retrasos de hasta 20 minutos, mal tiempo
| Roma – Civitavecchia | regolare | – // Roma–Civitavecchia: normal
! Roma – Orte: bus sostitutivi dal piazzale est ogni 15 minuti. Durata: 70 minuti. // Roma–Orte: autobuses de sustitución desde la plaza este cada 15 minutos. Duración: 70 minutos.
- I biglietti del treno sono validi anche sui bus. // Los billetes de tren valen también en los autobuses.
. La ripresa del servizio è prevista non prima delle 11. // La vuelta al servicio se prevé no antes de las 11.
+ il guasto // la avería
+ sostitutivo // de sustitución
+ la ripresa // la reanudación
?¿Qué haces? // Coger el autobús en la plaza este // Esperar al tren de las once // Ir por Viterbo // Comprar otro billete // Cada 15 minutos y 70 de viaje: llegas antes de las diez.
?¿Tienes que pagar algo más? // No, vale el mismo billete // Sí, el autobús // Sí, la mitad // Solo si vas a Viterbo // «Validi anche sui bus».
#etiqueta // Due date diverse // Dos fechas distintas // Hoy es 12 de junio. En la nevera tienes estas dos cosas.
= Insalata di pollo // Ensalada de pollo
$ Da consumare entro | 11 giugno // Consumir antes del 11 de junio
. Conservare in frigorifero tra 0 e 4 °C. // Conservar en la nevera entre 0 y 4 °C.
= Biscotti al limone // Galletas de limón
$ Da consumarsi preferibilmente entro | 30 maggio // Consumir preferentemente antes del 30 de mayo
. Conservare in luogo fresco e asciutto. Una volta aperta la confezione, consumare entro una settimana. // Conservar en lugar fresco y seco. Una vez abierto el envase, consumir en una semana.
! Può contenere tracce di frutta a guscio. // Puede contener trazas de frutos secos.
+ entro // antes de, en el plazo de (no «dentro»)
+ asciutto // seco
+ la frutta a guscio // los frutos secos de cáscara
?¿Qué haces con cada cosa? // Tiro la ensalada; las galletas aún valen // Tiro las dos // Me como las dos // Tiro las galletas; la ensalada aún vale // «Entro» es un límite de seguridad; «preferibilmente entro» solo indica la calidad.
?Abres las galletas hoy. ¿Hasta cuándo? // Hasta el 19 de junio // Hasta el 30 de mayo // Hasta el 12 de julio // No hay límite // «Una volta aperta… entro una settimana».
#cupon // Un buono sconto // Un cupón de descuento // Sois tres, es sábado y la cuenta sube a 62 euros, con 14 de bebidas.
= Buono sconto 20% – Ristorante La Lanterna // Cupón del 20 %: restaurante La Lanterna
- Valido per gruppi di almeno tre persone. // Válido para grupos de al menos tres personas.
- Lo sconto si applica al cibo; bevande e coperto esclusi. // El descuento se aplica a la comida; bebidas y cubierto excluidos.
! Spesa minima 40 €, bevande escluse. // Gasto mínimo, 40 €, sin contar bebidas.
- Non valido la domenica e nei giorni festivi. // No válido los domingos ni los festivos.
. Non cumulabile con altre offerte. Da consegnare prima di ordinare. // No acumulable a otras ofertas. Debe entregarse antes de pedir.
+ il coperto // el cubierto que se cobra por persona
+ lo sconto // el descuento
+ cumulabile // acumulable
?¿Podéis usarlo hoy? // Sí, cumplís las condiciones // No, sois pocos // No, es sábado // No, no llegáis al mínimo // Tres personas, sábado y 48 euros sin bebidas.
?¿Cuándo hay que enseñarlo? // Antes de pedir // Al pagar // Al reservar // Al salir // «Da consegnare prima di ordinare».
#anuncio // Affittasi bilocale // Un piso en alquiler // Tienes un gato y buscas piso por unos 750 euros al mes en total.
= Affittasi bilocale luminoso // Se alquila piso luminoso de dos habitaciones
$ Canone | 680 € al mese // Alquiler: 680 € al mes
$ Spese condominiali | 60 € al mese // Gastos de comunidad: 60 € al mes
$ Superficie | 48 m², terzo piano senza ascensore // Superficie: 48 m², tercer piso sin ascensor
- Arredato, a dieci minuti dalla metro. Riscaldamento autonomo. // Amueblado, a diez minutos del metro. Calefacción individual.
- Animali ammessi previo accordo con il proprietario. // Se admiten animales previo acuerdo con el dueño.
! Si richiedono due mensilità di deposito cauzionale. // Se piden dos mensualidades de fianza.
. Utenze escluse. Solo referenziati. No agenzie. // Suministros aparte. Solo con referencias. Abstenerse agencias.
+ il bilocale // piso de dos habitaciones (salón y dormitorio)
+ il canone // el alquiler mensual
+ le utenze // los suministros: luz, gas, agua
?¿Qué haces por el gato? // Hablarlo antes con el dueño // Nada: se admiten sin más // Buscar otro piso // Ocultarlo // «Ammessi previo accordo con il proprietario».
?¿Qué no está incluido en los 740 euros? // La luz y el gas // Los muebles // La comunidad // El ascensor // «Utenze escluse». Canone y spese condominiali suman 740.
#cartel // Il regolamento della piscina // Las normas de la piscina // Vas con tu hijo de ocho años. Llevas bañador y chanclas, pero no gorro.
= Piscina comunale – Regolamento // Piscina municipal: reglamento
- È obbligatorio l’uso della cuffia, anche per chi ha i capelli corti. // Es obligatorio el gorro, también para quien tiene el pelo corto.
- Prima di entrare in acqua è necessario fare la doccia. // Antes de entrar en el agua hay que ducharse.
- I minori di dieci anni devono essere accompagnati in acqua da un adulto. // Los menores de diez años deben ir acompañados en el agua por un adulto.
! Vietato tuffarsi dal lato corto: acqua bassa. // Prohibido tirarse por el lado corto: poca profundidad.
- La corsia 1 è riservata ai corsi fino alle 18. // La calle 1 está reservada a los cursos hasta las 18.
. Cuffie in vendita alla cassa: 5 euro. // Gorros a la venta en la caja: 5 euros.
+ la cuffia // el gorro de baño (también los auriculares)
+ tuffarsi // tirarse al agua, zambullirse
+ la corsia // la calle de la piscina
?¿Qué tienes que hacer antes de bañarte? // Comprar un gorro // Comprar chanclas // Cortarte el pelo // Inscribirte en un curso // «È obbligatorio l’uso della cuffia»; se venden en la caja.
?¿Puede bañarse solo tu hijo? // No, debes entrar con él // Sí, mientras lo mires // Sí, en la calle 1 // No, está prohibido a niños // «Accompagnati in acqua da un adulto»: no basta con mirar.
#correo // Conferma della prenotazione // La confirmación del hotel // Hoy es 18 de agosto. Ya no puedes viajar.
= Oggetto: conferma della Sua prenotazione // Asunto: confirmación de su reserva
- Gentile signora Ruiz, // Estimada señora Ruiz:
- siamo lieti di confermare la Sua camera doppia dal 22 al 25 agosto, colazione inclusa. // nos complace confirmar su habitación doble del 22 al 25 de agosto, desayuno incluido.
$ Totale del soggiorno | 330 € // Total de la estancia
$ Tassa di soggiorno | 3 € a notte per persona, da pagare in loco // Tasa turística: 3 € por noche y persona, se paga allí
! Cancellazione gratuita fino a 72 ore prima dell’arrivo; in seguito sarà addebitata la prima notte. // Cancelación gratuita hasta 72 horas antes de la llegada; después se cobrará la primera noche.
- Per disdire, utilizzi il link nella Sua area personale: non basta rispondere a questa mail. // Para cancelar, use el enlace de su área personal: no basta con responder a este correo.
. Cordiali saluti, Hotel Belvedere // Un cordial saludo, Hotel Belvedere
+ disdire // cancelar, anular
+ il soggiorno // la estancia
+ addebitare // cargar, cobrar
?Cancelas hoy. ¿Cuánto pagas? // Nada // La primera noche // 330 euros // La tasa turística // El 18 faltan más de 72 horas para el 22.
?¿Cómo cancelas? // Con el enlace del área personal // Respondiendo a este mismo correo // Llamando al hotel // No presentándote // «Non basta rispondere a questa mail».
#aviso // Allerta meteo // Una alerta en el móvil // Vives en un bajo cerca del río. El coche está en el garaje subterráneo.
= Comune – Allerta arancione per temporali // Ayuntamiento: alerta naranja por tormentas
$ Validità | dalle 18 di oggi alle 9 di domani // Vigencia: de las 18 de hoy a las 9 de mañana
- Sono previste piogge intense e possibili allagamenti vicino al fiume. // Se prevén lluvias intensas y posibles inundaciones cerca del río.
- Chi abita al piano terra si trattenga ai piani superiori. // Quien viva en la planta baja, que permanezca en los pisos superiores.
! Non scendere in cantine e garage, nemmeno per salvare l’auto. // No bajar a sótanos ni garajes, ni siquiera para salvar el coche.
- Scuole e parchi resteranno chiusi domani. // Mañana permanecerán cerrados colegios y parques.
. In caso di emergenza chiamare il 112. // En caso de emergencia, llamar al 112.
+ l’allagamento // la inundación
+ il piano terra // la planta baja
+ la cantina // el sótano, el trastero (no el bar)
?Ya llueve mucho. ¿Qué haces con el coche? // Dejarlo donde está // Bajar a sacarlo // Aparcarlo junto al río // Pedir a un vecino que lo saque // «Nemmeno per salvare l’auto».
?¿Dónde pasas la noche? // En casa de un vecino de arriba // En tu piso, con la puerta cerrada // En el trastero // En el coche // «Si trattenga ai piani superiori».
@4
#tabla // Le tariffe del telefono // Tarifas de móvil // Gastas unos 8 GB al mes, casi no llamas y dentro de diez meses te vuelves a España.
= Scegli la tua offerta // Elige tu oferta
| Offerta | Giga | Prezzo | Vincolo // Oferta, gigas, precio, permanencia
| Lampo | 5 | 5,99 € | nessuno // Lampo: 5 GB, 5,99 €, sin permanencia
| Onda | 20 | 8,99 € | nessuno // Onda: 20 GB, 8,99 €, sin permanencia
| Oceano | 100 | 6,99 € | 24 mesi // Oceano: 100 GB, 6,99 €, 24 meses
- Superata la soglia dei giga, 2 € per ogni giga aggiuntivo. // Superado el límite de gigas, 2 € por cada giga adicional.
! In caso di recesso anticipato dalle offerte con vincolo è dovuta una penale di 60 €. // Si se rescinde antes de tiempo una oferta con permanencia, hay una penalización de 60 €.
. Costo di attivazione 10 €, azzerato per chi mantiene il proprio numero. // Alta, 10 €, gratis para quien conserve su número.
+ il vincolo // la permanencia, la obligación
+ il recesso // la rescisión (falso amigo de «receso»)
+ la soglia // el umbral, el límite
?¿Qué tarifa te sale mejor? // Onda // Lampo // Oceano // Lampo y Oceano cuestan igual // Lampo: 5,99 + 6 por tres gigas de más. Oceano: barata, pero con 60 euros de penale al irte.
?¿Cómo evitas pagar el alta? // Conservando tu número // Con permanencia // Gastando pocos gigas // Avisando antes // «Azzerato per chi mantiene il proprio numero».
#papel // Resi e cambi // La política de devoluciones // Compraste hace diez días, en rebajas, un jersey que te queda pequeño. Tienes el ticket.
= Condizioni di reso // Condiciones de devolución
- I capi possono essere restituiti entro 30 giorni dall’acquisto, purché non indossati e muniti di etichetta. // Las prendas pueden devolverse en los 30 días siguientes a la compra, siempre que no se hayan usado y lleven la etiqueta.
- Il rimborso avviene con lo stesso mezzo di pagamento, previa esibizione dello scontrino. // El reembolso se hace por el mismo medio de pago, previa presentación del ticket.
! Gli articoli in saldo non sono rimborsabili: si effettuano solo cambi di taglia o buoni di pari importo, entro 14 giorni. // Los artículos rebajados no se reembolsan: solo cambio de talla o vale por el mismo importe, en 14 días.
- Biancheria intima e costumi da bagno non si cambiano, salvo difetti di fabbricazione. // La ropa interior y los bañadores no se cambian, salvo defectos de fabricación.
. I diritti del consumatore in caso di prodotto difettoso restano invariati. // Los derechos del consumidor en caso de producto defectuoso no varían.
+ il capo // la prenda
+ purché // siempre que, con tal de que
+ in saldo // de rebajas
?¿Qué puedes conseguir? // Otra talla o un vale // El dinero en efectivo // El dinero en la tarjeta // Nada, ya es tarde // En saldo: «solo cambi di taglia o buoni», entro 14 giorni.
?¿Cuándo te cambiarían un bañador? // Si tiene un defecto // Si te queda pequeño // Si lleva la etiqueta // Si no está rebajado // «Salvo difetti di fabbricazione».
#aviso // Sospensione dell’acqua // Corte de agua // Vives en el 12. El técnico necesita entrar y el jueves trabajas todo el día.
= Interruzione del servizio idrico // Interrupción del suministro de agua
- Si avvisano i residenti che giovedì 9, dalle 9 alle 16, verrà sospesa l’erogazione dell’acqua per la sostituzione dei contatori. // Se avisa a los residentes de que el jueves 9, de 9 a 16, se cortará el agua para cambiar los contadores.
- L’intervento richiede l’accesso agli appartamenti dall’1 al 12. // La intervención requiere entrar en los pisos del 1 al 12.
! Chi fosse assente è pregato di delegare una persona di fiducia o di concordare un’altra data entro martedì 7. // Quien fuera a estar ausente, que delegue en alguien de confianza o acuerde otra fecha antes del martes 7.
- Alla riapertura l’acqua potrebbe risultare torbida: lasciarla scorrere qualche minuto prima di berla. // Al volver, el agua podría salir turbia: déjela correr unos minutos antes de beberla.
. Si declina ogni responsabilità per i danni causati da rubinetti lasciati aperti. // No nos hacemos responsables de los daños por grifos abiertos.
+ il contatore // el contador
+ torbido // turbio
+ concordare // acordar, pactar
?¿Qué haces? // Dar la llave a alguien de confianza // Nada: tu piso no está afectado // Dejar el grifo abierto // Pedir otra fecha el miércoles 8 // «Delegare una persona di fiducia» o cambiar la fecha «entro martedì 7».
?El agua vuelve y sale marrón. ¿Qué haces? // Dejarla correr un rato // Llamar a los bomberos // Hervirla para beber // Cerrar la llave general // «Lasciarla scorrere qualche minuto».
#web // Bando per una borsa di studio // Convocatoria de una beca // Eres estudiante extranjera de segundo curso, con una media de 27 sobre 30. Ya cobras una ayuda de transporte de la región.
= Borse di studio per studenti internazionali // Becas para estudiantes internacionales
$ Importo | 2.400 €, in due rate // Importe: 2.400 €, en dos plazos
$ Scadenza | 31 ottobre, ore 12:00 // Plazo: 31 de octubre, a las 12:00
- Possono presentare domanda gli iscritti almeno al secondo anno, con una media non inferiore a 26/30. // Pueden solicitarla los matriculados al menos en segundo, con una media no inferior a 26/30.
- La borsa è incompatibile con altri contributi pubblici, fatta eccezione per quelli destinati ai trasporti. // La beca es incompatible con otras ayudas públicas, excepto las destinadas al transporte.
! Le domande incomplete saranno escluse senza possibilità di integrazione. // Las solicitudes incompletas quedarán excluidas sin posibilidad de completarlas.
- Alla domanda va allegata una lettera motivazionale di massimo 500 parole. // A la solicitud debe adjuntarse una carta de motivación de 500 palabras como máximo.
. La seconda rata è subordinata al superamento di almeno tre esami. // El segundo plazo está supeditado a aprobar al menos tres exámenes.
+ la rata // el plazo (de un pago)
+ allegare // adjuntar
+ il bando // la convocatoria
?¿Puedes pedirla? // Sí, cumples todo // No, por la ayuda de transporte // No, por la nota media // No, falta un curso // «Fatta eccezione per quelli destinati ai trasporti».
?La envías sin la carta. ¿Qué pasa? // Quedas excluida // Te la piden después // Cobras la mitad // Pierdes solo el segundo plazo // «Escluse senza possibilità di integrazione».
#correo // Riunione spostata // Cambio de reunión // Tenías una reunión el martes a las 10. El miércoles por la tarde tienes médico.
= Oggetto: riunione del 12, cambio di programma // Asunto: reunión del 12, cambio de programa
- Cari colleghi, // Queridos compañeros:
- a causa di un imprevisto sono costretta a rinviare la riunione di martedì. // por un imprevisto, me veo obligada a aplazar la reunión del martes.
- Propongo mercoledì 13 alle 15 oppure giovedì 14 alle 9:30; fatemi sapere entro stasera quale preferite. // Propongo el miércoles 13 a las 15 o el jueves 14 a las 9:30; decidme antes de esta noche cuál preferís.
! In mancanza di risposta, considererò valide entrambe le date. // Si no hay respuesta, consideraré válidas las dos fechas.
- L’ordine del giorno resta invariato, ma vi chiederei di leggere prima la relazione allegata. // El orden del día no cambia, pero os pediría que leyerais antes el informe adjunto.
. Chi fosse in trasferta potrà collegarsi a distanza. Elena // Quien esté de viaje de trabajo podrá conectarse a distancia. Elena
+ rinviare // aplazar
+ la relazione // el informe (falso amigo)
+ in trasferta // de viaje de trabajo
?¿Qué haces hoy? // Contestar que prefieres el jueves // No contestar: da igual // Ir el martes a las diez // Cambiar la cita del médico // Si no contestas, el miércoles también vale: «considererò valide entrambe le date».
?¿Qué hay que preparar? // Leer el informe // Escribir el orden del día // Una presentación // Un viaje // «Leggere prima la relazione allegata»: relazione es un informe.
#tabla // La lavatrice non va // El manual de la lavadora // La lavadora se ha parado con agua dentro y la pantalla marca E2. El grifo está abierto.
= Guida alla risoluzione dei problemi // Guía de solución de problemas
| Codice | Causa probabile | Rimedio // Código, causa probable, remedio
| E1 | manca l’acqua | aprire il rubinetto // E1: falta agua; abrir el grifo
| E2 | non scarica | pulire il filtro // E2: no desagua; limpiar el filtro
| E3 | carico sbilanciato | ridistribuire i panni // E3: carga desequilibrada; repartir la ropa
| E4 | sportello aperto | chiudere fino allo scatto // E4: puerta abierta; cerrar hasta oír el clic
! Prima di qualsiasi intervento staccare la spina. // Antes de cualquier intervención, desenchufar.
- Mettere una bacinella sotto il filtro: può fuoriuscire acqua. Non aprire se l’acqua supera i 40 °C. // Ponga un barreño bajo el filtro: puede salir agua. No abra si el agua supera los 40 °C.
. Se il codice ricompare, contattare l’assistenza senza smontare la pompa. // Si el código reaparece, contacte con la asistencia sin desmontar la bomba.
+ la spina // el enchufe (también la espina)
+ scaricare // desaguar; descargar
+ i panni // la ropa de lavar
?¿Qué haces lo primero? // Desenchufarla // Limpiar el filtro // Abrir el grifo // Llamar a la asistencia // «Prima di qualsiasi intervento staccare la spina».
?Limpias el filtro y vuelve a salir E2. ¿Qué haces? // Llamar a la asistencia // Desmontar la bomba // Sacar ropa // Lavar a 40 grados // «Se il codice ricompare, contattare l’assistenza».
#papel // Il foglietto illustrativo // El prospecto // Te duele la cabeza. Tomas pastillas para la tensión y has bebido vino en la comida.
= Cefalex compresse – Foglio illustrativo // Cefalex comprimidos: prospecto
- Indicazioni: trattamento sintomatico di mal di testa e dolori muscolari. // Indicaciones: tratamiento de los síntomas de dolor de cabeza y musculares.
- Posologia: una compressa ogni otto ore, a stomaco pieno; non superare le tre al giorno. // Dosis: un comprimido cada ocho horas, con el estómago lleno; no superar los tres al día.
! Chi assume farmaci per la pressione consulti il medico prima dell’uso. // Quien tome medicamentos para la tensión, que consulte al médico antes de usarlo.
- Evitare l’assunzione di alcol durante il trattamento. // Evite tomar alcohol durante el tratamiento.
- Effetti indesiderati: raramente nausea; in caso di eruzioni cutanee sospendere immediatamente. // Efectos adversos: rara vez náuseas; en caso de erupciones cutáneas, suspender de inmediato.
. Tenere fuori dalla portata dei bambini. // Mantener fuera del alcance de los niños.
+ assumere // tomar (un medicamento); contratar
+ a stomaco pieno // con el estómago lleno
+ la pressione // la tensión
?¿Qué haces? // Preguntar antes al médico // Tomar una ahora mismo // Tomar media // Tomar tres y dormir // Tomas pastillas para la tensión, y además has bebido.
?Otra persona la toma y le salen manchas en la piel. ¿Qué hace? // Dejarla enseguida // Tomarla con comida // Esperar ocho horas // Tomar menos // «Eruzioni cutanee: sospendere immediatamente».
#chat // Un messaggio dalla banca? // ¿Un mensaje del banco? // Recibes este mensaje de un número desconocido. Tienes cuenta en ese banco.
> Banca Aurora: Gentile cliente, abbiamo rilevato un accesso anomalo al Suo conto. // Estimado cliente: hemos detectado un acceso anómalo a su cuenta.
> Banca Aurora: Il conto sarà bloccato entro 2 ore. Per evitarlo confermi i Suoi dati sul link qui sotto. // La cuenta se bloqueará en 2 horas. Para evitarlo, confirme sus datos en el enlace de abajo.
> Banca Aurora: aurora-sicura-verifica [link] // aurora-sicura-verifica [enlace]
> Banca Aurora: Le chiameremo noi per avere il codice ricevuto via SMS. // Le llamaremos nosotros para que nos dé el código recibido por SMS.
. Avviso nell’app della banca: «Non chiediamo mai codici o password al telefono, né via messaggio. Nel dubbio, chiami il numero sul retro della carta». // Aviso en la app del banco: «Nunca pedimos códigos ni contraseñas por teléfono ni por mensaje. En caso de duda, llame al número del reverso de la tarjeta».
+ rilevare // detectar
+ nel dubbio // en caso de duda
+ il retro // el reverso
?¿Qué haces? // Llamar al número de la tarjeta // Abrir el enlace enseguida // Contestar al mensaje // Esperar su llamada con el código // Prisa, enlace y código: es una estafa. El banco «non chiede mai codici».
?¿Qué detalle lo delata más? // Que pidan el código // Que te traten de usted // Que tengas cuenta ahí // Que hablen de un acceso // «Non chiediamo mai codici o password». Además, «le chiameremo» está mal: sería «la chiameremo».
@5
#papel // Verbale di accertamento // Una multa de tráfico // Recibes la multa el 3 de marzo. Entraste con el coche en el centro; conducía tu hermano.
= Verbale di accertamento n. 2217 // Acta de infracción n.º 2217
- Il veicolo accedeva alla zona a traffico limitato in assenza di autorizzazione, come rilevato dal varco elettronico. // El vehículo accedió a la zona de tráfico limitado sin autorización, como registró el control electrónico.
$ Sanzione | 83,00 € // Sanción
$ Se pagata entro 5 giorni dalla notifica | 58,10 € // Si se paga en los 5 días siguientes a la notificación
$ Spese di notifica, in ogni caso | 16,00 € // Gastos de notificación, en todo caso
! Il pagamento preclude la possibilità di presentare ricorso. // El pago impide presentar recurso.
- Avverso il presente verbale è ammesso ricorso al prefetto entro 60 giorni. // Contra la presente acta cabe recurso ante el prefecto en 60 días.
. La sanzione non comporta la decurtazione di punti; non occorre pertanto comunicare i dati del conducente. // La sanción no conlleva retirada de puntos; por tanto, no hace falta comunicar los datos del conductor.
+ il varco // el paso controlado, la entrada
+ il ricorso // el recurso
+ la decurtazione // la deducción, la retirada
?¿Cuánto pagas si lo haces el 6 de marzo? // 74,10 euros // 58,10 euros // 83 euros // 99 euros // Tarifa reducida, 58,10, más 16 de notifica «in ogni caso».
?¿Tienes que decir que conducía tu hermano? // No hace falta // Sí, en cinco días // Sí, en sesenta días // Solo si pagas // «Non occorre pertanto comunicare i dati del conducente».
#papel // Le clausole dell’affitto // Cláusulas de un contrato de alquiler // Quieres dejar el piso el 31 de julio porque te trasladan de ciudad. Hoy es 20 de enero. Has agujereado la pared del salón.
= Contratto di locazione (estratto) // Contrato de alquiler (extracto)
- Art. 4. Il conduttore può recedere in qualsiasi momento, qualora ricorrano gravi motivi, dandone comunicazione al locatore mediante raccomandata con preavviso di sei mesi. // Art. 4. El inquilino puede rescindir en cualquier momento, si concurren motivos graves, comunicándolo al arrendador por carta certificada con seis meses de antelación.
- Art. 7. L’immobile va riconsegnato nello stato in cui è stato ricevuto, salvo il deperimento d’uso. // Art. 7. El inmueble debe devolverse en el estado en que se recibió, salvo el desgaste por el uso.
- Art. 8. Le piccole riparazioni sono a carico del conduttore; quelle straordinarie spettano al locatore. // Art. 8. Las pequeñas reparaciones corren a cargo del inquilino; las extraordinarias corresponden al arrendador.
! Art. 11. È fatto divieto di sublocare, anche parzialmente, pena la risoluzione del contratto. // Art. 11. Se prohíbe subarrendar, incluso en parte, bajo pena de resolución del contrato.
. Il deposito cauzionale non può essere imputato in conto canoni. // La fianza no puede usarse para pagar mensualidades.
+ il conduttore // el inquilino (en un contrato)
+ il locatore // el arrendador, el dueño
+ il preavviso // el aviso previo
?¿Qué haces para irte en plazo? // Mandar ya una carta certificada // Mandar un mensaje al dueño // Avisar en abril // Dejar de pagar los últimos meses // «Mediante raccomandata con preavviso di sei mesi»: hasta el 31 de enero.
?¿Quién arregla el agujero de la pared? // Tú // El dueño // A medias // Nadie: es desgaste // No es «deperimento d’uso»: lo hiciste tú.
#web // Disdire un abbonamento // Darse de baja de una suscripción // Empezaste la prueba gratis el 1 de junio. Hoy es 28 de junio y no quieres seguir.
= Condizioni generali del servizio (estratto) // Condiciones generales del servicio (extracto)
- Il periodo di prova ha durata di 30 giorni dall’attivazione e, in assenza di disdetta pervenuta almeno 24 ore prima della scadenza, si converte automaticamente in abbonamento a pagamento. // La prueba dura 30 días desde el alta y, si no se recibe la baja al menos 24 horas antes de que venza, se convierte automáticamente en suscripción de pago.
- La disdetta in corso di mese non dà diritto al rimborso della quota residua. // La baja a mitad de mes no da derecho al reembolso de la parte restante.
! La mera disinstallazione dell’applicazione non costituisce disdetta. // La simple desinstalación de la aplicación no equivale a la baja.
- L’utente che abbia esercitato la disdetta continua a fruire dei contenuti fino al termine del periodo in corso. // El usuario que se haya dado de baja sigue disfrutando de los contenidos hasta el final del periodo en curso.
. Eventuali modifiche tariffarie saranno comunicate con 30 giorni di anticipo. // Los posibles cambios de tarifa se comunicarán con 30 días de antelación.
+ la disdetta // la baja, la cancelación
+ pervenire // llegar, recibirse
+ fruire di // disfrutar de, usar
?¿Qué haces hoy? // Tramitar la baja // Borrar la aplicación // Esperar al 30 de junio // Pedir el reembolso // La prueba acaba el 30 y la baja debe llegar 24 horas antes. Borrar la app no sirve.
?Si te das de baja hoy, ¿qué pasa? // Lo ves hasta que acabe la prueba // Se corta al momento y pierdes la cuenta // Pagas medio mes // Se alarga un mes // «Fino al termine del periodo in corso».
#papel // L’assicurazione di viaggio // El seguro de viaje // Te rompiste la pierna esquiando fuera de pista y además el vuelo se retrasó ocho horas.
= Polizza viaggio – Sintesi delle garanzie // Póliza de viaje: resumen de coberturas
$ Spese mediche | fino a 50.000 €, franchigia 100 € // Gastos médicos: hasta 50.000 €, franquicia de 100 €
$ Ritardo aereo oltre 6 ore | spese documentate, massimo 150 € // Retraso aéreo de más de 6 horas: gastos justificados, máximo 150 €
! Sono esclusi i sinistri: // Quedan excluidos los siniestros:
- cagionati da dolo o colpa grave dell’assicurato; // causados por dolo o culpa grave del asegurado;
- derivanti dalla pratica di sport pericolosi, ivi compreso lo sci fuori pista; // derivados de deportes peligrosos, incluido el esquí fuera de pista;
- riconducibili a patologie preesistenti e non dichiarate. // debidos a enfermedades previas no declaradas.
. La denuncia va inoltrata entro 10 giorni, corredata degli originali delle ricevute e, in caso di ritardo, dell’attestazione del vettore. // El parte debe enviarse en 10 días, acompañado de los recibos originales y, en caso de retraso, del certificado de la compañía.
+ il sinistro // el siniestro
+ ivi compreso // incluido, también
+ il vettore // la compañía de transporte
?¿Qué te pagarán? // Solo los gastos del retraso // La pierna y el retraso // Solo la pierna // Nada // «Ivi compreso lo sci fuori pista» está excluido; ocho horas de retraso sí se cubren.
?¿Qué necesitas para reclamarlo? // Recibos originales y certificado de la compañía // Fotocopias de los recibos y el pasaporte // El informe del hospital // Solo la tarjeta de embarque // «Corredata degli originali… e dell’attestazione del vettore».
#folleto // Un concorso di fotografia // Bases de un concurso // Tienes una foto que ya subiste a tus redes y otra inédita, retocada para quitar un cable. Las dos son de este año.
= «Luce di confine» – Regolamento // «Luz de frontera»: bases
- Ciascun autore può candidare una sola opera, inedita, realizzata nei dodici mesi antecedenti la scadenza. // Cada autor puede presentar una sola obra, inédita, hecha en los doce meses anteriores al cierre.
- Si considera edita anche l’immagine diffusa sui social network. // Se considera publicada también la imagen difundida en redes sociales.
- Sono consentiti gli interventi su luce e colore; non la rimozione o l’aggiunta di elementi. // Se permiten retoques de luz y color; no quitar ni añadir elementos.
! L’autore conserva i diritti e concede all’ente l’uso gratuito, non esclusivo, per la sola promozione del premio. // El autor conserva los derechos y cede a la entidad el uso gratuito, no exclusivo, solo para promocionar el premio.
. In presenza di persone riconoscibili va allegata la liberatoria firmata. // Si aparecen personas reconocibles, debe adjuntarse la autorización firmada.
+ inedito // inédito
+ la liberatoria // la autorización firmada, la cesión
+ antecedente // anterior
?¿Cuál puedes presentar? // La inédita, pero con el cable // La de las redes // Las dos // La inédita, ya sin el cable // La primera cuenta como «edita»; quitar el cable es «rimozione di elementi».
?¿Qué puede hacer el concurso con tu foto? // Usarla para promocionar el premio // Venderla // Usarla en cualquier anuncio // Impedir que la publiques // «Non esclusivo, per la sola promozione del premio».
#correo // L’esito del colloquio // El resultado de una entrevista // Hiciste una entrevista la semana pasada y recibes este correo.
= Oggetto: Sua candidatura // Asunto: su candidatura
- Gentile dottoressa Ruiz, // Estimada señora Ruiz (dottoressa: con título universitario):
- La ringraziamo per il tempo dedicatoci e per l’interesse dimostrato nei confronti della nostra azienda. // le agradecemos el tiempo que nos dedicó y el interés mostrado por nuestra empresa.
- Pur avendo apprezzato il Suo profilo, abbiamo ritenuto di proseguire l’iter con candidati dall’esperienza più aderente al ruolo. // Aunque hemos valorado su perfil, hemos decidido seguir el proceso con candidatos de experiencia más ajustada al puesto.
- Con il Suo consenso, saremmo lieti di conservare il curriculum in vista di future opportunità. // Con su consentimiento, nos gustaría conservar el currículum para futuras oportunidades.
! In assenza di riscontro entro 15 giorni provvederemo a cancellare i Suoi dati. // Si no recibimos respuesta en 15 días, eliminaremos sus datos.
. Distinti saluti, Ufficio Risorse Umane // Atentamente, Departamento de Recursos Humanos
+ il riscontro // la respuesta (en cartas formales)
+ l’iter // el proceso, los trámites
+ ritenere // considerar, estimar
?¿Qué te están diciendo? // Que no sigues en el proceso // Que tienes el puesto // Que falta otra entrevista // Que aún no han decidido // «Proseguire l’iter con candidati…»: con otros.
?Quieres que cuenten contigo más adelante. ¿Qué haces? // Contestar que sí en 15 días // No hacer nada // Mandar otro currículum // Volver a hacer la entrevista // Sin «riscontro» borran tus datos.
#aviso // Richiamo di un prodotto // Retirada de un producto // Compraste ayer dos tarros de pesto: uno del lote L204, ya abierto, y otro del L207. No tienes el ticket.
= Richiamo volontario – Pesto di basilico 180 g // Retirada voluntaria: pesto de albahaca, 180 g
- In via precauzionale si dispone il ritiro del lotto L204 per la possibile presenza di frammenti di vetro. // Por precaución se ordena la retirada del lote L204 por la posible presencia de fragmentos de vidrio.
- Gli altri lotti non sono interessati dal provvedimento. // Los demás lotes no están afectados por la medida.
! Si raccomanda di non consumare il prodotto e di restituirlo al punto vendita, ancorché aperto. // Se recomienda no consumir el producto y devolverlo a la tienda, aunque esté abierto.
- Il rimborso sarà corrisposto anche in mancanza dello scontrino. // El reembolso se pagará también sin el ticket.
. Chi avesse già consumato il prodotto e accusasse disturbi si rivolga al proprio medico. // Quien ya lo hubiera consumido y notara molestias, que acuda a su médico.
+ il lotto // el lote
+ ancorché // aunque, aun cuando
+ corrispondere // pagar, abonar
?¿Qué haces con los tarros? // Devuelvo el L204 y me quedo el L207 // Devuelvo los dos // Tiro el L204 porque está abierto // Me quedo los dos // Solo afecta al L204, y se devuelve «ancorché aperto».
?¿Te devuelven el dinero? // Sí, aunque no tengas ticket // No, sin ticket no // No, porque está abierto // Solo un vale // «Anche in mancanza dello scontrino».
#papel // Ferie e permessi // Las vacaciones según el reglamento // Llevas ocho meses en la empresa. Te quedan 6 días del año pasado y quieres dos semanas en agosto. Estamos en abril.
= Regolamento aziendale – Capo V, Ferie // Reglamento de la empresa: capítulo V, vacaciones
- Al dipendente spettano 26 giorni lavorativi annui, che maturano in proporzione ai mesi di servizio. // Al empleado le corresponden 26 días laborables al año, que se acumulan en proporción a los meses trabajados.
- Le richieste superiori a cinque giorni consecutivi vanno inoltrate con almeno 60 giorni di anticipo. // Las peticiones de más de cinco días seguidos deben enviarse con al menos 60 días de antelación.
! Le ferie residue dell’anno precedente, se non godute entro il 30 giugno, sono fissate d’ufficio dall’azienda. // Las vacaciones pendientes del año anterior, si no se disfrutan antes del 30 de junio, las fija la empresa de oficio.
- Il diniego va motivato per iscritto e può fondarsi unicamente su comprovate esigenze di servizio. // La denegación debe motivarse por escrito y solo puede basarse en necesidades del servicio demostradas.
. Non è ammessa la monetizzazione delle ferie, salvo in caso di cessazione del rapporto. // No se permite cobrar las vacaciones en dinero, salvo al terminar la relación laboral.
+ le ferie // las vacaciones del trabajo
+ maturare // acumularse, generarse (un derecho)
+ il diniego // la denegación
?¿Qué haces con los seis días? // Cogerlos antes de julio // Guardarlos para agosto // Pedir que te los paguen // Darlos por perdidos // Si no, «sono fissate d’ufficio dall’azienda»: decide la empresa.
?Te niegan agosto de palabra, sin explicación. ¿Es correcto? // No, debe ser por escrito y motivado // Sí, decide la empresa sin explicar // Sí, pides demasiados días // No, nunca se pueden negar // «Il diniego va motivato per iscritto».
@6
#formulario // Assemblea e delega // La junta de vecinos // Eres propietaria del piso 8. No podrás ir a la junta y estás en contra de las obras de la fachada.
= Convocazione dell’assemblea condominiale // Convocatoria de la junta de vecinos
- L’assemblea è indetta in prima convocazione il 4 maggio alle ore 6:00 e, occorrendo, in seconda convocazione il 5 maggio alle ore 20:30. // La junta se convoca en primera convocatoria el 4 de mayo a las 6:00 y, si fuera preciso, en segunda el 5 de mayo a las 20:30.
- All’ordine del giorno: 1) rifacimento della facciata; 2) varie ed eventuali. // Orden del día: 1) rehabilitación de la fachada; 2) ruegos y preguntas.
_ Delegante | ① // Quien delega
_ Delegato (non può essere l’amministratore) | ② // Delegado (no puede ser el administrador)
_ Istruzioni di voto sul punto 1 | □ favorevole □ contrario □ si rimette al delegato // Instrucciones de voto sobre el punto 1: a favor, en contra, a criterio del delegado
! In difetto di istruzioni, il delegato vota secondo il proprio discernimento. // A falta de instrucciones, el delegado vota según su criterio.
. Le delibere regolarmente assunte vincolano anche gli assenti e i dissenzienti. // Los acuerdos adoptados válidamente obligan también a los ausentes y a quienes votaron en contra.
+ indire // convocar
+ rimettersi a // atenerse a, dejar en manos de
+ il dissenziente // quien vota en contra
?¿Cómo te aseguras de votar en contra? // Delegar en un vecino y marcar «contrario» // Delegar en el administrador // Firmar sin marcar nada // No mandar nada: cuenta como «no» // El administrador no puede ser delegado, y sin instrucciones el voto lo decide el otro.
?¿Cuándo se celebrará, casi con seguridad? // El 5 de mayo por la noche // El 4 de mayo de madrugada // Las dos veces // Cuando vayan todos // La primera convocatoria a las 6 es una costumbre formal: se fija para que nadie vaya.
#formulario // Il consenso ai dati // Un consentimiento de datos // Te apuntas a un gimnasio. No quieres publicidad ni que otras empresas tengan tus datos.
= Informativa sul trattamento dei dati personali // Información sobre el tratamiento de datos personales
- I dati conferiti saranno trattati esclusivamente ai fini della gestione del rapporto associativo. // Los datos facilitados se tratarán exclusivamente para gestionar la relación de socio.
- Fatti salvi gli obblighi di legge, essi non saranno comunicati a terzi in difetto di espresso consenso. // Sin perjuicio de las obligaciones legales, no se comunicarán a terceros si no hay consentimiento expreso.
_ ① Dichiaro di aver preso visione dell’informativa (obbligatorio) | □ // ① Declaro haber leído la información (obligatorio)
_ ② Mi oppongo all’invio di comunicazioni promozionali | □ // ② Me opongo al envío de comunicaciones promocionales
_ ③ Acconsento alla cessione dei dati alle società partner | □ // ③ Consiento la cesión de datos a las empresas asociadas
! Il mancato conferimento del punto ① preclude l’iscrizione. // No marcar el punto ① impide la inscripción.
. La mancata selezione del punto ② equivale ad assenso. // No marcar el punto ② equivale a aceptar.
+ prendere visione // leer, examinar
+ fatto salvo // sin perjuicio de, salvo
+ l’assenso // el asentimiento, la aceptación
?¿Qué casillas marcas? // ① y ② // Solo ① // ① y ③ // Las tres // La ② está en negativo: hay que marcarla para NO recibir publicidad.
?¿Cuándo pueden dar tus datos sin tu permiso? // Cuando lo exige la ley // Cuando hay una oferta // Cuando te das de baja // Nunca // «Fatti salvi gli obblighi di legge».
#papel // Un sollecito di pagamento // Un requerimiento de pago // Recibes esta carta el 5 de septiembre. Ya pagaste los 180 euros el 1 de septiembre y guardas el justificante.
= Secondo sollecito – Tassa sui rifiuti // Segundo requerimiento: tasa de basuras
- Dalle verifiche effettuate alla data del 29 agosto non risulta pervenuto il versamento di 180,00 €, scaduto il 30 giugno. // Según las comprobaciones hechas a 29 de agosto, no consta recibido el ingreso de 180,00 €, vencido el 30 de junio.
- La invitiamo a provvedere entro 15 giorni dal ricevimento della presente, decorsi i quali si procederà alla riscossione coattiva, con aggravio di spese e interessi. // Le invitamos a hacerlo en los 15 días siguientes a la recepción de la presente, transcurridos los cuales se procederá al cobro forzoso, con recargo de gastos e intereses.
! Qualora avesse nel frattempo provveduto, voglia considerare nulla la presente, avendo cura di trasmetterci copia della quietanza. // Si entretanto hubiera pagado, considere nula la presente, cuidando de enviarnos copia del justificante.
- È ammessa istanza di rateizzazione, da presentarsi prima della scadenza suindicata. // Se admite solicitud de fraccionamiento, que debe presentarse antes del vencimiento indicado.
. Il presente atto interrompe i termini di prescrizione. // El presente acto interrumpe los plazos de prescripción.
+ la quietanza // el justificante de pago, el recibí
+ la riscossione coattiva // el cobro forzoso
+ decorso // transcurrido
?¿Qué haces? // Mandar copia del justificante // Pagar otra vez y reclamar // Tirar la carta: es nula // Pedir pagar a plazos // «Voglia considerare nulla la presente», pero «avendo cura di trasmetterci copia della quietanza».
?¿Por qué te la han mandado si habías pagado? // Comprobaron los pagos antes de que pagaras // Pagaste menos de lo que debías, con intereses // El justificante no vale // Ha prescrito la tasa // Las verifiche son «alla data del 29 agosto»; pagaste el 1 de septiembre.
#correo // Un comunicato aziendale // Un comunicado de empresa // Trabajas en la sede de Prato. Llega este mensaje a toda la plantilla.
= Insieme verso nuovi orizzonti // Juntos hacia nuevos horizontes
- Care colleghe e cari colleghi, il mercato ci chiede di essere più agili. // Queridas compañeras y queridos compañeros: el mercado nos pide que seamos más ágiles.
- Abbiamo pertanto avviato un percorso di ottimizzazione della nostra presenza sul territorio, che vedrà la sede di Prato confluire, entro l’anno, nel polo di Bologna. // Por ello hemos iniciado un proceso de optimización de nuestra presencia en el territorio, por el que la sede de Prato confluirá, antes de fin de año, en el centro de Bolonia.
- A ciascuno sarà offerta l’opportunità di intraprendere una nuova sfida, all’interno o all’esterno del gruppo. // A cada uno se le ofrecerá la oportunidad de emprender un nuevo reto, dentro o fuera del grupo.
! Le persone restano al centro del nostro progetto. // Las personas siguen estando en el centro de nuestro proyecto.
. Un incontro con le rappresentanze sindacali è calendarizzato per il giorno 18. // Hay programada una reunión con los representantes sindicales para el día 18.
+ confluire // confluir, integrarse
+ la sfida // el reto
+ il polo // el centro, la sede principal
?¿Qué va a pasar con tu sede? // Va a cerrar // Va a crecer // Va a contratar gente // Nada, es publicidad // «Confluire nel polo di Bologna» es cerrar Prato, dicho con suavidad.
?¿Qué significa «una sfida all’esterno del gruppo»? // Que habrá despidos // Que habrá viajes de trabajo // Que harán un concurso // Que abrirán otra empresa // Fuera del grupo = sin trabajo en la empresa. El detalle útil es la reunión sindical del 18.
#correo // Una lettera di referenze // Una carta de referencias // Buscas un contable que trabaje solo y con prisas. Un candidato te trae esta carta de su antiguo jefe.
= A chi di competenza // A quien corresponda
- Il dottor Fabbri ha collaborato con il nostro studio per undici mesi. // El señor Fabbri colaboró con nuestro despacho durante once meses.
- Persona di indiscussa cortesia, si è sempre distinto per l’impegno profuso nell’affrontare i compiti assegnatigli. // Persona de indiscutible cortesía, siempre se distinguió por el empeño puesto en afrontar las tareas asignadas.
- Ha saputo giovarsi dell’assidua guida dei colleghi, con i quali ha intrattenuto rapporti cordialissimi, specie durante le pause. // Supo beneficiarse de la guía constante de sus compañeros, con quienes mantuvo relaciones cordialísimas, sobre todo en los descansos.
- Non abbiamo motivo di dubitare che, in un contesto dai ritmi più distesi, possa esprimere appieno le proprie doti. // No tenemos motivos para dudar de que, en un entorno de ritmo más relajado, pueda expresar plenamente sus dotes.
. Resto a disposizione, preferibilmente per telefono. // Quedo a su disposición, preferiblemente por teléfono.
+ profuso // puesto, derrochado (un esfuerzo)
+ giovarsi di // beneficiarse de, valerse de
+ disteso // relajado, tranquilo
?¿Qué dice en realidad la carta? // Que es amable, pero no rinde solo // Que es un contable excelente // Que fue desleal con la empresa // Que trabaja mejor bajo presión // Alaba el empeño, no los resultados; habla de «assidua guida» y de ritmos «più distesi».
?¿Qué sugiere «preferibilmente per telefono»? // Que hay algo que no quiere escribir // Que no usa el correo // Que tiene prisa por recomendarlo // Que la carta es falsa // Lo delicado se dice de viva voz.
#papel // Una diffida // Un requerimiento legal // Tienes un blog de cocina. Publicaste una foto de otra persona creyendo que era libre y recibes esta carta el 2 de mayo.
= Oggetto: diffida e messa in mora // Asunto: requerimiento y constitución en mora
- In nome e per conto della mia assistita, signora Lena Corsi, autrice della fotografia pubblicata sul Suo sito, Le contesto l’utilizzo non autorizzato dell’opera. // En nombre y representación de mi clienta, la señora Lena Corsi, autora de la fotografía publicada en su sitio, le reprocho el uso no autorizado de la obra.
- La diffido pertanto a rimuoverla entro 7 giorni e a corrispondere, a titolo di indennizzo, la somma di 300 €. // Le requiero, por tanto, para que la retire en 7 días y abone, en concepto de indemnización, 300 €.
! Decorso inutilmente tale termine, mi vedrò costretto ad adire le vie legali senza ulteriore avviso. // Transcurrido ese plazo sin resultado, me veré obligado a acudir a los tribunales sin más aviso.
- La mia assistita si dichiara sin d’ora disponibile a una definizione bonaria della controversia. // Mi clienta se declara desde ahora dispuesta a una solución amistosa de la controversia.
. La presente vale a ogni effetto di legge. Avv. T. Neri // La presente surte todos los efectos legales. T. Neri, abogado
+ la diffida // el requerimiento, el apercibimiento
+ adire le vie legali // emprender acciones legales
+ bonario // amistoso, amigable
?¿Qué es lo más urgente? // Quitar la foto antes del 9 de mayo // Poner el nombre de la autora // Esperar otra carta // Borrar todo el blog // «Rimuoverla entro 7 giorni»; y avisa de que no habrá «ulteriore avviso».
?¿Queda sitio para negociar? // Sí, aceptan un arreglo amistoso // No, ya hay juicio // No, la suma es definitiva // Solo si la foto era libre // «Disponibile a una definizione bonaria». Conviene consultarlo antes de contestar.
#web // Un avviso di selezione // Una oposición // Tienes un título español de grado sin reconocer, 34 años y dos años de experiencia. El plazo acaba hoy.
= Selezione pubblica per un posto di bibliotecario // Proceso selectivo para una plaza de bibliotecario
- Sono ammessi i candidati in possesso di laurea; i titoli conseguiti all’estero sono ammessi con riserva, nelle more del riconoscimento, purché la relativa istanza sia allegata alla domanda. // Se admiten candidatos con título universitario; los títulos extranjeros se admiten con reserva, mientras se tramita el reconocimiento, siempre que la solicitud de este se adjunte a la instancia.
- L’esperienza specifica almeno triennale costituisce titolo di preferenza a parità di punteggio. // La experiencia específica de al menos tres años es mérito preferente en caso de empate.
! La domanda si intende perfezionata solo con il rilascio della ricevuta telematica. // La solicitud solo se considera completada con la emisión del recibo telemático.
- L’assenza alla prova scritta, quale ne sia la causa, equivale a rinuncia. // La ausencia en la prueba escrita, sea cual sea la causa, equivale a renuncia.
. Le date saranno rese note esclusivamente su questa pagina, con valore di notifica. // Las fechas se harán públicas exclusivamente en esta página, con valor de notificación.
+ nelle more di // mientras se espera, a la espera de
+ con riserva // de forma condicional
+ rendere noto // hacer público
?¿Puedes presentarte? // Sí, si adjuntas la solicitud de reconocimiento // No, tu título extranjero no vale aquí // No, te falta un año de experiencia // Sí, sin más papeles // «Ammessi con riserva… purché la relativa istanza sia allegata». Los tres años solo desempatan.
?¿Cómo sabrás la fecha del examen? // Mirando tú la página // Por correo electrónico // Por carta certificada // Con el recibo // «Esclusivamente su questa pagina, con valore di notifica»: nadie te avisará.
#papel // La lettera del notaio // Una herencia // Tu tía Nora ha muerto. Recibes esta carta. Sabes que tenía una casita y bastantes deudas.
= Successione della signora Nora Belli // Sucesión de la señora Nora Belli
- Con testamento olografo la defunta La istituisce erede universale, con l’onere di accudire il gatto Ottone vita natural durante. // En testamento ológrafo, la difunta la nombra heredera universal, con la obligación de cuidar al gato Ottone mientras viva.
- L’accettazione pura e semplice comporta la confusione dei patrimoni: l’erede risponde dei debiti anche oltre il valore di quanto ricevuto. // La aceptación pura y simple implica la confusión de patrimonios: el heredero responde de las deudas incluso por encima del valor de lo recibido.
- Con il beneficio d’inventario, la responsabilità resta circoscritta ai beni ereditati. // Con el beneficio de inventario, la responsabilidad se limita a los bienes heredados.
! Si rammenta che disporre anche di un solo bene, ad esempio vendendo i mobili, equivale ad accettazione tacita. // Se recuerda que disponer aunque sea de un solo bien, por ejemplo vendiendo los muebles, equivale a aceptación tácita.
. Lo studio è a disposizione per illustrarLe le conseguenze di ciascuna scelta. // El despacho está a su disposición para explicarle las consecuencias de cada opción.
+ l’onere // la carga, la obligación
+ circoscritto // limitado
+ rammentare // recordar (formal)
?¿Qué opción te protege de las deudas? // Aceptar con beneficio de inventario // Aceptar pura y simplemente // Vender los muebles cuanto antes // No contestar y vivir en la casa // «La responsabilità resta circoscritta ai beni ereditati».
?¿Qué no debes hacer mientras lo piensas? // Vender nada de la casa // Hablar con el notario // Preguntar por las deudas // Visitar al gato // Vender un solo mueble es «accettazione tacita».
`;
const CARTE = [];
{
  let L = 0, t; const n = {};
  for (const l of CARTE_TEXT.trim().split('\n')) {
    if (l[0] === '@') L = +l[1];
    else if (l[0] === '#') { const [fmt, it, es, sit] = l.slice(1).split(' // '); n[L] = (n[L] || 0) + 1; CARTE.push(t = { id: `P${L}_${n[L]}`, lvl: L, fmt, title: it, es, sit, ls: [], words: [], qs: [] }); }
    else if (l[0] === '?') { const p = l.slice(1).split(' // '); t.qs.push({ q: p[0], o: p.slice(1, 5), why: p[5] }); }
    else if (l[0] === '+') { const [it, es] = l.slice(2).split(' // '); t.words.push({ it, es }); }
    else { const i = l.lastIndexOf(' // '); t.ls.push({ k: l[0], it: l.slice(2, i), es: l.slice(i + 4) }); }
  }
}
