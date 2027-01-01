'use strict';
// ============================================================
//  TEXTOS CORTOS: temas para escribir, de A1 a B1 (los de B2 a C2, en temi2.js; la mecánica, en scrivere.js). Textos propios.
//  #nivel // título // en español // tipo // trato (tu, lei o libre) // frases mínimas // situación
//  =  idea que se pide :: patrón que la reconoce (como en chiacchiere.js: comienzos de palabra; «_» es el final)
//  *  reto: estructura del nivel :: patrón
//  +  expresión útil // español
//  !  frase del modelo // traducción
//  Añadir siempre al final de cada nivel: el orden da el identificador que guarda la partida.
// ============================================================
const TEMI_TEXT = `
#1 // Mi presento // Preséntate // 👋 Presentación // tu // 3 // Es tu primer día en una clase de italiano. Escribe unas líneas para tus compañeros.
= tu nombre :: mi chiamo|sono [a-z]+_|il mio nome
= de dónde eres o dónde vives :: sono di_|vengo d|vivo|abito|sono spagnol|sono messican|sono argentin|sono colombian|sono cilen|sono peruvian|spagna|messico|argentina|colombia|cile|peru
= algo que te gusta o haces :: mi piac|amo_|adoro|studio|lavoro|faccio|leggo|gioco|ascolto|suono
* mi piace + infinitivo :: mi piace [a-z]+(?:are|ere|ire)_
+ mi chiamo… // me llamo…
+ vengo da… // vengo de…
+ abito a… // vivo en… (ciudad)
+ piacere! // ¡encantado!
! Ciao a tutti! Mi chiamo Ana. // ¡Hola a todos! Me llamo Ana.
! Sono spagnola e abito a Roma. // Soy española y vivo en Roma.
! Mi piace cucinare e ascoltare musica italiana. // Me gusta cocinar y escuchar música italiana.
! Piacere di conoscervi! // ¡Encantada de conoceros!
#1 // La mia famiglia // Mi familia // 📝 Redacción // libre // 3 // La profesora te pide unas líneas sobre tu familia.
= quién hay en tu familia :: madre|padre|mamma|papa_|sorell|fratell|figli|marito|moglie|nonn|zi[oae]_|cugin|genitori|cane_|gatt|compagn
= cómo es alguien o qué hace :: simpatic|alt[oa]_|bass|brav|dolce|gentil|allegr|seri[oa]|giovan|anzian|bell|lavora|studia|insegna|cucina|e un|ha [a-z]+ anni|divertent|tranquill|insegnant|medic|student
* ha … anni (la edad con avere) :: h(?:a|o|anno) [a-z0-9]+ anni_
+ mia madre, mio padre // mi madre, mi padre (sin artículo)
+ si chiama… // se llama…
+ lavora in… // trabaja en…
+ è molto simpatico // es muy simpático
! Nella mia famiglia siamo in quattro. // En mi familia somos cuatro.
! Mia madre è insegnante e mio padre lavora in banca. // Mi madre es profesora y mi padre trabaja en un banco.
! Mio fratello ha quindici anni ed è molto simpatico. // Mi hermano tiene quince años y es muy simpático.
! La domenica mangiamo tutti insieme. // Los domingos comemos todos juntos.
#1 // La mia giornata // Mi día // 📝 Redacción // libre // 3 // Cuenta cómo es un día normal para ti.
= una hora o un momento :: all[ae] |mattin|pomeriggi|sera|notte|presto|tardi|mezzogiorno|dopo|prima|poi_
= qué haces :: mi alzo|mi svegli|faccio|lavoro|vado|mangio|pranzo|ceno|torno|studio|dormo|esco|prendo|guardo|leggo|comincio|finisco
= cómo terminas el día :: cen|sera|notte|letto|dorm|torno|casa|guardo|leggo|finisc|film|serie
* un verbo reflexivo: mi alzo, mi sveglio… :: mi (?:alzo|sveglio|lavo|vesto|preparo|riposo|addormento)_
+ mi alzo alle sette // me levanto a las siete
+ faccio colazione // desayuno
+ vado al lavoro // voy al trabajo
+ vado a letto // me acuesto
! Mi alzo alle sette e faccio colazione con un caffè. // Me levanto a las siete y desayuno un café.
! Alle nove vado al lavoro in autobus. // A las nueve voy al trabajo en autobús.
! La sera ceno a casa e guardo una serie. // Por la noche ceno en casa y veo una serie.
! Vado a letto verso le undici. // Me acuesto hacia las once.
#1 // Ci vediamo sabato? // El plan del sábado // 📱 Mensaje // tu // 3 // Escribe a una amiga para proponerle un plan.
= el plan :: andiamo|mangi|cen|cinema|film|museo|mare|parco|pizza|caff|passeggi|concerto|mercato|festa|giro_|visit|gelat|partita|vieni
= la propuesta :: ti va|vuoi|andiamo|vieni|che ne dici|facciamo|sei liber|puoi|perche non
= cuándo o dónde quedáis :: alle_|all'|sabato|domenica|venerdi|domani|stasera|davanti|stazione|piazza|in centro|a casa
* ti va di…? :: ti va di_
+ sei libera sabato? // ¿estás libre el sábado?
+ ti va di…? // ¿te apetece…?
+ ci vediamo alle… // nos vemos a las…
+ fammi sapere // dime algo
! Ciao Chiara! Sei libera sabato sera? // ¡Hola, Chiara! ¿Estás libre el sábado por la noche?
! Ti va di mangiare una pizza in centro? // ¿Te apetece comer una pizza en el centro?
! Ci vediamo alle otto davanti alla stazione. // Nos vemos a las ocho delante de la estación.
! Fammi sapere, un bacio! // Dime algo, ¡un beso!
#1 // Il mio piatto preferito // Mi plato favorito // 📝 Redacción // libre // 3 // Un amigo italiano quiere saber qué te gusta comer.
= qué te gusta :: mi piac|preferit|adoro|amo_|il mio piatto
= cómo es o qué lleva :: con_|buon|dolce|fresc|cald|fredd|salat|piccant|legger|pomodor|formaggi|carne|pesce|verdur|uov|ris[oi]|semplic|patat|cipoll|pasta|olio
= cuándo o dónde lo comes :: domenica|sabato|sera|pranzo|cena|a casa|ristorante|estate|inverno|sempre|spesso|ogni|da mia|nonna|quando|settimana|weekend
* mi piacciono + plural :: mi piacciono
+ il mio piatto preferito è… // mi plato favorito es…
+ è fatto con… // se hace con…
+ buonissimo // buenísimo
+ di solito // normalmente
! Il mio piatto preferito è la lasagna. // Mi plato favorito es la lasaña.
! È fatta con la pasta, la carne e il pomodoro. // Se hace con pasta, carne y tomate.
! La mangio la domenica a casa di mia nonna. // La como los domingos en casa de mi abuela.
! Mi piacciono molto anche i dolci! // ¡También me gustan mucho los dulces!
#1 // Casa mia // Mi casa // 📱 Mensaje // tu // 3 // Un amigo italiano viene a verte. Descríbele tu casa.
= dónde está o cómo es :: in centro|vicin|lontan|grand|piccol|bell|luminos|tranquill|nuov|vecchi|appartament|al [a-z]+ piano|citta|via_|quartier|modern
= qué hay :: c'e|ci sono|ha_|cucina|bagno|camer|soggiorn|salott|balcon|giardin|divan|stanz|terrazz|letto
= dónde va a dormir o qué le gustará :: dorm|per te|camera|divano|ospit|ti piac|puoi|balcon|vedere|vista|letto
* c’è / ci sono :: c'e_|ci sono_
+ il mio appartamento // mi piso
+ al terzo piano // en el tercer piso
+ c’è un balcone // hay un balcón
+ puoi dormire… // puedes dormir…
! Il mio appartamento è piccolo, ma luminoso. // Mi piso es pequeño, pero luminoso.
! È al terzo piano, vicino alla stazione. // Está en el tercer piso, cerca de la estación.
! C’è una cucina, un bagno e ci sono due camere. // Hay una cocina, un baño y dos habitaciones.
! Puoi dormire nella camera con il balcone. // Puedes dormir en la habitación del balcón.
#1 // Una cartolina // Una postal // 📮 Postal // tu // 3 // Estás de viaje en Italia. Escribe una postal a un amigo.
= dónde estás :: sono a_|sono in_|siamo a_|siamo in_|roma|firenze|venezia|italia|napoli|milano|sicilia
= cómo es o qué tiempo hace :: bell|fa caldo|fa freddo|sole|piove|temp|grand|buon|fantastic|antic|meravigli|stupend
= qué haces o qué has visto :: visit|ved|vist|mangi|cammin|passeggi|compr|bev|faccio|vado|andiamo|foto|domani
* fa caldo, c’è il sole… (el tiempo) :: fa (?:molto |un po' |tanto )?(?:caldo|freddo|bel tempo|brutto)|c'e (?:il )?(?:sole|vento)|piove
+ sono a Firenze // estoy en Florencia
+ fa caldo // hace calor
+ è bellissima // es preciosa
+ tanti saluti! // ¡muchos saludos!
! Caro Luis, sono a Firenze! // Querido Luis: ¡estoy en Florencia!
! La città è bellissima e fa caldo. // La ciudad es preciosa y hace calor.
! Ogni giorno mangio un gelato e visito un museo. // Cada día me como un helado y visito un museo.
! Domani vado a Venezia. Un abbraccio! // Mañana voy a Venecia. ¡Un abrazo!
#1 // Scusa, non posso // Perdona, no puedo ir // 📱 Mensaje // tu // 3 // Un compañero te ha invitado a cenar esta noche y no puedes ir.
= que no puedes :: non posso|non riesco|purtroppo|non vengo
= el motivo :: devo|sto male|lavor|febbre|mal di|ho |stanc|studi|esame|impegn|malat|perche
= otra propuesta o las gracias :: grazie|un'altra|domani|settimana|sabato|domenica|venerdi|ti va|possiamo|altra volta|altro giorno|facciamo
* devo + infinitivo :: devo [a-z]+(?:are|ere|ire|urre)_
+ mi dispiace // lo siento
+ stasera non posso // esta noche no puedo
+ devo lavorare // tengo que trabajar
+ un’altra volta // otra vez, otro día
! Ciao Marco, grazie per l’invito! // Hola, Marco: ¡gracias por la invitación!
! Mi dispiace, ma stasera non posso venire. // Lo siento, pero esta noche no puedo ir.
! Devo studiare perché domani ho un esame. // Tengo que estudiar porque mañana tengo un examen.
! Ti va di cenare insieme sabato? // ¿Te apetece que cenemos juntos el sábado?
#2 // Il diario di ieri // El diario de ayer // 📔 Diario // libre // 4 // Escribe en tu diario qué hiciste ayer.
= cuándo :: ieri|mattin|pomeriggi|sera|all[ae] |dopo|prima|poi_
= qué hiciste, en pasado :: (?:ho|abbiamo|ha|hanno) [a-z]+(?:t|s)[oaie]_|(?:sono|siamo|e) [a-z]+(?:t|s)[oaie]_|ho fatto
= cómo estuvo :: bell|stanc|divert|buon|noios|piaciut|felic|content|brutt|stat[oa]|era
* un pasado con essere: sono andato/a :: (?:sono|siamo) (?:[a-z]+ )?(?:andat|uscit|tornat|stat|arrivat|venut|rimast|entrat|partit)
+ sono andato / andata // fui (hombre / mujer)
+ ho incontrato… // quedé con…, me encontré a…
+ poi… // luego…
+ mi sono divertito / divertita // me lo pasé bien
! Ieri mattina ho dormito fino alle dieci. // Ayer por la mañana dormí hasta las diez.
! Poi sono andata al mercato e ho comprato la frutta. // Luego fui al mercado y compré fruta.
! Nel pomeriggio ho incontrato Sara e abbiamo bevuto un caffè. // Por la tarde quedé con Sara y tomamos un café.
! È stata una bella giornata e mi sono divertita. // Fue un buen día y me lo pasé bien.
#2 // Le mie vacanze // Mis últimas vacaciones // 📝 Redacción // libre // 4 // Cuenta tus últimas vacaciones a la clase.
= adónde fuiste y con quién :: (?:sono|siamo|ero) (?:[a-z]+ )?(?:andat|stat|partit)|con |da sol
= qué hiciste :: (?:ho|abbiamo) [a-z]+|visitat|mangiat|vist|nuotat|cammin|fatto
= cómo era el sitio o el tiempo :: era|faceva|c'era|c'erano|erano|bell|cald|fredd
* un imperfecto: era, faceva, c’era :: (?:era|erano|faceva|c'era|c'erano|avevamo|eravamo|pioveva)_
+ l’estate scorsa // el verano pasado
+ siamo stati una settimana // estuvimos una semana
+ faceva molto caldo // hacía mucho calor
+ la spiaggia era… // la playa era…
! L’estate scorsa sono andato in Sardegna con due amici. // El verano pasado fui a Cerdeña con dos amigos.
! Abbiamo nuotato ogni giorno e abbiamo mangiato molto pesce. // Nadamos todos los días y comimos mucho pescado.
! La spiaggia era bellissima, ma c’era tanta gente. // La playa era preciosa, pero había mucha gente.
! Una sera abbiamo visto un concerto in piazza. // Una noche vimos un concierto en la plaza.
#2 // Un’email all’albergo // Un correo al hotel // 📧 Correo // lei // 4 // Quieres reservar una habitación. Escribe al hotel, de usted.
= qué habitación quieres :: camera|singola|doppia|matrimoniale|stanza
= las fechas o las noches :: nott|dal_|dall'|al_|giugno|luglio|agosto|settembre|maggio|aprile|marzo|ottobre|novembre|dicembre|gennaio|febbraio|giorni|settimana
= una pregunta :: quanto|e compres|e inclus|c'e_|avete|e possibile|a che ora|potrei|posso|si puo
* vorrei + infinitivo :: vorrei [a-z]+(?:are|ere|ire)_
+ Buongiorno, … // Buenos días: …
+ vorrei prenotare… // querría reservar…
+ la colazione è compresa? // ¿está incluido el desayuno?
+ Cordiali saluti // Un cordial saludo
! Buongiorno, vorrei prenotare una camera doppia. // Buenos días: querría reservar una habitación doble.
! Arriviamo il 3 giugno e restiamo quattro notti. // Llegamos el 3 de junio y nos quedamos cuatro noches.
! Quanto costa la camera? La colazione è compresa? // ¿Cuánto cuesta la habitación? ¿Está incluido el desayuno?
! Grazie mille e cordiali saluti, Ana López // Muchas gracias y un cordial saludo, Ana López.
#2 // Da bambino // Cuando era pequeño // 📝 Redacción // libre // 4 // Cuenta cómo era tu vida cuando eras pequeño.
= dónde vivías o con quién :: (?:vivev|abitav|eravamo|stav)|casa|paese|citta|con i miei|nonn|famiglia
= qué hacías :: [a-z]+(?:avo|evo|ivo|avamo|evamo|ivamo)_
= qué te gustaba o qué recuerdo tienes :: mi piacev|ador|amavo|preferi|ricord|volevo|sognavo|odiavo|paura
* da bambino/a o da piccolo/a :: da (?:bambin|piccol|ragazz)[oa]
+ da bambino / da bambina // de pequeño / de pequeña
+ abitavo in… // vivía en…
+ giocavo sempre a… // siempre jugaba a…
+ mi piaceva… // me gustaba…
! Da bambina abitavo in un piccolo paese vicino al mare. // De pequeña vivía en un pueblecito cerca del mar.
! Dopo la scuola giocavo in strada con i miei cugini. // Después del colegio jugaba en la calle con mis primos.
! Mi piaceva andare in bicicletta e leggere fumetti. // Me gustaba montar en bici y leer cómics.
! La sera mia nonna raccontava sempre una storia. // Por la noche mi abuela siempre contaba una historia.
#2 // Come arrivare a casa mia // Cómo llegar a mi casa // 📱 Mensaje // tu // 4 // Una amiga viene a cenar y no conoce tu barrio. Explícale cómo llegar.
= el transporte o de dónde sale :: autobus|metro|tram|treno|a piedi|bici|macchina|stazione|fermata|prendi|scendi
= la dirección :: destra|sinistra|dritt|gira|attravers|sempre|semafor|angolo|fino a|prosegui|continua
= cómo es el sitio o el portal :: numero|portone|citofon|piano|di fronte|accanto|vicin|davanti|dietro|palazzo|porta|suona
* un imperativo de tú: prendi, scendi, gira :: (?:prendi|scendi|gira|attraversa|continua|suona|vai|va'|segui|sali|esci|chiama|cammina)
+ prendi l’autobus 12 // coge el autobús 12
+ scendi alla terza fermata // baja en la tercera parada
+ gira a destra // gira a la derecha
+ di fronte alla farmacia // enfrente de la farmacia
! Dalla stazione prendi l’autobus 12 e scendi alla terza fermata. // Desde la estación coge el autobús 12 y baja en la tercera parada.
! Attraversa la strada e gira a destra al semaforo. // Cruza la calle y gira a la derecha en el semáforo.
! Il mio palazzo è di fronte alla farmacia, al numero 8. // Mi edificio está enfrente de la farmacia, en el número 8.
! Suona al citofono: ti apro subito! // Llama al telefonillo: ¡te abro enseguida!
#2 // Un biglietto per la vicina // Una nota para la vecina // 📝 Nota // lei // 4 // Te vas una semana. Pide a la señora Rossi, tu vecina, que te riegue las plantas. De usted.
= por qué escribes o cuánto te vas :: vado|parto|parti|sono via|viaggio|vacanz|una settimana|torno|fuori
= lo que le pides :: potrebbe|puo_|le chied|le posso|per favore|annaffi|innaffi|acqua|favore|gentil
= un detalle o las gracias :: chiav|grazie|volt|giorn|balcon|porto|regal|ringrazi|telefon|numero
* potrebbe + infinitivo :: potrebbe [a-z]+(?:are|ere|ire)_
+ Gentile signora Rossi, … // Estimada señora Rossi: …
+ potrebbe…? // ¿podría…?
+ annaffiare le piante // regar las plantas
+ La ringrazio molto // se lo agradezco mucho
! Gentile signora Rossi, domani parto per una settimana. // Estimada señora Rossi: mañana me voy una semana.
! Potrebbe annaffiare le mie piante, per favore? // ¿Podría regar mis plantas, por favor?
! Basta un po’ d’acqua due volte alla settimana. // Basta con un poco de agua dos veces por semana.
! Le lascio le chiavi e La ringrazio molto! // Le dejo las llaves y se lo agradezco mucho.
#2 // Il mio migliore amico // Mi mejor amigo // 📝 Redacción // libre // 4 // Describe a tu mejor amigo o amiga.
= quién es y cómo os conocisteis :: si chiama|conosc|conosciut|incontrat|amic|da quando|scuola|lavoro
= cómo es :: alt[oa]|bass|simpatic|gentil|divertent|capell|occhi|timid|generos|allegr|sincer|brav|intelligent|seri|chiacchieron
= qué hacéis o por qué te importa :: insieme|usciamo|andiamo|parliamo|aiut|sempre|rid|ci vediamo|telefon|giochiamo|ascolt
* una comparación: più… di, come :: (?:piu|meno) [a-z]+ (?:di|della|del)_|(?:alt|simpatic|brav)[oa] come
+ ci siamo conosciuti… // nos conocimos…
+ ha i capelli… // tiene el pelo…
+ è più alto di me // es más alto que yo
+ ridiamo sempre // siempre nos reímos
! Il mio migliore amico si chiama Diego e ci siamo conosciuti a scuola. // Mi mejor amigo se llama Diego y nos conocimos en el colegio.
! È più alto di me, ha i capelli neri e porta gli occhiali. // Es más alto que yo, tiene el pelo negro y lleva gafas.
! È un po’ timido, ma con me parla sempre. // Es un poco tímido, pero conmigo siempre habla.
! Il venerdì usciamo insieme e ridiamo molto. // Los viernes salimos juntos y nos reímos mucho.
#2 // Vendo la bicicletta // Vendo la bici // 📌 Anuncio // libre // 4 // Quieres vender tu bicicleta u otra cosa. Escribe el anuncio.
= qué vendes :: vend
= cómo es o en qué estado está :: nuov|usat|vecchi|ross|blu|ner|bianc|verd|perfett|buon|stato|anni|grand|piccol|funziona|mes[ei]
= el precio y cómo contactar :: euro|prezzo|cost|telefon|chiam|scriv|contatt|messaggi|email
* lo vendo perché… / la vendo perché… :: l[oa] vendo|vendo [a-z ]*perche
+ in buone condizioni // en buen estado
+ quasi nuova // casi nueva
+ il prezzo è… // el precio es…
+ per informazioni // para más información
! Vendo una bicicletta rossa da città, quasi nuova. // Vendo una bicicleta roja de paseo, casi nueva.
! L’ho comprata un anno fa e funziona benissimo. // La compré hace un año y funciona de maravilla.
! La vendo perché cambio casa e non ho spazio. // La vendo porque me mudo y no tengo sitio.
! Il prezzo è 90 euro. Per informazioni, chiamate la sera. // El precio es 90 euros. Para más información, llamad por la noche.
#3 // Un consiglio a un’amica // Un consejo a una amiga // 📧 Correo // tu // 5 // Una amiga te ha escrito: odia su trabajo y no sabe si dejarlo. Contéstale.
= que la entiendes :: capisc|mi dispiace|immagin|so che|so come|dev'essere|ho letto
= tu consejo :: dovresti|potresti|al posto tuo|secondo me|ti consiglio|se fossi|prova|credo che|penso che|non lasciare|perche non
= el porqué o un ejemplo :: perche|cosi|anche io|anch'io|a me|quando|per esempio|altrimenti|se_
* al posto tuo + condizionale :: al posto tuo|se fossi in te|fossi te
+ mi dispiace che… // siento que… (+ subjuntivo)
+ al posto tuo… // en tu lugar…
+ dovresti parlarne con… // deberías hablarlo con…
+ tienimi aggiornato // tenme al tanto
! Cara Lucia, mi dispiace che tu stia passando un momento così difficile. // Querida Lucia: siento que estés pasando un momento tan difícil.
! Ti capisco, perché due anni fa è successo anche a me. // Te entiendo, porque hace dos años me pasó a mí también.
! Al posto tuo, non lascerei subito il lavoro. // En tu lugar, no dejaría el trabajo enseguida.
! Prima dovresti parlarne con la tua responsabile e intanto cercare altro. // Primero deberías hablarlo con tu jefa y, mientras tanto, buscar otra cosa.
! Qualunque cosa tu decida, io ci sono. // Decidas lo que decidas, aquí me tienes.
#3 // Un reclamo // Una reclamación // 📧 Correo formal // lei // 5 // Compraste por internet una lámpara y ha llegado rota. Escribe a la tienda, de usted.
= qué compraste y cuándo :: (?:ho|abbiamo) (?:comprat|ordinat|acquistat|ricevut)|ordine|acquisto|lampada|il [0-9]+|settimana
= el problema :: rott|dannegg|non funziona|manca|difett|sbagliat|ritardo|problem|vetro|purtroppo
= lo que pides :: rimbors|sostitu|cambi|vorrei|chied|inviar|spedir|potreste|potrebbe|una nuova|risposta
* un pronombre con ne o con lo: ve la rimando… :: (?:ve|me|te|ce|glie)(?:lo|la|li|le|ne| lo| la| li| le| ne)_|(?:lo|la|l') ?(?:ho|abbiamo) [a-z]+t[oa]
+ Gentili signori, … // Estimados señores: …
+ il pacco è arrivato… // el paquete llegó…
+ chiedo il rimborso o la sostituzione // pido el reembolso o el cambio
+ in attesa di una risposta // a la espera de una respuesta
! Gentili signori, il 4 marzo ho acquistato una lampada sul vostro sito. // Estimados señores: el 4 de marzo compré una lámpara en su página.
! Il pacco è arrivato ieri, ma purtroppo il vetro era rotto. // El paquete llegó ayer, pero por desgracia el cristal estaba roto.
! Allego due foto: l’ho aperto davanti al corriere. // Adjunto dos fotos: lo abrí delante del repartidor.
! Vorrei sapere se è possibile sostituirla o avere il rimborso. // Querría saber si es posible cambiarla o recibir el reembolso.
! In attesa di una Vostra risposta, porgo cordiali saluti. // A la espera de su respuesta, reciban un cordial saludo.
#3 // Racconto di un imprevisto // Un imprevisto // 📝 Relato // libre // 5 // Cuenta algo inesperado que te pasó: un tren perdido, un encuentro, un susto…
= la situación, en imperfecto :: (?:er[oa]|eravamo|erano|stav[oa]|stavamo|facev|piovev|avev[oa]|avevamo|aspettav|camminav|tornav|guidav)
= lo que pasó de repente :: all'improvviso|improvvisamente|quando|ad un tratto|a un tratto|di colpo|a un certo punto|in quel momento
= cómo terminó :: alla fine|per fortuna|poi_|cosi|finalmente|da quel giorno|da allora|finit
* mentre + imperfetto :: mentre [a-z' ]+(?:av|ev|iv|er)[oai]
+ mentre aspettavo… // mientras esperaba…
+ all’improvviso // de repente
+ mi sono accorto / accorta che… // me di cuenta de que…
+ per fortuna // por suerte
! Era inverno e stavo tornando a casa in treno. // Era invierno y volvía a casa en tren.
! Mentre leggevo, all’improvviso il treno si è fermato in mezzo ai campi. // Mientras leía, de repente el tren se paró en medio del campo.
! Nessuno sapeva che cosa fosse successo e la luce è andata via. // Nadie sabía qué había pasado y se fue la luz.
! Allora una signora ha tirato fuori una torta e l’ha divisa con tutti. // Entonces una señora sacó una tarta y la repartió con todos.
! Alla fine siamo arrivati con tre ore di ritardo, ma quasi mi dispiaceva scendere. // Al final llegamos con tres horas de retraso, pero casi me daba pena bajar.
#3 // Recensione di un ristorante // Reseña de un restaurante // ⭐ Reseña // libre // 5 // Has cenado en un restaurante nuevo. Escribe tu reseña.
= cuándo fuiste o con quién :: (?:siamo|sono) (?:andat|stat)|sabato|ieri|settimana|scors|con |cen
= la comida :: piatt|pasta|pesce|carne|dolc|antipast|vino|menu|buon|sapor|cott|fresc|pizza|porzion
= el servicio o el precio :: servizio|camerier|gentil|prezz|euro|car[oa]_|conto|lent|aspett|veloc|personale|economic
= si lo recomiendas :: consigli|ci torn|torner|ne vale la pena|non ci|lo sconsigl|da provare
* un pero matizado: anche se, però, tuttavia :: anche se_|pero_|tuttavia
+ il locale è accogliente // el local es acogedor
+ porzioni abbondanti // raciones abundantes
+ rapporto qualità-prezzo // relación calidad-precio
+ lo consiglio a chi… // lo recomiendo a quien…
! Ci siamo stati sabato scorso in quattro, senza prenotare. // Estuvimos el sábado pasado cuatro personas, sin reservar.
! Gli antipasti erano ottimi e il pesce freschissimo. // Los entrantes estaban buenísimos y el pescado, fresquísimo.
! Il servizio è stato gentile, anche se un po’ lento. // El servicio fue amable, aunque un poco lento.
! Abbiamo speso trenta euro a testa, vino compreso. // Gastamos treinta euros por cabeza, vino incluido.
! Lo consiglio a chi non ha fretta: noi ci torneremo. // Lo recomiendo a quien no tenga prisa: nosotros volveremos.
#3 // Progetti per il futuro // Planes de futuro // 📝 Redacción // libre // 5 // ¿Cómo te imaginas dentro de cinco años?
= dónde estarás o qué harás, en futuro :: [a-z]+(?:ro|remo|ra|ranno)_|fra cinque anni|tra cinque anni
= lo que esperas o te gustaría :: spero|vorrei|mi piacerebbe|sogno|desider|ho intenzione|ho voglia
= qué hace falta o qué puede salir mal :: se_|dovro|bisogn|devo|ho bisogno|risparmi|studi|impar|prima di|paura|difficil|purtroppo
* spero di + infinitivo o spero che + subjuntivo :: spero di_|spero che
+ fra cinque anni // dentro de cinco años
+ spero di… // espero… (+ infinitivo)
+ avrò finito di… // habré terminado de…
+ se tutto va bene // si todo va bien
! Fra cinque anni vivrò probabilmente in un’altra città. // Dentro de cinco años viviré probablemente en otra ciudad.
! Spero di avere un lavoro che mi lasci un po’ di tempo libero. // Espero tener un trabajo que me deje algo de tiempo libre.
! Mi piacerebbe aprire una piccola libreria con una mia amica. // Me gustaría abrir una pequeña librería con una amiga.
! Prima, però, dovrò risparmiare e imparare a fare i conti. // Antes, sin embargo, tendré que ahorrar y aprender a llevar las cuentas.
! Se tutto va bene, avrò anche un cane. // Si todo va bien, también tendré un perro.
#3 // Città o campagna? // ¿Ciudad o campo? // 💬 Opinión // libre // 5 // La revista de tu barrio pregunta dónde se vive mejor. Da tu opinión.
= tu opinión :: secondo me|penso|credo|preferisc|a mio parere|per me|sono convint|mi sembra
= una ventaja :: vantaggi|tranquill|aria|natura|servizi|trasport|comod|lavoro|cultur|silenzi|verde|vicin|si puo|meglio
= un inconveniente :: svantaggi|pero|traffic|rumor|inquin|car[oaie]_|lontan|isolat|noios|problem|purtroppo|manca|difficil|invece
= una conclusión :: insomma|in conclusione|quindi|percio|alla fine|per questo|dunque|comunque
* credo che / penso che + subjuntivo :: (?:credo|penso|mi sembra|pare) che [a-z' ]*(?:sia|siano|abbia|abbiano|faccia|possa|possano|debba|viva|offra|costi|dipenda|convenga|manchi)
+ da una parte… dall’altra… // por un lado… por otro…
+ credo che sia… // creo que es…
+ il vantaggio è che… // la ventaja es que…
+ insomma // en resumen
! Credo che la risposta dipenda dall’età e dal lavoro. // Creo que la respuesta depende de la edad y del trabajo.
! In campagna l’aria è pulita e si dorme senza rumori. // En el campo el aire es limpio y se duerme sin ruidos.
! In città, invece, ci sono più servizi e si può vivere senza macchina. // En la ciudad, en cambio, hay más servicios y se puede vivir sin coche.
! Il problema è che gli affitti sono cari e c’è sempre traffico. // El problema es que los alquileres son caros y siempre hay tráfico.
! Insomma, io preferisco una città piccola, a mezz’ora dai campi. // En resumen, yo prefiero una ciudad pequeña, a media hora del campo.
#3 // Mi presento per il lavoro // Me presento al puesto // 📧 Correo formal // lei // 5 // Un hotel busca a alguien para la recepción en verano. Preséntate, de usted.
= por qué escribes :: annuncio|vi scrivo|le scrivo|candid|interessat|posizione|posto
= tu experiencia o estudios :: esperienz|(?:ho|sono) [a-z]+t[oa]|lavorat|studi|laure|diplom|corso|anni
= idiomas o cualidades :: parlo|spagnol|ingles|italian|lingu|puntual|affidabil|precis|abituat|capace|portat|organizzat
= disponibilidad o despedida :: disponibil|colloquio|da giugno|a partire|contatt|saluti|attesa|telefon|allego|curriculum
* una relativa: un lavoro che… / in cui… :: (?:in|con|per|di|a) cui_|[a-z]+ (?:che|dove) (?:mi|ho|sono|si|richied|unisc|permett)
+ ho letto il Vostro annuncio // he leído su anuncio
+ ho lavorato per due anni come… // trabajé dos años como…
+ sono disponibile da… // estoy disponible desde…
+ allego il mio curriculum // adjunto mi currículum
! Gentile direttrice, ho letto il Vostro annuncio e vorrei candidarmi. // Estimada directora: he leído su anuncio y me gustaría presentarme.
! Ho lavorato per due estati in un ostello in cui mi occupavo degli arrivi. // Trabajé dos veranos en un albergue en el que me ocupaba de las llegadas.
! Parlo spagnolo e inglese, e studio l’italiano da tre anni. // Hablo español e inglés, y estudio italiano desde hace tres años.
! Sono puntuale e mi piace il contatto con il pubblico. // Soy puntual y me gusta el trato con el público.
! Sono disponibile da giugno. Allego il curriculum e porgo cordiali saluti. // Estoy disponible desde junio. Adjunto el currículum; reciba un cordial saludo.
#3 // Riassunto di un film // Resumen de una película // 📝 Resumen // libre // 5 // Cuenta a un amigo la última película que te gustó, sin revelar el final.
= qué película es o de qué trata :: film|parla di|racconta|storia|si intitola|si chiama|protagonist|regista
= qué pasa :: un giorno|quando|pero|scopr|incontr|decid|parte_|perde|torna|cerca|trova|poi_|deve
= qué te pareció :: mi e piaciut|bell|commoven|divertent|emozion|mi ha|noios|attor|musica|colpit
= una recomendación :: consigli|guard|ved|non perder|vale la pena|da vedere|ti piacer
* una relativa: il protagonista, che… / di cui :: cui_|(?:uomo|donna|ragazz[oa]|storia|famiglia|protagonista|bambin[oa]|film|signor[ae]|maestr[oa]) che_
+ il film parla di… // la película trata de…
+ il protagonista // el protagonista
+ mi ha colpito… // me impactó…
+ non ti racconto il finale // no te cuento el final
! Il film parla di una donna che trova una lettera mai spedita. // La película trata de una mujer que encuentra una carta nunca enviada.
! Decide di cercare il destinatario e attraversa l’Italia in autobus. // Decide buscar al destinatario y cruza Italia en autobús.
! Durante il viaggio incontra persone che le cambiano la vita. // Durante el viaje conoce a personas que le cambian la vida.
! Mi è piaciuto molto, soprattutto per la musica e per gli attori. // Me gustó mucho, sobre todo por la música y los actores.
! Guardalo, ma non ti racconto il finale! // Vela, ¡pero no te cuento el final!
`;
