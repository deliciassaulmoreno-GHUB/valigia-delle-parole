'use strict';
// Segundo bloque de ejercicios de B1 a C2.
FORMAS.push(...`Congiuntivo presente|3|sapere|saber|sappia sappia sappia sappiamo sappiate sappiano
Congiuntivo presente|3|dovere|deber|debba debba debba dobbiamo dobbiate debbano
Congiuntivo presente|3|volere|querer|voglia voglia voglia vogliamo vogliate vogliano
Congiuntivo presente|3|finire|acabar|finisca finisca finisca finiamo finiate finiscano
Congiuntivo presente|3|uscire|salir|esca esca esca usciamo usciate escano
Condizionale|3|dovere|deber|dovrei dovresti dovrebbe dovremmo dovreste dovrebbero
Condizionale|3|andare|ir|andrei andresti andrebbe andremmo andreste andrebbero
Condizionale|3|sapere|saber|saprei sapresti saprebbe sapremmo sapreste saprebbero
Condizionale|3|bere|beber|berrei berresti berrebbe berremmo berreste berrebbero
Congiuntivo imperfetto|4|bere|beber|bevessi bevessi bevesse bevessimo beveste bevessero
Congiuntivo imperfetto|4|parlare|hablar|parlassi parlassi parlasse parlassimo parlaste parlassero
Congiuntivo imperfetto|4|finire|acabar|finissi finissi finisse finissimo finiste finissero
Congiuntivo imperfetto|4|potere|poder|potessi potessi potesse potessimo poteste potessero
Passato remoto|5|sapere|saber|seppi sapesti seppe sapemmo sapeste seppero
Passato remoto|5|volere|querer|volli volesti volle volemmo voleste vollero
Passato remoto|5|leggere|leer|lessi leggesti lesse leggemmo leggeste lessero
Passato remoto|5|mettere|poner|misi mettesti mise mettemmo metteste misero
Passato remoto|5|rimanere|quedarse|rimasi rimanesti rimase rimanemmo rimaneste rimasero
Passato remoto|5|perdere|perder|persi perdesti perse perdemmo perdeste persero
Passato remoto|5|chiedere|preguntar, pedir|chiesi chiedesti chiese chiedemmo chiedeste chiesero`.split('\n').map(l => { const [t, lvl, inf, es, p] = l.split('|'); return { t, lvl: +lvl, inf, es, p: p.split(' ') }; }));

FALSI.push(...`È arrivata la bolletta.|bolletta|recibo de la luz|boleta de voto|botella|billete|3
Ordino un piatto di gamberi.|gamberi|gambas|piernas|jamones|cangrejos|3
Il temporale è finito.|temporale|tormenta|trabajo temporal|temporada|tiempo libre|3
Ho comprato dei mobili.|mobili|muebles|teléfonos móviles|motores|inmuebles|3
Devi tagliare il pane.|tagliare|cortar|tallar|tostar|comprar|3
Il testimone è arrivato.|testimone|testigo|testimonio escrito|testamento|abogado|4
È una truffa!|truffa|estafa|trufa|trucha|broma|4
Il copione è lungo.|copione|guion|copión|cupón|copia|4
Ho fatto ricorso.|ricorso|recurso legal|recorrido|recuerdo|descanso|4
La concorrenza è forte.|concorrenza|competencia|concurrencia de público|corriente|coincidencia|5
Analizzano il campione.|campione|muestra|campeonato|campo|campana|5
È solo suggestione.|suggestione|sugestión|sugerencia|cuestión|gestión|5
Vuole investire in borsa.|investire|invertir|investigar|embestir|investir|5
Litigano per una quisquilia.|quisquilia|nimiedad|camarón|rosquilla|esquina|6
Porta un pesante fardello.|fardello|carga|farol|fardo de billetes|pastel|6
Conosce i canali a menadito.|a menadito|al dedillo|a menudo|de lejos|a medias|6`.split('\n').map(l => { const [s, w, ok, trap, a, b, lvl] = l.split('|'); return { s, w, o: [ok, trap, a, b], lvl: +lvl }; }));

TEST[3].push(['Marta è più simpatica ___ sua sorella.', 'di', 'che', 'come', 'da'], ['Oggi sto ___, grazie.', 'meglio', 'migliore', 'più bene', 'buono'], ['Ho invitato qualche ___.', 'amico', 'amici', 'amiche', 'gli amici']);
TEST[4].push(['Non capisco ___ dici.', 'quello che', 'lo che', 'il che', 'cui'], ['Parla come se ___ tutto.', 'sapesse', 'sa', 'sappia', 'saprebbe'], ['Ha smesso ___ piovere.', 'di', 'a', 'da', 'per']);
TEST[5].push(['Farebbe di tutto ___ vincere.', 'pur di', 'per quanto', 'purché', 'affinché'], ['Secondo la stampa, il ministro ___ dimesso.', 'si sarebbe', 'si fosse', 'si avrebbe', 'si sia'], ['¿Qué significa <b>la concorrenza</b>?', 'la competencia', 'la concurrencia', 'el concurso', 'la corriente']);
