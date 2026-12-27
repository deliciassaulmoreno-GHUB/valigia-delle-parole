'use strict';
// Ejercicios de B1 a C2: tiempos verbales, falsos amigos, dobles y prueba de nivel.
// tiempo | nivel | infinitivo | español | las seis personas
const FORMAS = `Congiuntivo presente|3|essere|ser, estar|sia sia sia siamo siate siano
Congiuntivo presente|3|avere|tener, haber|abbia abbia abbia abbiamo abbiate abbiano
Congiuntivo presente|3|andare|ir|vada vada vada andiamo andiate vadano
Congiuntivo presente|3|fare|hacer|faccia faccia faccia facciamo facciate facciano
Congiuntivo presente|3|venire|venir|venga venga venga veniamo veniate vengano
Congiuntivo presente|3|potere|poder|possa possa possa possiamo possiate possano
Congiuntivo presente|3|dire|decir|dica dica dica diciamo diciate dicano
Condizionale|3|essere|ser, estar|sarei saresti sarebbe saremmo sareste sarebbero
Condizionale|3|avere|tener, haber|avrei avresti avrebbe avremmo avreste avrebbero
Condizionale|3|volere|querer|vorrei vorresti vorrebbe vorremmo vorreste vorrebbero
Condizionale|3|venire|venir|verrei verresti verrebbe verremmo verreste verrebbero
Condizionale|3|fare|hacer|farei faresti farebbe faremmo fareste farebbero
Condizionale|3|potere|poder|potrei potresti potrebbe potremmo potreste potrebbero
Condizionale|3|parlare|hablar|parlerei parleresti parlerebbe parleremmo parlereste parlerebbero
Congiuntivo imperfetto|4|essere|ser, estar|fossi fossi fosse fossimo foste fossero
Congiuntivo imperfetto|4|avere|tener, haber|avessi avessi avesse avessimo aveste avessero
Congiuntivo imperfetto|4|fare|hacer|facessi facessi facesse facessimo faceste facessero
Congiuntivo imperfetto|4|dare|dar|dessi dessi desse dessimo deste dessero
Congiuntivo imperfetto|4|stare|estar, quedarse|stessi stessi stesse stessimo steste stessero
Congiuntivo imperfetto|4|dire|decir|dicessi dicessi dicesse dicessimo diceste dicessero
Passato remoto|5|essere|ser, estar|fui fosti fu fummo foste furono
Passato remoto|5|avere|tener, haber|ebbi avesti ebbe avemmo aveste ebbero
Passato remoto|5|fare|hacer|feci facesti fece facemmo faceste fecero
Passato remoto|5|dire|decir|dissi dicesti disse dicemmo diceste dissero
Passato remoto|5|venire|venir|venni venisti venne venimmo veniste vennero
Passato remoto|5|nascere|nacer|nacqui nascesti nacque nascemmo nasceste nacquero
Passato remoto|5|scrivere|escribir|scrissi scrivesti scrisse scrivemmo scriveste scrissero
Passato remoto|5|vedere|ver|vidi vedesti vide vedemmo vedeste videro
Passato remoto|5|prendere|coger, tomar|presi prendesti prese prendemmo prendeste presero`.split('\n').map(l => { const [t, lvl, inf, es, p] = l.split('|'); return { t, lvl: +lvl, inf, es, p: p.split(' ') }; });

FALSI.push(...`L’hanno assunta in banca.|assunta|contratada|asumida|asustada|ascendida|3
Ho un colloquio alle dieci.|colloquio|entrevista de trabajo|coloquio|vuelo|dolor de cuello|3
È caduta una foglia.|foglia|hoja de árbol|folio|teja|flor|3
La cartella è vuota.|cartella|carpeta|cartera del dinero|carta|caja|3
Sono molto deluso.|deluso|decepcionado|iluso|ilusionado|cansado|3
Litigano ogni sera.|litigano|se pelean|van a juicio|cenan|juegan|3
C’è un guasto alla macchina.|guasto|avería|gasto|gusto|atasco|3
Questa bottega è antica.|bottega|taller|bodega|botella|bota|4
La fonte non è attendibile.|fonte|fuente de información|fuente de agua|fondo|frente|4
Il sindaco ha parlato.|sindaco|alcalde|sindicato|síndico|juez|4
Ha pubblicato un’inchiesta.|inchiesta|investigación|encuesta|novela|queja|4
Paghiamo il mutuo.|mutuo|hipoteca|mutua|alquiler|seguro|4
L’azienda è fallita.|fallita|ha quebrado|ha fallado|ha crecido|se ha mudado|4
Ho chiesto un preventivo.|preventivo|presupuesto|medida preventiva|aplazamiento|descuento|4
Ha sollecitato una risposta.|sollecitato|reclamado|solicitado amablemente|recibido|evitado|5
Aspettiamo l’esito.|esito|resultado|éxito|exilio|permiso|5
Il finale è scontato.|scontato|previsible|descontado|contado|triste|5
Compili il modulo, prego.|modulo|impreso|módulo|modelo|molde|5
È un presupposto sbagliato.|presupposto|premisa|presupuesto|puesto|resultado|5
Abbiamo trovato un compromesso.|compromesso|solución intermedia|compromiso|noviazgo|error|5
L’arringa è stata lunga.|arringa|alegato|arenga militar|arenque|espera|6
È caduto dalle nuvole.|caduto dalle nuvole|se ha quedado atónito|está en las nubes|ha tenido un accidente|se ha dormido|6`.split('\n').map(l => { const [s, w, ok, trap, a, b, lvl] = l.split('|'); return { s, w, o: [ok, trap, a, b], lvl: +lvl }; }));

// Prueba de nivel: escalones de B2 y C1 (para acabar en C2 hay que superar también el de C1)
TEST[4] = [
  ['Se l’avessi saputo, ___ prima.', 'sarei venuto', 'fossi venuto', 'verrei stato', 'venissi'], ['Il ponte ___ distrutto durante la guerra.', 'venne', 'fece', 'ebbe', 'stette'], ['Il modulo ___ firmato: è obbligatorio.', 'va', 'ha', 'sta', 'dà'],
  ['Mi ha chiesto dove ___.', 'abitassi', 'abiterei', 'abitare', 'abitassero io'], ['¿Qué significa <b>affinché</b>?', 'para que', 'aunque', 'hasta que', 'a fin de mes'], ['Me la ___ in cucina.', 'cavo', 'faccio', 'metto', 'vado'],
  ['¿Qué significa <b>il mutuo</b>?', 'la hipoteca', 'la mutua', 'el silencio', 'el préstamo de libros'], ['Mi sono fatto ___ i capelli.', 'tagliare', 'tagliato', 'tagliando', 'di tagliare'], ['Pur ___ malato, è andato a lavorare.', 'essendo', 'sia', 'è', 'stato'],
  ['Ti presto l’auto ___ tu guidi piano.', 'a patto che', 'anche se', 'siccome', 'dopotutto'], ['¿Qué significa <b>non vedo l’ora</b>?', 'estoy deseando', 'no sé qué hora es', 'llego tarde', 'no veo bien'], ['Appena ___ finito, usciremo.', 'avremo', 'saremo', 'avremmo', 'avessimo'],
  ['¿Qué significa <b>attendibile</b>?', 'fiable', 'atento', 'que puede esperar', 'atendido'], ['È uscito senza che io me ne ___.', 'accorgessi', 'accorgevo', 'accorgerei', 'accorto']];
TEST[5] = [
  ['Dante ___ in esilio nel 1321.', 'morì', 'morse', 'muorì', 'morette'], ['___ la riunione, tutti uscirono.', 'Finita', 'Finito', 'Finire', 'Finite'], ['¿Qué significa <b>l’esito</b>?', 'el resultado', 'el éxito', 'la salida', 'el exilio'],
  ['È il film più bello che io ___ mai visto.', 'abbia', 'ho', 'avrei', 'avevo'], ['Egregio dottore, ___ scrivo in merito al Suo annuncio.', 'Le', 'La', 'Gli', 'Ti'], ['Per restaurarlo ___ dieci anni.', 'ci sono voluti', 'ci ha voluto', 'si è voluto', 'hanno messo'],
  ['¿Qué significa <b>ribadire</b>?', 'reiterar', 'rebatir', 'derribar', 'reír'], ['Se l’è ___ per una battuta.', 'presa', 'preso', 'fatto', 'messa di'], ['¿Qué significa <b>schietto</b>?', 'franco', 'estrecho', 'callado', 'escéptico'],
  ['Ero certo che prima o poi ___.', 'sarebbe tornato', 'tornasse stato', 'sia tornato', 'tornerà stato'], ['¿Qué significa <b>il divario</b>?', 'la brecha', 'la diversión', 'el divorcio', 'la divisa'], ['Chiunque ___ a cercarmi, non ci sono.', 'venga', 'viene', 'verrebbe che', 'venire'],
  ['A ___ dal prezzo, non mi convince.', 'prescindere', 'prescindendo', 'partire via', 'meno'], ['¿Qué significa <b>sollecitare una risposta</b>?', 'reclamar una respuesta', 'solicitar un puesto', 'dar una respuesta', 'aplazar una respuesta']];
