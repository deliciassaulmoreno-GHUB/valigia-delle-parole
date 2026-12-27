'use strict';
// ============================================================
//  VOCABULARIO. Bajo «@tema nivel» (1 = A1, 2 = A2), una palabra por línea:
//   italiano | plural | género (m, f o vacío) | español | frase | traducción | nota (opcional)
//  Los nombres llevan su artículo. Notas: «!» falso amigo · «2» consonante doble · «·» otra cosa
//  No cambies el italiano de una entrada publicada: las partidas guardan el progreso por él.
// ============================================================
const VOCAB_TEXT = `
@saluti 1
ciao|||hola; adiós (informal)|Ciao, Giulia! Come stai?|¡Hola, Giulia! ¿Cómo estás?|·Vale para saludar y para despedirse, solo con gente a la que tuteas.
buongiorno|||buenos días|Buongiorno, signora Rossi.|Buenos días, señora Rossi.|·Sirve hasta media tarde; después se dice «buonasera».
buonasera|||buenas tardes; buenas noches (al llegar)|Buonasera, un tavolo per due.|Buenas tardes, una mesa para dos.|·«Buonanotte» solo se dice al irse a dormir.
arrivederci|||adiós (formal)|Grazie e arrivederci!|¡Gracias y adiós!|2Doble r: arrivederci.
grazie|||gracias|Grazie, sei molto gentile.|Gracias, eres muy amable.
prego|||de nada; adelante|Prego, si accomodi.|Adelante, póngase cómodo.|·Sirve para «de nada», «adelante» y «dígame».
per favore|||por favor|Un'acqua, per favore.|Un agua, por favor.
scusa|||perdona|Scusa, non capisco.|Perdona, no entiendo.|·De usted: «scusi».
sì|||sí|Sì, sono spagnola.|Sí, soy española.|·Con acento: «si» sin acento significa «se».
il nome|i nomi|m|el nombre|Il mio nome è Marco.|Mi nombre es Marco.
piacere|||encantado; mucho gusto|Piacere, mi chiamo Anna.|Encantada, me llamo Anna.
bene|||bien|Sto bene, grazie.|Estoy bien, gracias.
male|||mal|Oggi sto male.|Hoy estoy mal.
essere|||ser; estar|Io sono di Madrid.|Yo soy de Madrid.
chiamarsi|||llamarse|Mi chiamo Sofia, e tu?|Me llamo Sofia, ¿y tú?
parlare|||hablar|Parlo un po' di italiano.|Hablo un poco de italiano.
capire|||entender|Non capisco questa parola.|No entiendo esta palabra.|·io capisco, tu capisci, lui capisce, noi capiamo.
@famiglia 1
la famiglia|le famiglie|f|la familia|La mia famiglia è grande.|Mi familia es grande.|·«gli» suena parecido a nuestra «ll» antigua.
la madre|le madri|f|la madre|Mia madre è medico.|Mi madre es médica.
il padre|i padri|m|el padre|Mio padre lavora a Roma.|Mi padre trabaja en Roma.
il fratello|i fratelli|m|el hermano|Ho un fratello e una sorella.|Tengo un hermano y una hermana.|2Doble l: fratello.
la sorella|le sorelle|f|la hermana|Mia sorella si chiama Elena.|Mi hermana se llama Elena.|2Doble l: sorella.
il nonno|i nonni|m|el abuelo|Il nonno racconta molte storie.|El abuelo cuenta muchas historias.|2Doble n: «nono» con una sola es «noveno».
la nonna|le nonne|f|la abuela|La nonna cucina molto bene.|La abuela cocina muy bien.|2Doble n: nonna.
il figlio|i figli|m|el hijo|Hanno un figlio piccolo.|Tienen un hijo pequeño.
la figlia|le figlie|f|la hija|Mia figlia ha tre anni.|Mi hija tiene tres años.
lo zio|gli zii|m|el tío|Lo zio di Paolo abita a Napoli.|El tío de Paolo vive en Nápoles.|·Ante z-: lo zio, gli zii.
la zia|le zie|f|la tía|Zia Lucia amava viaggiare.|La tía Lucia amaba viajar.
il marito|i mariti|m|el marido|Suo marito è italiano.|Su marido es italiano.
la moglie|le mogli|f|la mujer; la esposa|Sua moglie si chiama Carla.|Su mujer se llama Carla.
il bambino|i bambini|m|el niño|Il bambino mangia una mela.|El niño come una manzana.
l'amico|gli amici|m|el amigo|Luca è un mio amico.|Luca es un amigo mío.|·Un amico, dos amici (suena «amichi» con ch de «chico»).
il cane|i cani|m|el perro|Il cane dorme sotto il tavolo.|El perro duerme debajo de la mesa.|2«Canne» con doble n son «cañas».
il gatto|i gatti|m|el gato|Il gatto beve il latte.|El gato bebe la leche.|2Doble t: gatto.
avere|||tener; haber|Ho due fratelli.|Tengo dos hermanos.|·La h no suena: ho, hai, ha, hanno.
amare|||amar; querer|Amo la mia città.|Amo mi ciudad.
@bar 1
il caffè|i caffè|m|el café|Un caffè, per favore.|Un café, por favor.|2Doble f y acento. Si pides «un caffè» te dan un espresso.
il cornetto|i cornetti|m|el cruasán|Vorrei un cornetto alla crema.|Querría un cruasán de crema.|2Doble t: cornetto.
l'acqua|le acque|f|el agua|Un bicchiere d'acqua, per favore.|Un vaso de agua, por favor.|·Se escribe con cq, y es femenina también en singular: l'acqua fredda.
il latte||m|la leche|Bevo il caffè con il latte.|Bebo el café con leche.|!En italiano es masculino, y si pides «un latte» te traen un vaso de leche.
lo zucchero||m|el azúcar|Lo zucchero è sul tavolo.|El azúcar está en la mesa.|2Doble c; ante z-, lo.
il tè|i tè|m|el té|La mattina bevo un tè caldo.|Por la mañana bebo un té caliente.
il succo|i succhi|m|el zumo|Un succo d'arancia fresco.|Un zumo de naranja fresco.|2Doble c. Plural con h: succhi.
il bicchiere|i bicchieri|m|el vaso|Il bicchiere è pieno.|El vaso está lleno.|2Doble c: bicchiere.
la tazza|le tazze|f|la taza|La tazza è calda.|La taza está caliente.|2Doble z: tazza.
il panino|i panini|m|el bocadillo|Mangio un panino al prosciutto.|Como un bocadillo de jamón.|·«Panini» ya es plural: un panino, due panini.
il conto|i conti|m|la cuenta|Il conto, per favore.|La cuenta, por favor.
caldo|||caliente|Attento, il tè è caldo!|¡Cuidado, el té está caliente!|!No es «caldo» (que se dice «brodo»): significa «caliente».
freddo|||frío|L'acqua è fredda.|El agua está fría.|2Doble d: freddo.
bere|||beber|Che cosa bevi?|¿Qué bebes?|·bevo, bevi, beve, beviamo, bevete, bevono.
mangiare|||comer|A colazione mangio un cornetto.|En el desayuno como un cruasán.
volere|||querer (algo)|Vorrei un caffè.|Querría un café.|·«Vorrei» es la forma amable de pedir.
la colazione|le colazioni|f|el desayuno|Faccio colazione al bar.|Desayuno en el bar.|·«Fare colazione» = desayunar.
@numeri 1
uno|||uno|Ho solo un euro.|Solo tengo un euro.|·Ante nombre: un libro, uno zaino, una casa, un'amica.
tre|||tres|Sono le tre.|Son las tres.
cinque|||cinco|Il caffè costa cinque euro?|¿El café cuesta cinco euros?
sette|||siete|La settimana ha sette giorni.|La semana tiene siete días.|2Doble t: sette. «Sete» es «sed».
otto|||ocho|Il museo apre alle otto.|El museo abre a las ocho.|2Doble t: otto.
dieci|||diez|Costa dieci euro.|Cuesta diez euros.
venti|||veinte|Marco ha venti anni.|Marco tiene veinte años.
cento|||cien|Abito qui da cento giorni.|Vivo aquí desde hace cien días.
mille|||mil|Roma ha più di duemila anni.|Roma tiene más de dos mil años.|2Mille, pero duemila, tremila: con una sola l.
primo|||primero|È il mio primo giorno a Roma.|Es mi primer día en Roma.|!«Primo» no es el hijo de tus tíos: ese es «il cugino».
molto|||mucho; muy|Il Colosseo è molto antico.|El Coliseo es muy antiguo.
poco|||poco|Ho poco tempo.|Tengo poco tiempo.
quanto|||cuánto|Quanto costa il biglietto?|¿Cuánto cuesta la entrada?
costare|||costar|Quanto costano due biglietti?|¿Cuánto cuestan dos entradas?
il biglietto|i biglietti|m|el billete; la entrada|Due biglietti per il Colosseo.|Dos entradas para el Coliseo.|2Doble t: biglietto.
il soldato|i soldati|m|el soldado|Il soldato romano ha una spada.|El soldado romano tiene una espada.
antico|||antiguo|Questo arco è molto antico.|Este arco es muy antiguo.
@citta 1
la città|le città|f|la ciudad|Roma è una città bellissima.|Roma es una ciudad preciosa.|·Las palabras con acento final no cambian en plural.
la strada|le strade|f|la calle; el camino|La strada è chiusa.|La calle está cortada.
la piazza|le piazze|f|la plaza|Ci vediamo in piazza.|Nos vemos en la plaza.|2Doble z: piazza.
il ponte|i ponti|m|el puente|Il ponte è sul Tevere.|El puente está sobre el Tíber.
la chiesa|le chiese|f|la iglesia|La chiesa è aperta.|La iglesia está abierta.|·«chi» suena «ki».
il negozio|i negozi|m|la tienda|Il negozio chiude alle otto.|La tienda cierra a las ocho.|!No es «negocio» (affare): es «tienda».
la stazione|le stazioni|f|la estación|La stazione è vicina.|La estación está cerca.
la metropolitana|le metropolitane|f|el metro|Prendo la metropolitana.|Cojo el metro.
a destra|||a la derecha|Gira a destra.|Gira a la derecha.
a sinistra|||a la izquierda|La banca è a sinistra.|El banco está a la izquierda.
sempre dritto|||todo recto|Vai sempre dritto.|Ve todo recto.|2Doble t: dritto.
vicino|||cerca|Il bar è vicino alla stazione.|El bar está cerca de la estación.|!«Il vicino» también es «el vecino».
lontano|||lejos|Il mare è lontano.|El mar está lejos.
qui|||aquí|Abito qui.|Vivo aquí.|·Sin acento: qui, qua.
dove|||dónde|Dov'è il bagno?|¿Dónde está el baño?
andare|||ir|Vado al Colosseo.|Voy al Coliseo.|·vado, vai, va, andiamo, andate, vanno.
girare|||girar|Gira a sinistra dopo il ponte.|Gira a la izquierda después del puente.
il bagno|i bagni|m|el baño|Il bagno è in fondo a destra.|El baño está al fondo a la derecha.
@gelato 1
il gelato|i gelati|m|el helado|Vorrei un gelato al limone.|Querría un helado de limón.
la fragola|le fragole|f|la fresa|Un cono alla fragola.|Un cucurucho de fresa.
il cioccolato|i cioccolati|m|el chocolate|Il cioccolato è dolce.|El chocolate es dulce.|2Doble c: cioccolato.
la nocciola|le nocciole|f|la avellana|Mi piace la nocciola.|Me gusta la avellana.|2Doble c: nocciola.
la panna|le panne|f|la nata|Con panna o senza?|¿Con nata o sin nata?|2Doble n: panna.
il limone|i limoni|m|el limón|Il limone è giallo.|El limón es amarillo.
dolce|||dulce|Questo gelato è troppo dolce.|Este helado es demasiado dulce.
buono|||bueno; rico|Che buono!|¡Qué rico!
rosso|||rojo|La Vespa è rossa.|La Vespa es roja.|2Doble s: rosso. «Rosa» con una es el color rosa.
giallo|||amarillo|Il sole è giallo.|El sol es amarillo.|2Doble l: giallo.
verde|||verde|La finestra è verde.|La ventana es verde.
bianco|||blanco|Una camicia bianca.|Una camisa blanca.|·Plural con h: bianchi, bianche.
nero|||negro|Il gatto è nero.|El gato es negro.
azzurro|||azul claro|Il cielo è azzurro.|El cielo es azul.|2Doble z y doble r: azzurro.
piacere (mi piace)|||gustar|Mi piace il gelato.|Me gusta el helado.|·Mi piace + singular, mi piacciono + plural.
preferire|||preferir|Preferisco la fragola.|Prefiero la fresa.
senza|||sin|Un caffè senza zucchero.|Un café sin azúcar.
@vestiti 1
il vestito|i vestiti|m|el vestido; la ropa|Questo vestito è elegante.|Este vestido es elegante.
la camicia|le camicie|f|la camisa|La camicia è troppo grande.|La camisa es demasiado grande.
la gonna|le gonne|f|la falda|Cerco una gonna nera.|Busco una falda negra.|2Doble n: gonna.
i pantaloni||m|los pantalones|Questi pantaloni sono corti.|Estos pantalones son cortos.
la scarpa|le scarpe|f|el zapato|Le scarpe rosse sono belle.|Los zapatos rojos son bonitos.
il cappello|i cappelli|m|el sombrero|Il cappello costa venti euro.|El sombrero cuesta veinte euros.|2Doble p y doble l. «Capello» con una p es «cabello».
la borsa|le borse|f|el bolso|La borsa è di pelle.|El bolso es de piel.|!No es una bolsa de plástico: esa es «il sacchetto».
la taglia|le taglie|f|la talla|Che taglia porta?|¿Qué talla usa?
piccolo|||pequeño|Il numero è piccolo.|El número es pequeño.|2Doble c: piccolo.
grande|||grande|È una casa grande.|Es una casa grande.
bello|||bonito; hermoso|Che bel negozio!|¡Qué tienda más bonita!|2Doble l: bello.
lungo|||largo|La gonna è lunga.|La falda es larga.|!«Largo» en italiano significa «ancho».
largo|||ancho|Il fiume è largo.|El río es ancho.|!Falso amigo: «largo» (de longitud) es «lungo».
comprare|||comprar|Compro un regalo per mia madre.|Compro un regalo para mi madre.
provare|||probar(se)|Posso provare questa camicia?|¿Puedo probarme esta camisa?
la carta|le carte|f|el papel; la tarjeta|Posso pagare con la carta?|¿Puedo pagar con tarjeta?|!No es una carta de correo: esa es «la lettera».
il regalo|i regali|m|el regalo|È un regalo per te.|Es un regalo para ti.
@foto 1
guardare|||mirar|Guardo la fontana.|Miro la fuente.|!No es «guardar»: eso es «conservare» o «mettere via».
vedere|||ver|Vedo il mare dalla finestra.|Veo el mar desde la ventana.
aspettare|||esperar|Aspetto un amico.|Espero a un amigo.|2Doble t: aspettare. Va sin preposición: aspetto Marco.
cercare|||buscar|Cerco la stazione.|Busco la estación.|!No tiene que ver con «cerca» (vicino).
trovare|||encontrar|Non trovo le chiavi.|No encuentro las llaves.
fare|||hacer|Che cosa fai oggi?|¿Qué haces hoy?|·faccio, fai, fa, facciamo, fate, fanno.
prendere|||coger; tomar|Prendo un caffè.|Tomo un café.|!No es «prender» fuego: eso es «accendere».
la fontana|le fontane|f|la fuente|La fontana è piena di monete.|La fuente está llena de monedas.
la moneta|le monete|f|la moneda|Lancio una moneta nell'acqua.|Lanzo una moneda al agua.
la macchina|le macchine|f|el coche|La macchina è rossa.|El coche es rojo.|!2Doble c. Significa «coche» además de «máquina».
la fotografia|le fotografie|f|la fotografía|Una vecchia fotografia di Roma.|Una fotografía antigua de Roma.|·«La foto» no cambia en plural: le foto.
il cielo|i cieli|m|el cielo|Il cielo è sereno.|El cielo está despejado.
il sole|i soli|m|el sol|Oggi c'è il sole.|Hoy hace sol.
la pioggia|le piogge|f|la lluvia|Non mi piace la pioggia.|No me gusta la lluvia.|2Doble g: pioggia.
la gente||f|la gente|C'è molta gente in piazza.|Hay mucha gente en la plaza.|·Va en singular, como en español.
bellissimo|||precioso|È un posto bellissimo.|Es un sitio precioso.|2Doble l y doble s.
il posto|i posti|m|el sitio; el lugar|Questo posto è libero?|¿Este sitio está libre?
@scuola 1
la scuola|le scuole|f|la escuela|La scuola comincia a settembre.|El colegio empieza en septiembre.
lo studente|gli studenti|m|el estudiante|Lo studente legge un libro.|El estudiante lee un libro.|·Ante s + consonante: lo studente, gli studenti.
il libro|i libri|m|el libro|Il libro è sul tavolo.|El libro está en la mesa.
la penna|le penne|f|el bolígrafo|Hai una penna?|¿Tienes un bolígrafo?|2Doble n: penna. «Pena» con una es «pena».
lo zaino|gli zaini|m|la mochila|Lo zaino è pesante.|La mochila pesa mucho.
il lavoro|i lavori|m|el trabajo|Il mio lavoro è interessante.|Mi trabajo es interesante.
l'ufficio|gli uffici|m|la oficina|L'ufficio è in centro.|La oficina está en el centro.|2Doble f: ufficio. «Officina» es «taller mecánico».
la parola|le parole|f|la palabra|Che significa questa parola?|¿Qué significa esta palabra?
la lingua|le lingue|f|la lengua; el idioma|Studio due lingue.|Estudio dos idiomas.
studiare|||estudiar|Studio italiano ogni giorno.|Estudio italiano todos los días.
lavorare|||trabajar|Lavoro in un ufficio.|Trabajo en una oficina.
leggere|||leer|Leggo il giornale.|Leo el periódico.|2Doble g: leggere, leggo.
scrivere|||escribir|Scrivo una lettera.|Escribo una carta.
imparare|||aprender|Voglio imparare l'italiano.|Quiero aprender italiano.
sapere|||saber|Non lo so.|No lo sé.|·so, sai, sa, sappiamo, sapete, sanno.
il giornale|i giornali|m|el periódico|Compro il giornale.|Compro el periódico.
la lettera|le lettere|f|la carta (de correo)|Ho una lettera per te.|Tengo una carta para ti.|2Doble t: lettera.
@tempo 1
oggi|||hoy|Oggi è lunedì.|Hoy es lunes.|2Doble g: oggi.
domani|||mañana (el día siguiente)|Ci vediamo domani.|Nos vemos mañana.|·«La mattina» es la parte del día.
ieri|||ayer|Ieri era domenica.|Ayer era domingo.
adesso|||ahora|Adesso ho fame.|Ahora tengo hambre.|2Doble s: adesso.
sempre|||siempre|Arrivo sempre presto.|Siempre llego temprano.
mai|||nunca|Non bevo mai caffè la sera.|Nunca bebo café por la noche.|·Con el verbo delante lleva «non»: non bevo mai.
subito|||enseguida|Arrivo subito!|¡Voy enseguida!|!No es «súbito»: significa «enseguida».
presto|||pronto; temprano|A presto!|¡Hasta pronto!
la mattina|le mattine|f|la mañana|La mattina vado al lavoro.|Por la mañana voy al trabajo.|2Doble t: mattina.
la sera|le sere|f|la tarde-noche|La sera guardo un film.|Por la noche veo una película.|2«Serra» con doble r es «invernadero».
la notte|le notti|f|la noche|La notte è tranquilla.|La noche es tranquila.|2Doble t: notte. «Note» son «notas».
la settimana|le settimane|f|la semana|Resto a Roma una settimana.|Me quedo en Roma una semana.|2Doble t: settimana.
l'anno|gli anni|m|el año|Ho trent'anni.|Tengo treinta años.|2Con doble n, siempre: «ano» es otra cosa.
l'ora|le ore|f|la hora|Che ora è?|¿Qué hora es?
lunedì|||lunes|Il museo è chiuso il lunedì.|El museo cierra los lunes.
sabato|||sábado|Sabato andiamo al mare.|El sábado vamos al mar.
domenica|||domingo|La domenica pranzo dalla nonna.|Los domingos como en casa de la abuela.
@mercato 2
la verdura|le verdure|f|la verdura|Al mercato la verdura è fresca.|En el mercado la verdura es fresca.
la frutta||f|la fruta|Mangio frutta ogni giorno.|Como fruta todos los días.|2Doble t: frutta.
il pomodoro|i pomodori|m|el tomate|Un chilo di pomodori maturi.|Un kilo de tomates maduros.
la cipolla|le cipolle|f|la cebolla|Taglio la cipolla sottile.|Corto la cebolla fina.|2Doble l: cipolla.
l'aglio|gli agli|m|el ajo|L'aglio va in padella con l'olio.|El ajo va a la sartén con el aceite.
l'olio|gli oli|m|el aceite|L'olio d'oliva è buonissimo.|El aceite de oliva está buenísimo.|·La pintura al óleo también es «a olio».
il burro||m|la mantequilla|Pane, burro e marmellata.|Pan, mantequilla y mermelada.|!Falso amigo de manual: el animal es «l'asino».
il formaggio|i formaggi|m|el queso|Questo formaggio è di pecora.|Este queso es de oveja.|2Doble g: formaggio.
il prosciutto|i prosciutti|m|el jamón|Due etti di prosciutto crudo.|Doscientos gramos de jamón curado.|2Doble t. «Un etto» son 100 gramos.
il pesce|i pesci|m|el pescado; el pez|Il venerdì mangiamo pesce.|Los viernes comemos pescado.|2«Pesche» (con ch) son melocotones.
la pesca|le pesche|f|el melocotón; la pesca|Queste pesche sono dolcissime.|Estos melocotones están dulcísimos.
l'uovo|le uova|m|el huevo|Servono quattro uova.|Hacen falta cuatro huevos.|·Cambia de género: l'uovo (m), le uova (f).
la spesa|le spese|f|la compra|Faccio la spesa il sabato.|Hago la compra los sábados.|·«Fare la spesa» = comprar comida; «fare spese», ir de tiendas.
il sacchetto|i sacchetti|m|la bolsa|Vuole un sacchetto?|¿Quiere una bolsa?|2Doble c y doble t.
maturo|||maduro|Questa pesca non è matura.|Este melocotón no está maduro.
pesare|||pesar|Può pesare le mele?|¿Puede pesar las manzanas?
assaggiare|||probar (comida)|Posso assaggiare il formaggio?|¿Puedo probar el queso?|2Doble s y doble g. Para ropa: «provare».
scegliere|||elegir|Ho scelto le pesche più mature.|He elegido los melocotones más maduros.|·scelgo, scegli, sceglie… participio: scelto.
@ristorante 2
il cameriere|i camerieri|m|el camarero|Il cameriere porta il menù.|El camarero trae la carta.
il piatto|i piatti|m|el plato|Il piatto del giorno è il risotto.|El plato del día es el risotto.|2Doble t: piatto.
il coltello|i coltelli|m|el cuchillo|Mi serve un coltello.|Necesito un cuchillo.|2Doble l: coltello.
la forchetta|le forchette|f|el tenedor|La forchetta è caduta.|Se ha caído el tenedor.|2Doble t: forchetta.
il cucchiaio|i cucchiai|m|la cuchara|Un cucchiaio per la zuppa.|Una cuchara para la sopa.|2Doble c: cucchiaio.
il tovagliolo|i tovaglioli|m|la servilleta|Mi porta un tovagliolo?|¿Me trae una servilleta?|!«Tovaglia» es el mantel, no la toalla (asciugamano).
la mancia|le mance|f|la propina|In Italia la mancia non è obbligatoria.|En Italia la propina no es obligatoria.|!No es «mancha» (macchia).
la cena|le cene|f|la cena|La cena è alle otto.|La cena es a las ocho.
il pranzo|i pranzi|m|la comida (de mediodía)|A pranzo mangio un'insalata.|A mediodía como una ensalada.
l'antipasto|gli antipasti|m|el entrante|Come antipasto, la bruschetta.|De entrante, la bruschetta.|·bruschetta se lee «brusketta».
il contorno|i contorni|m|la guarnición|Per contorno, patate al forno.|De guarnición, patatas al horno.|!No es «contorno» del cuerpo: es lo que acompaña al plato.
il dolce|i dolci|m|el postre; el dulce|Il dolce è fatto in casa.|El postre es casero.
salato|||salado|La zuppa è un po' salata.|La sopa está un poco salada.
ordinare|||pedir (en un restaurante)|Abbiamo ordinato due pizze.|Hemos pedido dos pizzas.
prenotare|||reservar|Ho prenotato un tavolo per quattro.|He reservado una mesa para cuatro.
consigliare|||recomendar|Che cosa ci consiglia?|¿Qué nos recomienda?
bastare|||bastar|Basta così, grazie.|Así está bien, gracias.
@salute 2
la testa|le teste|f|la cabeza|Mi fa male la testa.|Me duele la cabeza.
la gola|le gole|f|la garganta|Ho mal di gola.|Me duele la garganta.|·«Avere mal di…» = tener dolor de…
la mano|le mani|f|la mano|Lavati le mani.|Lávate las manos.|·Femenina acabada en -o: la mano, le mani.
il braccio|le braccia|m|el brazo|Si è rotto il braccio.|Se ha roto el brazo.|2Doble c. En plural es femenino: le braccia.
la gamba|le gambe|f|la pierna|Mi fanno male le gambe.|Me duelen las piernas.|!No es «gamba» de comer: esa es «il gambero».
l'occhio|gli occhi|m|el ojo|Ha gli occhi verdi.|Tiene los ojos verdes.|2Doble c: occhio.
la schiena|le schiene|f|la espalda|Ho mal di schiena.|Me duele la espalda.|!«La spalla» no es la espalda: es el hombro.
la spalla|le spalle|f|el hombro|Porta lo zaino su una spalla.|Lleva la mochila en un hombro.|!2Doble l. Falso amigo de «espalda» (schiena).
lo stomaco|gli stomaci|m|el estómago|Ho mal di stomaco.|Me duele el estómago.
la febbre|le febbri|f|la fiebre|Ho la febbre da ieri.|Tengo fiebre desde ayer.|2Doble b: febbre.
il raffreddore|i raffreddori|m|el resfriado|Ho preso un raffreddore.|He cogido un resfriado.|2Doble f y doble d. «Estar resfriado» = «essere raffreddato».
la farmacia|le farmacie|f|la farmacia|La farmacia è aperta di notte.|La farmacia abre de noche.
la ricetta|le ricette|f|la receta|Serve la ricetta del medico.|Hace falta la receta del médico.|2Doble t. Vale para cocina y para medicinas.
stanco|||cansado|Sono stanco morto.|Estoy muerto de cansancio.
guarire|||curarse|Sono guarito in tre giorni.|Me he curado en tres días.
riposare|||descansar|Devi riposare un po'.|Tienes que descansar un poco.
sentirsi|||sentirse|Oggi mi sento meglio.|Hoy me siento mejor.
salire|||subir|Salgo le scale a piedi.|Subo las escaleras a pie.|!Falso amigo: «salir» es «uscire».
@casa 2
la camera|le camere|f|la habitación|La camera ha due letti.|La habitación tiene dos camas.|!No es la cámara de fotos: esa es «la macchina fotografica».
la cucina|le cucine|f|la cocina|La cucina è luminosa.|La cocina es luminosa.
il soggiorno|i soggiorni|m|el salón; la estancia|Il divano è in soggiorno.|El sofá está en el salón.|2Doble g: soggiorno.
il letto|i letti|m|la cama|Il letto è comodo.|La cama es cómoda.|2Doble t: letto.
la finestra|le finestre|f|la ventana|Apri la finestra, per favore.|Abre la ventana, por favor.
la chiave|le chiavi|f|la llave|Ho perso le chiavi.|He perdido las llaves.
l'armadio|gli armadi|m|el armario|I vestiti sono nell'armadio.|La ropa está en el armario.
la sedia|le sedie|f|la silla|Prendi una sedia.|Coge una silla.
lo specchio|gli specchi|m|el espejo|Lo specchio è in bagno.|El espejo está en el baño.|2Doble c; ante s + consonante, lo.
l'asciugamano|gli asciugamani|m|la toalla|L'asciugamano è bagnato.|La toalla está mojada.|·De «asciugare» (secar) + «mano».
il piano|i piani|m|el piso; la planta|Abito al terzo piano.|Vivo en el tercer piso.|·La vivienda es «l'appartamento».
l'affitto|gli affitti|m|el alquiler|L'affitto è troppo caro.|El alquiler es demasiado caro.|2Doble f y doble t.
la scala|le scale|f|la escalera|La scala è stretta.|La escalera es estrecha.
rompere|||romper|Ho rotto un bicchiere.|He roto un vaso.|·Participio: rotto.
pulire|||limpiar|Ho pulito la cucina.|He limpiado la cocina.|!No es «pulir» (lucidare).
chiudere|||cerrar|Hai chiuso la porta?|¿Has cerrado la puerta?|·Participio: chiuso.
accendere|||encender|Accendi la luce.|Enciende la luz.|2Doble c: accendere. Contrario: spegnere.
@ricordi 2
il ricordo|i ricordi|m|el recuerdo|È un bel ricordo d'infanzia.|Es un bonito recuerdo de infancia.
la guerra|le guerre|f|la guerra|Mio nonno ha visto la guerra.|Mi abuelo vio la guerra.
il paese|i paesi|m|el pueblo; el país|Sono nato in un piccolo paese.|Nací en un pueblo pequeño.|!Significa «pueblo» además de «país».
il viaggio|i viaggi|m|el viaje|È stato un viaggio lungo.|Fue un viaje largo.|2Doble g: viaggio.
nascere|||nacer|Sono nata nel 1990.|Nací en 1990.|·Participio: nato. Se forma con «essere».
crescere|||crecer|Sono cresciuto a Trastevere.|Crecí en Trastevere.
incontrare|||encontrarse con|Ho incontrato tua sorella.|Me he encontrado con tu hermana.
ricordare|||recordar|Ricordo ancora la sua voce.|Todavía recuerdo su voz.
dimenticare|||olvidar|Ho dimenticato l'ombrello.|He olvidado el paraguas.
perdere|||perder|Abbiamo perso il treno.|Hemos perdido el tren.
sposarsi|||casarse|Si sono sposati a Roma.|Se casaron en Roma.
la valigia|le valigie|f|la maleta|La valigia è piena di parole.|La maleta está llena de palabras.
vecchio|||viejo|Il vecchio ponte è ancora in piedi.|El viejo puente sigue en pie.|2Doble c: vecchio.
giovane|||joven|Da giovane viaggiava molto.|De joven viajaba mucho.
fa|||hace (tiempo)|L'ho vista due anni fa.|La vi hace dos años.|·Va detrás: due anni fa.
ancora|||todavía; otra vez|Abito ancora qui.|Todavía vivo aquí.
già|||ya|Hai già mangiato?|¿Ya has comido?
il fiume|i fiumi|m|el río|Il fiume attraversa la città.|El río cruza la ciudad.
@trasporti 2
il treno|i treni|m|el tren|Il treno parte dal binario tre.|El tren sale del andén tres.
il binario|i binari|m|el andén; la vía|A che binario arriva?|¿A qué andén llega?
la fermata|le fermate|f|la parada|Scendo alla prossima fermata.|Me bajo en la próxima parada.
l'autobus|gli autobus|m|el autobús|L'autobus è in ritardo.|El autobús llega tarde.|·No cambia en plural: gli autobus.
il ritardo|i ritardi|m|el retraso|Il treno ha dieci minuti di ritardo.|El tren lleva diez minutos de retraso.
l'andata|le andate|f|la ida|Un biglietto di andata e ritorno.|Un billete de ida y vuelta.
partire|||salir (de viaje); partir|Siamo partiti alle sei.|Salimos a las seis.
arrivare|||llegar|Sono arrivata ieri sera.|Llegué anoche.|2Doble r: arrivare.
uscire|||salir|Esco di casa alle otto.|Salgo de casa a las ocho.|·esco, esci, esce, usciamo, uscite, escono. No es «salire» (subir).
scendere|||bajar|Scendiamo alla prossima.|Nos bajamos en la próxima.
guidare|||conducir|Mio padre guida piano.|Mi padre conduce despacio.
l'incidente|gli incidenti|m|el accidente|C'è stato un incidente.|Ha habido un accidente.
la benzina|le benzine|f|la gasolina|La benzina è finita.|Se ha acabado la gasolina.
veloce|||rápido|Il Frecciarossa è molto veloce.|El Frecciarossa es muy rápido.
timbrare|||validar; picar (el billete)|Hai timbrato il biglietto?|¿Has picado el billete?
la meta|le mete|f|el destino; la meta|La nostra meta è Firenze.|Nuestro destino es Florencia.|2«Metà» con acento es «mitad».
lo sciopero|gli scioperi|m|la huelga|Domani c'è sciopero dei treni.|Mañana hay huelga de trenes.|·Palabra muy útil en cualquier estación italiana.
@carattere 2
simpatico|||simpático|Il tuo amico è molto simpatico.|Tu amigo es muy simpático.
gentile|||amable|La signora è stata gentile.|La señora fue amable.
allegro|||alegre|È una persona allegra.|Es una persona alegre.|2Doble l: allegro.
triste|||triste|Perché sei triste?|¿Por qué estás triste?
arrabbiato|||enfadado|È arrabbiato con me.|Está enfadado conmigo.|2Doble r y doble b. No es «rabioso».
felice|||feliz|Sono felice di vederti.|Me alegro de verte.
preoccupato|||preocupado|Sono preoccupata per l'esame.|Estoy preocupada por el examen.|2Doble c: preoccupato.
imbarazzato|||avergonzado|Ero imbarazzato davanti a tutti.|Estaba avergonzado delante de todos.|!2Doble z. «Embarazada» se dice «incinta».
pigro|||perezoso|Mio fratello è un po' pigro.|Mi hermano es un poco vago.
furbo|||astuto; listo|Il gatto è furbo.|El gato es astuto.
la paura|le paure|f|el miedo|Ho paura dei ragni.|Me dan miedo las arañas.
la verità|le verità|f|la verdad|Dimmi la verità.|Dime la verdad.
la bugia|le bugie|f|la mentira|Non dire bugie!|¡No digas mentiras!
credere|||creer|Non ci credo!|¡No me lo creo!
sembrare|||parecer|Sembra una buona idea.|Parece una buena idea.|!No es «sembrar» (seminare).
piangere|||llorar|Il bambino ha pianto tutta la notte.|El niño ha llorado toda la noche.
ridere|||reír|Mi hai fatto ridere.|Me has hecho reír.
`;
const VOCAB = [];
function addVocab(text) {
  let tema = '', L = 1; const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '_');
  for (const l of text.trim().split('\n')) {
    if (l[0] === '@') { const [t, n] = l.slice(1).split(' '); tema = t; L = +n; continue; }
    const [it, pl, g, es, ex, exEs, nt = ''] = l.split('|'), m = nt.match(/^([!2·]*)(.*)$/s);
    VOCAB.push({ id: 'w_' + slug(it), cat: 'word', it, pl: pl || '', g, es, ex, exEs, note: m[2], falso: m[1].includes('!'), doble: m[1].includes('2'), tema, lvl: L });
  }
}
addVocab(VOCAB_TEXT);
