'use strict';
// ============================================================
//  CONVERSACIONES DE RESPUESTA LIBRE de C1 y C2. Mismo formato que chiacchiere.js; las nuevas, siempre al final de su nivel.
// ============================================================
const CHIACCHIERE2_TEXT = `
#C 5 // Restaurare o rifare? // ¿Restaurar o rehacer? // Bianca, restauratrice // restaura // lei // Bianca duda sobre un fresco dañado y te pide criterio. De usted, argumentando.
> Metà del volto di questo affresco è perduta. Lei lo ridipingerebbe o lascerebbe il vuoto? // Se ha perdido la mitad del rostro de este fresco. ¿Usted lo repintaría o dejaría el vacío?
? Toma partido y justifícalo.
= tu postura :: lascerei|ridipingerei|non lo|dipende|rifarei|ricostruirei|interverrei|preferirei|completerei|toccherei|sceglierei
= la justificación :: perche|poiche|dato che|altrimenti|in quanto|sarebbe|visto che|cosi|rischi|piuttosto
! Lascerei il vuoto, perché ridipingerlo sarebbe una bugia. // Dejaría el vacío, porque repintarlo sería una mentira.
! Lo completerei con un tono neutro, in modo che si distingua: altrimenti si perde l’insieme. // Lo completaría con un tono neutro, de modo que se distinga: si no, se pierde el conjunto.
~ neutro|disting|legger|tratteggi => È proprio la scuola di Brandi: l’intervento si deve riconoscere da vicino. // Es justo la escuela de Brandi: la intervención debe reconocerse de cerca.
~ => Posizione difendibile. I committenti, però, vogliono un viso intero. // Una postura defendible. Los que pagan, sin embargo, quieren un rostro entero.
> Chi paga sostiene che il pubblico si aspetta un’opera «bella». Che cosa risponderebbe? // Quien paga sostiene que el público espera una obra «bonita». ¿Qué respondería?
? Rebátelo con cortesía, concediendo algo antes.
= conceder :: capisco|e vero|certo|comprendo|ha ragione|per quanto|sebbene|benche|pur |senza dubbio|ammett|ovviamente
= rebatir :: ma_|tuttavia|pero|eppure|cio non|nondimeno|non significa|tocca|dovrebbe|bensi|invece
! Comprendo le sue esigenze; tuttavia il pubblico merita la verità, non un trucco. // Comprendo sus necesidades; sin embargo, el público merece la verdad, no un truco.
! Per quanto sia comprensibile, la bellezza non dovrebbe cancellare la storia dell’opera. // Por comprensible que sea, la belleza no debería borrar la historia de la obra.
~ => Me la scriva, questa: la userò alla prossima riunione. // Escríbamela: la usaré en la próxima reunión.
+
> E se il vuoto impedisse di capire la scena? // ¿Y si el vacío impidiera entender la escena?
? Matiza tu postura: di en qué caso cambiarías de idea.
= el matiz :: in quel caso|se_|qualora|allora|dipende|purche|a meno che|a condizione|forse|ammett
= la solución :: ricostru|neutro|pannell|spieg|disegn|digital|riprodu|interverrei|accetter|proporrei|foto|cambierei|aggiung
! In quel caso proporrei una ricostruzione digitale accanto all’originale. // En ese caso propondría una reconstrucción digital junto al original.
! Accetterei un intervento minimo, purché sia reversibile. // Aceptaría una intervención mínima, con tal de que sea reversible.
~ digital|foto|pannell => Ne abbiamo discusso anche noi: costa meno e non tocca il muro. // Nosotros también lo hemos discutido: cuesta menos y no toca la pared.
~ => «Reversibile»: la parola magica del nostro mestiere. // «Reversible»: la palabra mágica de nuestro oficio.
> A volte mi chiedo se non sia un atto d’orgoglio voler salvare tutto. // A veces me pregunto si no será un acto de orgullo querer salvarlo todo.
? Reflexiona: ¿hay cosas que conviene dejar que desaparezcan?
= tu reflexión :: credo|penso|forse|mi pare|direi|secondo me|a mio|trovo|temo|non sono|ritengo|puo darsi
= qué se debe perder o salvar :: salv|perd|scompar|sparir|lasci|conserv|memori|tempo|scegli|dimentic|passat|mor
! Forse sì: conservare tutto equivale a non scegliere niente. // Quizá sí: conservarlo todo equivale a no elegir nada.
! Credo che certe cose vivano proprio perché sono destinate a scomparire. // Creo que ciertas cosas viven precisamente porque están destinadas a desaparecer.
~ sceg|sceglie => Scegliere, già. Ma chi ci dà il diritto di farlo? // Elegir, ya. ¿Pero quién nos da derecho a hacerlo?
~ => Lo dica ai miei colleghi, che catalogano anche la polvere. // Dígaselo a mis compañeros, que catalogan hasta el polvo.
> Le è mai capitato di rovinare qualcosa cercando di aggiustarla? // ¿Alguna vez ha estropeado algo intentando arreglarlo?
? Cuenta un caso, real o figurado, y qué aprendiste.
= el caso :: ho |avevo|una volta|era|sono |mi e |stavo|volevo|cercando|rapport|amiciz|rovinat
= la lección :: imparat|capit|da allora|avrei|sarebbe|meglio|ormai|non si|lezione|adesso|insegnat
! Sì, un’amicizia: a forza di chiarire tutto l’ho rovinata. Ho capito che certe crepe vanno lasciate. // Sí, una amistad: a fuerza de aclararlo todo la estropeé. Entendí que algunas grietas hay que dejarlas.
! Una volta ho smontato l’orologio di mio nonno; da allora chiedo aiuto a chi sa. // Una vez desmonté el reloj de mi abuelo; desde entonces pido ayuda a quien sabe.
~ amiciz|rapport|amor => Vale anche per i muri, sa? Vale soprattutto per i muri. // Vale también para las paredes, ¿sabe? Sobre todo para las paredes.
~ => Ha appena riassunto il primo anno di accademia. // Acaba de resumir el primer año de academia.
> Il mio assistente vuole usare l’intelligenza artificiale per «immaginare» il volto mancante. Che ne pensa? // Mi ayudante quiere usar la inteligencia artificial para «imaginar» el rostro que falta. ¿Qué opina?
? Distingue entre usos aceptables y abusos.
= el uso aceptable :: purche|come ipotesi|util|strumento|potrebbe|studi|aiut|a patto|ammett|accett|finche|se_|prova
= el abuso :: ma_|non |spacci|sostitu|invent|fals|ingann|tuttavia|mai|pericol|rischi|confond|original
! Come ipotesi di studio è utile, purché non si spacci per l’originale. // Como hipótesis de estudio es útil, siempre que no se haga pasar por el original.
! Potrebbe aiutarci a immaginare, ma non deve mai sostituire la mano dell’artista. // Podría ayudarnos a imaginar, pero nunca debe sustituir la mano del artista.
~ ipotesi|studi|strumento => Ipotesi, appunto. Il guaio è che le ipotesi belle diventano cartoline. // Hipótesis, eso es. El problema es que las hipótesis bonitas acaban en postales.
~ => Glielo dirò, ma ha già stampato le magliette. // Se lo diré, pero ya ha impreso las camisetas.
> Lavoro da sola, a tre metri da terra, per mesi. Che cosa la spaventerebbe di più? // Trabajo sola, a tres metros del suelo, durante meses. ¿Qué le asustaría más?
? Di qué te asustaría y qué te compensaría.
= el miedo :: paura|spavent|solitudin|altezz|vertigin|sbagli|silenzi|error|rovin|mesi|responsabil|temere|temo|noia
= la compensación :: ma_|pero|compens|eppure|tuttavia|bellezz|vicin|in cambio|anche se|varrebbe|privileg|soddisf|merit
! La responsabilità di un errore; in cambio, però, starei vicino a ciò che nessuno vede. // La responsabilidad de un error; pero a cambio estaría cerca de lo que nadie ve.
! Le vertigini, senz’altro; eppure quel silenzio varrebbe la fatica. // El vértigo, sin duda; y aun así ese silencio merecería el esfuerzo.
~ silenzi|solitudin => Il silenzio si impara. Poi è il rumore a far paura. // El silencio se aprende. Después es el ruido lo que da miedo.
~ => Dopo un po’ non si guarda più in basso, si guarda in faccia un angelo. // Al cabo de un tiempo ya no se mira abajo, se mira a la cara a un ángel.
> Allora, in una frase: che cosa scrivo nella relazione? // Entonces, en una frase: ¿qué escribo en el informe?
? Resume tu recomendación en tono formal.
= el tono formal :: si consiglia|si raccomanda|si propone|si ritiene|suggerisco|proporrei|raccomand|e opportuno|sarebbe opportuno|consiglier|si suggerisce
= el contenido :: lacun|vuoto|neutro|interven|conserv|volto|affresco|minim|originale|reversib|reintegr|ridipin|restaur
! Si raccomanda un intervento minimo e reversibile, che lasci riconoscibile la lacuna. // Se recomienda una intervención mínima y reversible que deje reconocible la laguna.
! Si propone di conservare il volto così com’è, documentando le parti perdute. // Se propone conservar el rostro tal como está, documentando las partes perdidas.
~ => Perfetto. Firmo io, ma la responsabilità morale è sua! // Perfecto. Firmo yo, ¡pero la responsabilidad moral es suya!
< La aspetto all’inaugurazione. Porti gli occhiali. // Le espero en la inauguración. Traiga las gafas.
#C 5 // L’errore giudiziario // Un error judicial // L’avvocata Gemma Conti // gemma // lei // La abogada Conti te plantea un dilema de su oficio. De usted.
> Un mio cliente ha confessato, ma solo a me. Il processo finisce domani. Lei che farebbe? // Un cliente mío ha confesado, pero solo a mí. El juicio acaba mañana. ¿Usted qué haría?
? Di qué harías y reconoce el conflicto.
= qué harías :: tacerei|rispetterei|convincerei|lascerei|direi|parlerei|manterrei|rinuncerei|denuncerei|cercherei|non potrei|difenderei|abbandonerei
= el conflicto :: segreto|coscienza|dovere|legge|anche se|ma_|tuttavia|pero|giust|vittim|mestiere|moral|deontolog
! Manterrei il segreto, anche se la coscienza non mi darebbe pace. // Mantendría el secreto, aunque la conciencia no me dejaría en paz.
! Cercherei di convincerlo a confessare, ma non lo denuncerei: è un dovere professionale. // Intentaría convencerlo de que confesara, pero no lo denunciaría: es un deber profesional.
~ denuncer|direi => Perderebbe la professione, e forse anche il sonno. // Perdería la profesión, y quizá también el sueño.
~ => È quello che prescrive il codice. Il codice, però, dorme tranquillo. // Es lo que manda el código. El código, eso sí, duerme tranquilo.
> La gente mi chiede come faccio a difendere i colpevoli. Secondo lei, perché è necessario? // La gente me pregunta cómo puedo defender a los culpables. En su opinión, ¿por qué es necesario?
? Argumenta por qué todos tienen derecho a defensa (o critica la idea).
= la idea :: diritt|chiunque|tutti|difes|innocent|presunzion|giust|garanz|legge|process
= el razonamiento :: perche|altrimenti|se_|senza|affinche|poiche|in quanto|cosi|qualora|significa
! Perché senza difesa nessuno sarebbe al sicuro, nemmeno gli innocenti. // Porque sin defensa nadie estaría a salvo, ni siquiera los inocentes.
! Chiunque ha diritto a un processo giusto; altrimenti decide la folla. // Cualquiera tiene derecho a un juicio justo; si no, decide la muchedumbre.
~ folla|innocent => Lo ripeto da trent’anni ai pranzi di famiglia. // Lo repito desde hace treinta años en las comidas familiares.
~ => Posso citarla nella mia prossima arringa? // ¿Puedo citarle en mi próximo alegato?
> E se avessero condannato un innocente, quale risarcimento sarebbe equo? // Y si hubieran condenado a un inocente, ¿qué indemnización sería justa?
? Opina: dinero, disculpas, otra cosa… o ninguna.
= la compensación :: soldi|denaro|scus|somma|nessun|tempo|lavoro|aiut|pubblic|niente|anni|risarc|assistenza|nome
= el límite :: ma_|non |anche se|nemmeno|almeno|tuttavia|per quanto|impossibile|mai|oltre
! Nessuna somma restituisce gli anni, ma lo Stato dovrebbe almeno chiedere scusa pubblicamente. // Ninguna suma devuelve los años, pero el Estado debería al menos pedir disculpas públicamente.
! Oltre al denaro, un aiuto per ricominciare: il tempo non si può rimborsare. // Además del dinero, una ayuda para volver a empezar: el tiempo no se puede reembolsar.
~ scus => Le scuse non costano nulla, e sono le più rare. // Las disculpas no cuestan nada, y son lo más raro.
~ => Il tempo perduto: nessun tribunale ne conosce la tariffa. // El tiempo perdido: ningún tribunal conoce su tarifa.
+
> Le giurie popolari sono più giuste dei giudici di professione? // ¿Los jurados populares son más justos que los jueces de profesión?
? Compara las dos opciones y quédate con una.
= la comparación :: piu|meno|mentre|invece|rispetto|a differenza|sia|entramb|da un lato|dall’altr|piuttosto
= tu elección :: preferisc|scegli|mi fid|credo|penso|ritengo|direi|secondo me|a mio|giudic|giuri
! Mi fido di più dei giudici: le giurie, invece, si lasciano commuovere. // Me fío más de los jueces: los jurados, en cambio, se dejan conmover.
! Credo che una giuria rappresenti meglio la società, mentre un giudice conosce meglio la legge. // Creo que un jurado representa mejor a la sociedad, mientras que un juez conoce mejor la ley.
~ => Io ho vinto e perso con entrambi: nessuno è immune da una bella voce. // Yo he ganado y perdido con ambos: nadie es inmune a una buena voz.
> Se potesse cambiare una sola legge, quale sceglierebbe? // Si pudiera cambiar una sola ley, ¿cuál elegiría?
? Elige una y explica qué efecto esperarías.
= la ley :: legge|cambierei|abolirei|introdurrei|toglierei|modificherei|sceglierei|quella|norma|tass|lavoro|scuola
= el efecto :: perche|cosi|in modo|affinche|permetterebbe|eviterebbe|avrebbe|potrebbe|sarebbe|aiuterebbe
! Cambierei quella sugli affitti, in modo che i giovani possano restare in città. // Cambiaría la de los alquileres, para que los jóvenes puedan quedarse en la ciudad.
! Abolirei le leggi scritte male: eviterebbe metà dei processi. // Aboliría las leyes mal escritas: evitaría la mitad de los juicios.
~ scritt|chiar => Mi toglierebbe il lavoro, ma ha la mia firma. // Me quitaría el trabajo, pero tiene mi firma.
~ => Intenzione nobile. Il difficile è prevedere chi troverà il cavillo. // Intención noble. Lo difícil es prever quién encontrará la triquiñuela.
> I giornali lo hanno già condannato. Quanto pesa, secondo lei, l’opinione pubblica su un processo? // Los periódicos ya lo han condenado. ¿Cuánto pesa, en su opinión, la opinión pública en un juicio?
? Valora su influencia y di cómo se podría limitar.
= la influencia :: pesa|influenz|troppo|molto|poco|condizion|giudic|pression|inevitabil|stampa|giornal|opinion
= cómo limitarla :: dovrebb|bisogn|potrebb|limit|regol|viet|segret|silenzi|tuttavia|ma_|basterebbe|finche|privacy|fino a
! Pesa troppo: bisognerebbe vietare i nomi fino alla sentenza. // Pesa demasiado: habría que prohibir los nombres hasta la sentencia.
! Influenza tutti, giudici compresi; tuttavia censurare la stampa sarebbe peggio. // Influye en todos, jueces incluidos; sin embargo, censurar a la prensa sería peor.
~ viet|nomi|segret => La presunzione d’innocenza, questa illustre sconosciuta. // La presunción de inocencia, esa ilustre desconocida.
~ => E la smentita, quando arriva, è sempre a pagina trenta. // Y el desmentido, cuando llega, siempre va en la página treinta.
> Mia figlia vuole studiare legge. Le consiglierebbe questo mestiere? // Mi hija quiere estudiar Derecho. ¿Le aconsejaría este oficio?
? Aconseja con matices: una razón a favor y una advertencia.
= el consejo :: consiglier|sconsiglier|si_|no_|certo|solo se|dipende|volentieri|le direi|a patto|purche
= la advertencia o razón :: ma_|pero|perche|purche|sapendo|fatic|passion|giust|tempo|notti|coscien|sacrific|attent|prima|a patto|se_
! Sì, purché sappia che la giustizia e la legge non sempre vanno d’accordo. // Sí, siempre que sepa que la justicia y la ley no siempre van de la mano.
! Glielo consiglierei solo se ha passione: è un mestiere che ruba le notti. // Se lo aconsejaría solo si tiene pasión: es un oficio que roba las noches.
~ notti|tempo|fatic => Ruba anche le domeniche. Ma non gliel’ho ancora detto. // También roba los domingos. Pero aún no se lo he dicho.
~ => Le farò leggere questa conversazione, mi sa. // Me parece que le haré leer esta conversación.
> Un’ultima domanda, personale: lei sa perdonare? // Una última pregunta, personal: ¿sabe usted perdonar?
? Contesta con matices: qué perdonas y qué no.
= si perdonas :: perdon|si_|no_|dipende|fatic|difficil|a volte|quasi|impar
= el matiz :: ma_|tranne|a meno che|se_|purche|non |anche se|dimentic|dipende|solo|tradiment|bugi
! Perdono quasi tutto, tranne le bugie dette con gentilezza. // Lo perdono casi todo, menos las mentiras dichas con amabilidad.
! Perdonare sì, dimenticare no: sono due cose diverse. // Perdonar sí, olvidar no: son dos cosas distintas.
~ dimentic => I miei clienti direbbero lo stesso dei giudici. // Mis clientes dirían lo mismo de los jueces.
~ => Risposta prudente. Sarebbe un’ottima testimone. // Una respuesta prudente. Sería un testigo excelente.
< L’udienza è tolta. Andiamo a prendere un caffè? // Se levanta la sesión. ¿Vamos a tomar un café?
#C 5 // Il mestiere che scompare // El oficio que desaparece // Ines, merlettaia // ines // lei // Ines hace encaje en Burano y nadie quiere aprender. De usted.
> Ho ottantadue anni e nessuna allieva. Quando smetterò, questo punto morirà con me. Le sembra triste? // Tengo ochenta y dos años y ninguna alumna. Cuando lo deje, este punto morirá conmigo. ¿Le parece triste?
? Reacciona con empatía y añade una reflexión.
= la empatía :: trist|dispiace|capisco|peccato|immagino|commuov|doloros|mi fa|amaro|purtroppo
= la reflexión :: ma_|forse|pero|eppure|perche|tuttavia|credo|penso|ricord|tradizion|mondo|sarebbe|tempo|qualcuno
! Mi dispiace molto; forse, però, qualcosa resta in chi l’ha vista lavorare. // Lo siento mucho; aunque quizá algo queda en quien la ha visto trabajar.
! È triste, perché con il punto scompare anche un modo di guardare. // Es triste, porque con el punto desaparece también una manera de mirar.
~ => Lei parla come mia madre, che cuciva e filosofava. // Habla usted como mi madre, que cosía y filosofaba.
> Una ditta vorrebbe copiare i miei disegni a macchina. Accetterebbe? // Una empresa querría copiar mis diseños a máquina. ¿Usted aceptaría?
? Pesa ventajas e inconvenientes y aconséjala.
= ventajas e inconvenientes :: da un lato|dall’altr|vantagg|svantagg|a patto|purche|sol[oa] se|ma_|tuttavia|pero|rischi|almeno|anche se|d’altra
= el consejo :: accetterei|rifiuterei|le consigli|dovrebbe|potrebbe|chieda|firm|contratt|a patto|purche|chiederei|al suo posto|pretend
! Al suo posto accetterei, a patto che il suo nome compaia su ogni pezzo. // En su lugar aceptaría, con tal de que su nombre aparezca en cada pieza.
! Da un lato i disegni sopravvivrebbero, dall’altro perderebbero l’anima: io rifiuterei. // Por un lado los diseños sobrevivirían, por otro perderían el alma: yo me negaría.
~ nome|firm|contratt => Il mio nome… Non ci avevo mai pensato. // Mi nombre… Nunca lo había pensado.
~ => La macchina non sbaglia mai: è questo il suo difetto. // La máquina no se equivoca nunca: ese es su defecto.
+
> Mia nipote vende merletti cinesi come se fossero di Burano. Che cosa le direbbe? // Mi nieta vende encajes chinos como si fueran de Burano. ¿Qué le diría usted?
? Di qué le dirías: con firmeza, pero sin romper la relación.
= qué le dirías :: direi|spiegherei|chiederei|parlerei|farei|ricorderei|convincerei|proporrei|le 
= el motivo :: perche|ingann|onest|bugi|client|fiduci|nome|tradizion|rispett|truff|rischi|vergogn|verita
! Le direi che ingannare i clienti distrugge anche il suo nome. // Le diría que engañar a los clientes destruye también su propio nombre.
! Le chiederei di scrivere la verità sul cartellino: l’onestà si può vendere. // Le pediría que escribiera la verdad en la etiqueta: la honestidad se puede vender.
~ => Gliel’ho detto. Mi ha risposto che la verità non paga l’affitto. // Se lo dije. Me contestó que la verdad no paga el alquiler.
> I giovani dicono che non vale la pena: ore e ore per pochi euro. Hanno torto? // Los jóvenes dicen que no vale la pena: horas y horas por unos pocos euros. ¿Se equivocan?
? Ponte en su lugar, pero defiende el valor del oficio (o al revés).
= su punto de vista :: capisco|ragione|torto|comprens|hanno|e vero|certo|vivere|affitto|soldi|guadagn|biasim
= el valor :: ma_|tuttavia|pero|eppure|valore|bellezz|pazienz|non tutto|orgogli|passion|qualita|prezzo|cultura
! Non hanno torto, devono pur vivere; eppure non tutto si misura in euro. // No se equivocan, de algo tienen que vivir; y sin embargo no todo se mide en euros.
! Li capisco, ma se il prezzo fosse giusto, qualcuno tornerebbe. // Los entiendo, pero si el precio fuera justo, alguno volvería.
~ prezzo|pag|giusto => Il prezzo giusto fa scappare i turisti, purtroppo. // El precio justo espanta a los turistas, por desgracia.
~ => Parole sante. Ma con le parole non si compra il filo. // Palabras santas. Pero con palabras no se compra el hilo.
> C’è qualcosa che lei sa fare e che le dispiacerebbe veder scomparire? // ¿Hay algo que usted sepa hacer y que le apenaría ver desaparecer?
? Habla de una habilidad, costumbre o palabra tuya y di de quién la aprendiste.
= la habilidad o costumbre :: so |saper|ricett|canzon|cucin|lingua|dialett|parol|scriv|gioc|suon|lavor|ball|raccont|tradizion|coltiv|arte
= de quién viene :: nonn|madre|padre|insegnat|imparat|famigli|paese|maestr|zi[ao]|da mi|lasciat|trasmess
! Le canzoni che mia nonna cantava stendendo i panni: me le ha insegnate senza volerlo. // Las canciones que mi abuela cantaba tendiendo la ropa: me las enseñó sin querer.
! Il dialetto del mio paese, che ho imparato da mio padre e che ormai parlano in pochi. // El dialecto de mi pueblo, que aprendí de mi padre y que ya hablan pocos.
~ canzon|cant => Me ne canti una. Il filo scorre meglio con la musica. // Cánteme una. El hilo corre mejor con música.
~ => Allora lo insegni a qualcuno. Oggi, non domani. // Entonces enséñeselo a alguien. Hoy, no mañana.
> Dicono che per salvare un mestiere bisogna cambiarlo. Lei è d’accordo? // Dicen que para salvar un oficio hay que cambiarlo. ¿Está de acuerdo?
? Da tu opinión con un ejemplo de cambio aceptable.
= tu opinión :: d’accordo|in parte|credo|penso|dipende|si_|no_|forse|secondo me|fino a|entro|purche
= el ejemplo :: ad esempio|potrebbe|gioiell|moda|turis|cors|internet|vend|modern|nuov|insegn|design|lampad|uso|oggett|colori|online|trasform
! In parte sì: potrebbe usare il merletto per i gioielli, ad esempio. // En parte sí: podría usar el encaje para joyas, por ejemplo.
! Sì, purché cambi l’uso e non la mano: si possono fare corsi online. // Sí, siempre que cambie el uso y no la mano: se pueden hacer cursos en línea.
~ cors|insegn|online => Io, maestra su internet? Dovrei prima pettinarmi. // ¿Yo, maestra en internet? Antes tendría que peinarme.
~ gioiell|moda|design => Una ragazza di Milano me l’ha chiesto. Le ho risposto che ci avrei pensato… nel duemiladieci. // Una chica de Milán me lo pidió. Le contesté que lo pensaría… en dos mil diez.
~ => Mah. Mia madre diceva lo stesso della luce elettrica. // Bah. Mi madre decía lo mismo de la luz eléctrica.
> Questo fazzoletto l’ho fatto per un matrimonio che non c’è mai stato. Lo butterebbe? // Este pañuelo lo hice para una boda que nunca se celebró. ¿Usted lo tiraría?
? Contesta con delicadeza: qué harías con él y por qué.
= qué harías :: butter|terrei|conserver|regaler|non lo|mai|usere|donere|porter|incornic|darei|lo 
= el porqué :: perche|ricord|anche se|stori|lavoro|mani|bell|amor|dolor|merit|pezzo|tempo|vita|forse|poiche
! Non lo butterei mai: il dolore passa, mentre il lavoro delle mani resta. // No lo tiraría nunca: el dolor pasa, mientras que el trabajo de las manos queda.
! Lo regalerei a qualcuno che si sposa, perché finalmente abbia la sua festa. // Se lo regalaría a alguien que se case, para que por fin tenga su fiesta.
~ regal|donere|darei => Regalarlo… Mia nipote si sposa a maggio. Ci penserò. // Regalarlo… Mi nieta se casa en mayo. Lo pensaré.
~ => Anch’io l’ho tenuto. Cinquant’anni in un cassetto, senza una piega. // Yo también lo he guardado. Cincuenta años en un cajón, sin una arruga.
> Mi ha messo di buonumore. Se le insegnassi il primo punto, avrebbe pazienza? // Me ha puesto de buen humor. Si le enseñara el primer punto, ¿tendría paciencia?
? Acepta (o no) con sinceridad y habla de tu paciencia.
= la respuesta :: accett|volentieri|si_|no_|onor|mi piacerebbe|certo|proverei|temo|magari|con piacere
= tu paciencia :: pazienz|mani|lent|impar|sbagli|prov|goff|tempo|avrei|promett|rovin
! Ne sarei onorato, ma l’avverto: ho poca pazienza e mani goffe. // Sería un honor, pero le aviso: tengo poca paciencia y manos torpes.
! Volentieri! La pazienza la imparerei insieme al punto. // ¡Con mucho gusto! La paciencia la aprendería junto con el punto.
~ no_|temo => Almeno è sincero. Torni quando avrà più tempo. // Al menos es sincero. Vuelva cuando tenga más tiempo.
~ => Si sieda. Le mani goffe sono le uniche che imparano davvero. // Siéntese. Las manos torpes son las únicas que aprenden de verdad.
< Torni giovedì. Il filo non scappa. // Vuelva el jueves. El hilo no se escapa.
#C 5 // Notizie vere, notizie false // Noticias verdaderas y falsas // Marco, caporedattore // marco_g // tu // Marco tiene que decidir qué se publica esta noche. Te pide ayuda. De tú, en la redacción.
> Ho una notizia clamorosa, ma una sola fonte. La pubblicheresti? // Tengo una noticia sonada, pero una sola fuente. ¿La publicarías?
? Decide y explica tu criterio.
= la decisión :: pubblicherei|no_|si_|aspetterei|verificherei|controllerei|mai|dipende|prima|rischi
= el criterio :: font[ei]|verific|conferm|perche|prov[ae]|altrimenti|finche|finché|senza|almeno|se_|credibil
! Aspetterei: senza una seconda fonte è solo una voce. // Esperaría: sin una segunda fuente es solo un rumor.
! La pubblicherei, se la fonte avesse delle prove scritte. // La publicaría si la fuente tuviera pruebas escritas.
~ aspett|no_|verific|prima => Intanto la concorrenza esce fra un’ora… // Mientras tanto, la competencia sale dentro de una hora…
~ => Coraggioso. L’ufficio legale ti adorerebbe. // Valiente. Te adorarían en el departamento jurídico.
> Un politico mi chiede di togliere il suo nome da un articolo. Che cosa gli rispondo? // Un político me pide que quite su nombre de un artículo. ¿Qué le contesto?
? Redacta tú la respuesta: firme y educada.
= la negativa o aceptación :: non poss|non e possibile|purtroppo|mi dispiace|rifiut|spiacent|impossibile|manterr|non toglier|volentieri
= el motivo o alternativa :: perche|diritto|lettor|replica|ver[oi]|fatt|tuttavia|ma_|rettific|informa|intervist|pubblic|conferm
! Mi dispiace, ma non possiamo: i lettori hanno diritto di saperlo. // Lo siento, pero no podemos: los lectores tienen derecho a saberlo.
! Non è possibile togliere il nome; tuttavia siamo pronti a pubblicare una sua replica. // No es posible quitar el nombre; sin embargo, estamos dispuestos a publicar una réplica suya.
~ replica|intervist|rettific => Elegante: così la palla passa a lui. // Elegante: así la pelota pasa a su tejado.
~ => Glielo mando così com’è, senza cambiare una virgola. // Se lo mando tal cual, sin cambiar una coma.
> Ormai la gente legge solo i titoli. È colpa nostra o loro? // La gente ya solo lee los titulares. ¿Es culpa nuestra o suya?
? Reparte responsabilidades y propón algo.
= la responsabilidad :: colpa|nostra|loro|entramb|tutti|responsabil|giornal|lettor|social|nessuno|vostra
= la propuesta :: dovre|potre|bisogn|basterebbe|scriv|meno|piu|insegn|scuola|titol|serv|spieg|se_
! Di entrambi, ma cominciamo noi: meno titoli urlati e articoli più chiari. // De ambos, pero empecemos nosotros: menos titulares a gritos y artículos más claros.
! Soprattutto vostra: se il titolo inganna, il lettore impara a non fidarsi. // Sobre todo vuestra: si el titular engaña, el lector aprende a no fiarse.
~ vostra|inganna|urlat => Touché. Questo lo appendo in redazione. // Tocado. Esto lo cuelgo en la redacción.
~ => Bella teoria. Poi guardo i clic e piango. // Bonita teoría. Luego miro los clics y lloro.
+
> Ieri abbiamo scritto una cosa falsa, in buona fede. Come si rimedia? // Ayer publicamos algo falso, de buena fe. ¿Cómo se arregla?
? Di qué harías, paso a paso.
= reconocer el error :: scus|rettific|corregg|ammett|errore|sbagli|riconosc
= cómo y dónde :: subito|prima pagina|stess|visibil|spieg|lettor|poi|oggi|pubblic|senza|accanto|online
! Pubblicherei subito una rettifica, nella stessa pagina e con la stessa evidenza. // Publicaría enseguida una rectificación, en la misma página y con la misma visibilidad.
! Ammetterei l’errore e spiegherei ai lettori com’è successo. // Admitiría el error y explicaría a los lectores cómo ocurrió.
~ => In dieci righe a pagina trenta, come fanno tutti? No, hai ragione tu. // ¿En diez líneas en la página treinta, como hacen todos? No, tienes razón tú.
> Tu come capisci se una notizia è affidabile? // ¿Tú cómo sabes si una noticia es fiable?
? Describe tu método: dos comprobaciones.
= las comprobaciones :: controll|guard|cerc|verific|confront|legg|font[ei]|data|autor|sito|foto|giornal
= más de una :: e_|poi|anche|inoltre|prima|oltre|se_|almeno|infine
! Guardo la data e cerco la stessa notizia su altri giornali. // Miro la fecha y busco la misma noticia en otros periódicos.
! Prima controllo chi l’ha scritta, poi confronto le fonti. // Primero compruebo quién la ha escrito y luego comparo las fuentes.
~ => Se lo facessero tutti, metà di internet sparirebbe. // Si lo hicieran todos, medio internet desaparecería.
> Ho due foto dell’alluvione: una terribile, una rispettosa. La prima venderebbe di più. Quale scegli? // Tengo dos fotos de la inundación: una terrible y otra respetuosa. La primera vendería más. ¿Cuál eliges?
? Elige y argumenta dónde está el límite.
= la elección :: seconda|prima|sceglierei|scelgo|rispettos|terribil|nessuna|entramb|pubblicherei|quella
= el límite :: perche|dignit|vittim|dolor|rispett|limit|famigli|mostr|ver[oia]|nascond|senza|spettacol|lettor|a meno che|anche se
! La seconda: il dolore delle vittime non è uno spettacolo. // La segunda: el dolor de las víctimas no es un espectáculo.
! Sceglierei la prima solo se servisse a capire, senza mostrare i volti. // Elegiría la primera solo si sirviera para entender, sin mostrar los rostros.
~ prima => Con i volti coperti… È un compromesso, ma regge. // Con los rostros tapados… Es una solución intermedia, pero se sostiene.
~ => Il direttore brontolerà. Poi dirà che l’idea è stata sua. // El director refunfuñará. Luego dirá que la idea fue suya.
> La stagista ha scritto un pezzo ottimo, ma pieno di errori. Come glielo dico? // La becaria ha escrito un artículo excelente, pero lleno de faltas. ¿Cómo se lo digo?
? Redacta el comentario: reconoce lo bueno, señala lo malo y anima.
= lo bueno :: ottim|bell|brav|compliment|piaciut|interessant|idea|buon|talento|forte|convinc|funziona
= lo que hay que mejorar :: ma_|pero|rilegg|error[ei]|corregg|attent|rived|grammatic|controll|svist|tuttavia|qualche|migliorare|curare
! Il pezzo è ottimo e ha una bella idea; rileggilo con calma, perché c’è qualche svista da correggere. // El artículo es excelente y tiene una buena idea; reléelo con calma, porque hay algún despiste que corregir.
! Complimenti, hai talento! Cura di più la grammatica e sarà perfetto. // ¡Enhorabuena, tienes talento! Cuida más la gramática y será perfecto.
~ => Detto così, quasi ringrazia lei. Il mio primo capo mi tirò una sedia. // Dicho así, casi da las gracias ella. Mi primer jefe me tiró una silla.
> Scrivimi il titolo di domani, in meno di dieci parole. Su questa nostra serata, se vuoi. // Escríbeme el titular de mañana, en menos de diez palabras. Sobre esta noche nuestra, si quieres.
? Inventa un titular de periódico (sin artículo ni verbo, si te atreves).
= un titular sobre la noticia, la noche o el periódico :: notizi|giornal|redazion|font[ei]|verit|notte|politic|titol|lettor|caporedattor|stamp|articol|scandal|citta|venezia|serata
! Notte in redazione: la verità aspetta una seconda fonte // Noche en la redacción: la verdad espera una segunda fuente
! Politico furioso, giornale tranquillo // Político furioso, periódico tranquilo
~ => Assunto. Cominci alle sei. Del mattino. // Contratado. Empiezas a las seis. De la mañana.
< Si va in stampa! Grazie, collega. // ¡A imprenta! Gracias, colega.
#C 6 // Elogio della lentezza // Elogio de la lentitud // Il professor Lapi // lapi // lei // El profesor Lapi dispara una tesis provocadora. Contesta con finura. De usted.
> Sostengo da anni che la fretta sia una forma di maleducazione. Obiezioni? // Sostengo desde hace años que la prisa es una forma de mala educación. ¿Objeciones?
? Objeta (o suscribe) con un matiz, sin ser brusco.
= tu posición :: concord|obiett|obiezion|mi permett|ragione|non sono|condivid|in parte|direi|sottoscriv|dissent|per quanto|certo
= el matiz :: ma_|tuttavia|purche|a meno che|salvo|tranne|eppure|sebbene|benche|pur_|per quanto|cio non toglie|anche se|se non|semmai
! Mi permetta un’obiezione: c’è chi corre non per scortesia, bensì per necessità; eppure la tesi mi seduce. // Permítame una objeción: hay quien corre no por descortesía, sino por necesidad; y aun así la tesis me seduce.
! Concordo, purché non si chiami lentezza la pigrizia. // Coincido, siempre que no se llame lentitud a la pereza.
~ necessit|lavor|pover => Giusto: la lentezza è anche un privilegio. Me lo rinfacciano spesso. // Cierto: la lentitud es también un privilegio. Me lo echan en cara a menudo.
~ pigr => La pigrizia, caro mio, è la lentezza senza stile. // La pereza, querido, es la lentitud sin estilo.
~ => Lei schiva i colpi con eleganza. Prosegua. // Esquiva usted los golpes con elegancia. Prosiga.
> Mi faccia allora un esempio di qualcosa che, fatto in fretta, perde ogni senso. // Póngame entonces un ejemplo de algo que, hecho deprisa, pierda todo el sentido.
? Da un ejemplo y explica qué se pierde.
= el ejemplo :: leggere|lettur|cena|mangiar|pranz|amor|amicizi|passeggiat|cammin|vin|viaggi|convers|lutt|addio|cucin|scriv|poesi|ascolt|scus|music|bacio|caffe
= qué se pierde :: perd|senza|divent|si riduc|resta|scompar|piu che|non e piu|svuot|tradisc|manc
! Una poesia letta in fretta si riduce a un elenco di parole. // Un poema leído deprisa se reduce a una lista de palabras.
! Il lutto: chi lo sbriga in una settimana lo ritrova intatto dopo dieci anni, perché nulla scompare per decreto. // El duelo: quien lo despacha en una semana lo encuentra intacto diez años después, porque nada desaparece por decreto.
~ lutt|addio|mort => Ha scelto l’esempio più serio. Taccio, lentamente. // Ha elegido el ejemplo más serio. Callo, lentamente.
~ => Ci aggiungerei il caffè, ma so che a Napoli mi smentirebbero. // Yo añadiría el café, pero sé que en Nápoles me desmentirían.
+
> E che cosa, invece, andrebbe fatto in fretta, a suo avviso? // ¿Y qué debería hacerse deprisa, a su juicio?
? Busca algo que convenga hacer rápido y justifícalo con ironía.
= la cosa :: scus|cerott|decis|bugi|tass|discors|riunion|chied|addi|piatt|dire|lasci|pagar|cose|visit|burocra
= la justificación :: perche|altrimenti|prima che|cosi|pena|poiche|se_|quanto|finche|piu |affinche
! Le scuse: vanno presentate prima che diventino un discorso. // Las disculpas: hay que presentarlas antes de que se conviertan en un discurso.
! Le riunioni, perché nessuno ha mai rimpianto una riunione breve. // Las reuniones, porque nadie ha echado nunca de menos una reunión breve.
~ scus => Massima degna di essere incisa. Lentamente, s’intende. // Máxima digna de ser grabada. Lentamente, se entiende.
~ riunion|discors => Venga a dirlo al consiglio di facoltà, la prego. // Venga a decirlo al consejo de facultad, se lo ruego.
~ => Me lo annoto, con la dovuta calma. // Me lo apunto, con la debida calma.
> I miei studenti mi accusano di nostalgia. Hanno torto o sono io che invecchio male? // Mis estudiantes me acusan de nostalgia. ¿Se equivocan o soy yo que envejezco mal?
? Contesta con franqueza y tacto a la vez.
= la franqueza :: ragione|torto|nostalgi|forse|un po|temo|a dire il vero|francamente|se mi consente|sinceramente|invecchi|ammett|se posso
= el tacto :: ma_|tuttavia|non c’e|pero|eppure|anzi|semmai|con tutto|nulla di male|del resto|d’altronde|purche|ragione
! Se posso essere franco, un po’ di nostalgia c’è; del resto, senza nostalgia non si insegna la storia. // Si puedo ser franco, un poco de nostalgia hay; por lo demás, sin nostalgia no se enseña historia.
! Temo che abbiano ragione, ma è una nostalgia che fa pensare, non che fa la predica. // Me temo que tienen razón, pero es una nostalgia que hace pensar, no que sermonea.
~ => Ecco una stoccata data con il fioretto. Gliene sono grato. // He aquí una estocada dada con florete. Se lo agradezco.
> Che rapporto ha, lei, con il tempo che passa? // ¿Qué relación tiene usted con el paso del tiempo?
? Responde con una imagen o una comparación.
= la comparación :: come|sembra|pare|una specie|quasi|somigli|simile|piu che|assomigli|alla stregua|tipo di
= el tiempo :: tempo|ann[io]|passa|scorr|or[ae]|giorn|invecchi|corr|futur|passat|vecchi|orolog|fium
! Tratto gli anni come dei vicini di casa: li saluto, ma non gli do le chiavi. // Trato a los años como a unos vecinos: los saludo, pero no les doy las llaves.
! È come un fiume: fingo di guidarlo mentre mi porta via; gli anni scorrono e io saluto dalla barca. // Es como un río: finjo guiarlo mientras me arrastra; los años corren y yo saludo desde la barca.
~ vicin|casa => Splendido. Io, invece, gli devo ancora tre mesi d’affitto. // Espléndido. Yo, en cambio, todavía le debo tres meses de alquiler.
~ fium|acqua|mar => Eraclito approverebbe, bagnandosi una volta sola. // Heráclito lo aprobaría, bañándose una sola vez.
~ => Immagine felice. Gliela ruberò senza citarla. // Una imagen feliz. Se la robaré sin citarle.
> Un collega mi ha obiettato che la lentezza è un lusso per chi ha già mangiato. Come gli risponderebbe? // Un colega me ha objetado que la lentitud es un lujo para quien ya ha comido. ¿Cómo le respondería?
? Recoge la objeción y dale la vuelta con elegancia.
= recoger la objeción :: ragione|e vero|certo|concedo|indubbiamente|non ha torto|in parte|ammett|per quanto|sebbene|benche|obiezion|giust|senz’altro
= darle la vuelta :: ma_|proprio|eppure|tuttavia|semmai|per questo|dovrebbe|diritt|appunto|anzi|ragion di piu|bensi|nondimeno
! Ha ragione, e proprio per questo andrebbe rivendicata come un diritto, non esibita come un vezzo. // Tiene razón, y precisamente por eso habría que reivindicarla como un derecho, no exhibirla como una pose.
! Non ha torto; semmai è la fretta a essere imposta a chi non può scegliere, il che è una ragione di più per difenderci. // No le falta razón; en todo caso, es la prisa la que se impone a quien no puede elegir, razón de más para defendernos.
~ diritt => Un diritto! Da iscrivere tra il riposo e il pane. // ¡Un derecho! Para inscribirlo entre el descanso y el pan.
~ => Gliela girerò tale e quale, omettendo la fonte per vanità. // Se la pasaré tal cual, omitiendo la fuente por vanidad.
> Mi dica la verità: quando ha perso tempo l’ultima volta, e con quale piacere? // Dígame la verdad: ¿cuándo perdió el tiempo por última vez y con qué placer?
? Confiesa una pérdida de tiempo deliciosa, con detalle.
= la ocasión :: ieri|domenic|stamattin|scors|mattin|pomeriggio|ser[ae]|settiman|quando|mentre|adesso|poco fa|ogni|giorn
= el detalle :: guard|ascolt|finestr|piogg|cammin|gatto|nuvol|lett|caff|divan|senza|niente|nulla|mare|ozi|sedut|conversa|sole|passeggi
! Domenica scorsa, a guardare la pioggia dalla finestra: un’ora intera, senza il minimo rimorso. // El domingo pasado, mirando la lluvia por la ventana: una hora entera, sin el menor remordimiento.
! Poco fa, seduto al sole ad ascoltare due signore litigare sul sugo. Impagabile. // Hace un rato, sentado al sol escuchando a dos señoras discutir por la salsa. Impagable.
~ piogg|finestr|nuvol => La pioggia è il cinema dei poveri e dei saggi. // La lluvia es el cine de los pobres y de los sabios.
~ => Lei è dunque dei nostri. Le farò avere la tessera, con comodo. // Entonces es usted de los nuestros. Le haré llegar el carné, sin prisa.
> Concluda lei, allora: una frase, non di più, da scrivere sopra la porta dell’aula. // Concluya usted, entonces: una frase, no más, para escribirla sobre la puerta del aula.
? Inventa una máxima breve sobre el tiempo, la prisa o la lentitud.
= el tema :: fretta|temp|lent|corr|calm|pazien|aspett|ferm|piano|ora_|attes|adagio|or[ae]_|tard
! Qui il tempo si perde con profitto. // Aquí el tiempo se pierde con provecho.
! Chi ha fretta è pregato di tornare più tardi. // A quien tenga prisa se le ruega que vuelva más tarde.
~ => La faccio incidere. Ci vorranno mesi, per coerenza. // La mando grabar. Llevará meses, por coherencia.
< È stata una conversazione impagabile: non guardo l’orologio da un’ora. // Ha sido una conversación impagable: llevo una hora sin mirar el reloj.
#C 6 // Il potere delle parole // El poder de las palabras // Dario, poeta di strada // poeta // tu // Dario vende poemas en la calle y discute sobre el lenguaje. De tú, con juegos y registros.
> Vendo poesie a due euro. Un signore mi ha detto che la poesia non serve a niente. Come gliel’avresti messa, tu? // Vendo poemas a dos euros. Un señor me ha dicho que la poesía no sirve para nada. ¿Cómo se lo habrías planteado tú?
? Di qué le habrías contestado (con el condicional pasado).
= la respuesta en pasado :: avrei|sarei|risposto|detto|chiesto|regalat|gli 
= la idea :: poesi|serv|utile|inutil|niente|nient|nulla|music|amor|vit[ae]|bell|parol|vers
! Gli avrei risposto che nemmeno l’amore serve a niente, eppure nessuno chiede il rimborso. // Le habría contestado que tampoco el amor sirve para nada, y aun así nadie pide el reembolso.
! Gli avrei regalato un verso, così almeno avrebbe avuto qualcosa di inutile da portare a casa. // Le habría regalado un verso, así al menos habría tenido algo inútil que llevarse a casa.
~ regalat => Lo faccio, a volte. Tornano sempre il giorno dopo. // Lo hago a veces. Siempre vuelven al día siguiente.
~ amor => Questa me la rivendo, sappilo. // Esta la revendo, que lo sepas.
~ => Peccato non averti avuto accanto: io sono rimasto zitto. // Lástima no haberte tenido al lado: yo me quedé callado.
> C’è una parola italiana che detesti e una che salveresti da un incendio? // ¿Hay una palabra italiana que detestes y otra que salvarías de un incendio?
? Di las dos y explica al menos una.
= las dos palabras :: detest|odi|non sopport|salverei|amo |adoro|parola|preferi|insopport
= la explicación :: perche|suona|suono|sa di|ricord|sembr|pare|signific|poiche|mi fa|contien
! Detesto «apericena», che sembra una malattia; salverei «magari», perché contiene un desiderio e un dubbio. // Detesto «apericena», que parece una enfermedad; salvaría «magari», porque contiene un deseo y una duda.
! Non sopporto «attenzionare»; salverei «meriggiare», poiché suona già di cicale. // No soporto «attenzionare»; salvaría «meriggiare», porque ya suena a cigarras.
~ magari => «Magari»! Due sillabe di speranza e una di scetticismo. // «¡Magari!» Dos sílabas de esperanza y una de escepticismo.
~ => La aggiungo alla lista delle creature protette. // La añado a la lista de criaturas protegidas.
> I politici dicono «razionalizzare» per dire «tagliare». Ti indigna o ti diverte? // Los políticos dicen «racionalizar» para decir «recortar». ¿Te indigna o te divierte?
? Posiciónate y pon otro ejemplo de eufemismo.
= tu reacción :: indign|divert|entramb|nessun|rabbi|ridere|preoccup|un po|trist|mi fa|annoia
= el ejemplo :: come|per dire|ad esempio|quando|tipo|dicono|chiam|invece di|si dice|anziche
! Mi diverte finché non mi tagliano lo stipendio: come quando dicono «flessibilità» per dire precarietà. // Me divierte hasta que me recortan el sueldo: como cuando dicen «flexibilidad» para decir precariedad.
! Mi indigna: chiamano «esuberi» le persone licenziate, quasi fossero un’eccedenza di magazzino. // Me indigna: llaman «excedentes» a las personas despedidas, como si fueran un sobrante de almacén.
~ licenz|esuber|lavor|stipend => «Esuberi»: una parola che sorride mentre ti accompagna alla porta. // «Excedentes»: una palabra que sonríe mientras te acompaña a la puerta.
~ => L’eufemismo è la cravatta della menzogna. // El eufemismo es la corbata de la mentira.
+
> E i modi di dire? Spiegami uno della tua lingua che in italiano non funzionerebbe. // ¿Y los modismos? Explícame uno de tu lengua que en italiano no funcionaría.
? Traduce literalmente un modismo español y explica qué significa.
= el modismo :: si dice|diciamo|letteralment|in spagnol|nella mia|espression|da noi|«|modo di dire|alla lettera
= el significado :: signific|vuol dire|vale a dire|cioe|per dire|ovvero|si usa|quando|equival|intend
! Da noi si dice «estar en las nubes», essere tra le nuvole: vuol dire essere distratti. // Nosotros decimos «estar en las nubes»: quiere decir estar distraído.
! In spagnolo diciamo «dar calabazas», letteralmente dare zucche: significa respingere un corteggiatore. // En español decimos «dar calabazas»: significa rechazar a un pretendiente.
~ zucc => Dare zucche! Qui, al massimo, diamo buca. // ¡Dar calabazas! Aquí, como mucho, «damos hueco».
~ => Tradotto zoppica, e proprio per questo mi piace. // Traducido cojea, y precisamente por eso me gusta.
> Ti do tre parole: «soglia», «sale», «ritorno». Fammi un verso. // Te doy tres palabras: «umbral», «sal», «regreso». Hazme un verso.
? Escribe un verso o dos usando al menos dos de las tres palabras.
= «soglia» o «ritorno» :: soglia|soglie|ritorn
= «sale» u otra de las tres :: sale|sali_|ritorn|soglia
! Sulla soglia resta il sale di ogni mio ritorno. // En el umbral queda la sal de cada regreso mío.
! Ritorno sempre, ma la soglia ha il sapore del sale. // Regreso siempre, pero el umbral tiene el sabor de la sal.
~ => Due euro te li do io. // Los dos euros te los doy yo.
> Un algoritmo scrive sonetti perfetti in tre secondi. Dovrei cambiare mestiere? // Un algoritmo escribe sonetos perfectos en tres segundos. ¿Debería cambiar de oficio?
? Consuélalo o provócalo, con un argumento sobre qué es un poema.
= tu respuesta :: no_|si_|mai|semmai|direi|non credo|tutt’altro|forse|dovresti|tranquill|al contrario|cambi|continu
= qué es un poema :: perfe|error|viss|esperien|emozion|perche|mor|sbagli|cuore|imperfe|dolor|silenz|bisogn|uman|corpo|rischi|sent
! Semmai dovresti sbagliare di più: la perfezione non ha mai fatto piangere nessuno. // En todo caso deberías equivocarte más: la perfección nunca ha hecho llorar a nadie.
! No, perché l’algoritmo non ha mai perso un treno né un amore: gli manca il bisogno di scrivere. // No, porque el algoritmo nunca ha perdido un tren ni un amor: le falta la necesidad de escribir.
~ error|sbagli|imperfe => Allora ho una carriera luminosa davanti. // Entonces tengo por delante una carrera brillante.
~ amor|cuore|dolor => E nemmeno l’affitto da pagare, beato lui. // Ni tampoco alquiler que pagar, dichoso él.
~ => Lo spero. Lui, però, non patisce il freddo in piazza. // Eso espero. Aunque él no pasa frío en la plaza.
> Ieri mi hanno chiesto una poesia per un divorzio. Che tono useresti? // Ayer me pidieron un poema para un divorcio. ¿Qué tono usarías?
? Propón un registro y da una imagen o un primer verso.
= el registro :: tono|ironi|sobri|legger|dolce|malinconi|amar|sereno|asciutt|tener|userei|solenn|comic|delicat|scherzos
= la imagen o el verso :: «|come|chiav|cas[ae]|port[ae]|valig|due|immagin|inizier|mare|lett|tazz|strad|comincer|parler|stagion|mezz
! Un tono sobrio e un po’ ironico: «Ci siamo divisi tutto, tranne le chiavi del mare». // Un tono sobrio y algo irónico: «Nos lo repartimos todo, menos las llaves del mar».
! Userei la dolcezza: comincerei da due tazze che restano nello stesso armadio. // Usaría la dulzura: empezaría por dos tazas que se quedan en el mismo armario.
~ chiav|mare => Le chiavi del mare… Questa vale almeno tre euro. // Las llaves del mar… Eso vale al menos tres euros.
~ ironi|comic|scherzos => Rischioso: uno dei due ride sempre un attimo prima dell’altro. // Arriesgado: uno de los dos siempre se ríe un momento antes que el otro.
~ => Mi piace. Gliela scrivo in doppia copia, naturalmente. // Me gusta. Se la escribo por duplicado, naturalmente.
> Un’ultima cosa. Tu, in italiano, sei la stessa persona che nella tua lingua? // Una última cosa. ¿Eres en italiano la misma persona que en tu lengua?
? Reflexiona: qué cambia en ti al cambiar de lengua.
= la reflexión :: no_|si_|non del tutto|quasi|forse|direi|sono |divent|mi sento|credo|altr[ao]
= qué cambia :: piu|meno|come se|quando|cauto|libero|lent|gest|voce|ironi|timid|coraggi|bambin|divers|dire|parol
! Non del tutto: in italiano sono più cauto, come se camminassi in casa d’altri. // No del todo: en italiano soy más cauto, como si anduviera por casa ajena.
! Direi di no: qui divento più ironica, forse perché mi mancano le parole per offendermi. // Diría que no: aquí me vuelvo más irónica, quizá porque me faltan palabras para ofenderme.
~ => Abitare una lingua è come traslocare: qualcosa si rompe, qualcosa si ritrova. // Habitar una lengua es como mudarse: algo se rompe, algo se reencuentra.
< Tieni, questa poesia è gratis. L’hai scritta a metà tu. // Toma, este poema es gratis. La mitad la has escrito tú.
#C 6 // Il giudice e il dubbio // El juez y la duda // Il giudice Barbarigo // conti // lei // El juez Barbarigo se jubila y repasa su vida contigo. De usted, en registro culto.
> In quarant’anni ho firmato tremila sentenze. Me ne tolgono il sonno tre. Secondo lei è tanto o è poco? // En cuarenta años he firmado tres mil sentencias. Tres me quitan el sueño. ¿Le parece mucho o poco?
? Contesta con delicadeza y añade una consideración.
= la respuesta :: poc[oh]|tant|molt|ne_|dipende|giust|troppo|ne tant|abbastanza|difficile
= la consideración :: perche|ma_|se_|purche|signific|dimostr|coscienz|dubbi|chi |fors|sarebbe|semmai|eppure|vuol dire
! Direi che è il numero giusto: chi non perde mai il sonno, forse, non ha mai dubitato. // Diría que es el número justo: quien nunca pierde el sueño, quizá, no ha dudado nunca.
! Sono poche per le statistiche, ma ciascuna pesa quanto una vita; significa che ha una coscienza. // Son pocas para las estadísticas, pero cada una pesa como una vida; significa que tiene conciencia.
~ dubbi|dubit => Il dubbio… Mi hanno insegnato a motivarlo, mai ad abitarlo. // La duda… Me enseñaron a motivarla, nunca a habitarla.
~ => Lei è più clemente di me. // Es usted más clemente que yo.
> Applicare una legge che si ritiene ingiusta: viltà o senso dello Stato? // Aplicar una ley que se considera injusta: ¿cobardía o sentido del Estado?
? Argumenta evitando la falsa alternativa.
= superar el dilema :: ne_|dipende|entramb|forse|non necessariamente|alternativ|dilemma|piuttosto|oltre|confin|l’una|talvolta|insieme
= el argumento :: legge|giudic|dimett|obbed|coscien|interpret|democra|cittadin|cambi|legislat|diritt|stato|limit
! Né l’una né l’altro: il giudice può interpretare la legge, e al limite dimettersi, ma non sostituirsi al legislatore. // Ni una cosa ni la otra: el juez puede interpretar la ley y, en último caso, dimitir, pero no sustituir al legislador.
! Dipende da quanto è ingiusta: vi è un confine oltre il quale obbedire diventa complicità, e la coscienza lo sa. // Depende de lo injusta que sea: hay un límite más allá del cual obedecer es complicidad, y la conciencia lo sabe.
~ dimett => Ci ho pensato due volte. Entrambe le volte avevo figli piccoli. // Lo pensé dos veces. Ambas tenía hijos pequeños.
~ => Ragiona come chi ha letto Antigone dalla parte di Creonte. // Razona usted como quien ha leído Antígona desde el lado de Creonte.
+
> Un ragazzo che condannai mi scrive ogni Natale. Non gli ho mai risposto. Ho fatto male? // Un chico al que condené me escribe cada Navidad. Nunca le he contestado. ¿He hecho mal?
? Di lo que piensas con tacto y sugiere qué hacer ahora.
= el juicio con tacto :: capisco|forse|non spetta|comprens|credo|temo|a mio|male|se posso|prudenz|immagino|silenzi
= la sugerencia :: scriv|rispond|ancora|tempo|ora_|potrebbe|dovrebbe|lettera|righe|parol|tardi|fossi in lei|incontr
! Non spetta a me giudicare, ma credo che sia ancora in tempo: bastano due righe. // No me corresponde juzgar, pero creo que aún está a tiempo: bastan dos líneas.
! Comprendo la prudenza del giudice; ora che non lo è più, però, potrebbe rispondere l’uomo. // Comprendo la prudencia del juez; pero ahora que ya no lo es, podría contestar el hombre.
~ => Ho la busta pronta da undici anni. Mi manca l’attacco. // Tengo el sobre listo desde hace once años. Me falta el comienzo.
> Che cosa teme di più: l’errore di chi decide o l’indifferenza di chi non decide? // ¿Qué teme más: el error de quien decide o la indiferencia de quien no decide?
? Elige y razona con un ejemplo.
= la elección :: indifferenz|error[ei]|tem[oe]|paura|pegg|second|prim|spavent|entramb
= el razonamiento :: perche|poiche|mentre|almeno|si puo|giacche|corregg|riparar|esempio|chi |quando|come|rimedi
! L’indifferenza, poiché a un errore si può rimediare, mentre chi non decide non sa nemmeno di aver sbagliato. // La indiferencia, pues un error se puede remediar, mientras que quien no decide ni siquiera sabe que se ha equivocado.
! Temo di più l’errore di chi ha potere: almeno l’indifferente, quando sbaglia, non firma. // Temo más el error de quien tiene poder: al menos el indiferente, cuando se equivoca, no firma.
~ firm|poter => «Non firma». Ecco una definizione che avrei voluto trovare io. // «No firma». He ahí una definición que me habría gustado encontrar a mí.
~ => Già. L’omissione non lascia impronte: è il delitto perfetto. // Ya. La omisión no deja huellas: es el crimen perfecto.
> Domani restituisco la toga. Che ne farebbe, lei, di tutto questo tempo libero? // Mañana devuelvo la toga. ¿Qué haría usted con todo este tiempo libre?
? Aconséjale algo inesperado, con ingenio.
= el consejo :: potrebbe|dovrebbe|impar|fossi in lei|provi|si dedichi|le consigli|perche non|farei|si iscriva|scriva|viaggi|vada|cominci
= el toque de ingenio :: senza|finalmente|cosi|almeno|dove|una volta|nessuno|torto|sbagli|sentenz|giudic|innocent|appell
! Fossi in lei imparerei il violino: finalmente potrebbe sbagliare senza che nessuno faccia appello. // Yo en su lugar aprendería violín: por fin podría equivocarse sin que nadie apelara.
! Perché non coltiva pomodori? Crescono senza chiedere una sentenza. // ¿Por qué no cultiva tomates? Crecen sin pedir una sentencia.
~ music|violin|strument => I vicini, temo, farebbero ricorso. // Los vecinos, me temo, recurrirían.
~ => Accolgo l’istanza. Senza riserve. // Admito la petición. Sin reservas.
> Mi hanno chiesto un consiglio per i giovani magistrati. Ho scritto: «Ascoltate». È troppo poco? // Me han pedido un consejo para los jóvenes magistrados. He escrito: «Escuchad». ¿Es demasiado poco?
? Valora su consejo y añade otro tuyo, breve y con sustancia.
= la valoración :: basta|poco|troppo|tutto|perfett|essenzial|semmai|anzi|sufficien|ottim|direi|non e |giusto|abbastanza
= tu consejo :: aggiung|dubit|tacete|tacere|e poi|dormi|ricord|legg|diffid|guard|non |mai|prima di|cambi|umil|ammett
! È già tutto; aggiungerei soltanto: «E dubitate di chi non dubita». // Ya lo dice todo; solo añadiría: «Y dudad de quien no duda».
! Non è poco, è essenziale. Semmai: «Ascoltate anche chi tace». // No es poco, es esencial. En todo caso: «Escuchad también a quien calla».
~ tace|silenz => Chi tace… In aula è quasi sempre la persona che ha ragione. // Quien calla… En la sala casi siempre es la persona que tiene razón.
~ dubi => Il dubbio, di nuovo. Lei è coerente, qualità sospetta. // La duda, otra vez. Es usted coherente, cualidad sospechosa.
~ => Lo aggiungo, con la sua licenza. // Lo añado, con su permiso.
> Il perdono e la pena: possono convivere, a suo parere? // El perdón y la pena: ¿pueden convivir, a su parecer?
? Distingue los dos conceptos y relaciónalos.
= distinguirlos :: mentre|uno_|l’altr|distin|divers|second[oa]|prim[oa]|invece|appartien|riguard|pian[io]|spetta|ciascun
= relacionarlos :: conviv|entramb|insieme|senza|tuttavia|purche|possono|esclud|si_|non si|accanto|eppure|anzi|nulla vieta|l’altr
! Sì, perché appartengono a piani diversi: la pena spetta allo Stato, mentre il perdono soltanto alla vittima; l’una non esclude l’altro. // Sí, porque pertenecen a planos distintos: la pena corresponde al Estado, mientras que el perdón solo a la víctima; la una no excluye al otro.
! Possono convivere purché non si confondano: il primo guarda la persona, la seconda il fatto. // Pueden convivir siempre que no se confundan: el primero mira a la persona, la segunda el hecho.
~ vittim => Alla vittima, già. Quante volte ho visto lo Stato perdonare al posto suo. // A la víctima, ya. Cuántas veces he visto al Estado perdonar en su lugar.
~ => Distinzione limpida. Mi sarebbe servita nell’ottantasette. // Una distinción límpida. Me habría hecho falta en el ochenta y siete.
> Mi congeda con una domanda? Ne ho fatte per tutta la vita, mi manca riceverne. // ¿Me despide con una pregunta? Las he hecho toda la vida, echo de menos recibirlas.
? Hazle tú una pregunta profunda o inesperada.
= una pregunta :: che |chi|qual|quand|come|dove|perche|si e mai|ha mai|rifarebbe|crede|cosa|se_|le manc
! Se potesse interrogare sé stesso, quale sarebbe la prima domanda? // Si pudiera interrogarse a sí mismo, ¿cuál sería la primera pregunta?
! Ha mai invidiato qualcuno che stava per condannare? // ¿Ha envidiado alguna vez a alguien a quien iba a condenar?
~ invidi|perdon|rifareb|pentit => … Mi avvalgo della facoltà di non rispondere. Per ora. // … Me acojo a mi derecho a no contestar. Por ahora.
~ => Ottima domanda. Le risponderò, ma ci vorrà un vino all’altezza. // Excelente pregunta. Le contestaré, pero hará falta un vino a la altura.
< La seduta è sciolta. È stato un onore. // Se levanta la sesión. Ha sido un honor.
#C 6 // Tradurre l’intraducibile // Traducir lo intraducible // Elisabetta, storica // elisabetta // lei // Elisabetta prepara una edición de cartas antiguas y discute contigo una traducción. De usted.
> In una lettera del Settecento trovo: «Vi porto addosso come una colpa». Come lo renderebbe oggi? // En una carta del siglo XVIII encuentro: «Os llevo encima como una culpa». ¿Cómo lo diría usted hoy?
? Propón una versión moderna y comenta qué se gana o se pierde.
= la versión :: ti_|dentro|addosso|colpa|pes|dimentic|liber|lasc|senso|portar
= el comentario :: ma_|si perde|perd|guadagn|pero|tuttavia|piu|meno|anche se|sebbene|resta|cosi|benche
! Direi «mi pesi dentro come una colpa»: è più asciutto, ma si perde la distanza di quel «Vi». // Diría «me pesas dentro como una culpa»: es más escueto, pero se pierde la distancia de ese «os».
! «Non riesco a liberarmi di te, e me ne vergogno»: più chiaro, però meno bello; si perde l’immagine. // «No consigo librarme de ti, y me avergüenzo»: más claro, pero menos bello; se pierde la imagen.
~ vi_|distanz => Quel «Vi» è tutta la storia, in effetti. // Ese «os» es toda la historia, en efecto.
~ => Sobrio. Il mio editore lo preferirebbe; io, confesso, esito. // Sobrio. Mi editor lo preferiría; yo, lo confieso, dudo.
> L’editore vorrebbe togliere i passi «imbarazzanti»: l’autrice difende la servitù. Lei taglierebbe? // El editor querría quitar los pasajes «embarazosos»: la autora defiende la servidumbre. ¿Usted los cortaría?
? Defiende una política editorial razonada.
= la decisión :: taglierei|non |lascerei|manterrei|mai|conserv|pubblicherei|toglierei|aggiungerei
= la razón o la solución :: nota|note|contest|censur|stori|lettor|spieg|perche|introduzion|ingann|falsific|prefazion|giudic
! Non taglierei nulla: aggiungerei una nota, giacché tacere l’ombra significa falsificare il ritratto. // No cortaría nada: añadiría una nota, porque callar la sombra es falsificar el retrato.
! Lascerei tutto e affiderei il contesto a una buona introduzione: il lettore non è un minorenne. // Lo dejaría todo y confiaría el contexto a una buena introducción: el lector no es menor de edad.
~ nota|note|introduzion|prefazion => Le note a piè di pagina: l’unico luogo dove agli storici è concesso sospirare. // Las notas a pie de página: el único lugar donde a los historiadores se les permite suspirar.
~ => Riferirò, attribuendole per intero la responsabilità. // Lo transmitiré, atribuyéndole a usted toda la responsabilidad.
+
> Alcune lettere sono d’amore, e gli eredi non gradiscono. La curiosità dello storico ha un limite? // Algunas cartas son de amor, y los herederos no están conformes. ¿Tiene un límite la curiosidad del historiador?
? Sopesa el derecho a saber y el respeto a los muertos.
= el derecho a saber :: stori|sapere|verit|conoscen|pubblic|diritt|curiosit|document|studio
= el respeto :: rispett|privat|intim|eredi|mort|pudor|limit|tuttavia|ma_|memori|tempo|famigli|consens
! La storia ha i suoi diritti, ma i morti non possono difendersi: pubblicherei solo ciò che illumina l’epoca. // La historia tiene sus derechos, pero los muertos no pueden defenderse: publicaría solo lo que ilumina la época.
! Passati due secoli, la verità prevale sul pudore, purché la si tratti con rispetto. // Pasados dos siglos, la verdad prevalece sobre el pudor, siempre que se la trate con respeto.
~ => Le regalerei un posto nel comitato etico, se ne avessimo uno. // Le regalaría un puesto en el comité de ética, si tuviéramos uno.
> Che cosa resterà, di noi, a chi scriverà la storia? Messaggi vocali? // ¿Qué quedará de nosotros para quien escriba la historia? ¿Mensajes de voz?
? Aventura una hipótesis, seria o irónica.
= la hipótesis :: rester|trover|forse|temo|scommett|probabil|penser|immagin|rimarr|nulla|niente|legger|sar
= qué quedará :: messagg|foto|password|scontrin|plastic|silenz|mail|dati|vocal|video|ricett|lettere|rifiut|archiv|social|tracc|nulla|liste|telefon
! Temo che resteranno miliardi di foto e nessuna didascalia. // Me temo que quedarán miles de millones de fotos y ningún pie de foto.
! Forse le liste della spesa: diranno di noi più di qualsiasi messaggio. // Quizá las listas de la compra: dirán de nosotros más que cualquier mensaje.
~ foto|video => Un’epoca documentatissima e del tutto illeggibile. // Una época documentadísima y del todo ilegible.
~ => Poveri colleghi del futuro. Brindiamo alla loro pazienza. // Pobres colegas del futuro. Brindemos por su paciencia.
> Scrive mai lettere, lei? Di quelle vere, con la busta. // ¿Escribe usted cartas? De las de verdad, con sobre.
? Cuenta cuándo fue la última, o a quién se la escribirías.
= la carta :: scritt|scriv|lettera|lettere|scriverei|mai|l’ultima|spedit|cartolin|no_|si_
= a quién o cuándo :: a_|al_|alla|quando|ann[io]|madre|padre|amic|nonn|me stess|sé stess|amor|figli|fa_|maestr|nessuno
! L’ultima l’ho scritta a mio padre, e non l’ho mai spedita: è la sola che rileggo. // La última se la escribí a mi padre, y nunca la envié: es la única que releo.
! Ne scriverei una alla maestra che mi insegnò a leggere, se solo sapessi dove abita. // Le escribiría una a la maestra que me enseñó a leer, si supiera dónde vive.
~ spedit|mai => Le lettere non spedite sono le più difficili da archiviare. // Las cartas no enviadas son las más difíciles de archivar.
~ => La scriva stasera. Tra due secoli qualcuno mi darà ragione. // Escríbala esta noche. Dentro de dos siglos alguien me dará la razón.
> C’è una parola che non so tradurre: «sprezzatura». Lei come la spiegherebbe a uno straniero? // Hay una palabra que no sé traducir: «sprezzatura». ¿Cómo se la explicaría usted a un extranjero?
? Defínela con tus palabras y pon un ejemplo.
= la definición :: arte|nascond|sforz|eleganz|natural|sembr|fatic|disinvolt|facil|apparen|grazia|cura|noncuran
= el ejemplo :: come|quando|chi |ad esempio|cravatt|ballerin|tipo|per esempio|violinist|vest|camicia|cuoc|capell
! È l’arte di nascondere lo sforzo, come una ballerina che sembra non pesare nulla. // Es el arte de ocultar el esfuerzo, como una bailarina que parece no pesar nada.
! Un’eleganza che finge di non essersi guardata allo specchio: ad esempio, una cravatta appena storta. // Una elegancia que finge no haberse mirado al espejo: por ejemplo, una corbata apenas torcida.
~ cravatt|vest|specchio|camicia => Castiglione applaudirebbe, aggiustandosela di nascosto. // Castiglione aplaudiría, arreglándosela a escondidas.
~ => Ottimo. E lei l’ha spiegata con una certa sprezzatura. // Excelente. Y usted la ha explicado con cierta sprezzatura.
> Una traduzione bella e infedele o una brutta e fedele? // ¿Una traducción bella e infiel o una fea y fiel?
? Rechaza o acepta el dilema con ingenio.
= tu postura :: preferi|scelg|scegli|nessuna|entramb|dilemma|ne_|dipende|bella|fedel|terz[ao]|rifiut
= el razonamiento :: perche|purche|a che|ma_|fedel|tradi|lettor|testo|serv|poiche|se_|giacche|dire|autor|originale
! Rifiuto il dilemma: una traduzione brutta di un testo bello è già infedele. // Rechazo el dilema: una traducción fea de un texto bello ya es infiel.
! Preferisco la bella, purché confessi i suoi tradimenti in nota. // Prefiero la bella, siempre que confiese sus traiciones en una nota.
~ rifiut|dilemma|gia => Scacco matto. Posso metterlo in quarta di copertina? // Jaque mate. ¿Puedo ponerlo en la contracubierta?
~ not[ae] => I tradimenti in nota: il mio matrimonio avrebbe funzionato così. // Las traiciones en nota: así habría funcionado mi matrimonio.
~ => Anch’io, ma lo nego in pubblico. // Yo también, pero lo niego en público.
> Mi aiuti con la dedica del volume. Una riga, per chi scriveva e per chi leggerà. // Ayúdeme con la dedicatoria del volumen. Una línea, para quien escribía y para quien leerá.
? Escribe la dedicatoria.
= la dedicatoria :: a chi|a quell|a tutt|per chi|ai |alle|agli|alla|a_
! A chi ha scritto senza sperare risposta, e a chi, rispondendo, la riceverà. // A quien escribió sin esperar respuesta y a quien, respondiendo, la recibirá.
! Alle mani che tremavano, e agli occhi che verranno. // A las manos que temblaban y a los ojos que vendrán.
~ => La stampo così. Non tocchiamo più niente. // La imprimo así. No tocamos nada más.
< Le manderò la prima copia, con una lettera vera. // Le enviaré el primer ejemplar, con una carta de verdad.
`;
