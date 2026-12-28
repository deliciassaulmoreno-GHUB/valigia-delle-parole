'use strict';
// ============================================================
//  FORMAS de las palabras que salen en las historias cortas, para poder tocarlas.
//  «entrada: formas con las que aparece» (sin formas = tal cual) · «=significado: formas» para lo que no es una entrada · «-:» lo que no se toca.
//  Las expresiones de varias palabras ganan a las sueltas. Si falta alguna, lo dice herramientas/comprobar.js.
// ============================================================
const FORME_TEXT = `
l'ombrello: ombrello,ombrelli
rosso: rosso,rossa
oggi
piovere: piove,pioveva
avere: ha,ho,aveva,hai,hanno,avuto,abbia,avere,abbiamo,avevo,avevano,avevamo,avrebbe,averci,avrete,aver,avesse,averglielo,averle
e
andare: va,andiamo,vado,andare,andata,andato,andava,andati,andò,andarono
la stazione
davanti
c'è: c' è
la bambina
non
prendere: prendi,prendo,prende,preso,prendeva
mio: mio,mia
dire: dice,dicono,detto,diceva,dica,disse,dirvi,dissero,dire
io
il treno
la sera
tornare: torna,tornano,tornato,tornava,tornati,tornando,tornò,tornare,tornarono
ancora
lei
ma
con
mamma
grazie
la signora
dove: dove,dov'
abitare: abita,abitava,abitavo
in
la via
il numero: numero,numeri
otto
anche: anche,anch'
noi
a
la casa
insieme
il gatto
il bar
di
nero
dormire: dorme
sempre
stesso: stessa,stesso,stesse,stessi
la sedia: sedia,sedie
il signore: signore,signori
entrare: entra,entrato,entrava,entrata,entrati,entrai,entrò
chiedere: chiede,chiedeva,chiesto,chiese,chiedere
come: come,com'
chiamarsi: chiama
il caffè
ridere: ride,ridevano,rideva,ridere,risero
bene: bene,benissimo
allora
per favore
aprire: apre,aperto,aprire,aprirle
l'occhio: occhi
il tavolo
volere: voglio,vuole,vuoi,volevamo,voluto,voleva,volevo,volle,vorrà
da
bere: bere,bevuta,beveste
qui
essere: è,sono,era,essere,stato,stata,erano,siamo,ero,fosse,sarebbe,stati,fu,eravamo,fui,siano,sia,eri,sarà
così
arrivare: arrivano,arrivato,arrivata,arrivati,arrivava
due
il numero sbagliato
il telefono: telefono,telefoni
suonare: suona
rispondere: risponde,risposto,rispose,risposero,risposi,rispondere
pronto: pronto,pronta
ciao
la nonna
mangiare: mangio,mangiava,mangia
il nipote: nipote,nipoti
domenica
solo: sola,solo
molto: molta,molto,molte,molti
la pasta
sbagliato
dieci
mezzogiorno
la porta: porta,porte
ci sono
suo: sua,suoi,sue,suo
la torta
la bicicletta
verde
vecchio: vecchia,vecchie,vecchio
lui
ogni
la mattina
il lavoro
cercare: cerca,cercato,cerco,cercavo,cercarla,cercava,cercare
la strada: strada,strade
la piazza
niente
a piedi
stanco: stanco,stanca
triste
pulito: pulita,pulito
la luce: luce,luci
nuovo: nuova,nuovo,nuove
il biglietto: biglietto,biglietti
il compleanno: compleanno,compleanni
papà
la lezione
la cucina
per
l'amico: amici,amico
italiano: italiani,italiano
fare: fare,fatto,farlo,facevano,faceva,faccio,facesse,farglielo
mettere: mette,metto,messo,misero,mise
l'acqua
il sale
poi
no
il frigorifero
la panna
tutti
che cosa
l'olio
l'aglio
il pomodoro
adesso
uscire: esci,esce
la valigia
blu
l'aeroporto
l'albergo
la camera
la scarpa: scarpe
l'uomo
tre
il libro: libri,libro
la matematica
buonasera
il vestito
il sole
venti: venti,vent'
il nonno
domani
ottanta: ottant'
l'anno: anni,anno
la famiglia
preparare: prepara,preparato,preparava,preparasse
la festa
il regalo: regalo,regali
tutto: tutto,tutta
lo zio
comprare: compra,comprato,comprarne,comprò
l'orologio
la giacca
sei
i soldi
il foglio
scrivere: scrive,scritto,scriveva,scrisse,scritta
il giorno: giorno,giorni
bello: belli
leggere: legge,leggere,leggeva,leggono
il gelato
sabato
il cappello
il mare
lavorare: lavora,lavorava
l'ufficio
grande
sì
strano
questo: questo,quest'
guardare: guarda,guardato,guardata,guardare,guardarono,guardarlo,guardò
il finestrino
vedere: vede,visto,vedeva,vista
venire: vengo,venivamo,venute,viene,venne,vengono,venuto,venirmi
il problema
la borsa
il panino
il cane
portare: portava,portato,portò,porto,portarsela
il pane
novanta: novant'
tenere: teneva,tiene,tenni,tenuto
la bocca
mai
vuoto: vuoto,vuota
arrabbiarsi: arrabbiato
dopo
seguire: seguito,seguita,seguì,seguirono
girare: girato,girate,girano,girava
a destra
il parco
fermarsi: fermato
sotto
l'albero: albero,alberi
magro: magra
quattro
il cucciolo: cuccioli,cucciolo
lasciare: lasciato,lasciò,lascio
il negozio
quello: quel,quella,quell',quello,quelle,quelli
la volta: volte,volta
la lettera: lettera,lettere
senza
il nome: nome,nomi
trovare: trovato,trovare,trova,trovarono,trovò,trovai
la busta
nessuno: nessun,nessuno,nessuna
dentro
quando
cantare: canti,cantava,cantato
smettere: smettere,smesso
diventare: diventata,diventato
la doccia
pensare: pensava,pensato
la settimana
altro: altra,altro,altri
stare: stai,stava,state,stavo
male
il palazzo
il giorno dopo
la canzone
allegro: allegra
forte
il piano
sopra
qualcuno
la musica
la chitarra
il concerto
il cliente: cliente,clienti
il pomeriggio
il ristorante
ordinare: ordinava,ordinato,ordinò
il piatto: piatti,piatto
uno
restare: restava,restavano
curioso: curiosa
la moglie
amare: amava,amarsi
togliersi: tolta,togliessero,togliermi
il grembiule
sedersi: seduta,seduti,seduto,sedere
pranzare: pranzato,pranzare
potere: posso,possono,potuto,potrei,possa,poteva
sorridere: sorriso
prego
attento: attenta
uguale: uguali
sposato: sposati
sapere: sanno,sapeva,sai,sapevo,sa,sapere,sapevano,seppi
regalare: regalare,regalato,regalava,regala
giallo
di nascosto
il pacco: pacchi,pacco
aspettare: aspetta,aspettando,aspetti,aspettare,aspettavate,aspettava
il divano
cominciare: cominciato,cominciò,cominciarono
il momento
il cuoco: cuoco,cuochi
macché
la sorella
la notte
finire: finito,finita,finirono,finisse
la ragione
tanto
la foto
il muro
la vacanza: vacanza,vacanze
il ragazzo
il baffo: baffi
la pizza
la mano: mano,mani
avvicinarsi: avvicinata,avvicinato
conoscere: conosceva,conoscere,conosco
il padrone
partire: partito,partirono,partì
la Spagna
presto
telefonare: telefonato,telefonò,telefonarono
il silenzio: silenzio,silenzi
la voce: voce,voci
il forno
il mese: mese,mesi
accanto
il taxi
la pioggia
in ritardo
il colloquio: colloquio,colloqui
finalmente
dovere: dovete,dovevano,devo,dovette,deve,dovesse,doveva,dovuta,dovuto
il tassista
durante
il viaggio
parlare: parlato,parlava,parlare,parlavano,parlarono
nervoso
prestare: prestato
il pettine
dare: dato,dia,davano
la caramella
capire: capito,capiva,capire
il posto
l'oggetto: oggetti
smarrire: smarriti,smarrire
la gente
perdere: perde,perse,perdere
la chiave: chiavi,chiave
gli occhiali
perfino
martedì
lo scaffale
più
alto: alto,alta
buonanotte
passare: passati,passa,passato,passando,passava,passò
buttare: buttare,butta
la cosa: cose,cosa
serio
la cravatta
l'orso
basso: bassa
il figlio: figlio,figli
quaranta: quarant'
salire: salito,salita
la scala
libero
l'autobus
cinque
il piede: piedi
la città
scusa: scusi
perché
la donna
tra: fra,tra
la fermata: fermate,fermata
secondo: seconda,secondo
la ragazza
appoggiare: appoggiato
la testa
addormentarsi: addormentata
subito
l'ospedale
il marito
malato
l'autista
chiamare: chiamato,chiamare,chiamava,chiamarlo,chiamata
mentre
il trasloco
la scatola
dodici
il futuro
caro: cara
sperare: spero
tu
il cavallo
il coraggio
la finestra
il parcheggio
continuare: continuava,continuato,continua
se
fa
però
disegnare: disegni,disegnato,disegnava,disegnata
la matita
lo scatolone: scatoloni
correre: correva,corresse
lo sfondo
chiudere: chiudeva,richiuso,chiuso,chiuderlo
in fondo a: in fondo alla
il bottone: bottoni,bottone
acceso: accese,accesa,acceso
mezzanotte
chi
l'ora: ora,ore
domandare: domandava,domandò
tardi
la scusa
mancare: mancava,mancante,mancano
il proprietario: proprietaria
settanta: settant'
cucire: cucito,cucì
pagare: pagare,pagato
vendere: vendo,venduto,vendeva
quasi
ammettere: ammesso,ammise
la paura
unico: unica
spegnere: spegnere,spenta,spensero,spenga,spense
ammalarsi: ammalata
il vicino: vicini,vicine
organizzare: organizzati
il turno
loro
distinguere
guidare: guida
cinquanta: cinquant',cinquanta
perdersi: persa
il metro: metri
a sinistra
il percorso
là
vero
bloccare: bloccata,bloccato
la bancarella: bancarelle
l'amica
raccontare: raccontava
migliore
rompere: rotto
servire: serviva
ascoltare: ascoltava,ascoltare,ascolto,riascoltando,ascoltato
accompagnare: accompagno,accompagnò
il ladro: ladro,ladri,ladra
gentile
aperto: aperta
eppure
il gioiello: gioielli
anzi
la pianta: piante
secco: secche
il rubinetto
riparare: riparato,riparare,riparava
la bolletta: bollette,bolletta
peggio
innaffiare: innaffiato
la polizia
invece
il messaggio
il bagno: bagno,bagni
sparire: sparito
la partita
ultimo: ultimo,ultima,ultimi
il minuto: minuto,minuti
la squadra
il paese
vincere: vinceva,vince,vincerla
il portiere
la febbre
giocare: gioca
l'allenatore
il ginocchio
primo
la faccia
il pubblico
applaudire: applaudiva
zero
l'arbitro
fischiare: fischiato
il rigore
contro
l'attaccante
l'avversario
la palla
qualcosa
bianco
tirare: tirato
il tetto
la chiesa
il padre
scorso: scorsa
la messa
la biblioteca
dirigere: dirigeva
trenta: trent'
minimo
il rumore
alzare: alzava,alzare,alzò
tacere: tacevano
sentire: sento,sentono,sentire,senti,sentiva,sente
la parola: parole,parola
imparare: imparo,imparare,impararono
la stanza
pieno: piena
da bambino
la scuola
mercoledì
in fondo
un po'
accorgersi: accorgersene,accorto,accorsero,accorgersi
il vino
il professore
la bottiglia
lo studente
il voto
offendersi: offenderlo
ringraziare: ringraziato,ringraziò
rimanere: rimasta,rimase
quindici
l'esperto
poco: poco,pochi,poche
cadere: caduto,cadere
quanto
valere: vale,valeva
ormai
la pensione
restituire: restituirgliela,restituendo,restituiva,restituire
scoppiare: scoppiato
il corso
il funerale
il cellulare
ogni tanto
importante
richiamare: richiamate
meglio
il punto
il cambio
riuscire a
cancellare: cancellata,cancellare,cancellò
tecnico
il collega: collega,colleghi
finché
la copia
terzo: terzo,terza
squillare: squillato
provare: provi,provato,provava,provò
la pagina: pagina,pagine
avvincente
proprio: proprio,propria
scoprire: scoprire,scoprì
l'assassino
infilare: infilato
secondo me
diverso: diverse,diverso
il lettore: lettori
il giardiniere
il vedovo: vedova,vedove
fino a: fino all'
l'alba
il medico: medico,medici
il capitolo
l'interruttore
segnalare: segnalato,segnalata,segnalò
il danno: danno,danni
abbassare: abbassato,abbassare,abbassò
il romanzo
la libreria
la risposta: risposte,risposta
il barbiere
la bottega
assurdo
al contrario
indietro
prima
accomodarsi: accomodi
lo specchio
costruire: costruito
l'appuntamento: appuntamenti
il rasoio
giovedì
la rinuncia
la barba
anziano: anziano,anziana
elegante
lo sguardo
svegliare: svegliarlo,svegliò
il peccato
l'eredità
ciascuno
la mappa
la pala
il cugino: cugini
credere: credete,credo,credettero,crede
da nessuna parte
la macchina
il pranzo
litigare: litigarono
il conto
ricordare: ricordare,ricordasse,ricordava
l'estate: estati
scavare: scavarono
la quercia
il baule
il bicchiere: bicchieri
spendere: spesi
dimenticare: dimenticarono,dimenticò
il campo
lo sciopero: sciopero,scioperi
il semaforo: semafori
lunedì
il centro
il sindaco
riuscire: riusciva
raggiungere
il municipio
l'incrocio
pericoloso
scendere: scese,sceso
il furgone
consegnare: consegnava,consegnò
la frutta
arancione
sventolare: sventolarlo
il clacson
obbedire: obbedivano
imitare: imitarono
l'esempio
il cameriere: cameriere,camerieri
il tovagliolo
la suora
il bambino
la corrente
meno
l'incidente: incidenti
premiare: premiare,premiato
preferire: preferito
la multa: multa,multe
in mezzo a: in mezzo alla
il sapore
la stella: stelle
il carattere
il gusto
novembre
caldo: calda
cucinare: cucinò
a memoria
il critico: critico,critici
assaggiare: assaggio,assaggia
spiegare: spieghi,spiegato,spiegò,spiegarla
sembrare
il bosco
il fungo
la foglia
la domanda: domande
urlare: urlava
la primavera
la fragola
masticare: masticò
piangere: piangendo
il lago
l'affitto
l'annuncio
piccolo: piccolo,piccola,piccoli
silenzioso
vivere: viveva
la discoteca
il contadino: contadina
mostrare: mostrò,mostrare
la barca
l'euro
il pesce: pesci
compreso: compresi,compresa
il fine settimana
assolutamente
pescare: pescava,pescare
vergognarsi: vergognava
occupato: occupata
il dentista
affittare: affittato
sette
la persona: persone
venerdì
il dubbio
sessanta: sessant'
il reclamo: reclami
undici
la fabbrica
la formula: formule
scusarsi: scusiamo
il disagio
il manico
scomodo
il colore
cieco: cieca
la nascita
il tessuto
economico
soltanto
confuso
la tasca
aiuto
l'operaio: operaia
il candidato
l'attesa
il curriculum
sicuro: sicurissimo
lavarsi: lavava
il pavimento
sbuffare: sbuffò
staccare: staccò,staccava
l'educazione
spostare: spostai
la possibilità
la sincerità
seccare: seccherebbe
immaginare: immaginato,immaginare
dietro
la scrivania
o
almeno
succedere: succede
il film
in realtà
ripetere: ripetei,ripetere
la professione
nascere: nato,nati,nata,nacque
la diga
sommerso
tracciare: tracciate
la precisione
vicino
rintracciare: rintracciai
l'abitante: abitanti
la vita
sfogliare: sfogliando
correggere: correggeva,correggerla
il dettaglio
la panchina
il fidanzato: fidanzati
cambiare: cambiavano,cambiato
il discorso
imbarazzato
improvviso
tuo: tuo,tua
la cura
il modo
prenotare: prenotato
la trattoria
riservato
benché
locale
il tipo
moltiplicare: moltiplicato
dunque
nel giro di
abituale: abituali
lamentarsi: lamentarsi,lamentarono
il sugo
il servizio
freddo
la lampadina: lampadine
esasperato
il diavolo
in particolare
la guerra
di nuovo
la strategia
l'autore: autore,autrice
l'asta
il paesaggio
cupo
attribuire: attribuito
l'allievo
il maestro
l'idraulico
il cielo
il motivo
impallidire: impallidì
intravedere: intravedeva
la firma
illustre
il giornale: giornali,giornale
un milione: milioni
proteggere: proteggerlo
l'allarme
la tapparella: tapparelle
smentire: smentì,smentivano
aggiungere: aggiunta,aggiunse
il quadro
generoso: generosi
il tono
il lutto: lutti
la cima
il martello
il chiodo
la frase: frasi,frase
il microfono
la metropolitana
prossimo: prossima
attenzione
vietare: vietava
qualsiasi
il dovere
la vigilia
confidare: confidò,confidava
salutare: salutato
schiarire: schiarì
da quando
voi
ignorare: ignorarsi
la banchina
chiacchierare: chiacchierando
la coppia: coppie
il traduttore
il termine
il dizionario
l'eccesso
la madre
indicare: indica,indicando
appena
il tentativo: tentativi
troppo
la quiete
uccidere: ucciso
l'editore
spazientirsi: spazientito
minacciare: minacciava
pubblicare
settembre
la figlia
l'università
posare: posò
l'ingresso
ronzare: ronzava
gocciolare: gocciolava
ecco
originale
alla fine
lungo
normale
impeccabile
la gioielleria
l'anello
il commesso: commessi
convinto: convinti
il furto
la pietra
l'arrivo
il turista
offrire: offrì
doppio
il prezzo
pur di
la vendita
impazzire: impazzito
a malincuore
il prestito
orgoglioso: orgogliosa
accettare: accetterebbe
senza che
la cronaca
il condominio
il cancello
il pino
la radice: radici
sollevare: sollevavano
il cortile
l'ago: aghi
intasare: intasavano
l'amministratore
elencare: elencò
altrove
l'ombra
discreto
evitare: evitate
il principio
degenerare: degenerò
il tappeto
votare
quarto
l'assemblea
piantare: piantato
le elementari
morire: morto
il verbale
rinviare: rinviato
deliberare: delibera
all'unanimità: all' unanimità
pulire
registrare: registrava
agosto
la neve
l'esito
assoluto
funzionare: funziona
lo spettatore
l'impianto
il regista
commissionare: commissionò
impossibile
ovunque
il tribunale: tribunali
l'autogrill
il nastro
già
la cena
riconoscere: riconobbe,riconosciuto
quello che
gelare: gelò
il sangue
la giornata
il diario
il faro
il vento
il nord
l'ovest
la lampada
scarno
lo scoglio
rendere: rese
la presenza
l'archivio
umido
consultare: consultava
il dato: dati
l'anomalia
diciassette
calmo
la mareggiata: mareggiate
l'errore: errore,errori
la serie
tremare: tremava
stanotte
la tesi
lo studioso: studiosa,studiosi
la fonte
buono: buona
la regola
dedicare: dedicò
nove
recitare: recitato
toccare: toccata,toccai
godersi: godeva
salute
né
il raffreddore: raffreddori
incrinare: incrinato,incrinarsi
la puntualità
il quarto d'ora: quarto d' ora
il sipario
su
completamente
la scena
inciampare: inciampò
la battuta
il buio
l'applauso: applausi
durare: durarono
celebre
informarsi: informò
la discrezione
giovane
tossire
la morte
la generazione: generazione,generazioni
ereditare: ereditò
l'artigiano
la levatura
simile
il difetto
smontare: smontò
il pezzo
saldare: saldata
la scheggia
rallentare: rallentata
preciso
il pretesto
l'ingranaggio
notare
la requisitoria
l'imputato
ingannare: ingannato
il museo: musei
il collezionista: collezionisti
esordire: esordì
il pubblico ministero
l'aria
la difesa
contestare: contestò
il fatto: fatti
osservare
la tela: tele
commosso: commosse
risultare: risultava,risulta
autentico: autentiche
appunto
ribattere: ribatté
l'accusa
grave
il raggiro
deporre
il pittore: pittrice
la fama
il destino
la verità
il pennello
riprendere: ripresi
insegnare: insegnato
voltarsi: voltò
perdonare: perdono
impassibile
il comune
decretare: decretò
attivo: attivi
la notizia
occupare: occupò
la fuga
la teoria
il bisogno
l'appartamento
il quartiere
vantare: vantava
la solitudine
la fila
la farmacia
l'asciugamano
il braccio
il custode
amministrare: amministra
qualche
la colpa
il sapone
la noncuranza
i guanti
consigliare: consigliavano
il matrimonio
il consiglio
adottare: adottò
il postino
la deferenza
naturalmente
recapitare: recapitò
arrossire: arrossendo
raccomandare: raccomandava
tradire: tradisce
tronfio
il cuscino
incerto: incerta
il ponte
la scommessa
l'architetto
assediare: assediato
il debito: debiti
la superbia
scommettere: scommesso
cento: cent'
la crepa
il perdente
la smentita
il talento
scadere
il secolo
scettico: scettica
sottile
antico: antica
la data
bensì
a lungo
la corda
il segreto
detestare: detestava
purché
il pericolo
forse
firmare: firmata
il pugno
l'elogio
il testamento
dividere
l'erede: eredi
il sarto
povero: poveri
pedante
capace
l'amore
sottolineare: sottolineati
omettere: omesso
suggerire: suggerì
il candore
la causa
frequentare: frequentarsi
la grammatica
emergere: emerse
il giudizio
tuttora
la fretta
=gusta: piace
=buen; bueno: buon
=espaguetis: spaghetti
=kétchup: ketchup
=veintiuno: ventuno
=cumple (años): compie
=el panadero; la panadería: panettiere
=las bolsitas; la bolsita: sacchetto,sacchetti
=allí: lì
=la perrita: cagnolina
=buzón: cassetta della posta
=aplaudió: battuto le mani
=la lasaña: lasagne
=la primera vez: la prima volta
=veinticuatro: ventiquattro
=cada uno: ognuno
=el tiempo: tempo
=la pizzería: pizzeria
=bajito; muy despacio: piano piano
=los dos: tutti e due
=la sala: sala
=el osito: orsetto
=se sienta: siede
=la bata: camice
=la enfermera: infermiera
=la señorita: signorina
=la lata: latta
=alrededor: intorno
=lo has conseguido: ce l' hai fatta
=dime: dimmi
=ni siquiera: nemmeno
=el GPS; el navegador: navigatore
=doscientos: duecento
=ni en sueños: neanche per sogno
=recto: dritta
=recalcular: ricalcolo,ricalcola
=el mercado: mercato
=el televisor: televisore
=también; siquiera: pure
=muy verdes: verdissime
=goteaba; perdía agua: perdeva
=vuestras; sus: vostre
=hasta las lágrimas: fino alle lacrime
=el panettone, dulce de Navidad: panettone
=los suplentes: riserve
=decidido: deciso
=el párroco: parroco
=sesenta y dos: sessantadue
=paró; detuvo (un balón): parato
=los tiros: tiri
=en voz baja: sottovoce
=hace como que: fa finta di
=el profesor: professor
=abstemia; que no bebe alcohol: astemia
=el contestador; la secretaría: segreteria
=la compañía; el encargado: gestore
=la asistencia; atención al cliente: assistenza
=el sistema: sistema
=tan; hasta tal punto: talmente
=despierto: sveglio
=el papelito: foglietto
=el notario: notaio
=la letra; la caligrafía: grafie,grafia
=la villa; el chalé: villa
=la bibliotecaria: bibliotecaria
=protestaron: protestato
=las agujas del reloj: lancette
=marcaba: segnava
=exacta: esatta
=obsesionado: ossessionato
=continuamente: di continuo
=el compromiso: impegno
=dignarse a conceder: degnare
=susurró: sussurrato
=conocido: noto
=la avaricia: avarizia
=la orden; el orden: ordine
=recelosos: sospettosi
=de mala gana: di malavoglia
=la satisfacción: soddisfazione
=paralizado: paralizzato
=los guardias: vigili
=el coche: auto
=se quitó; quitó: tolse
=increíblemente: incredibilmente
=el breviario (libro de rezos): breviario
=los banderines: bandierine
=de lo habitual: del solito
=la medalla: medaglia
=la chef; el chef: chef
=pésimo; pésima: pessimo
=la guindilla: peperoncino
=devolvió: rimandò
=el risotto: risotto
=el friegaplatos: lavapiatti
=poco a poco: a poco a poco
=de un tirón; de golpe: di colpo
=se alquila: affittasi
=el que hace perder el tiempo: perditempo
=desteñía: stingeva
=los soportales: portici
=la dirección (de la empresa): direzione
=justificaba: giustificava
=el gasto: spesa
=el nerviosismo: nervosismo
=gustaría: piacerebbe
=cualquiera; fuera cual fuera: qualunque
=contratado: assunto
=el cartógrafo: cartografo
=inacabada: incompiuta
=maniática: maniacale
=el signo de interrogación: punto interrogativo
=la higuera: fico
=el dolor de cabeza: mal di testa
=noventa y seis: novantasei
=doblando: ripiegando
=completado: completato
=pragmático: pragmatico
=echó cuentas: fece due conti
=equivalía a: equivaleva
=la fortuna: fortuna
=el cartelito: cartellino
=desagradable: sgradevole
=cualquier; quienquiera: chiunque
=sostiene: sostiene
=se trate de: tratti
=el marketing: marketing
=falso; la falsificación: falso
=la provincia: provincia
=con dudas: dubitativamente
=menor: minore
=muy (distinto); todo: tutt'
=el barniz: vernice
=instalar: installare
=por último: infine
=la caja fuerte: cassaforte
=el peritaje; el informe pericial: perizia
=el siglo XIX: ottocento
=ciento cincuenta: centocinquanta
=se reserva: riserva
=eufórico: euforico
=clavando: piantando
=treinta y ocho: trentott'
=pronunciado: pronunciato
=el reglamento: regolamento
=la improvisación: improvvisazione
=fiel; cumplidor: ligio
=salirse de la norma: sgarrato
=lamentar; saber mal: dispiaceva
=el maquinista: macchinista
=el vagón: vagone
=acostumbrada: abituata
=el final de la línea: capolinea
=el inspector: ispettore
=abarrotada: gremita
=los grupos: gruppi
=parece: pare
=formado: formate
=el verso: verso
=el poemilla: poemetto
=aparecía: compariva
=escrupuloso: scrupoloso
=de más de noventa años: ultranovantenne
=a vuelta de correo: a stretto giro di posta
=la nota: nota
=a pie de página: a piè di pagina
=de vuelta: rientrato
=el cuenco: ciotola
=en alguna parte: da qualche parte
=qué: cos'
=el espacio: spazio
=el zafiro: zaffiro
=rebautizado: ribattezzato
=se limitaba: limitava
=pulir; sacar brillo: lucidare
=el tratamiento: cure
=siguiente: successivo
=las humedades; las filtraciones: infiltrazioni
=figuraba: figurava
=la tala: abbattimento
=los canalones: grondaie
=la imparcialidad: imparzialità
=el aparejador: geometra
=se opuso: oppose
=la discusión: discussione
=rápidamente: rapidamente
=salieron a relucir: riaffiorarono
=sacudida: battuto
=difunto: defunto
=desaparecida: scomparsa
=se atrevió: osò
=recoge; informa: riporta
=sin fecha: a data da destinarsi
=poseía: possedeva
=cuatrocientos: quattrocento
=catalogados: catalogati
=el mundo del cine; el cine: cinema
=estropeado; averiado: guastato
=lo que; eso que: ciò
=inservible: inutilizzabile
=la grabadora: registratore
=la grabación: registrazione
=el guardián; el farero: guardiano
=agitado; movido: mosso
=cuarenta y uno: quarantun
=redactado: redatto
=la automatización: automazione
=superflua; superfluos: superflua,superflui
=los registros: registri
=la doctoranda: dottoranda
=meteorológicos: meteorologici
=anotaba: annotava
=los partes; los boletines: bollettini
=oficial; oficiales: ufficiali,ufficiale
=sin piedad: spietatamente
=las borrascas: burrasche
=el naufragio: naufragio
=obstinado: ostinato
=deliberado: deliberato
=remontándose: risalendo
=hacia atrás: a ritroso
=llegó: giunse
=escrupulosamente: scrupolosamente
=la falta de fiabilidad: inattendibilità
=contraviniendo: contravvenendo
=académica: accademica
=desobedecido: disubbidito
=la suplente: sostituta
=las temporadas: stagioni
=entre bastidores: dietro le quinte
=la titular: titolare
=insultante; ofensiva: offensiva
=los esguinces: slogature
=ferroviarios: ferroviari
=el camerino (de teatro): camerino
=declaró: dichiarò
=clara y aguda: squillante
=afónica: afona
=el acto (de una obra): atto
=imperceptible: impercettibile
=nada (afónica); todo menos: tutt' altro che
=apuntó; tendió: porse
=la revelación: rivelazione
=esperado: atteso
=inexplicablemente: inspiegabilmente
=el relojero: orologiaio
=el reloj de péndulo: pendola
=atrasaba: ritardava
=tolerase: tollerasse
=parecido: parso
=inexplicable: inspiegabile
=indecoroso: indecoroso
=el volante (de un reloj): bilanciere
=minúscula: minuscola
=nada: nulla
=a propósito: di proposito
=preguntada; consultada: interpellata
=el bordado: ricamo
=ponerlo en hora: rimetterla
=poquísimas: pochissime
=necesitaba: occorreva
=volvió a montar: rimontò
=diario; de cada día: quotidiano
=quisquillosos: pignoli
=el falsificador: falsario
=el tribunal: corte
=más de; más allá de: oltre
=las décadas; los decenios: decenni
=apacible: mite
=se limitó: limitò
=los miles: migliaia
=las lágrimas: lacrime
=arrancadas con engaño: estorte
=las obras: opere
=la petición: richiesta
=el cierre: chiusura
=las líneas: righe
=el gas: gas
=el calentador: scaldabagno
=alicatada: piastrellata
=antiguo; ex: ex
=el boxeador: pugile
=los panaderos: fornai
=la solemnidad: solennità
=el sacramento: sacramento
=reservaba: riservava
=correspondía; tocaba: spettava
=el vapor: vapore
=menos; excepto: fuorché
=en punto: in punto
=la caldera: caldaia
=ostentosa: ostentata
=se reúnan; se reúnen: ritrovino
=unas veces en casa de uno y otras en la de otro: ora dall' uno ora dall' altro
=puntualísimos: puntualissimi
=limpísimos: lavatissimi
=desaprendía; iba olvidando: disimparava
=el izquierdo; izquierdo: sinistro
=la huevera: portauovo
=el cascanueces: schiaccianoci
=la dulzura: dolcezza
=atenido; seguido: attenuto
=el método: metodo
=opuesto; contrario: opposto
=tomó (por otro); confundió: scambiò
=la gorra: berretto
=el pavo real: pavone
=se narra; se cuenta: narra
=el rival: rivale
=el arco (de un puente): arcata
=aguantado: retto
=singular; curiosa: singolare
=la bisnieta: bisnipote
=la ingeniera: ingegnera
=se descolgó; bajó: calò
=provista de: munita
=la linterna: torcia
=cierto; un tal: certo
=el sadismo: sadismo
=dinástico: dinastico
=tapada con masilla: stuccata
=la maestría: maestria
=grabada: incisa
=la inauguración: inaugurazione
=las iniciales: iniziali
=colgada: appesa
=el bisabuelo: bisnonno
=el arco: arco
=quién sabe: chissà
=dice; reza: recita
=digna: degna
=la coma: virgola
=destinada: destinata
=el signo: segno
=la puntuación: punteggiatura
=parecía: pareva
=inverosímil: inverosimile
=providencial: provvidenziale
=los dos puntos: due punti
=el favor: favore
=el punto (y seguido): punto fermo
=la deuda a su favor; el crédito: credito
=memorable: memorabile
=durante: nel corso della quale
=los contendientes: contendenti
=obligados: costretti
=respectivos: rispettivi
=séptimo: settimo
=vaciando: svuotando
=puntúen: punteggiate
=pendiente: pendente
-: l',anna,un,alla,una,il,la,verdi,al,del,nel,paolo,sulla,si,gli,sul,rosa,luca,te,roma,marco,john,i,marta,dalla,elena,all',davide,nella,che,sara,lo,della,me,giulio,dal,bruno,pina,c',teresa,mi,un',alle,delle,carla,ne,le,paola,franco,natale,nello,dei,napoli,lucía,ce,n',irene,manzoni,ed,degli,sandro,nell',sullo,sull',nico,aldo,sui,gliel',dall',dalle,bassi,signor,dell',don,pietro,neri,omar,ci,galli,allo,bianca,agnese,tullio,ivan,nunzio,dagli,dello,remo,ai,vi,ada,dallo,li,fatima,ornella,dino,ad,tommaso,d',agli,gisella,olga,sé,nei,cui,ersilia,amedeo,ruggero,dai,corsi,glielo,fumagalli,fausto,gliene,sperone,marzo,nora,livia,dandolo,gliela,ettore,orti,ines,valscura,sperelli,col
`;
