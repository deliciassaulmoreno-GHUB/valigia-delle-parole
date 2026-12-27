'use strict';
// ============================================================
//  MATERIAL DE PRÁCTICA Y PRUEBA DE NIVEL
// ============================================================
// Verbos: infinitivo | español | nivel | presente (6) | participio | auxiliar
const VERBS = `essere|ser, estar|1|sono sei è siamo siete sono|stato|essere
avere|tener|1|ho hai ha abbiamo avete hanno|avuto|avere
stare|estar, quedarse|1|sto stai sta stiamo state stanno|stato|essere
fare|hacer|1|faccio fai fa facciamo fate fanno|fatto|avere
andare|ir|1|vado vai va andiamo andate vanno|andato|essere
parlare|hablar|1|parlo parli parla parliamo parlate parlano|parlato|avere
mangiare|comer|1|mangio mangi mangia mangiamo mangiate mangiano|mangiato|avere
cercare|buscar|1|cerco cerchi cerca cerchiamo cercate cercano|cercato|avere
prendere|coger, tomar|1|prendo prendi prende prendiamo prendete prendono|preso|avere
vedere|ver|1|vedo vedi vede vediamo vedete vedono|visto|avere
leggere|leer|1|leggo leggi legge leggiamo leggete leggono|letto|avere
scrivere|escribir|1|scrivo scrivi scrive scriviamo scrivete scrivono|scritto|avere
bere|beber|1|bevo bevi beve beviamo bevete bevono|bevuto|avere
capire|entender|1|capisco capisci capisce capiamo capite capiscono|capito|avere
preferire|preferir|1|preferisco preferisci preferisce preferiamo preferite preferiscono|preferito|avere
volere|querer|1|voglio vuoi vuole vogliamo volete vogliono|voluto|avere
potere|poder|1|posso puoi può possiamo potete possono|potuto|avere
dovere|deber, tener que|1|devo devi deve dobbiamo dovete devono|dovuto|avere
sapere|saber|1|so sai sa sappiamo sapete sanno|saputo|avere
venire|venir|2|vengo vieni viene veniamo venite vengono|venuto|essere
uscire|salir|2|esco esci esce usciamo uscite escono|uscito|essere
salire|subir|2|salgo sali sale saliamo salite salgono|salito|essere
partire|salir de viaje|2|parto parti parte partiamo partite partono|partito|essere
arrivare|llegar|2|arrivo arrivi arriva arriviamo arrivate arrivano|arrivato|essere
dire|decir|2|dico dici dice diciamo dite dicono|detto|avere
scegliere|elegir|2|scelgo scegli sceglie scegliamo scegliete scelgono|scelto|avere
chiudere|cerrar|2|chiudo chiudi chiude chiudiamo chiudete chiudono|chiuso|avere
aprire|abrir|2|apro apri apre apriamo aprite aprono|aperto|avere
rompere|romper|2|rompo rompi rompe rompiamo rompete rompono|rotto|avere
perdere|perder|2|perdo perdi perde perdiamo perdete perdono|perso|avere
mettere|poner|2|metto metti mette mettiamo mettete mettono|messo|avere
rimanere|quedarse|2|rimango rimani rimane rimaniamo rimanete rimangono|rimasto|essere
nascere|nacer|2|nasco nasci nasce nasciamo nascete nascono|nato|essere
tornare|volver|2|torno torni torna torniamo tornate tornano|tornato|essere`.split('\n').map(l => { const [inf, es, lvl, p, part, aux] = l.split('|'); return { inf, es, lvl: +lvl, p: p.split(' '), part, aux }; });
const PERS = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'], AVERE = VERBS[1].p, ESSERE = VERBS[0].p;

// Parejas que solo distingue la consonante doble
const DOPPIE = `pala|pala (de cavar)|palla|pelota
nono|noveno|nonno|abuelo
casa|casa|cassa|caja
capello|cabello|cappello|sombrero
sete|sed|sette|siete
note|notas|notte|noche
caro|caro, querido|carro|carro
pena|pena|penna|bolígrafo
sera|tarde-noche|serra|invernadero
fato|destino|fatto|hecho
copia|copia|coppia|pareja
tuta|chándal|tutta|toda
polo|polo|pollo|pollo
cane|perro|canne|cañas
camino|chimenea|cammino|camino
ala|ala|alla|a la
rosa|rosa|rossa|roja
dita|dedos|ditta|empresa
moto|moto|motto|lema
eco|eco|ecco|aquí está
papa|papa|pappa|papilla
bruto|bruto|brutto|feo`.split('\n').map(l => l.split('|'));

// Falsos amigos: frase | palabra | significa | trampa | otra | otra
const FALSI = `Ho comprato pane e burro.|burro|mantequilla|asno|queso|carbón|1
Il tè è caldo.|caldo|caliente|sopa|frío|dulce|1
Salgo al terzo piano.|salgo|subo|salgo|bajo|entro|2
La camera è al secondo piano.|camera|habitación|cámara de fotos|cama|cocina|2
Guardo la televisione.|guardo|miro|guardo|apago|compro|1
La gonna è lunga.|lunga|larga|ancha|corta|bonita|1
Il fiume è molto largo.|largo|ancho|largo|profundo|rápido|1
Prendo la macchina.|macchina|coche|máquina de coser|mancha|mochila|1
La mia amica è incinta.|incinta|embarazada|encima|enfadada|en cinta|2
Ero molto imbarazzato.|imbarazzato|avergonzado|embarazado|cansado|abrazado|2
Mi fa male la gamba.|gamba|pierna|gamba|espalda|boca|2
Mi fa male la spalla.|spalla|hombro|espalda|espada|rodilla|2
Lascio la mancia al cameriere.|mancia|propina|mancha|cuenta|manga|2
Arrivo subito!|subito|enseguida|de repente|más tarde|subiendo|1
Abito in un piccolo paese.|paese|pueblo|paseo|piso|barco|2
Sembra una buona idea.|sembra|parece|siembra|sobra|es siempre|2
Porto la macchina in officina.|officina|taller mecánico|oficina|gasolinera|garaje de casa|2
La carta è finita: non posso scrivere.|carta|papel|carta de correo|tinta|mesa|1
Il negozio è chiuso.|negozio|tienda|negocio|museo|barrio|1
Mio cugino si chiama Primo.|cugino|primo|cocinero|cuñado|vecino|1
Mangio una pizza con le acciughe.|acciughe|anchoas|aceitunas|lechugas|acelgas|2
Il topo è sotto il letto.|topo|ratón|topo|gato|zapato|2
La tovaglia è sul tavolo.|tovaglia|mantel|toalla|servilleta|taza|2
È una vecchia nave.|vecchia|vieja|vecina|bonita|vacía|2`.split('\n').map(l => { const [s, w, ok, trap, a, b, lvl] = l.split('|'); return { s, w, o: [ok, trap, a, b], lvl: +lvl }; });




// ---------- prueba de nivel ----------
// Sin palabras «transparentes»: quien habla español adivina muchas, y eso no es saber italiano.
// La primera respuesta es la buena. Se piden 10 de 12 para pasar de escalón.
const TEST = {
  1: [
    ['¿Qué significa <b>oggi</b>?', 'hoy', 'ojo', 'ayer', 'aquí'], ['¿Qué significa <b>la finestra</b>?', 'la ventana', 'la fiesta', 'la puerta', 'el final'], ['¿Qué significa <b>il burro</b>?', 'la mantequilla', 'el burro', 'el queso', 'el barro'], ['¿Qué significa <b>adesso</b>?', 'ahora', 'eso', 'además', 'después'],
    ['¿Cómo se dice «la hermana»?', 'la sorella', 'la germana', 'la fratella', 'la figlia'], ['¿Cómo se dice «el vaso»?', 'il bicchiere', 'il vaso', 'la tazza', 'il piatto'], ['¿Cómo se dice «rojo»?', 'rosso', 'rojo', 'rosa', 'roso'], ['¿Cómo se dice «la mujer (esposa)»?', 'la moglie', 'la sposata', 'la muliera', 'la mogle'],
    ['___ zio di Anna abita qui.', 'Lo', 'Il', 'L’', 'El'], ['___ amici di Marco.', 'Gli', 'I', 'Li', 'Le'], ['Due ___, per favore.', 'caffè', 'caffi', 'caffès', 'caffei'], ['Noi ___ fame.', 'abbiamo', 'siamo', 'avete', 'teniamo'],
    ['Io non ___ questa parola.', 'capisco', 'capo', 'capisce', 'comprendisco'], ['Loro ___ un gelato.', 'vogliono', 'volono', 'vuole', 'querono'], ['In piazza ___ due bar.', 'ci sono', 'c’è', 'hanno', 'sta'], ['Mi ___ le fragole.', 'piacciono', 'piace', 'piaccio', 'piaciono'],
    ['Abito ___ Roma.', 'a', 'in', 'en', 'su'], ['Le scarpe sono ___.', 'nere', 'neri', 'nera', 'neras'], ['—Grazie! —___!', 'Prego', 'Per favore', 'Piacere', 'Scusa'], ['¿Qué significa <b>il cappello</b>?', 'el sombrero', 'el cabello', 'el capítulo', 'el capó'],
    ['Che ___ è? —Sono le tre.', 'ora', 'tempo', 'orologio', 'volta'], ['___ madre lavora in centro.', 'Mia', 'La mia', 'Mi', 'Mio'], ['¿Qué significa <b>il cane</b>?', 'el perro', 'la caña', 'el gato', 'la cana'], ['¿Qué significa <b>domani</b>?', 'mañana', 'domingo', 'la mano', 'demasiado']],
  2: [
    ['Ieri Maria ___ al mare.', 'è andata', 'ha andato', 'è andato', 'va'], ['Abbiamo ___ il treno.', 'perso', 'perdito', 'persi', 'perdido'], ['Il libro? ___ ho letto.', 'L’', 'Le', 'Ne', 'Ci'], ['Quante mele vuole? ___ prendo tre.', 'Ne', 'Le', 'Ci', 'Li'],
    ['Le chiavi sono ___ borsa.', 'nella', 'in la', 'nel', 'alla'], ['Da bambino ___ in piazza. (io)', 'giocavo', 'giocava', 'giocaba', 'ho giocavo'], ['Luca è più alto ___ me.', 'di', 'che', 'da', 'a'], ['Vedo Marco e ___ parlo.', 'gli', 'le', 'lo', 'ci'],
    ['Domani ___ a Firenze. (io)', 'andrò', 'anderò', 'andrà', 'vadrò'], ['Marco, non ___!', 'toccare', 'tocca', 'tocchi', 'toccate'], ['Ieri mi ___ tardi.', 'sono alzato', 'ho alzato', 'alzo', 'sono alzo'], ['Per la torta ___ due uova.', 'ci vogliono', 'ci vuole', 'si vuole', 'vogliono'],
    ['¿Qué significa <b>salire</b>?', 'subir', 'salir', 'saltar', 'salar'], ['¿Cómo se dice «el tenedor»?', 'la forchetta', 'il coltello', 'il tenitore', 'il cucchiaio'], ['¿Qué significa <b>la spalla</b>?', 'el hombro', 'la espalda', 'la espada', 'la palabra'], ['¿Cómo se dice «la huelga»?', 'lo sciopero', 'la spiaggia', 'il ritardo', 'l’uelga'],
    ['¿Qué significa <b>dimenticare</b>?', 'olvidar', 'mentir', 'adelgazar', 'recordar'], ['¿Cómo se dice «el queso»?', 'il formaggio', 'il chieso', 'il formato', 'il burro'], ['Che cosa stai ___?', 'facendo', 'fando', 'faciendo', 'fare'], ['¿Qué significa <b>stanco</b>?', 'cansado', 'estanco', 'enfermo', 'quieto'],
    ['L’uovo → le ___', 'uova', 'uovi', 'uove', 'uovos'], ['¿Cómo se dice «la llave»?', 'la chiave', 'la clave', 'la giave', 'la chiusa'], ['Marco vuole il libro: ___ do io.', 'glielo', 'gli lo', 'lo gli', 'se lo'], ['¿Qué significa <b>la mancia</b>?', 'la propina', 'la mancha', 'la manga', 'la cuenta']],
  3: [
    ['Credo che Marco ___ ragione.', 'abbia', 'aveva avere', 'avere', 'abbi'], ['Se avessi tempo, ___ con te.', 'verrei', 'venissi', 'verrò', 'vengo'], ['È il libro ___ ti ho parlato.', 'di cui', 'che', 'chi', 'quale'], ['Benché ___ tardi, usciamo.', 'sia', 'è', 'sarà', 'essere'],
    ['Mi ha detto che ___ il giorno dopo.', 'sarebbe arrivato', 'arriva', 'arrivasse', 'arriverebbe stato'], ['¿Qué significa <b>ormai</b>?', 'a estas alturas', 'nunca', 'hoy', 'además'], ['¿Qué significa <b>magari!</b>?', '¡ojalá!', '¡qué magia!', '¡de eso nada!', '¡qué más da!'], ['Prima che tu ___, ti devo parlare.', 'parta', 'parti', 'partirai', 'partire'],
    ['Quando sono arrivato, il treno ___.', 'era già partito', 'è già partito', 'già partirà', 'ha già partito'], ['¿Qué significa <b>accorgersi</b>?', 'darse cuenta', 'acortarse', 'acordarse', 'acercarse'], ['Vorrei che voi ___ qui.', 'foste', 'siete', 'sarete', 'essere'], ['¿Qué significa <b>il pregiudizio</b>?', 'el prejuicio', 'el perjuicio', 'el prestigio', 'el juicio'],
    ['Il palazzo ___ costruito nel 1500.', 'fu', 'ha', 'fece', 'andò'], ['¿Qué significa <b>nonostante</b>?', 'a pesar de', 'mientras tanto', 'por lo tanto', 'desde luego']],
};
