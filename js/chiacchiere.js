'use strict';
// ============================================================
//  CONVERSACIONES DE RESPUESTA LIBRE: los guiones (la mecánica está en parlare.js). Material propio.
//  #C nivel // título // en español // quién habla // persona del mapa // tu o lei // situación
//  >  frase del personaje // traducción        +  otra versión del turno anterior (lo que no se escriba, se hereda)
//  ?  lo que hay que decir
//  =  idea :: comienzos de palabra que la reconocen, separados por | («_» marca el final de la palabra; no cuentan tildes ni consonantes dobles)
//  !  ejemplo de respuesta // traducción
//  ~  patrón => reacción // traducción   (sin patrón: la de siempre, obligatoria y la última)
//  <  despedida
//  El progreso se guarda por posición: las nuevas, siempre al final de su nivel.
// ============================================================
const CHIACCHIERE_TEXT = `
#C 1 // Al bar // En el bar // Marco, il barista // barista // lei // Entras en el bar de Marco a media mañana. Trátalo de usted.
> Buongiorno! Che cosa prende? // ¡Buenos días! ¿Qué va a tomar?
? Saluda y pide algo de beber.
= un saludo :: buongiorno|buon giorno|salve|ciao|buonasera|buon di_
= la bebida :: caffe|capuccino|cappuccin|te_|the_|acqua|succo|spremuta|latte|macchiato|birra|vino|cioccolata|aranciata|coca|limonata|tisana
! Buongiorno! Un caffè, per favore. // ¡Buenos días! Un café, por favor.
! Salve, vorrei un cappuccino. // Hola, querría un capuchino.
~ cappuccin|latte|macchiato => Un cappuccino, subito. Lo facciamo molto bene! // Un capuchino, enseguida. ¡Lo hacemos muy bien!
~ acqua => Naturale o frizzante? Gliela porto naturale. // ¿Sin gas o con gas? Se la traigo sin gas.
~ => Benissimo, arriva subito. // Muy bien, enseguida.
> Vuole anche qualcosa da mangiare? // ¿Quiere también algo de comer?
? Pide algo de comer o di que no, gracias.
= pedir o rechazar :: cornetto|panino|pizza|torta|dolce|biscott|gelato|tramezzino|brioche|toast|focaccia|si_|no_|niente|vorrei|prendo
! Sì, un cornetto, grazie. // Sí, un cruasán, gracias.
! No, grazie. // No, gracias.
~ no_|niente => Va bene, solo da bere. // De acuerdo, solo la bebida.
~ => Ottima scelta, è ancora caldo. // Buena elección, todavía está caliente.
+
> Il cornetto è finito. Le porto un panino o una torta? // El cruasán se ha acabado. ¿Le traigo un bocadillo o una tarta?
= elegir o rechazar :: panino|torta|si_|no_|niente|vorrei|prendo|un altr|biscott
! Un panino, per favore. // Un bocadillo, por favor.
! La torta, grazie. // La tarta, gracias.
> È in vacanza a Roma? // ¿Está de vacaciones en Roma?
? Di si estás de vacaciones o por qué estás aquí.
= por qué estás aquí :: si_|no_|vacanz|lavor|studi|turist|abito|vivo|viaggio|impar|visit|sono qui
! Sì, sono in vacanza con la mia famiglia. // Sí, estoy de vacaciones con mi familia.
! No, studio l’italiano. // No, estudio italiano.
~ lavor => Ah, per lavoro! Allora le serve un altro caffè. // ¡Ah, por trabajo! Entonces necesita otro café.
~ studi|impar => Complimenti, parla già bene! // ¡Enhorabuena, ya habla bien!
~ => Che bello! Roma è stupenda. // ¡Qué bien! Roma es estupenda.
+
> Di dov’è lei? // ¿De dónde es usted?
? Di de dónde eres.
= tu país o ciudad :: sono |vengo|spagn|messic|argentin|colombia|cile|peru|di_|da_|dalla|abito
! Sono di Valencia. // Soy de Valencia.
! Vengo dalla Spagna. // Vengo de España.
~ => Ah, che bel posto! Ci voglio andare. // ¡Ah, qué sitio tan bonito! Quiero ir.
> Le piace il caffè italiano? // ¿Le gusta el café italiano?
? Di si te gusta o no.
= tu opinión :: piace|buon|ottimo|forte|si_|no_|adoro|preferisco|squisit|amaro
! Sì, mi piace molto. // Sí, me gusta mucho.
! È un po’ forte, ma è buono. // Es un poco fuerte, pero está bueno.
~ non mi piace|amaro|no_ => Peccato! La prossima volta provi un tè. // ¡Qué pena! La próxima vez pruebe un té.
~ => Mi fa piacere! È il caffè della casa. // ¡Me alegro! Es el café de la casa.
> Quanti giorni resta a Roma? // ¿Cuántos días se queda en Roma?
? Di cuántos días te quedas.
= cuánto tiempo :: [0-9]|giorn|settiman|mes[ei]|ann[io]|fino|domani|sempre|poco|una_|due|tre_|abito|vivo
! Resto una settimana. // Me quedo una semana.
! Solo tre giorni, purtroppo. // Solo tres días, por desgracia.
~ solo|poco|domani|due|tre_ => Così poco? Allora deve tornare! // ¿Tan poco? ¡Entonces tiene que volver!
~ abito|vivo|sempre|ann => Allora ci vediamo ogni mattina! // ¡Entonces nos vemos todas las mañanas!
~ => Bene, ha tempo per vedere tutto. // Bien, tiene tiempo de verlo todo.
> E oggi che cosa fa di bello? // ¿Y hoy qué plan tiene?
? Di qué vas a hacer o ver hoy.
= un plan :: vado|visit|vedo|vediamo|voglio|vorrei|cammin|passeggi|lavor|studi|mangi|compr|niente|andiamo|colosseo|museo|musei|centro|ripos|non lo so
! Vado al Colosseo. // Voy al Coliseo.
! Voglio visitare un museo. // Quiero visitar un museo.
~ colosseo => È qui vicino, cinque minuti a piedi. // Está aquí cerca, a cinco minutos a pie.
~ muse => Attenzione: il lunedì molti musei sono chiusi. // Cuidado: los lunes muchos museos están cerrados.
~ => Ottima idea, è una bella giornata. // Buena idea, hace un día bonito.
> Desidera altro? // ¿Desea algo más?
? Pide la cuenta o pregunta cuánto es.
= pagar :: conto|quant|paga|costa|scontrino
! No, grazie. Quant’è? // No, gracias. ¿Cuánto es?
! Il conto, per favore. // La cuenta, por favor.
~ => Sono due euro e cinquanta. // Son dos euros con cincuenta.
< Grazie mille e buona giornata! // ¡Muchas gracias y que pase un buen día!
#C 1 // Due amici nuovi // Conocer a alguien // Davide // ragazzo // tu // Un chico te saluda en una plaza de Trastevere. Os tratáis de tú.
> Ciao! Io sono Davide. E tu, come ti chiami? // ¡Hola! Yo soy Davide. ¿Y tú, cómo te llamas?
? Saluda y di tu nombre.
= un saludo :: ciao|piacere|salve|buon
= tu nombre :: mi chiamo|sono |il mio nome|io
! Ciao, mi chiamo Laura. // Hola, me llamo Laura.
! Piacere, sono Pablo! // Encantado, ¡soy Pablo!
~ => Piacere! Che bel nome. // ¡Encantado! Qué nombre tan bonito.
> Di dove sei? // ¿De dónde eres?
? Di de dónde eres.
= tu país o ciudad :: sono |vengo|spagn|messic|argentin|colombia|cile|peru|di_|da_|dalla|abito
! Sono spagnola, di Siviglia. // Soy española, de Sevilla.
! Vengo dal Messico. // Vengo de México.
~ spagn => La Spagna! Ci vado ogni estate. // ¡España! Voy cada verano.
~ => Davvero? Non ci sono mai stato. // ¿De verdad? No he estado nunca.
> Quanti anni hai? // ¿Cuántos años tienes?
? Di cuántos años tienes (o que es un secreto).
= tu edad :: [0-9]|anni|vent|trent|quarant|cinquant|sessant|settant|ottant|dici|segreto|tant|non lo dico
! Ho trentadue anni. // Tengo treinta y dos años.
! È un segreto! // ¡Es un secreto!
~ segreto|non lo dico => Ah ah, va bene, non chiedo più. // Ja, ja, vale, no pregunto más.
~ => Io ne ho ventiquattro. // Yo tengo veinticuatro.
+
> Che lavoro fai? // ¿En qué trabajas?
? Di a qué te dedicas.
= tu trabajo o estudios :: sono |lavor|studi|faccio|insegn|pension|non lavoro|cerco
! Lavoro in un ospedale. // Trabajo en un hospital.
! Sono studente. // Soy estudiante.
~ studi => Anch’io studio, qui all’università. // Yo también estudio, aquí en la universidad.
~ => Interessante! Io lavoro in un negozio. // ¡Interesante! Yo trabajo en una tienda.
> Che cosa ti piace fare? // ¿Qué te gusta hacer?
? Di una o dos cosas que te gustan.
= lo que te gusta :: piac|amo |adoro|musica|sport|calcio|legg|viaggi|cucin|cinema|ballare|cammin|dormire|film|gioc
! Mi piace leggere e viaggiare. // Me gusta leer y viajar.
! Mi piace molto la musica. // Me gusta mucho la música.
~ calcio|sport|gioc => Grande! Domenica giochiamo a calcio nel parco. // ¡Genial! El domingo jugamos al fútbol en el parque.
~ musica|ballare => Anche a me! Suono la chitarra. // ¡A mí también! Toco la guitarra.
~ => Bello! Anche a me. // ¡Qué bien! A mí también.
> Parli bene italiano! Dove lo studi? // ¡Hablas bien italiano! ¿Dónde lo estudias?
? Di dónde o cómo estudias italiano.
= dónde o cómo :: casa|scuola|corso|sol[oa]|internet|gioc|universit|amic|libr|qui|impar|telefono|musica|film|studio|con 
! Lo studio a casa, con un gioco. // Lo estudio en casa, con un juego.
! Studio da solo su internet. // Estudio solo por internet.
~ gioc => Un gioco? Voglio provarlo anch’io! // ¿Un juego? ¡Yo también quiero probarlo!
~ => Complimenti! Io studio lo spagnolo, ma è difficile. // ¡Enhorabuena! Yo estudio español, pero es difícil.
> Sei qui da solo o con qualcuno? // ¿Estás aquí solo o con alguien?
? Di con quién estás.
= con quién :: con |sol[oa]|amic|famiglia|marito|moglie|fratell|sorell|figli|ragazz|madre|padre|siamo|genitor
! Sono qui con due amiche. // Estoy aquí con dos amigas.
! Sono da solo. // Estoy solo.
~ sol[oa] => Allora ti presento i miei amici. // Entonces te presento a mis amigos.
~ => Che bello viaggiare insieme! // ¡Qué bonito viajar juntos!
> Andiamo a mangiare un gelato? // ¿Vamos a comer un helado?
? Acepta o di que no puedes.
= aceptar o rechazar :: si_|certo|volentieri|va bene|andiamo|perche no|no_|non posso|mi dispiace|scusa|domani|ok
! Sì, volentieri! // ¡Sí, con mucho gusto!
! Mi dispiace, oggi non posso. // Lo siento, hoy no puedo.
~ non posso|dispiace|domani|no_ => Nessun problema, un’altra volta! // ¡No pasa nada, otra vez será!
~ => Perfetto! C’è una gelateria qui vicino. // ¡Perfecto! Hay una heladería aquí cerca.
< A presto! Ciao ciao! // ¡Hasta pronto! ¡Adiós!
#C 1 // Dalla fruttivendola // En la frutería // Rita, fruttivendola // verdura // lei // Compras fruta en el puesto de Rita. Trátala de usted.
> Buongiorno, mi dica! // ¡Buenos días, dígame!
? Saluda y pide fruta o verdura.
= un saludo :: buongiorno|buon giorno|salve|ciao|buonasera
= la fruta o verdura :: mel|aranc|banan|pomodor|uva|fragol|limon|patat|insalata|pesc|per[ae]_|zucchin|cilieg|cipoll|kiwi|frutta|verdura|carot
! Buongiorno, vorrei delle mele. // Buenos días, querría manzanas.
! Salve, un chilo di pomodori, per favore. // Hola, un kilo de tomates, por favor.
~ pomodor => Ottimi, arrivano da Napoli! // ¡Buenísimos, vienen de Nápoles!
~ => Certo, sono freschissime. // Claro, son fresquísimas.
> Quanto ne vuole? // ¿Cuánto quiere?
? Di la cantidad.
= la cantidad :: [0-9]|chil|mezzo|etto|etti|grammi|un po|uno_|una_|due|tre_|quattr|cinque|sei_|dieci
! Un chilo, per favore. // Un kilo, por favor.
! Mezzo chilo, grazie. // Medio kilo, gracias.
~ => Ecco fatto. // Aquí lo tiene.
> Oggi le fragole sono in offerta. Le vuole? // Hoy las fresas están de oferta. ¿Las quiere?
? Acepta, recházalas o pregunta el precio.
= contestar :: si_|no_|grazie|quant|costa|va bene|le prendo|vorrei|certo|non mi piac
! Sì, va bene, le prendo. // Sí, de acuerdo, me las llevo.
! Quanto costano? // ¿Cuánto cuestan?
~ quant|costa => Due euro. Sono dolcissime! // Dos euros. ¡Son dulcísimas!
~ no_|non mi piac => Va bene, nessun problema. // De acuerdo, sin problema.
~ => Brava scelta! Gliele metto nel sacchetto. // ¡Buena elección! Se las pongo en la bolsa.
+
> Abbiamo anche il basilico fresco. Lo vuole? // También tenemos albahaca fresca. ¿La quiere?
! Sì, grazie, lo prendo. // Sí, gracias, me la llevo.
! No, grazie, va bene così. // No, gracias, así está bien.
~ no_ => Va bene, nessun problema. // De acuerdo, sin problema.
~ => Ecco, è di questa mattina. // Tenga, es de esta mañana.
> Che cosa cucina oggi? // ¿Qué va a cocinar hoy?
? Di qué vas a cocinar o a comer.
= la comida :: pasta|pizza|insalata|zuppa|carne|pesce|pollo|riso|torta|cucin|mangi|faccio|niente|non lo so|preparo|minestra|sugo
! Faccio la pasta al pomodoro. // Hago pasta con tomate.
! Non lo so ancora! // ¡Todavía no lo sé!
~ niente|non lo so => Allora faccia un’insalata: è facile e buona. // Entonces haga una ensalada: es fácil y rica.
~ => Mmm, che fame! // Mmm, ¡qué hambre!
> Di dov’è? Sento un accento simpatico. // ¿De dónde es? Oigo un acento simpático.
? Di de dónde eres y desde cuándo estás aquí, o si vives aquí.
= tu origen :: sono |vengo|spagn|messic|argentin|colombia|cile|peru|di_|dalla|abito|vivo
! Sono spagnola, ma abito qui vicino. // Soy española, pero vivo aquí cerca.
! Vengo dalla Colombia. // Vengo de Colombia.
~ abito|vivo => Allora è una vicina! Le faccio uno sconto. // ¡Entonces es vecina! Le hago un descuento.
~ => Che bello! Anche lì la frutta è buona, vero? // ¡Qué bien! Allí también es buena la fruta, ¿verdad?
> Qual è la sua frutta preferita? // ¿Cuál es su fruta preferida?
? Di qué fruta te gusta más.
= la fruta :: mel|aranc|banan|uva|fragol|limon|pesc|per[ae]_|cilieg|kiwi|anguri|melon|mango|ananas|fich|tutt|albicocc|avocado|papaya
! Mi piacciono le ciliegie. // Me gustan las cerezas.
! La mia preferita è l’arancia. // Mi preferida es la naranja.
~ cilieg => Arrivano a maggio. Torni presto! // Llegan en mayo. ¡Vuelva pronto!
~ tutt => Brava persona: la frutta fa bene! // Así me gusta: ¡la fruta es sana!
~ => Buona! Piace molto anche a mio figlio. // ¡Qué rica! A mi hijo también le gusta mucho.
> Sono quattro euro in tutto. Ha moneta? // Son cuatro euros en total. ¿Tiene suelto?
? Di si tienes suelto o cómo quieres pagar.
= pagar :: si_|no_|ecco|ho |carta|moneta|contant|euro|posso|mi dispiace|banconot
! Sì, ecco a lei. // Sí, aquí tiene.
! No, posso pagare con la carta? // No, ¿puedo pagar con tarjeta?
~ carta => Certo, avvicini la carta qui. // Claro, acerque la tarjeta aquí.
~ => Perfetto, grazie! // ¡Perfecto, gracias!
< Arrivederci e buon appetito! // ¡Adiós y que aproveche!
#C 1 // Una giornata normale // Un día normal // Nonna Rosa // nonna // tu // Nonna Rosa quiere saber cómo es tu día. Te trata de tú, como a un nieto.
> Ciao, tesoro! Come stai oggi? // ¡Hola, tesoro! ¿Cómo estás hoy?
? Di cómo estás y pregúntale a ella.
= cómo estás :: bene|male|stanc|benissimo|cosi cosi|non c’e male|felice|triste|tutto
= preguntarle a ella :: e tu|e lei|e voi|come stai|come sta|nonna
! Bene, grazie! E tu, nonna? // ¡Bien, gracias! ¿Y tú, abuela?
! Sono un po’ stanca, e tu? // Estoy un poco cansada, ¿y tú?
~ male|stanc|triste => Poverino! Siediti qui vicino a me. // ¡Pobre! Siéntate aquí a mi lado.
~ => Io sto bene, sono contenta di vederti. // Yo estoy bien, contenta de verte.
> A che ora ti alzi la mattina? // ¿A qué hora te levantas por la mañana?
? Di a qué hora te levantas.
= la hora :: [0-9]|alle|all|sei_|sett|otto|nove|diec|mezz|presto|tardi
! Mi alzo alle sette. // Me levanto a las siete.
! Alle otto e mezza. // A las ocho y media.
~ tardi|diec|undici|mezzogiorno => Così tardi? Ai miei tempi no! // ¿Tan tarde? ¡En mis tiempos no!
~ => Bravo, presto è meglio. // Muy bien, temprano es mejor.
+
> A che ora vai a dormire la sera? // ¿A qué hora te acuestas por la noche?
? Di a qué hora te acuestas.
= la hora :: [0-9]|alle|all|nove|diec|undic|mezz|presto|tardi|una_
! Vado a dormire alle undici. // Me acuesto a las once.
! Tardi, a mezzanotte. // Tarde, a medianoche.
~ tardi|mezzanotte|una_ => È troppo tardi, tesoro! Devi dormire. // ¡Es demasiado tarde, tesoro! Tienes que dormir.
~ => Bene, dormire è importante. // Bien, dormir es importante.
> E a colazione, che cosa mangi? // ¿Y qué desayunas?
? Di qué desayunas.
= el desayuno :: caffe|latte|pane|biscott|cornetto|frutta|uov|cereali|yogurt|niente|te_|marmellata|succo|toast|brioche|torta|mangio|bevo
! Mangio pane e marmellata. // Como pan con mermelada.
! Bevo solo un caffè. // Solo bebo un café.
~ niente|solo => Solo questo? No, no, devi mangiare! // ¿Solo eso? No, no, ¡tienes que comer!
~ => Che buono! Io faccio la torta di mele. // ¡Qué rico! Yo hago tarta de manzana.
> Hai fratelli o sorelle? // ¿Tienes hermanos o hermanas?
? Di si tienes hermanos.
= tus hermanos :: fratell|sorell|figli|no_|si_|ho |un_|una_|due|non ho
! Sì, ho una sorella. // Sí, tengo una hermana.
! No, sono figlio unico. // No, soy hijo único.
~ no_|unic|non ho => Allora vieni da me la domenica: siamo in tanti! // Entonces ven a mi casa los domingos: ¡somos muchos!
~ => Che bella famiglia! // ¡Qué familia tan bonita!
> Che cosa fai dopo il lavoro o la scuola? // ¿Qué haces después del trabajo o de clase?
? Di qué haces por la tarde.
= una actividad :: torno|vado|guardo|legg|cucin|studi|dormo|cammin|esco|gioco|faccio|ascolt|parlo|ripos|incontr|mangio|corro|sto_
! Torno a casa e leggo un libro. // Vuelvo a casa y leo un libro.
! Vado in palestra con un’amica. // Voy al gimnasio con una amiga.
~ dormo|ripos => Bravo, anche io dormo dopo pranzo. // Muy bien, yo también duermo después de comer.
~ => Quante cose fai! Io guardo la televisione. // ¡Cuántas cosas haces! Yo veo la televisión.
> E sai cucinare? // ¿Y sabes cocinar?
? Di si sabes cocinar y qué.
= si sabes :: si_|no_|so |un po|poco|molto|niente|non so|male|bene|cucin
! Sì, so fare la pasta. // Sí, sé hacer pasta.
! No, non so cucinare! // ¡No, no sé cocinar!
~ no_|non so|niente|male|poco => Ti insegno io! Non è difficile. // ¡Te enseño yo! No es difícil.
~ => Bravo! Domenica cuciniamo insieme. // ¡Muy bien! El domingo cocinamos juntos.
> Vieni a pranzo da me domenica? // ¿Vienes a comer a mi casa el domingo?
? Acepta o discúlpate, y da las gracias.
= aceptar o rechazar :: si_|certo|volentieri|va bene|vengo|no_|non posso|dispiace|domenica
= dar las gracias :: grazi
! Sì, volentieri! Grazie, nonna. // ¡Sí, con mucho gusto! Gracias, abuela.
! Mi dispiace, non posso, ma grazie. // Lo siento, no puedo, pero gracias.
~ non posso|dispiace|no_ => Peccato! Allora ti preparo un pacchetto. // ¡Qué pena! Entonces te preparo un paquetito.
~ => Bene! Faccio le lasagne. // ¡Bien! Hago lasaña.
< Ciao, tesoro, e mangia! // ¡Adiós, tesoro, y come!
#C 2 // Scusi, per il museo? // Preguntar el camino // La vigile Bruni // vigile // lei // Buscas un museo y preguntas a la guardia. Trátala de usted.
> Buongiorno, ha bisogno di aiuto? // Buenos días, ¿necesita ayuda?
? Di qué sitio buscas.
= buscar o preguntar :: cerc|dov|vorrei andare|devo andare|come si|come arriv|mi sono pers|come vado
= el sitio :: museo|musei|stazion|piazza|colosseo|hotel|albergo|chiesa|farmacia|metro|via|bagno|fontana|ristorante
! Sì, cerco il museo. // Sí, busco el museo.
! Scusi, come arrivo alla stazione? // Perdone, ¿cómo llego a la estación?
~ bagno => Ce n’è uno nel bar, qui di fronte. // Hay uno en el bar, aquí enfrente.
~ => Non è lontano, glielo spiego. // No está lejos, se lo explico.
> Vuole andare a piedi o con l’autobus? // ¿Quiere ir a pie o en autobús?
? Elige y di por qué.
= cómo quieres ir :: piedi|autobus|bus|cammin|metro|taxi
= por qué :: perche|cosi|e piu|fa |sono stanc|mi piace|non ho|ho |bel|vicino|veloce
! A piedi, perché è una bella giornata. // A pie, porque hace un día bonito.
! Con l’autobus, perché sono stanca. // En autobús, porque estoy cansada.
~ autobus|bus|metro|taxi => Allora prenda il numero ottantacinque, qui all’angolo. // Entonces coja el ochenta y cinco, aquí en la esquina.
~ => Bene: vada sempre dritto e poi giri a sinistra. // Bien: vaya todo recto y luego gire a la izquierda.
> Dopo il semaforo c’è una chiesa. È tutto chiaro? // Después del semáforo hay una iglesia. ¿Está todo claro?
? Di que sí, o pide que lo repita más despacio.
= entender o no :: si_|chiar|capit|ripet|lentamente|piano|non ho|scusi|no_|perfett
! Sì, è tutto chiaro. // Sí, está todo claro.
! Scusi, può ripetere più lentamente? // Perdone, ¿puede repetirlo más despacio?
~ ripet|lentamente|piano|non ho|no_ => Certo: sempre dritto, semaforo, chiesa, e il posto è lì accanto. // Claro: todo recto, semáforo, iglesia, y el sitio está ahí al lado.
~ => Perfetto, vedo che capisce bene. // Perfecto, veo que entiende bien.
> Ha già visto altri posti in città? // ¿Ya ha visto otros sitios de la ciudad?
? Cuenta qué has visto o hecho (en pasado).
= en pasado :: ho |abbiamo|sono |siamo|ieri|non ancora|no_
= el sitio o la actividad :: visto|visit|andat|stat|mangiat|colosseo|fontana|piazza|musei|chies|niente|ancora|cammin|fatto
! Sì, ieri ho visto il Colosseo. // Sí, ayer vi el Coliseo.
! No, sono arrivata questa mattina, non ho ancora visto niente. // No, he llegado esta mañana, todavía no he visto nada.
~ niente|non ancora|no_ => Allora ha tante cose belle davanti! // ¡Entonces le quedan muchas cosas bonitas por ver!
~ => Ottimo! E la sera è ancora più bello. // ¡Estupendo! Y por la noche es aún más bonito.
+
> Quando è arrivato o arrivata a Roma? // ¿Cuándo llegó a Roma?
? Di cuándo llegaste y cómo.
= cuándo :: ieri|oggi|stamattina|questa|lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica|fa_|scors|due|tre_
= cómo o con quién :: treno|aereo|macchina|autobus|con |nave|sol[oa]
! Sono arrivato ieri in treno. // Llegué ayer en tren.
! Sono arrivata due giorni fa con un’amica. // Llegué hace dos días con una amiga.
~ treno => Il treno è comodo, arriva in centro. // El tren es cómodo, llega al centro.
~ => Bene, benvenuto a Roma allora! // ¡Pues bienvenido a Roma!
> Le consiglio anche il mercato, è vicino al museo. Che cosa vorrebbe comprare? // Le recomiendo también el mercado, está cerca del museo. ¿Qué querría comprar?
? Di qué quieres comprar y para quién.
= qué :: vorrei|regal|frutta|formagg|vestit|scarp|borsa|cartolin|vino|libro|magliett|niente|comprare|souvenir|ricordo|calamit|dolci
= para quién :: per |mi[ao]|mie|niente|nessuno|amic|me_
! Vorrei un regalo per mia madre. // Querría un regalo para mi madre.
! Una maglietta per me e delle cartoline per gli amici. // Una camiseta para mí y postales para los amigos.
~ niente|nessuno => Fa bene, così la valigia resta leggera! // Hace bien, ¡así la maleta no pesa!
~ madre|mamma => Alle mamme piace sempre la ceramica. // A las madres siempre les gusta la cerámica.
~ => Chieda sempre il prezzo prima di comprare. // Pregunte siempre el precio antes de comprar.
> Ieri pioveva, oggi c’è il sole. Com’è il tempo nel suo paese? // Ayer llovía, hoy hace sol. ¿Qué tiempo hace en su país?
? Describe el tiempo en tu país y compáralo con aquí.
= el tiempo :: cald|fredd|sole|piov|nev|vento|tempo|umid|secco|nuvol|estate|inverno
= la comparación :: piu|meno|come|uguale|stess|anche|sempre|ma_|molto|mai|spesso|invece
! Da noi fa più caldo di qui. // Allí hace más calor que aquí.
! D’inverno fa freddo, ma non piove molto. // En invierno hace frío, pero no llueve mucho.
~ cald => Più caldo di Roma ad agosto? Impossibile! // ¿Más calor que en Roma en agosto? ¡Imposible!
~ => Capisco. Qui la primavera è la stagione migliore. // Entiendo. Aquí la primavera es la mejor estación.
> Attenzione: il museo chiude alle sei. Ha il biglietto? // Atención: el museo cierra a las seis. ¿Tiene la entrada?
? Di si la tienes o pregunta dónde se compra.
= la entrada :: si_|no_|ho |compr|bigliett|dove|quant|prenot|online
! No, dove posso comprarlo? // No, ¿dónde puedo comprarla?
! Sì, l’ho comprato su internet. // Sí, la he comprado por internet.
~ no_|dove|non => Lo compra all’ingresso, ma deve fare la fila. // La compra en la entrada, pero tiene que hacer cola.
~ => Perfetto, così non fa la fila. // Perfecto, así no hace cola.
< Buona visita, arrivederci! // ¡Buena visita, adiós!
#C 2 // In trattoria // En la casa de comidas // Luca, cameriere // cameriere // lei // Cenas en la trattoria de Luca. Trátalo de usted.
> Buonasera! Ha prenotato? // ¡Buenas noches! ¿Ha reservado?
? Di si has reservado y para cuántas personas es.
= si has reservado :: si_|no_|prenotat|non ho|nome
= cuántas personas :: [0-9]|due|tre_|quattr|cinque|sei_|sol[oa]|person|siamo|uno_|una_
! Sì, un tavolo per due. // Sí, una mesa para dos.
! No, non ho prenotato. Siamo in quattro. // No, no he reservado. Somos cuatro.
~ no_|non ho => Nessun problema, un tavolo c’è. // No hay problema, queda una mesa.
~ => Ecco il suo tavolo, vicino alla finestra. // Aquí está su mesa, junto a la ventana.
> Come primo abbiamo la carbonara e le lasagne. Che cosa desidera? // De primero tenemos carbonara y lasaña. ¿Qué desea?
? Pide un primero o pregunta qué lleva.
= el plato :: carbonara|lasagn|pasta|risotto|insalata|zuppa|spaghetti|ingredient|dentro|vorrei|prendo|per me|consiglia
! Per me la carbonara, grazie. // Para mí la carbonara, gracias.
! Che cosa c’è nella carbonara? // ¿Qué lleva la carbonara?
~ ingredient|dentro|cosa c => Uova, guanciale, pecorino e pepe. Gliela consiglio! // Huevo, papada de cerdo, queso pecorino y pimienta. ¡Se la recomiendo!
~ consiglia => Io le consiglio la carbonara: è la migliore di Roma. // Yo le recomiendo la carbonara: es la mejor de Roma.
~ => Ottima scelta. // Excelente elección.
> È allergico o allergica a qualcosa? // ¿Es alérgico o alérgica a algo?
? Di si tienes alguna alergia o algo que no comes.
= tus alergias o lo que no comes :: allerg|non mangio|no_|niente|vegetarian|vegan|celiac|glutine|latte|uov|noci|pesce|carne|si_
! No, mangio tutto. // No, como de todo.
! Sì, sono allergica alle noci. // Sí, soy alérgica a las nueces.
~ si_|sono|non mangio|vegetarian|vegan|celiac => Ho capito, lo dico subito in cucina. // Entendido, lo digo enseguida en la cocina.
~ => Perfetto, così è più facile! // ¡Perfecto, así es más fácil!
+
> E da bere? Abbiamo un buon vino della casa. // ¿Y para beber? Tenemos un buen vino de la casa.
? Di qué quieres beber.
= la bebida :: vino|acqua|birra|rosso|bianco|naturale|frizzante|niente|no_|si_|coca|succo
! Un quarto di vino rosso e dell’acqua. // Un cuarto de vino tinto y agua.
! Solo acqua frizzante, grazie. // Solo agua con gas, gracias.
~ vino|rosso|bianco => Viene dai Castelli, qui vicino. // Viene de los Castelli, aquí cerca.
~ => Gliela porto subito. // Se la traigo enseguida.
> È la prima volta che mangia da noi? // ¿Es la primera vez que come aquí?
? Di si es la primera vez y cómo has conocido el sitio.
= si es la primera vez :: si_|no_|prima|gia|volta|mai
= cómo lo conociste :: amic|internet|consigli|visto|passa|albergo|guida|trovat|lett|per caso|venut|stat|conosc|dett
! Sì, me l’ha consigliato un amico. // Sí, me lo recomendó un amigo.
! No, ci sono già venuta l’anno scorso. // No, ya vine el año pasado.
~ amic|consigli => Lo ringrazi da parte mia! // ¡Dele las gracias de mi parte!
~ no_|gia => Bentornato, allora! // ¡Bienvenido de nuevo, entonces!
~ => Benvenuto! Qui cucina mia madre. // ¡Bienvenido! Aquí cocina mi madre.
> Come secondo abbiamo pollo o pesce. Quale preferisce? // De segundo tenemos pollo o pescado. ¿Cuál prefiere?
? Elige uno (o ninguno) y di cómo lo quieres o con qué guarnición.
= elegir :: pollo|pesce|nessuno|niente|preferisco|vorrei|prendo|no_|verdur
= cómo o con qué :: con |senza|insalata|patat|ben cott|grigli|forno|fritt|verdur|basta|solo|perche|grazie|contorno|limone
! Preferisco il pesce, con un’insalata. // Prefiero el pescado, con una ensalada.
! Il pollo, ma senza peperoni, per favore. // El pollo, pero sin pimientos, por favor.
~ no_|niente|nessuno|basta => Va bene, il primo era abbondante! // De acuerdo, ¡el primero era abundante!
~ pesce => È arrivato stamattina, è freschissimo. // Ha llegado esta mañana, es fresquísimo.
~ => Perfetto, dieci minuti e arriva. // Perfecto, en diez minutos está.
> Allora, com’era la cena? // Bueno, ¿qué tal la cena?
? Da tu opinión (en pasado) y di algo más: lo que más o lo que menos te ha gustado.
= tu opinión :: buon|ottim|squisit|piaciut|era|erano|salat|fredd|delizios|perfett|troppo
! Era tutto buonissimo, mi è piaciuta molto la carbonara. // Estaba todo buenísimo, me ha gustado mucho la carbonara.
! Buona, ma la carne era un po’ fredda. // Buena, pero la carne estaba un poco fría.
~ fredd|salat|troppo|non mi => Mi dispiace molto. Il dolce lo offre la casa. // Lo siento mucho. El postre lo invita la casa.
~ => Lo dico al cuoco, sarà contento! // Se lo digo al cocinero, ¡se pondrá contento!
> Le porto il conto o prende un dolce? // ¿Le traigo la cuenta o toma un postre?
? Elige: postre, café o la cuenta.
= elegir :: conto|dolce|tiramisu|gelato|caffe|torta|panna|niente|limoncello|amaro|frutta
! Un tiramisù e poi il conto, per favore. // Un tiramisú y luego la cuenta, por favor.
! Niente dolce, grazie. Il conto. // Sin postre, gracias. La cuenta.
~ tiramisu|dolce|gelato|torta|panna => Lo facciamo noi ogni mattina. // Lo hacemos nosotros cada mañana.
~ => Arriva subito. // Enseguida.
< Grazie e a presto! // ¡Gracias y hasta pronto!
#C 2 // Il fine settimana // El fin de semana // Sofia, studentessa // studentessa // tu // Es lunes y Sofia quiere saber qué has hecho. Habla en pasado, de tú.
> Ciao! Che cosa hai fatto questo fine settimana? // ¡Hola! ¿Qué has hecho este fin de semana?
? Cuenta al menos una cosa que hiciste.
= una acción en pasado :: ho |sono |abbiamo|siamo|mi sono|niente
= qué hiciste :: andat|mangiat|vist|dormit|cucinat|lavorat|studiat|stat|uscit|lett|giocat|fatto|comprat|riposat|niente|incontrat|ballat|guardat|cammin|visitat
! Sono andata al mare con i miei amici. // Fui a la playa con mis amigos.
! Ho dormito e ho guardato un film. // Dormí y vi una película.
~ mare|montagna => Che bello! E com’era il tempo? Spero con il sole. // ¡Qué bien! ¿Y qué tiempo hacía? Espero que sol.
~ niente|dormit|riposat|casa => Ogni tanto ci vuole un po’ di riposo! // ¡De vez en cuando hace falta descansar!
~ => Davvero? Racconta! // ¿De verdad? ¡Cuenta!
> Con chi eri? // ¿Con quién estabas?
? Di con quién estabas.
= con quién :: con |sol[oa]|amic|famiglia|marito|moglie|fratell|sorell|nessuno|ragazz|figli|colleg
! Ero con mia sorella. // Estaba con mi hermana.
! Ero da solo, e sono stato benissimo. // Estaba solo, y estuve muy a gusto.
~ sol[oa]|nessuno => A volte stare da soli fa bene. // A veces viene bien estar solo.
~ => Che bella compagnia! // ¡Qué buena compañía!
> Io invece sono rimasta a casa perché pioveva. Da te che tempo faceva? // Yo en cambio me quedé en casa porque llovía. ¿Qué tiempo hacía donde tú estabas?
? Di qué tiempo hacía (con «era», «faceva» o «c’era»).
= el tiempo que hacía :: pioveva|faceva|sole|cald|fredd|bel tempo|vento|nuvol|neve|nevicava|brutto|bello
! C’era il sole e faceva caldo. // Hacía sol y calor.
! Anche da me pioveva. // Donde yo estaba también llovía.
~ sole|cald|bel => Che fortuna! Io ho visto solo acqua. // ¡Qué suerte! Yo solo vi agua.
~ => Allora eravamo nella stessa situazione! // ¡Entonces estábamos igual!
+
> Domenica sera sono uscita. Tu che cosa facevi quando eri bambino o bambina, la domenica? // El domingo por la noche salí. ¿Qué hacías los domingos de pequeño o pequeña?
? Cuenta qué hacías de niño los domingos (con el imperfecto).
= una costumbre en imperfecto :: andavo|giocavo|mangiav|facevo|guardavo|stavo|dormivo|andavamo|facevamo|ero|eravamo|visitav|leggevo|uscivo
! Andavo sempre dai miei nonni. // Iba siempre a casa de mis abuelos.
! Giocavo a calcio con mio fratello. // Jugaba al fútbol con mi hermano.
~ nonn => Che bei ricordi, i nonni! // ¡Qué bonitos recuerdos, los abuelos!
~ => Anch’io! E la sera facevo i compiti. // ¡Yo también! Y por la noche hacía los deberes.
> Ieri ho perso le chiavi di casa! Ti è mai successo? // ¡Ayer perdí las llaves de casa! ¿Te ha pasado alguna vez?
? Cuenta algo que perdiste u olvidaste, o di que nunca.
= en pasado :: ho |mai|e success|abbiamo|era|sono |avevo
= qué o qué pasó :: pers|dimentic|chiavi|telefon|portafogl|borsa|ombrello|trovat|mai|document|occhial|zaino|lasciat
! Sì, una volta ho perso il telefono in autobus. // Sí, una vez perdí el móvil en el autobús.
! No, non mi è mai successo. // No, no me ha pasado nunca.
~ mai|no_ => Che fortuna! Io perdo tutto. // ¡Qué suerte! Yo lo pierdo todo.
~ telefon => Che disastro! E l’hai ritrovato? Io sì, le chiavi erano nel frigo. // ¡Qué desastre! ¿Y lo encontraste? Yo sí, las llaves estaban en la nevera.
~ => Allora mi capisci! Le mie erano nel frigo. // ¡Entonces me entiendes! Las mías estaban en la nevera.
> Domani ho un esame e sono nervosa. Che cosa devo fare? // Mañana tengo un examen y estoy nerviosa. ¿Qué tengo que hacer?
? Dale un consejo (imperativo, «devi» o «puoi»).
= un consejo :: devi|puoi|dormi|studia|ripos|bevi|mangia|non |respira|prova|vai|prendi|rilass|ascolta|ripass|cammina|fai|tranquilla
! Devi dormire bene e mangiare qualcosa. // Tienes que dormir bien y comer algo.
! Non preoccuparti e vai a letto presto. // No te preocupes y vete a la cama pronto.
~ dormi|letto|ripos => Dormire… Giusto, stasera niente serie! // Dormir… Cierto, ¡esta noche nada de series!
~ studia|ripass => Ancora? Ho studiato tutto il giorno! // ¿Más? ¡He estudiado todo el día!
~ => Grazie, mi sento già meglio. // Gracias, ya me siento mejor.
> Sabato prossimo andiamo al cinema? // ¿Vamos al cine el sábado que viene?
? Acepta o rechaza y propón una hora u otro día.
= aceptar o rechazar :: si_|certo|volentieri|va bene|no_|non posso|dispiace|preferisco|ottima|ok|perche no
= hora u otro día :: alle|all|sera|pomeriggio|domenica|venerdi|lunedi|giovedi|sabato|[0-9]|mattina|domani
! Sì, volentieri! Alle otto va bene? // ¡Sí, con mucho gusto! ¿Te va bien a las ocho?
! Sabato non posso. Andiamo domenica? // El sábado no puedo. ¿Vamos el domingo?
~ non posso|no_|dispiace => Va bene, allora facciamo quel giorno! // Vale, ¡entonces quedamos ese día!
~ => Perfetto! Compro io i biglietti. // ¡Perfecto! Compro yo las entradas.
> Che genere di film preferisci? // ¿Qué tipo de películas prefieres?
? Di qué te gusta más y compáralo con otra cosa.
= el género :: comic|commedi|azion|horror|romantic|avventur|fantascienza|giall|drammatic|documentari|animat|storic|thriller|d’amore|musical
= una comparación o razón :: piu|preferisco|meno|perche|di |meglio|come|non mi piac
! Preferisco le commedie perché mi fanno ridere. // Prefiero las comedias porque me hacen reír.
! I gialli mi piacciono più degli horror. // Las policíacas me gustan más que las de terror.
~ horror => Aiuto! Io chiudo sempre gli occhi. // ¡Socorro! Yo siempre cierro los ojos.
~ => Anch’io! Ce n’è uno nuovo molto bello. // ¡Yo también! Hay una nueva muy buena.
< Allora a sabato! Ciao! // ¡Hasta el sábado, entonces! ¡Adiós!
#C 2 // Una stanza in albergo // Una habitación en el hotel // La signora Ferri // signora // lei // La señora Ferri tiene un pequeño hotel. Llegas sin saber si hay sitio. De usted.
> Buonasera. In che cosa posso aiutarla? // Buenas noches. ¿En qué puedo ayudarle?
? Pide una habitación y di para cuántas noches.
= la habitación :: camera|stanza|singola|doppia|matrimoniale|prenotat
= cuántas noches :: nott|[0-9]|giorn|settimana|fino
! Vorrei una camera singola per due notti. // Querría una habitación individual para dos noches.
! Ha una stanza doppia per questa notte? // ¿Tiene una habitación doble para esta noche?
~ doppia|matrimoniale => Sì, ne ho una con il balcone. // Sí, tengo una con balcón.
~ => Vediamo… sì, è fortunato, ne ho una. // Vamos a ver… sí, está de suerte, tengo una.
> La camera costa ottanta euro con la colazione. Va bene? // La habitación cuesta ochenta euros con desayuno. ¿Le parece bien?
? Acepta, o di que es cara y pregunta si hay otra más barata.
= contestar :: va bene|si_|perfett|car[ao]|meno|economic|sconto|troppo|prendo|no_|altra
! Va bene, la prendo. // De acuerdo, me la quedo.
! È un po’ cara. Ne ha una più economica? // Es un poco cara. ¿Tiene otra más barata?
~ car[ao]|meno|economic|sconto|troppo|no_ => Ne ho una più piccola a sessanta euro. // Tengo una más pequeña por sesenta euros.
~ => Benissimo, le do la chiave. // Muy bien, le doy la llave.
> A che ora vuole fare colazione? // ¿A qué hora quiere desayunar?
? Di la hora y qué tomas normalmente.
= la hora :: [0-9]|alle|sett|otto|nove|dieci|presto|tardi
= qué tomas :: caffe|te_|latte|pane|cornetto|frutta|uov|succo|niente|biscott|yogurt|cappuccin|mangio|bevo|prendo
! Alle otto. Di solito prendo un caffè e un cornetto. // A las ocho. Normalmente tomo un café y un cruasán.
! Presto, alle sette. Bevo solo il tè. // Temprano, a las siete. Solo bebo té.
~ => D’accordo, lo scrivo qui. // De acuerdo, lo apunto aquí.
> C’è qualche problema con la camera? La vedo preoccupato. // ¿Hay algún problema con la habitación? Le veo preocupado.
? Explica un problema: algo no funciona, falta algo o hay ruido.
= el problema :: non funziona|manca|mancano|rumor|fredd|cald|rott|sporc|non c|non ci|acqua|luce|asciugaman|finestra|doccia|wifi|internet|problema|non si
! Sì, la doccia non funziona. // Sí, la ducha no funciona.
! Mancano gli asciugamani e fa freddo. // Faltan las toallas y hace frío.
~ fredd|cald => Le porto subito una coperta e controllo. // Le llevo enseguida una manta y lo miro.
~ asciugaman|manc => Mi scusi! Glieli porto subito. // ¡Perdone! Se las llevo enseguida.
~ => Mi dispiace molto. Mando subito qualcuno. // Lo siento mucho. Mando a alguien enseguida.
+
> Ha bisogno di qualcosa per la camera? // ¿Necesita algo para la habitación?
? Pide algo que necesites y di por qué.
= lo que necesitas :: asciugaman|coperta|cuscin|acqua|chiave|wifi|password|internet|sapone|phon|vorrei|potrei|bisogno|mi serve
! Potrei avere un’altra coperta? Ho freddo. // ¿Podría darme otra manta? Tengo frío.
! Vorrei la password del wifi, perché devo lavorare. // Querría la contraseña del wifi, porque tengo que trabajar.
> Conosce già la zona? Posso consigliarle qualcosa. // ¿Conoce ya la zona? Puedo recomendarle algo.
? Di si la conoces y pregunta por un sitio (para comer, pasear…).
= si la conoces :: conosco|no_|si_|prima volta|gia|un po|mai|non 
= lo que preguntas :: dove|ristorant|mangiare|visit|c’e|vedere|consigli|parco|musei|negozi|autobus|farmacia|cosa|bar_
! No, è la prima volta. Dove posso mangiare bene? // No, es la primera vez. ¿Dónde puedo comer bien?
! Un po’. C’è un parco qui vicino? // Un poco. ¿Hay un parque aquí cerca?
~ mangiare|ristorant => Da Luca, a Trastevere. Dica che la mando io. // En lo de Luca, en Trastevere. Diga que va de mi parte.
~ parco => Sì, dietro la chiesa: la sera è molto tranquillo. // Sí, detrás de la iglesia: por la tarde es muy tranquilo.
~ => Le do una piantina e le segno i posti più belli. // Le doy un plano y le marco los sitios más bonitos.
> Domani parte presto? Devo prepararle il conto. // ¿Mañana se va temprano? Tengo que prepararle la cuenta.
? Di a qué hora te vas y cómo vas a pagar.
= la hora :: [0-9]|alle|presto|tardi|mattin|dopo|prima|mezzogiorno|sett|otto|nove|dieci
= el pago :: cart[ae]|contant|pag|bancomat|conto|euro
! Parto alle nove e pago con la carta. // Me voy a las nueve y pago con tarjeta.
! Vado via dopo colazione. Posso pagare in contanti? // Me voy después del desayuno. ¿Puedo pagar en efectivo?
~ contant => Certo, i contanti vanno benissimo. // Claro, el efectivo está perfecto.
~ => Perfetto, trova tutto pronto alla reception. // Perfecto, lo tendrá todo listo en recepción.
> Prima di partire, mi dica: com’è andato il soggiorno? // Antes de marcharse, dígame: ¿qué tal la estancia?
? Da tu opinión en pasado y una razón.
= tu opinión :: bene|benissimo|piaciut|bell|ottim|perfett|male|comod|tranquill|bravissim|gentil|ma_|rumor
! Benissimo, la camera era molto tranquilla. // Muy bien, la habitación era muy tranquila.
! Mi è piaciuto tutto, lei è stata molto gentile. // Me ha gustado todo, ha sido usted muy amable.
~ male|rumor|ma_ => Ha ragione, ci lavoreremo. Grazie per la sincerità. // Tiene razón, lo mejoraremos. Gracias por la sinceridad.
~ => Che belle parole! Torni quando vuole. // ¡Qué palabras tan bonitas! Vuelva cuando quiera.
< Buon viaggio e torni presto! // ¡Buen viaje y vuelva pronto!
#C 3 // La cena a casa mia // Una invitación a cenar // Nina, programmatrice // nina // tu // Nina organiza una cena en Florencia y te llama. De tú.
> Ciao! Sabato faccio una cena a casa mia. Ci sei? // ¡Hola! El sábado hago una cena en casa. ¿Te apuntas?
? Acepta y pregunta algo sobre la cena (hora, sitio, gente).
= aceptar o no :: si_|certo|volentieri|ci sono|vengo|con piacere|non posso|mi dispiace|dipende|conta
= una pregunta :: a che ora|chi |dove|quant|cosa|porto|come|quando
! Volentieri! A che ora devo venire? // ¡Con mucho gusto! ¿A qué hora tengo que ir?
! Certo che ci sono! Chi viene? // ¡Claro que voy! ¿Quién viene?
~ chi => Siamo in sei: ci sono anche Matteo e Bianca. // Somos seis: también vienen Matteo y Bianca.
~ ora|quando => Verso le otto, ma puoi arrivare anche prima. // Sobre las ocho, pero puedes llegar antes.
~ => Bravo! Ti mando l’indirizzo più tardi. // ¡Bien! Te mando la dirección más tarde.
> Una mia amica è vegetariana. Che cosa cucineresti tu? // Una amiga mía es vegetariana. ¿Qué cocinarías tú?
? Propón un plato sin carne ni pescado y di por qué.
= el plato :: pasta|risotto|insalata|verdur|melanzan|parmigiana|zuppa|pizza|torta|gnocchi|lasagn|tortilla|frittata|formagg|legumi|funghi|ceci|paella
= por qué o una condición :: perche|cosi|facile|piace|buon|sicuro|potrei|potresti|farei|veloce|tutti|preparerei|cucinerei
! Farei un risotto ai funghi, perché piace a tutti. // Haría un risotto de setas, porque le gusta a todo el mundo.
! Potresti preparare la parmigiana: è buona anche fredda. // Podrías preparar parmigiana: está buena incluso fría.
~ risotto|pasta|gnocchi|lasagn => Ottima idea, e si prepara per tanti. // Buena idea, y se prepara para muchos.
~ => Non ci avevo pensato, mi piace! // No se me había ocurrido, ¡me gusta!
+
> Ho bruciato la torta! Che cosa faresti al mio posto? // ¡He quemado la tarta! ¿Qué harías en mi lugar?
? Dale un consejo (con condicional o imperativo).
= un consejo :: farei|comprerei|potresti|compra|dovresti|prova|taglia|metti|direi|non preoccup|fai|preparerei|togli|chied
! Io comprerei un gelato e non direi niente! // ¡Yo compraría helado y no diría nada!
! Non preoccuparti: taglia la parte bruciata e mettici la panna. // No te preocupes: corta la parte quemada y ponle nata.
~ panna|taglia|togli => Geniale, non se ne accorgerà nessuno. // Genial, no se dará cuenta nadie.
~ => Hai ragione, non è una tragedia. // Tienes razón, no es una tragedia.
> Hai mai organizzato una cena andata male? // ¿Has organizado alguna vez una cena que saliera mal?
? Cuenta qué pasó, mezclando pasado prossimo e imperfetto, o di que nunca.
= contar en pasado :: ho |abbiamo|era|sono |avevo|c’era|mai|volta|si e |faceva|avevamo
! Sì, una volta ho dimenticato la pasta sul fuoco mentre parlavo. // Sí, una vez olvidé la pasta en el fuego mientras hablaba.
! No, non ho mai organizzato una cena così grande. // No, nunca he organizado una cena tan grande.
~ mai|no_ => Allora impari con me sabato! // ¡Pues aprendes conmigo el sábado!
~ => Ah ah! Almeno adesso ci ridi sopra. // ¡Ja, ja! Al menos ahora te ríes.
> Matteo non mangia mai niente di nuovo. Secondo te, come posso convincerlo? // Matteo nunca come nada nuevo. ¿Cómo crees que puedo convencerlo?
? Da tu opinión y un consejo.
= opinión :: secondo me|penso|credo|direi|forse|io |per me|mi sembra
= un consejo :: dovresti|potresti|di’|digli|non dir|prova|prepar|fagli|lascia|invita|metti|farei|bisogna|basta
! Secondo me dovresti cucinare con lui. // En mi opinión deberías cocinar con él.
! Penso che basti non dirgli che cos’è! // ¡Creo que basta con no decirle qué es!
~ => Ci provo, ma lo conosco da dieci anni… // Lo intentaré, pero lo conozco desde hace diez años…
> Dopo cena volevo fare un gioco. Ne conosci uno divertente? // Después de cenar quería hacer un juego. ¿Conoces alguno divertido?
? Propón un juego o una actividad y explica en una frase cómo se hace.
= el juego o la actividad :: gioc|carte|mimo|indovin|music|cant|ball|quiz|tombola|film|scacchi|domand|parol|raccont|karaoke
= cómo se hace :: si_|bisogna|ognuno|deve|devi|uno_|vince|chi |squadr|scriv|ogni|poi|mentre|basta
! Potremmo giocare al mimo: uno fa i gesti e gli altri indovinano. // Podríamos jugar a las películas: uno hace gestos y los demás adivinan.
! A carte! Ognuno ne prende sette e vince chi finisce prima. // ¡A las cartas! Cada uno coge siete y gana quien acaba antes.
~ mimo|indovin => Bianca è bravissima, sarà una strage. // Bianca es buenísima, será una masacre.
~ => Ci sto! Chi perde lava i piatti. // ¡Me apunto! Quien pierda friega los platos.
> L’ultima volta i vicini si sono lamentati. Come faccio a evitarlo? // La última vez los vecinos se quejaron. ¿Cómo hago para evitarlo?
? Da una solución con «se», «basta» o el condicional.
= la solución :: potresti|dovresti|basta|se_|avvis|invita|parla|abbass|scriv|porta|compra|offri|chiud|fini
= el detalle :: music|finestr|prima|mezzanotte|undici|vicin|bigliett|torta|dolce|volume|rumore|voce|festa|anche loro|presto|tardi
! Basta avvisare i vicini prima e abbassare la musica alle undici. // Basta con avisar antes a los vecinos y bajar la música a las once.
! Se li inviti alla festa, non si lamentano! // Si los invitas a la fiesta, ¡no se quejan!
~ invit => Geniale: così fanno rumore anche loro! // Genial: ¡así ellos también hacen ruido!
~ => Hai ragione, scrivo subito un biglietto. // Tienes razón, escribo ahora mismo una nota.
> Perfetto. Allora che cosa porti? // Perfecto. Entonces, ¿qué traes?
? Ofrécete a llevar algo y di cuándo llegarás.
= lo que llevas :: port|vino|dolce|torta|gelato|pane|antipast|fiori|acqua|birra|insalata|formagg|ci penso
= cuándo llegas :: alle|verso|arriv|prima|ora|sett|otto|sera|sabato|presto|tardi
! Porto il dolce e arrivo verso le sette per aiutarti. // Llevo el postre y llego sobre las siete para ayudarte.
! Al vino ci penso io. Arriverò alle otto. // Del vino me encargo yo. Llegaré a las ocho.
~ aiut => Sei un tesoro, ne avrò bisogno! // Eres un cielo, ¡me hará falta!
~ => Grande, allora siamo a posto. // Genial, entonces lo tenemos todo.
< A sabato, e vieni con fame! // ¡Hasta el sábado, y ven con hambre!
#C 3 // Un treno perso // Un tren perdido // Ivo, il capotreno // capotreno // lei // Has perdido la conexión y hablas con el jefe de tren. De usted.
> Buongiorno. Mi dica, che cosa è successo? // Buenos días. Dígame, ¿qué ha pasado?
? Explica que has perdido el tren y por qué.
= has perdido el tren :: pers|coincidenza|treno|partit|ritardo
= por qué :: perche|ritardo|era|non ho|traffic|sciopero|quando|sbagliat|causa|arrivat|binario
! Ho perso la coincidenza perché il mio treno era in ritardo. // He perdido la conexión porque mi tren llegaba con retraso.
! Quando sono arrivata, il treno era già partito. // Cuando llegué, el tren ya había salido.
~ sbagliat|binario => Succede spesso: cambiano il binario all’ultimo minuto. // Pasa a menudo: cambian la vía en el último minuto.
~ ritardo => Se il ritardo è nostro, non paga niente. // Si el retraso es nuestro, no paga nada.
~ => Capisco. Vediamo che cosa si può fare. // Entiendo. Veamos qué se puede hacer.
> Dove doveva andare, e per quando? // ¿Adónde tenía que ir y para cuándo?
? Di el destino y a qué hora tenías que estar allí.
= el destino :: a |in |per |venezia|milano|roma|bologna|firenze|napoli|torino|verona
= cuándo :: alle|entro|prima|stasera|sera|domani|oggi|[0-9]|mezzogiorno|pomeriggio|ora
! Devo essere a Venezia entro le sei. // Tengo que estar en Venecia antes de las seis.
! Andavo a Bologna, avevo un appuntamento alle tre. // Iba a Bolonia, tenía una cita a las tres.
~ => C’è un altro treno tra quaranta minuti, ma bisogna cambiare. // Hay otro tren dentro de cuarenta minutos, pero hay que hacer transbordo.
> Preferisce aspettare il diretto delle cinque o partire subito e cambiare? // ¿Prefiere esperar al directo de las cinco o salir ya y hacer transbordo?
? Elige y explica por qué.
= elegir :: aspett|dirett|subito|cambi|part|preferi|prendo|meglio
= por qué :: perche|cosi|cosi|devo|non voglio|ho |piu|almeno|se_
! Preferisco partire subito, perché ho fretta. // Prefiero salir ya, porque tengo prisa.
! Aspetto il diretto, così non rischio di perdere un altro treno. // Espero al directo, así no me arriesgo a perder otro tren.
~ aspett|dirett => Allora si prenda un caffè con calma. // Entonces tómese un café con calma.
~ => Allora corra al binario tre! // ¡Entonces corra a la vía tres!
> Deve avvisare qualcuno del ritardo? // ¿Tiene que avisar a alguien del retraso?
? Di a quién tienes que avisar y qué le vas a decir.
= a quién :: amic|capo|colleg|famiglia|marito|moglie|madre|padre|albergo|hotel|nessuno|figli|cliente|sorell|fratell|si_|no_
= qué le dirás :: dir|che |arriv|aspett|tardi|scriv|chiam|telefon|ritardo|messaggio|preoccup|nessuno
! Sì, devo dire a mia sorella che arriverò più tardi. // Sí, tengo que decirle a mi hermana que llegaré más tarde.
! Scrivo al mio capo che il treno è in ritardo. // Le escribo a mi jefe que el tren va con retraso.
~ nessuno|no_ => Beato lei, che viaggia senza fretta. // Dichoso usted, que viaja sin prisa.
~ => Fa bene, così non si preoccupano. // Hace bien, así no se preocupan.
+
> Ha conservato il biglietto? Le serve per il rimborso. // ¿Ha guardado el billete? Lo necesita para el reembolso.
? Di si lo tienes y pregunta cómo se pide el reembolso.
= el billete :: si_|no_|ho |ce l|ecco|bigliett|telefono|app
= el reembolso :: rimbors|come|dove|quando|quanto|modulo|fare|chied
! Sì, ce l’ho sul telefono. Come si chiede il rimborso? // Sí, lo tengo en el móvil. ¿Cómo se pide el reembolso?
! No, credo di averlo perso. Posso avere lo stesso il rimborso? // No, creo que lo he perdido. ¿Puedo recibir el reembolso igualmente?
~ no_|perso => Con il suo nome lo ritroviamo, non si preoccupi. // Con su nombre lo encontramos, no se preocupe.
~ => Si compila un modulo sul sito: ci vogliono cinque minuti. // Se rellena un formulario en la web: se tarda cinco minutos.
> Intanto, posso farle due domande sul servizio? Come si è trovato finora? // Entretanto, ¿puedo hacerle dos preguntas sobre el servicio? ¿Qué tal hasta ahora?
? Valora el servicio: algo positivo y algo que mejorarías.
= lo positivo :: bene|pulit|gentil|comod|puntual|buon|veloc|piaciut|bell|person|abbastanza|bravi
= lo mejorable :: ma_|pero|purtroppo|troppo|meglio|ritard|car[oi]|dovre|potre|manca|informazion|sporc|invece|piu
! Il personale è gentile, ma mancano le informazioni. // El personal es amable, pero falta información.
! I treni sono comodi, però dovrebbero essere più puntuali. // Los trenes son cómodos, pero deberían ser más puntuales.
~ ritard|puntual => Su questo ha ragione, lo scrivo in maiuscolo. // En eso tiene razón, lo escribo en mayúsculas.
~ informazion => Lo diciamo da anni anche noi. // Nosotros también lo decimos desde hace años.
~ => La ringrazio, riferirò tutto. // Se lo agradezco, lo transmitiré todo.
> Una signora ha lasciato questa valigia. L’ha vista? Com’era? // Una señora ha dejado esta maleta. ¿La ha visto? ¿Cómo era?
? Describe a la señora o di que no la has visto y qué estabas haciendo.
= lo que viste o hacías :: era|aveva|portava|ho visto|non l|stavo|leggevo|dormivo|guardavo|parlava|sembrava|ero
= un detalle :: capell|alta|bassa|giacca|cappott|occhial|rossa|nera|bionda|anzian|giovan|telefon|libro|legg|dorm|cappell|vestit|guard|mentre|borsa
! Sì, era alta, con i capelli grigi e una giacca rossa. // Sí, era alta, con el pelo gris y una chaqueta roja.
! No, non l’ho vista: stavo leggendo. // No, no la he visto: estaba leyendo.
~ giacca|cappott|capell|cappell => Ah, allora è quella che correva al binario tre! // ¡Ah, entonces es la que corría hacia la vía tres!
~ => Peccato. La porto all’ufficio oggetti smarriti. // Lástima. La llevo a objetos perdidos.
> Le è già capitato un viaggio peggiore di questo? // ¿Ha tenido ya algún viaje peor que este?
? Cuenta brevemente un viaje malo, o di que este es el peor.
= contar en pasado :: ho |abbiamo|era|sono |avev|una volta|mai|peggior|questo|siamo|c’era
! Sì, una volta ho dormito in aeroporto perché c’era la neve. // Sí, una vez dormí en el aeropuerto porque había nieve.
! No, questo è il peggiore della mia vita! // ¡No, este es el peor de mi vida!
~ peggior|questo => Allora da oggi può solo migliorare! // ¡Entonces a partir de hoy solo puede mejorar!
~ => Accidenti! In confronto oggi è una passeggiata. // ¡Caramba! En comparación, hoy es un paseo.
< Buon viaggio, e questa volta guardi il binario! // ¡Buen viaje, y esta vez mire la vía!
#C 3 // Cercare casa // Enseñar y pedir detalles de un piso // Rosanna, pescivendola // pescivendola // lei // Rosanna alquila un piso cerca de Rialto. Lo visitas y preguntas. De usted.
> Ecco l’appartamento. Che cosa ne pensa? // Este es el piso. ¿Qué le parece?
? Da tu impresión y nombra algo que te guste o no.
= tu impresión :: mi piace|bell|luminos|piccol|grand|mi sembra|carin|rumoros|accoglient|buio|comod|penso|credo
= un detalle :: cucina|finestr|bagno|camera|salotto|terrazz|balcone|vista|luce|pareti|mobil|scale|stanz|casa|appartament|canale|ma_
! Mi piace molto la cucina, ma la camera è un po’ piccola. // Me gusta mucho la cocina, pero el dormitorio es un poco pequeño.
! È luminoso e c’è una bella vista sul canale. // Es luminoso y hay una vista bonita del canal.
~ piccol|buio|rumoros => È vero, ma a Venezia è grande! // Es verdad, ¡pero en Venecia es grande!
~ => La mattina entra il sole fin qui. // Por la mañana entra el sol hasta aquí.
> Lei vivrebbe da solo o con qualcuno? // ¿Viviría solo o con alguien?
? Di con quién vivirías y habla un poco de ti (trabajo, costumbres).
= con quién :: sol[oa]|con |famiglia|marito|moglie|amic|ragazz|figli|compagn|coinquilin
= algo de ti :: lavor|studi|sono |ho |non fum|non abbiamo|tranquill|mi alzo|gatto|cane|silenzi|ordinat|rumore
! Da sola. Sono una persona tranquilla e lavoro da casa. // Sola. Soy una persona tranquila y trabajo desde casa.
! Con la mia ragazza; non fumiamo e non abbiamo animali. // Con mi novia; no fumamos ni tenemos animales.
~ gatto|cane => Gli animali mi piacciono, nessun problema. // Me gustan los animales, no hay problema.
~ => Bene, cerco proprio una persona così. // Bien, busco justo a alguien así.
> L’affitto è di novecento euro. Ha domande? // El alquiler es de novecientos euros. ¿Tiene preguntas?
? Pregunta por los gastos, el contrato o la fecha de entrada.
= una pregunta útil :: spes|bollett|compres|inclus|contratto|quando|caparra|anni|mesi|riscaldament|deposito|da quando|cauzione|sconto
! Le bollette sono comprese nel prezzo? // ¿Las facturas están incluidas en el precio?
! Da quando sarebbe libero, e quanto dura il contratto? // ¿Desde cuándo estaría libre y cuánto dura el contrato?
~ bollett|spes|compres|inclus|riscaldament => L’acqua sì, la luce e il gas no. // El agua sí, la luz y el gas no.
~ contratto|anni|mesi => Il contratto è di un anno, poi si rinnova. // El contrato es de un año y luego se renueva.
~ caparra|deposito|cauzione => Chiedo due mesi di caparra. // Pido dos meses de fianza.
~ => È libero dal primo del mese. // Está libre desde el primero de mes.
> Se l’acqua alta arriva al portone, che cosa farebbe? // Si el agua alta llegara al portal, ¿qué haría?
? Di qué harías (con el condicional).
= una reacción :: metterei|stivali|resterei|chiamerei|aspetterei|telefonerei|comprerei|andrei|farei|sposterei|uscirei|salirei|chiederei|prenderei|rest|chiam
! Metterei gli stivali e uscirei lo stesso. // Me pondría las botas y saldría igualmente.
! Resterei a casa e chiamerei lei! // ¡Me quedaría en casa y la llamaría a usted!
~ stivali => Vedo che è già un po’ veneziano! // ¡Veo que ya es un poco veneciano!
~ => Giusto. E comunque siamo al terzo piano! // Exacto. ¡Y de todas formas estamos en el tercer piso!
+
> Il vicino suona il violino la sera. Le darebbe fastidio? // El vecino toca el violín por la noche. ¿Le molestaría?
? Di si te molestaría y qué harías.
= si te molestaría :: fastidio|no_|si_|dipende|piacerebbe|problema|disturb|basta
= qué harías :: parlerei|chiederei|ascolterei|farei|se_|dipende|metterei|direi|dormo|finch|dopo|fino|suon
! Dipende: se suona fino alle dieci, non mi dà fastidio. // Depende: si toca hasta las diez, no me molesta.
! Un po’ sì, ma gli parlerei con gentilezza. // Un poco sí, pero hablaría con él amablemente.
~ no_|piacerebbe => Meno male, suona benissimo! // ¡Menos mal, toca de maravilla!
~ => È una risposta saggia. // Es una respuesta sensata.
> Se qualcosa si rompe, io non so aggiustare niente. Lei se la cava? // Si algo se rompe, yo no sé arreglar nada. ¿Usted se apaña?
? Di qué sabes arreglar y qué no, o a quién llamarías.
= lo que sabes o no :: so |me la cavo|non |aggiust|ripar|cambiare|mont|capac|bravo|brava|poco|purtroppo|un po
= el detalle o a quién llamas :: lampadin|rubinett|mobil|idraulic|elettric|amic|padre|fratell|internet|video|porta|chiam|niente|tecnic|muro|finestr|lavatric
! Me la cavo: so cambiare una lampadina, ma per il resto chiamo l’idraulico. // Me apaño: sé cambiar una bombilla, pero para lo demás llamo al fontanero.
! Non sono capace, però guardo i video su internet e ci provo. // No se me da bien, pero miro vídeos en internet y lo intento.
~ video|internet => Come mio nipote: una volta ha allagato la cucina! // Como mi sobrino: ¡una vez inundó la cocina!
~ idraulic|tecnic|chiam => Le lascio il numero di Toni, viene subito. // Le dejo el número de Toni, viene enseguida.
~ => Bene, così non mi chiama di notte! // Bien, ¡así no me llama de noche!
> L’inquilino di prima è rimasto dieci anni. Lei quanto pensa di restare? // El inquilino anterior se quedó diez años. ¿Cuánto piensa quedarse usted?
? Di cuánto tiempo piensas quedarte y de qué depende.
= cuánto tiempo :: ann[io]|mes[ei]|almeno|fino|sempre|[0-9]|a lungo|non lo so|finche|qualche|un po
= de qué depende :: dipende|se_|perche|lavor|finche|contratto|studi|fino|poi|spero|vorrei|penso|famigli
! Almeno un anno, poi dipende dal lavoro. // Al menos un año, luego depende del trabajo.
! Non lo so ancora: se trovo lavoro qui, resto a lungo. // Todavía no lo sé: si encuentro trabajo aquí, me quedo mucho tiempo.
~ sempre|lungo|ann => Mi piace chi resta: Venezia ne ha bisogno. // Me gusta quien se queda: Venecia lo necesita.
~ => È sincero, lo apprezzo. // Es sincero, lo aprecio.
> Allora, che cosa decide? // Entonces, ¿qué decide?
? Decide: lo quieres, necesitas pensarlo o no te convence. Explica por qué.
= la decisión :: prendo|pens|ci devo|non mi convince|decis|mi interessa|vorrei|lo voglio|purtroppo|accett|d’accordo|no_|si_
= una razón :: perche|ma_|prima|cosi|devo|troppo|posizione|prezzo|car[oa]|zona|con |vedere|altr
! Lo prendo, perché la zona è perfetta per me. // Me lo quedo, porque la zona es perfecta para mí.
! Vorrei pensarci, perché devo vedere altri appartamenti. // Querría pensarlo, porque tengo que ver otros pisos.
~ pens|altr|vedere => Certo, ma non aspetti troppo: lo vogliono in tanti. // Claro, pero no espere demasiado: lo quiere mucha gente.
~ non mi convince|purtroppo => Peccato! Se cambia idea, mi trova al mercato. // ¡Qué pena! Si cambia de idea, me encuentra en el mercado.
~ => Benissimo! Le regalo anche due sogliole. // ¡Estupendo! Y le regalo dos lenguados.
< Arrivederci, e venga a trovarmi al mercato! // ¡Adiós, y venga a verme al mercado!
#C 3 // Cambiare vita // Planes de futuro // Matteo, stagista // stagista // tu // Matteo está harto de su trabajo y quiere cambiar. Hablad de planes. De tú.
> Basta, voglio lasciare il lavoro! Secondo te faccio bene? // ¡Basta, quiero dejar el trabajo! ¿Crees que hago bien?
? Da tu opinión y una razón.
= tu opinión :: secondo me|penso|credo|dipende|si_|no_|per me|fai bene|non so|forse
= una razón :: perche|se_|ma_|prima|soldi|felice|contento|altro lavoro|importante|dipende da|visto che|devi|dovresti
! Secondo me sì, se non sei felice. // En mi opinión sí, si no eres feliz.
! Dipende: prima dovresti cercare un altro lavoro. // Depende: antes deberías buscar otro trabajo.
~ prima|soldi|dipende => Lo dice anche mia madre… // Eso dice también mi madre…
~ => Grazie, avevo bisogno di sentirlo. // Gracias, necesitaba oírlo.
> E tu, sei contento o contenta di quello che fai? // ¿Y tú, estás contento o contenta con lo que haces?
? Habla de tu trabajo o estudios: algo bueno y algo malo.
= algo de tu trabajo o estudios :: lavor|studi|colleg|capo|orari|stipendio|ufficio|scuola|clienti|casa|pension|faccio
= el contraste :: ma_|pero|anche se|invece|pero|purtroppo|a volte|abbastanza|solo che
! Abbastanza: i colleghi sono simpatici, ma lavoro troppo. // Bastante: los compañeros son majos, pero trabajo demasiado.
! Mi piace studiare, però gli orari sono difficili. // Me gusta estudiar, pero los horarios son difíciles.
~ => Ecco, nessun lavoro è perfetto. // Pues eso, ningún trabajo es perfecto.
> Da piccolo volevo fare il veterinario. Tu che cosa volevi fare? // De pequeño quería ser veterinario. ¿Tú qué querías ser?
? Di qué querías ser y por qué no lo eres (o sí).
= qué querías ser :: volevo|sognavo|medic|maestr|insegnant|calciator|attric|attore|cantant|pilot|astronaut|pompier|scrittor|balleri|mi piaceva|veterinari
= qué pasó después :: ma_|poi|pero|invece|e infatti|perche|adesso|cosi|alla fine|oggi|infatti
! Volevo fare l’astronauta, ma avevo paura di volare! // Quería ser astronauta, ¡pero me daba miedo volar!
! Sognavo di fare la maestra, e infatti oggi insegno. // Soñaba con ser maestra, y de hecho hoy doy clases.
~ infatti|insegno => Che bello, ce l’hai fatta! // ¡Qué bien, lo conseguiste!
~ => Ah ah! Però è un bel sogno. // ¡Ja, ja! Pero es un sueño bonito.
> Magari apro un piccolo bar sul mare. Verresti a lavorare con me? // A lo mejor abro un pequeño bar junto al mar. ¿Vendrías a trabajar conmigo?
? Responde con una condición (se…) o di qué harías allí.
= la respuesta :: verrei|si_|no_|forse|dipende|volentieri|certo|ci penserei|magari
= la condición o la tarea :: se_|farei|cucinerei|servirei|solo|ma_|perche|preparerei|d’estate|a patto|potrei
! Verrei volentieri, se mi paghi bene! // Iría encantado, ¡si me pagas bien!
! Forse sì: io preparerei i cocktail. // Quizá sí: yo prepararía los cócteles.
~ pag|soldi => Ti pago in gelati, va bene? // Te pago en helados, ¿vale?
~ no_ => Va bene, ma almeno vieni come cliente! // Vale, ¡pero al menos ven como cliente!
~ => Affare fatto, socio! // ¡Trato hecho, socio!
+
> Oppure vado a vivere all’estero per un anno. Tu dove andresti? // O me voy a vivir al extranjero un año. ¿Tú adónde irías?
? Di adónde irías y qué harías allí.
= el lugar :: in |a |andrei|negli|vivrei|resterei
= qué harías :: perche|lavorerei|imparerei|studierei|farei|per |cercherei|vorrei|mi piacerebbe|cosi|viaggerei
! Andrei in Giappone, perché vorrei imparare la lingua. // Iría a Japón, porque querría aprender el idioma.
! Resterei in Italia: lavorerei in un agriturismo. // Me quedaría en Italia: trabajaría en un alojamiento rural.
~ italia => E fai bene, il mare ce l’abbiamo già! // Y haces bien, ¡el mar ya lo tenemos!
~ => Che coraggio! Mi manderesti una cartolina? // ¡Qué valiente! ¿Me mandarías una postal?
> I miei genitori non sono d’accordo. I tuoi ti hanno sempre appoggiato? // Mis padres no están de acuerdo. ¿Los tuyos te han apoyado siempre?
? Cuenta una vez que te apoyaron o que no estaban de acuerdo.
= la experiencia :: ho |hanno|volevano|quando|sempre|mai|erano|mi dicevano|era|non 
= el tema :: studi|lavor|viagg|partir|cambi|universit|cas[ae]|mestiere|decis|appoggia|aiutat|d’accordo|sceglie|scelt|trasfer|paese|matrimon
! Quando ho deciso di partire, mia madre non era d’accordo, ma poi ha capito. // Cuando decidí irme, mi madre no estaba de acuerdo, pero luego lo entendió.
! Sì, mi hanno sempre aiutato, anche quando ho cambiato lavoro. // Sí, siempre me han ayudado, incluso cuando cambié de trabajo.
~ capito|poi => Spero che succeda anche con i miei. // Espero que pase también con los míos.
~ sempre => Sei fortunato, non è così comune. // Tienes suerte, no es tan común.
~ => I genitori si preoccupano, è il loro lavoro. // Los padres se preocupan, es su trabajo.
> E se fra un anno mi pento? // ¿Y si dentro de un año me arrepiento?
? Anímalo: di qué podría hacer en ese caso.
= ánimo :: non |tranquill|almeno|sbagli|normale|importante|coraggio|succed|meglio|provat|grave|imparat|tutti
= qué podría hacer :: potrai|puoi|potresti|torn|cerch|ricominc|cambi|sempre|trover|imparat|altro|nuov|riprov
! Non è grave: potrai sempre cercare un altro lavoro. // No es grave: siempre podrás buscar otro trabajo.
! Almeno ci avrai provato, e potresti ricominciare. // Al menos lo habrás intentado, y podrías empezar de nuevo.
~ provat => È vero: peggio non provarci. // Es verdad: peor es no intentarlo.
~ => Dovresti fare lo psicologo! // ¡Deberías ser psicólogo!
> Va bene, domani parlo con il capo. Mi dai un ultimo consiglio? // Vale, mañana hablo con el jefe. ¿Me das un último consejo?
? Dale un consejo para la conversación.
= un consejo :: sii|stai|non |parla|di’|digli|dovresti|resta|ricord|prepar|chied|spiega|cerca|respira|sorridi|ti consiglio|pensa
! Resta calmo e spiega bene i tuoi motivi. // Mantén la calma y explica bien tus motivos.
! Non arrabbiarti e prepara quello che vuoi dire. // No te enfades y prepara lo que quieres decir.
~ calm|arrabbi|respira => Calmo… ci proverò. Forse. // Calmado… lo intentaré. Quizá.
~ => Me lo scrivo sulla mano! // ¡Me lo escribo en la mano!
< Ti racconto tutto domani. Grazie! // Mañana te lo cuento todo. ¡Gracias!
#C 4 // Troppi turisti? // ¿Demasiados turistas? // Elena, la guida // guida // tu // Elena enseña Florencia y quiere tu opinión sobre el turismo. De tú, pero con argumentos.
> Ogni anno arrivano milioni di turisti. Secondo te è un bene o un male per la città? // Cada año llegan millones de turistas. ¿Crees que es bueno o malo para la ciudad?
? Da tu opinión con un argumento a favor y otro en contra.
= tu opinión :: secondo me|credo|penso|a mio|dipende|per me|direi|sono convint|mi sembra|trovo
= dos lados :: da un lato|dall’altr|ma_|pero|anche se|invece|tuttavia|d’altra|sia
! Secondo me porta lavoro, ma fa salire gli affitti. // En mi opinión trae trabajo, pero hace subir los alquileres.
! Dipende: da un lato aiuta l’economia, dall’altro svuota il centro. // Depende: por un lado ayuda a la economía, por otro vacía el centro.
~ affitt|cas[ae]|svuot => Infatti: nel mio palazzo sono rimasta l’unica residente. // Así es: en mi edificio solo quedo yo como vecina.
~ => Capisco. È proprio questo il dilemma. // Entiendo. Ese es justo el dilema.
> C’è chi propone un biglietto d’ingresso per i turisti. Saresti d’accordo? // Hay quien propone cobrar entrada a los turistas. ¿Estarías de acuerdo?
? Di si estás de acuerdo y qué consecuencia tendría.
= acuerdo o desacuerdo :: d’accordo|contrari|favorevol|si_|no_|ingiust|giust|sbagliat|assurd|dipende|non mi convince|buona idea
= la consecuencia :: perche|cosi|potrebbe|sarebbe|se_|altrimenti|solo i ricchi|soldi|meno|penso che|rischi|servirebbe
! Sono contrario, perché così viaggerebbero solo i ricchi. // Estoy en contra, porque así solo viajarían los ricos.
! Sarei d’accordo, se i soldi servissero per i residenti. // Estaría de acuerdo si el dinero fuera para los vecinos.
~ contrari|no_|ingiust|sbagliat|ricchi => È un’obiezione seria: la bellezza non dovrebbe avere un prezzo. // Es una objeción seria: la belleza no debería tener precio.
~ => A patto che i soldi vengano spesi bene, però. // Siempre que el dinero se gaste bien, claro.
+
> E gli appartamenti per turisti, li vieteresti? // ¿Y los pisos turísticos, los prohibirías?
? Di si los prohibirías o los limitarías, y por qué.
= la medida :: viet|limit|no_|si_|lascer|ridurr|controll|permett|numero|tass
= por qué :: perche|cosi|altrimenti|se_|affitt|resident|famigli|liber|bisogn|chi
! Non li vieterei, ma ne limiterei il numero, perché mancano le case. // No los prohibiría, pero limitaría su número, porque faltan viviendas.
! Sì, altrimenti i residenti non trovano più casa. // Sí, si no los vecinos ya no encuentran casa.
~ => Molte città stanno provando proprio questo. // Muchas ciudades están probando justo eso.
> Tu, quando viaggi, come ti comporti? // ¿Tú cómo te comportas cuando viajas?
? Describe cómo viajas y algo que intentas evitar.
= cómo viajas :: viaggi|cerco|preferisco|di solito|visit|mangio|dormo|cammin|parlo|resto|scelgo|vado
= algo que evitas :: evit|non |mai|invece|senza|piuttosto|lontano|tranne
! Cerco di evitare l’alta stagione e mangio dove vanno gli abitanti. // Intento evitar la temporada alta y como donde va la gente de allí.
! Preferisco restare di più in un posto, invece di correre da un museo all’altro. // Prefiero quedarme más en un sitio, en vez de correr de un museo a otro.
~ => Magari fossero tutti così! // ¡Ojalá fueran todos así!
> Ti è mai capitato di sentirti fuori posto in un luogo turistico? // ¿Alguna vez te has sentido fuera de lugar en un sitio turístico?
? Cuenta una experiencia en pasado y cómo te sentiste.
= la experiencia :: ho |sono |era|ero|eravamo|una volta|mi e |c’era|abbiamo|siamo|mai
= cómo te sentiste :: sentit|sembrava|imbarazz|a disagio|stanc|delus|arrabbiat|mi ha|vergogn|strano|triste|folla|gente|sent
! Sì, a Parigi c’era così tanta gente che mi sono sentita un numero. // Sí, en París había tanta gente que me sentí un número.
! Una volta ho fotografato una festa e poi mi sono vergognato. // Una vez fotografié una fiesta y luego me dio vergüenza.
~ vergogn|foto => Rendersene conto è già viaggiare meglio. // Darse cuenta ya es viajar mejor.
~ => Ti capisco, succede anche a me, che ci vivo. // Te entiendo, me pasa también a mí, que vivo aquí.
> Un’altra idea: mandare i turisti in quartieri meno conosciuti. Funzionerebbe? // Otra idea: mandar a los turistas a barrios menos conocidos. ¿Funcionaría?
? Da una ventaja y un riesgo de la idea.
= la ventaja :: aiut|vantagg|negozi|meno|scopr|guadagn|lavoro|respir|funziona|economia|distribu|allegger|permett|bene|piacer
= el riesgo :: ma_|pero|rischi|tuttavia|anche li|affitt|problem|spost|rumor|resident|solo|stess|fini
! Alleggerirebbe il centro, ma si rischia di spostare soltanto il problema. // Aligeraría el centro, pero se corre el riesgo de solo trasladar el problema.
! I negozi guadagnerebbero di più, però anche lì salirebbero gli affitti. // Las tiendas ganarían más, pero allí también subirían los alquileres.
~ spost|stess => È quello che temo: nascondere la polvere sotto un altro tappeto. // Es lo que me temo: esconder el polvo debajo de otra alfombra.
~ => Bisognerebbe farlo insieme agli abitanti, non al posto loro. // Habría que hacerlo con los vecinos, no en su lugar.
> Io vivo di turismo. Sono ipocrita a criticarlo? // Yo vivo del turismo. ¿Soy hipócrita por criticarlo?
? Tranquilízala o critícala, con un motivo.
= tu respuesta :: no_|si_|ipocri|non credo|per niente|affatto|un po|anzi|contraddi|direi|secondo me|capisco|normale
= el motivo :: perche|proprio|chi |conosc|si puo|anche se|vivere|lavor|miglior|visto che|dato che|critic|tutti
! Per niente: proprio perché lo conosci da dentro, puoi criticarlo. // Para nada: precisamente porque lo conoces desde dentro, puedes criticarlo.
! Un po’ sì, ma tutti viviamo di qualche contraddizione. // Un poco sí, pero todos vivimos de alguna contradicción.
~ contraddi|un po => Almeno la mia contraddizione ha una bella vista. // Al menos mi contradicción tiene buenas vistas.
~ => Grazie. Lo ripeterò al prossimo gruppo di cinquanta persone. // Gracias. Se lo repetiré al próximo grupo de cincuenta personas.
> Se fossi sindaco o sindaca per un giorno, che cosa cambieresti? // Si fueras alcalde o alcaldesa por un día, ¿qué cambiarías?
? Propón una medida concreta con el condicional y justifícala.
= la propuesta :: cambierei|farei|vieterei|creerei|metterei|darei|limiterei|aprirei|chiuderei|investirei|aumenterei|costruirei|proporrei|obbligherei|ridurrei|toglierei
= la justificación :: perche|cosi|in modo|affinche|per |visto che|dato che
! Darei case a prezzi bassi alle famiglie, in modo che possano restare in centro. // Daría viviendas baratas a las familias, para que puedan quedarse en el centro.
! Chiuderei il centro alle auto, così si respirerebbe meglio. // Cerraría el centro a los coches, así se respiraría mejor.
~ cas[ae]|famigli => Ti voterei subito. // Te votaría enseguida.
~ => Ambizioso! Ma un giorno solo non basterebbe. // ¡Ambicioso! Pero no bastaría con un solo día.
< È stato un piacere discutere con te. Alla prossima visita! // Ha sido un placer debatir contigo. ¡Hasta la próxima visita!
#C 4 // Un vicino rumoroso // Un vecino ruidoso // Ugo, il campanaro // campanaro // lei // Vives junto al campanario y no puedes dormir. Hablas con Ugo para llegar a un acuerdo. De usted.
> Buongiorno! Mi hanno detto che voleva parlarmi. // ¡Buenos días! Me han dicho que quería hablar conmigo.
? Explica el problema con educación.
= el problema :: campan|dorm|rumore|svegli|sonno|suon|notte|mattina|presto
= la cortesía :: mi scusi|mi dispiace|volevo|vorrei|purtroppo|non vorrei|se possibile|capisco|mi permett|scusi|buongiorno
! Mi scusi se la disturbo, ma le campane mi svegliano alle sei. // Perdone que le moleste, pero las campanas me despiertan a las seis.
! Volevo parlarle del rumore: purtroppo non riesco a dormire. // Quería hablarle del ruido: por desgracia no consigo dormir.
~ => Ah, le campane! Le suono da quarant’anni, sa? // ¡Ah, las campanas! Las toco desde hace cuarenta años, ¿sabe?
> Nessuno si è mai lamentato. Da quanto tempo abita qui? // Nunca se ha quejado nadie. ¿Cuánto hace que vive aquí?
? Contesta y di por qué para ti es importante descansar.
= desde cuándo :: da |mes|ann|settiman|appena|poco|trasferit|giorn
= por qué es importante :: lavor|turn|bambin|dorm|salute|malat|stanc|devo|esam|studi|ripos|perche|notte
! Da due mesi. Faccio i turni di notte e devo dormire la mattina. // Desde hace dos meses. Hago turnos de noche y tengo que dormir por la mañana.
! Mi sono trasferita da poco e ho un bambino piccolo. // Me mudé hace poco y tengo un niño pequeño.
~ bambin => Ah, un bambino! Allora la cosa cambia. // ¡Ah, un niño! Entonces la cosa cambia.
~ => Capisco. Il lavoro è lavoro. // Entiendo. El trabajo es el trabajo.
> Però le campane fanno parte della tradizione. Non le pare? // Pero las campanas forman parte de la tradición. ¿No le parece?
? Reconoce su parte de razón, pero defiende la tuya.
= reconocer :: ha ragione|capisco|e vero|certo|sono d’accordo|rispett|non dico|mi rendo conto|si_|sicuramente|lo so
= defender lo tuyo :: ma_|pero|tuttavia|anche se|comunque|eppure|d’altra|non significa
! Ha ragione, però si potrebbe rispettare anche il riposo. // Tiene razón, pero también se podría respetar el descanso.
! Capisco che sia una tradizione, ma alle sei è troppo presto. // Entiendo que sea una tradición, pero a las seis es demasiado temprano.
~ => Mmm. Lei sa discutere, devo ammetterlo. // Mmm. Sabe usted discutir, tengo que admitirlo.
> E allora che cosa propone? // ¿Y entonces qué propone?
? Propón una solución concreta (con «potrebbe», «si potrebbe» o «se»).
= la propuesta :: potrebbe|potremmo|si potrebbe|propong|proporrei|se_|magari|basterebbe|perche non|sarebbe|vorrei che
= el detalle :: [0-9]|alle|dalle|dopo|solo|domenica|piano|meno|piu tardi|sabato|volume|volt|nove|otto|sett
! Si potrebbe cominciare alle otto, almeno nei giorni feriali? // ¿Se podría empezar a las ocho, al menos los días laborables?
! Perché non suona solo la domenica mattina? // ¿Por qué no toca solo los domingos por la mañana?
~ solo|domenica => Solo la domenica? Lei mi spezza il cuore! Facciamo tre giorni. // ¿Solo los domingos? ¡Me parte el corazón! Dejémoslo en tres días.
~ => Alle otto… si può fare, ne parlo con il parroco. // A las ocho… se puede hacer, lo hablo con el párroco.
+
> Il parroco non vorrà mai. Come lo convincerebbe? // El párroco no querrá nunca. ¿Cómo lo convencería?
? Di qué le dirías o qué le ofrecerías al párroco.
= el argumento :: direi|dirgli|spiegherei|offrirei|farei|porterei|scriverei|chiederei|parlerei|inviterei|proporrei|raccoglierei|gli 
! Gli spiegherei che anche i vicini vogliono bene al campanile. // Le explicaría que los vecinos también quieren al campanario.
! Raccoglierei le firme del quartiere e gliele porterei di persona. // Recogería firmas del barrio y se las llevaría en persona.
~ firm|scriv => Una raccolta di firme? Qui non si è mai vista! // ¿Una recogida de firmas? ¡Aquí nunca se ha visto!
~ => Con quel tono potrebbe anche funzionare. // Con ese tono podría incluso funcionar.
> Mio nonno suonava le stesse campane. Lei ha qualche tradizione di famiglia? // Mi abuelo tocaba las mismas campanas. ¿Usted tiene alguna tradición familiar?
? Cuenta una tradición de tu familia y si la sigues.
= la tradición :: nonn|famiglia|natale|pranz|domenic|ogni|cucin|tradizion|festa|cena|mia madre|mio padre|raccont|cantav|giocav|estate
= si la sigues :: ancora|sempre|ormai|non piu|continu|oggi|adesso|purtroppo|smess|da quando|pero|ma_|tuttora
! Ogni Natale mia nonna preparava i dolci, e io continuo a farli. // Cada Navidad mi abuela preparaba los dulces, y yo sigo haciéndolos.
! La domenica pranzavamo tutti insieme, ma ormai siamo lontani. // Los domingos comíamos todos juntos, pero ya estamos lejos.
~ lontan|ormai|non piu|smess => Le tradizioni si possono sempre riprendere, sa? // Las tradiciones siempre se pueden retomar, ¿sabe?
~ => Allora mi capisce: certe cose non si fanno per abitudine, ma per amore. // Entonces me entiende: ciertas cosas no se hacen por costumbre, sino por amor.
> Se smettessi di suonare, non crede che il quartiere perderebbe qualcosa? // Si dejara de tocar, ¿no cree que el barrio perdería algo?
? Contesta con una hipótesis: qué se perdería y qué no quieres tú.
= la hipótesis :: perder|mancher|sarebbe|senza|certo|credo|si_|no_|trist|diventer|dispiacer
= lo que no quieres :: non voglio|non vorrei|non chiedo|non le chiedo|ma_|pero|solo|basterebbe|tuttavia|smett|preferir|orar|mai detto
! Certo, sarebbe più triste; infatti non voglio che smetta, vorrei solo un altro orario. // Claro, sería más triste; de hecho no quiero que lo deje, solo querría otro horario.
! Perderebbe la sua voce. Non le chiedo il silenzio, ma un po’ di sonno. // Perdería su voz. No le pido silencio, sino un poco de sueño.
~ voce|silenz => «La sua voce»… Questa me la scrivo in campanile. // «Su voz»… Esa me la escribo en el campanario.
~ => Allora siamo più d’accordo di quanto pensassi. // Entonces estamos más de acuerdo de lo que pensaba.
> Affare fatto. Ma lei, in cambio, che cosa mi promette? // Trato hecho. Pero usted, a cambio, ¿qué me promete?
? Promete algo (en futuro) y cierra con cordialidad.
= la promesa :: promett|verr|porter|offrir|salir|far|aiuter|inviter|sar|ascolter|non mi lament|imparer
! Le prometto che verrò a sentire le campane ogni domenica. // Le prometo que vendré a oír las campanas todos los domingos.
! Le porterò una bottiglia di vino e non mi lamenterò più. // Le llevaré una botella de vino y no me quejaré más.
~ vino|bottiglia|offrir => Con il vino si risolve tutto! // ¡Con vino se arregla todo!
~ => Allora la porto sul campanile: la vista vale quattrocento gradini. // Entonces le subo al campanario: la vista vale cuatrocientos escalones.
< Dorma bene, vicino! // ¡Que duerma bien, vecino!
#C 4 // Spegnere il telefono // Vivir sin móvil // Caterina // caterina // tu // Caterina lleva un mes sin móvil y te cuenta su experimento. De tú.
> Da un mese vivo senza smartphone. Tu ci riusciresti? // Llevo un mes viviendo sin móvil. ¿Tú serías capaz?
? Di si serías capaz y qué sería lo más difícil.
= si serías capaz :: riuscirei|no_|si_|forse|non credo|impossibile|potrei|mai|dipende|ce la farei|magari
= lo más difícil :: difficil|mancher|senza|lavor|mappe|foto|messagg|perche|amic|famigli|musica|noia|strada
! Non credo: mi mancherebbero le mappe, perché mi perdo sempre. // No creo: echaría de menos los mapas, porque siempre me pierdo.
! Forse ci riuscirei, ma sarebbe difficile per il lavoro. // Quizá lo lograría, pero sería difícil por el trabajo.
~ mappe|strada|perd => Io adesso chiedo ai passanti: funziona ancora! // Yo ahora pregunto a la gente: ¡todavía funciona!
~ => Lo pensavo anch’io, prima di provare. // Yo también lo pensaba, antes de probar.
> All’inizio mi sembrava che mi mancasse un braccio. Quante ore al giorno lo usi, tu? // Al principio me parecía que me faltaba un brazo. ¿Cuántas horas al día lo usas tú?
? Calcula cuánto lo usas y di para qué sobre todo.
= cuánto :: [0-9]|or[ae]|troppo|poco|minut|sempre|tre_|due|quattr|mezz|cinque
= para qué :: per |soprattutto|messagg|lavor|video|music|notizie|social|legg|guard|gioc|chiam|foto
! Almeno tre ore, soprattutto per i messaggi. // Al menos tres horas, sobre todo para los mensajes.
! Troppo: lo guardo appena mi sveglio per leggere le notizie. // Demasiado: lo miro en cuanto me despierto para leer las noticias.
~ troppo|sempre|cinque|quattr => Almeno sei sincero o sincera. È il primo passo! // Al menos eres sincero o sincera. ¡Es el primer paso!
~ => Meno della media, complimenti. // Menos que la media, enhorabuena.
> La cosa più bella è che ho ricominciato ad annoiarmi. Ti sembra assurdo? // Lo mejor es que he vuelto a aburrirme. ¿Te parece absurdo?
? Reacciona y di para qué puede servir aburrirse.
= tu reacción :: no_|si_|assurd|capisco|per niente|un po|strano|affatto|anzi|hai ragione|interessant|ti invidio
= para qué sirve :: pens|ide[ae]|creativ|ripos|legg|serv|fantasia|ment|aiut|perche|tempo|ascolt|osserv
! Per niente: quando ci si annoia, vengono le idee migliori. // Para nada: cuando uno se aburre, llegan las mejores ideas.
! Un po’ sì, ma capisco che serva a riposare la mente. // Un poco sí, pero entiendo que sirva para descansar la mente.
~ => Ho perfino ripreso a disegnare. // Hasta he vuelto a dibujar.
> Gli amici, però, si arrabbiano perché non rispondo. Hanno ragione? // Pero los amigos se enfadan porque no contesto. ¿Tienen razón?
? Opina y propón un término medio.
= tu opinión :: secondo me|hanno|un po|no_|si_|capisco|credo|penso|dipende|torto
= un término medio :: potresti|dovresti|telefon|avvis|almeno|una volta|scriv|mail|incontr|chiam|lettera|spiega|se_|basterebbe
! Un po’ sì: potresti avvisarli che rispondi solo la sera. // Un poco sí: podrías avisarles de que solo contestas por la noche.
! Secondo me no, ma dovresti telefonargli almeno una volta a settimana. // En mi opinión no, pero deberías llamarlos al menos una vez por semana.
~ lettera|cartolin => Una lettera! Questa sì che è un’idea. // ¡Una carta! Eso sí que es una idea.
~ => Mi sembra un buon compromesso. // Me parece un buen término medio.
+
> Mio figlio di dodici anni ne vuole uno. Tu glielo compreresti? // Mi hijo de doce años quiere uno. ¿Tú se lo comprarías?
? Decide y pon una condición o da una razón.
= la decisión :: comprerei|no_|si_|aspetterei|dipende|forse|mai|glielo
= la condición o razón :: se_|a patto|purche|solo|prima|perche|regol|or[ae]|troppo|amic|senza|quando
! Glielo comprerei, a patto che non lo usi a tavola. // Se lo compraría, siempre que no lo use en la mesa.
! Aspetterei ancora, perché a dodici anni è troppo presto. // Esperaría más, porque a los doce años es demasiado pronto.
~ aspetterei|no_|mai|presto => Vallo a dire a lui! // ¡Ve a decírselo a él!
~ => Regole chiare, sono d’accordo. // Reglas claras, estoy de acuerdo.
> In treno, la settimana scorsa, ho parlato due ore con uno sconosciuto. Quando è stata l’ultima volta che ti è successo? // En el tren, la semana pasada, hablé dos horas con un desconocido. ¿Cuándo te pasó a ti por última vez?
? Cuenta cuándo fue y de qué hablasteis, o por qué no te pasa.
= cuándo :: fa_|scors|ann[io]|mes[ei]|settiman|ieri|estate|mai|volta|ricordo|sempre|quando|giorn
= de qué o por qué :: parl|di_|perche|raccont|viagg|lavoro|timid|telefon|famigli|cuffi|discus|chiacchier|chies
! L’estate scorsa, in aereo: una signora mi ha raccontato tutta la sua vita. // El verano pasado, en avión: una señora me contó toda su vida.
! Non mi succede mai, perché ho sempre le cuffie. // No me pasa nunca, porque siempre llevo los auriculares.
~ mai|cuffi|timid => Togliti le cuffie una volta: è un esperimento gratuito. // Quítate los auriculares una vez: es un experimento gratis.
~ => Ecco, queste storie non si trovano in nessuna app. // Ves, esas historias no se encuentran en ninguna aplicación.
> Però ammetto che a volte mi sento tagliata fuori. C’è qualcosa che ti farebbe tornare indietro, al mio posto? // Pero admito que a veces me siento excluida. ¿Hay algo que te haría dar marcha atrás en mi lugar?
? Di qué te haría volver al móvil, o por qué no volverías.
= qué te haría volver o no :: torner|emergenz|famigli|figli|lavor|foto|niente|amic|gruppo|se_|mappe|solitudin|scuola|banca|resister
= la razón :: perche|se_|solo|altrimenti|ormai|quando|senza|non |per |ma_
! Tornerei indietro solo per un’emergenza in famiglia. // Solo volvería atrás por una emergencia familiar.
! Niente: se gli amici sono veri, ti cercano lo stesso. // Nada: si los amigos son de verdad, te buscan igualmente.
~ amic|veri => È quello che mi ripeto la domenica sera. // Es lo que me repito los domingos por la noche.
~ famigli|emergenz|figli => Infatti ho tenuto il telefono fisso. Mia madre è felicissima. // De hecho, he conservado el teléfono fijo. Mi madre está encantada.
~ => Ci penserò, ma senza cercare la risposta su internet. // Lo pensaré, pero sin buscar la respuesta en internet.
> Ti sfido: un fine settimana senza telefono. Accetti? // Te reto: un fin de semana sin móvil. ¿Aceptas?
? Acepta o rechaza el reto y di qué harías en ese tiempo.
= aceptar o no :: accett|si_|no_|ci sto|va bene|sfida|preferisco|volentieri|magari|d’accordo|non posso
= qué harías :: legger|andr|far|dormir|uscir|cucin|passegg|cammin|scriver|inviter|visiter|approfitt|perche|guarder
! Accetto! Andrei in montagna e leggerei un libro intero. // ¡Acepto! Iría a la montaña y leería un libro entero.
! Ci sto, ma solo la domenica: farei una lunga passeggiata. // Me apunto, pero solo el domingo: daría un largo paseo.
~ no_|non posso|preferisco => Va bene, per ora ti lascio tranquillo. // Vale, por ahora te dejo en paz.
~ => Lunedì voglio un racconto dettagliato… a voce! // El lunes quiero un relato detallado… ¡de viva voz!
< Allora a lunedì, e niente messaggi! // ¡Pues hasta el lunes, y nada de mensajes!
#C 4 // Una ricetta di famiglia // Una receta de familia // Nonna Fosca // fosca // lei // Nonna Fosca quiere aprender un plato de tu país. Explícaselo paso a paso. De usted.
> Mi insegni un piatto del suo paese! Come si chiama? // ¡Enséñeme un plato de su país! ¿Cómo se llama?
? Di el plato y cuándo se come.
= el plato :: si chiama|paella|tortilla|tacos|arepa|gazpacho|ceviche|asado|empanad|croc|cocido|guacamole|piatto|mole|zuppa|torta|riso|frittata
= cuándo se come :: si mangia|domenica|festa|estate|inverno|natale|sempre|di solito|quando|famiglia|ogni|pranzo|cena|tutti
! Si chiama tortilla: è una frittata di patate che si mangia sempre. // Se llama tortilla: es una tortilla de patatas que se come siempre.
! La paella: di solito si prepara la domenica, in famiglia. // La paella: normalmente se prepara los domingos, en familia.
~ => Mi viene già l’acquolina in bocca. // Ya se me hace la boca agua.
> Che ingredienti ci vogliono? // ¿Qué ingredientes hacen falta?
? Di al menos tres ingredientes.
= los ingredientes :: patat|uov|cipoll|riso|olio|sale|pomodor|carne|pollo|pesce|farina|latte|burro|aglio|peperon|verdur|mais|fagiol|formagg|limon|zucchero|zafferano
= varios :: e_|con |piu|anche|poi|un po
! Ci vogliono patate, uova, cipolla e olio buono. // Hacen falta patatas, huevos, cebolla y aceite bueno.
! Servono riso, pollo, pomodoro e un po’ di zafferano. // Hacen falta arroz, pollo, tomate y un poco de azafrán.
~ cipoll => La cipolla ce la metto sempre anch’io. // La cebolla la pongo siempre yo también.
~ => Bene, è tutta roba che ho in casa. // Bien, todo eso lo tengo en casa.
> E come si prepara? Mi spieghi con calma. // ¿Y cómo se prepara? Explíquemelo con calma.
? Explica dos pasos en orden (prima, poi, infine).
= el orden :: prima|poi|dopo|infine|quindi|quando|alla fine|mentre|una volta
= las acciones :: tagli|frigg|cuoc|mescol|mett|aggiung|bolli|sbatt|gir|soffrigg|pel|si fa|si fanno|lasci|serv|lav
! Prima si tagliano e si friggono le patate, poi si aggiungono le uova sbattute. // Primero se cortan y se fríen las patatas, luego se añaden los huevos batidos.
! Si soffrigge il pollo; dopo si aggiunge il riso e si lascia cuocere. // Se sofríe el pollo; después se añade el arroz y se deja cocer.
~ frigg|soffrigg => Fritto è buono tutto, anche una ciabatta! // Frito está bueno todo, ¡hasta una zapatilla!
~ => Aspetti, aspetti, che prendo nota. // Espere, espere, que tomo nota.
> E se sbaglio qualcosa? Qual è l’errore da non fare? // ¿Y si me equivoco en algo? ¿Cuál es el error que no hay que cometer?
? Adviértele de un error y di qué pasaría.
= la advertencia :: non |attent|mai|troppo|evit|bisogna|importante|deve|stia
= la consecuencia :: se_|altrimenti|diventa|sennò|senno|bruci|perche|si rompe|secc|cosi|attacca|perde
! Non deve girarla troppo presto, altrimenti si rompe. // No hay que darle la vuelta demasiado pronto, si no se rompe.
! Stia attenta al fuoco: se è troppo alto, il riso si brucia. // Tenga cuidado con el fuego: si está muy alto, el arroz se quema.
~ bruci|fuoco => Come mio marito con il caffè. // Como mi marido con el café.
~ => Me ne ricorderò, glielo prometto. // Me acordaré, se lo prometo.
+
> Chi le ha insegnato a cucinare? // ¿Quién le enseñó a cocinar?
? Cuenta quién te enseñó (o que aprendiste solo) con un recuerdo.
= quién :: madre|nonn|padre|sol[oa]|nessuno|zi[ao]|internet|sorell|amic|marito|moglie|fratell|video|mamma
= el recuerdo :: insegnat|imparat|guardav|quando|ero|faceva|cucinav|aiutav|ricord|era|diceva|mai
! Mia nonna: quando ero piccola la guardavo cucinare per ore. // Mi abuela: cuando era pequeña la miraba cocinar durante horas.
! Ho imparato da solo, guardando i video. // Aprendí solo, viendo vídeos.
~ nonn => Le nonne sono la migliore università. // Las abuelas son la mejor universidad.
~ => Si impara sempre da qualcuno, anche sbagliando. // Siempre se aprende de alguien, aunque sea equivocándose.
> Mio marito dice che la cucina straniera è tutta piccante. Come lo convinco? // Mi marido dice que toda la cocina extranjera es picante. ¿Cómo lo convenzo?
? Desmonta el tópico y da un argumento para convencerlo.
= desmontar el tópico :: non e vero|luogo comune|non tutt|pregiudiz|in realta|sbagli|non e |niente|dipende|piccante|esager
= el argumento :: assaggi|prov|gli dica|ad esempio|molti|piatt|basta|potrebbe|solo|quasi|invece|perche|glielo|dolc|cucin
! Non è vero, è un luogo comune: gli faccia assaggiare questo e vedrà. // No es verdad, es un tópico: dele a probar esto y verá.
! Non è affatto piccante; anzi, molti piatti sono più delicati dei vostri. // No es nada picante; es más, muchos platos son más suaves que los vuestros.
~ assaggi|prov => Lo farò a occhi chiusi… i suoi, naturalmente. // Lo haré con los ojos cerrados… los suyos, claro.
~ => Glielo dico, ma lui crede solo alla sua forchetta. // Se lo digo, pero él solo cree a su tenedor.
> E se volessi farla più leggera, che cosa cambierebbe? // Y si quisiera hacerla más ligera, ¿qué cambiaría?
? Propón un cambio en la receta o defiende la original.
= tu postura :: cambierei|metterei|userei|toglierei|niente|mai|potrebbe|si puo|non |meno|al posto|senza|sostitu
= el detalle :: olio|sale|forno|burro|carne|verdur|uov|patat|ricetta|sapor|origin|frig|pan|zucchin|grass|formagg|quantit|nonna
! La cuocerei al forno al posto di friggerla, e userei meno olio. // La haría al horno en vez de freírla, y usaría menos aceite.
! Non cambierei niente: mia nonna non me lo perdonerebbe! // No cambiaría nada: ¡mi abuela no me lo perdonaría!
~ nonna|niente|mai => Giustissimo: la dieta comincia sempre lunedì. // Muy bien dicho: la dieta siempre empieza el lunes.
~ => Il medico sarà contento, io un po’ meno. // El médico estará contento, yo un poco menos.
> Domenica la provo. Se viene male, di chi è la colpa? // El domingo la pruebo. Si sale mal, ¿de quién es la culpa?
? Contesta con humor y ofrécete a ayudar.
= la respuesta :: colpa|mia|sua|nostra|nessuno|ricetta|patat|fuoco|uov|forno|pentola|riso
= ofrecer ayuda :: aiut|vengo|verr|posso|chiam|insieme|telefon|se vuole|assaggi|le do|la faccio|porto
! La colpa sarà delle patate! Ma se vuole, vengo ad aiutarla. // ¡La culpa será de las patatas! Pero si quiere, voy a ayudarla.
! Mia, naturalmente: mi chiami e la cuciniamo insieme. // Mía, naturalmente: llámeme y la cocinamos juntos.
~ => Allora è invitato: alle dodici in punto! // Entonces está invitado: ¡a las doce en punto!
< Grazie, tesoro. Io in cambio le insegno la ribollita! // Gracias, tesoro. ¡Yo a cambio le enseño la ribollita!
`;
