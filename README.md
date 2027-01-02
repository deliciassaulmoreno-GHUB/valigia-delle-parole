# La valigia delle parole

RPG para aprender **italiano desde el español** (nombre provisional). Heredas la maleta de tu tía abuela Lucia, fotógrafa: sus postales se han borrado y solo vuelven a leerse cuando entiendes sus palabras. Se viaja por **Roma** (Coliseo, centro y Trastevere), **Florencia** (Duomo, Signoria y Oltrarno) y **Venecia** (Rialto, San Marco y Burano), unidas por tren.

HTML5 y JavaScript sin dependencias. Gráficos, música y textos son originales.

## Jugar

```
python servir.py          # http://localhost:8775
python servir.py --wifi   # también desde el móvil, en la misma Wi-Fi
```

| | Teclado | Mando | Móvil |
|---|---|---|---|
| Moverse | flechas / WASD | cruceta o palanca | cruceta |
| Hablar, aceptar | Z / Enter | A | A |
| Cancelar, correr | X / Mayús | B | B |
| Menú | M / X | Start | MENÚ |

## Qué hay

- **De A1 a C2**: 8002 entradas de vocabulario (artículo, género, plural, ejemplo y notas de falsos amigos y consonantes dobles) y 121 fichas de gramática. A1 y A2 están en Roma y suman 1493 palabras; B1 y B2 suman 2541, C1 y C2, 3968; de B1 a C2, en Florencia y Venecia. B1 y B2 tienen cuatro bloques cada uno; C1 y C2, dos. No es el temario completo.
- Nueve zonas, veinte misiones, nueve retos, 17 escenas, 224 lecturas y escuchas por niveles, y encuentros con animales ladrones de palabras.
- **Historias cortas**: 48, propias, ocho por nivel de A1 a C2. Se toca cualquier palabra para ver qué significa y las nuevas salen subrayadas; después, tres preguntas con el texto a la vista, relectura con traducción y voz, y la opción de añadir hasta seis palabras al diccionario. El menú recomienda la que mejor viene según las palabras que ya se conocen.
- Trenes: elegir asiento, comida de estación para coleccionar (nueve), anuncio para entender (hora, vía, retraso) y viaje con ventanilla o repaso; después del primero, también viaje rápido. Florencia se abre con las pegatinas de Roma y Venecia con las de Florencia; desde B1, las dos.
- **Combates**: cada animal enseña una palabra nueva y pregunta por las de la zona, las flojas y las pendientes; tres aciertos seguidos golpean doble. Para retar al maestro de una zona hay que haber recordado (★★) hasta diez de sus palabras. Al perder se vuelve a la última pensione, sin perder nada.
- **Experiencia y rangos**, ficha del personaje y **Mi progreso**: memoria real a más de un día, cobertura del nivel, partes del examen, constancia y qué hacer ahora.
- Prueba de nivel prudente (10 de 12 para subir) y examen de cada nivel por partes (80 % en total y 60 % en cada una), con un mínimo de pegatinas para presentarse.
- **Un anno in Italia**: historia en doce capítulos (seis de B1 y seis de B2) con lectura larga, preguntas, conversación, gramática, relato propio y cuatro decisiones que cambian escenas y el final. Se puede dejar a medias y releer. Está en las librerías y en Practicar.
- **Hoy te toca**: plan diario según el ritmo y la fecha de examen que se elijan.
- **Simulacro** de A1 a C2 (Mi nivel): escucha, lectura y estructuras con tiempo, una sola escucha y nota por partes; se puede dejar a medias. Las preguntas son propias y se repiten entre simulacros: no es un examen oficial. Lo escrito y lo oral los valora quien se examina.
- **Escucha real** (Practicar → Escuchar): 48 escenas, ocho por nivel de A1 a C2 (bares, andenes, mercados, teléfono…), a velocidad natural y con el ruido del lugar; dos preguntas y, después, el texto con lo que se ha acortado. Y 24 **formas cortas** (va be’, ’sto, c’ho, ’ndiamo, se lo sapevo venivo…) con 72 frases para reconocerlas de oído. Habla la voz del dispositivo: el ruido suena por separado, así que no hay efecto de teléfono ni de megafonía en la voz. El ruido se fabrica en el momento, sin descargas.
- **Lecturas y escuchas** (Practicar): 240, con al menos dieciséis de cada clase por nivel de A1 a C2 (avisos, cartas, artículos, entrevistas, mensajes…), dos o tres preguntas y traducción. Dieciséis son largas (C1 y C2, de 220 a 360 palabras y cuatro preguntas): en la lista llevan la marca «larga» y en cada simulacro de esos niveles sale una lectura y una escucha. Quien enseña palabras ofrece una cada tres tandas. Se añaden al final de su nivel en el último archivo (`letture5.js`; las de A1–B1, en otro posterior).
- **Cosas reales** (Practicar): 50 papeles, carteles y pantallas de A1 a C2 (lista de precios, ticket, billete, basura, prospecto, multa, contrato…) dibujados según su formato, con una situación y dos preguntas de «¿qué harías?»; al final, la traducción línea a línea. El botón 💡 (o B) enseña tres palabras de ayuda. Son inventados y sin voz: textos para leer.
- **Escuchas**: diálogos, qué dirías (respuestas solo oídas), idea general, comparar opiniones y dictado.
- Diálogos por papeles, repetir a la vez que la voz, respuesta rápida y matices.
- Nueve timbros en los carteles de las zonas y once aspectos, más un traje al reunirlos.
- Repaso con intervalos crecientes por palabra, palabras que se resisten y respuestas escritas (en A1, solo como extra).
- **Conversar con tus palabras**: 24 conversaciones de siete turnos, cuatro por nivel de A1 a C2, sin opciones. El juego busca en lo que escribes las ideas que pide cada turno, el personaje reacciona según lo que digas y avisa de errores típicos de quien habla español. Sin inteligencia artificial: puede no reconocer una respuesta buena (para eso está «Creo que vale») y no ve todos los fallos. Nada sale del dispositivo. Al repetirlas cambian algunas preguntas, y en la calle quien lleva un globo verde tiene una.
- **Textos cortos** (Practicar, y Hablar y conversar): 48 temas para escribir, ocho por nivel de A1 a C2, con situación, ideas, palabras de ayuda y modelo. El juego busca las ideas, cuenta frases y avisa de errores frecuentes de quien habla español; no es un corrector y no ve todos los fallos. El borrador se guarda en el dispositivo.
- **Frases que no te salieron**: lo que falla en cualquier conversación vuelve al cabo de 1, 3 y 7 días, en «Hoy te toca» y en Hablar y conversar.
- **Hablar y conversar**: 183 frases hechas con repaso espaciado, 28 conversaciones con modelo de B1 a C2 (eligiendo, escribiendo o hablando), 24 relatos para hablar o escribir sin guion y dictado. El juego compara lo escrito con un modelo y otras formas válidas; no corrige textos libres ni evalúa la pronunciación.
- Hablar en voz alta: modelo, grabación, comparación y autovaloración. Fallar nunca quita lo aprendido.
- **Ritmo de los RPG de Game Boy Advance**, con dibujos propios: andar, correr, girar y chocar a sus tiempos; texto letra a letra (lento, medio, rápido o de golpe, en Opciones); se entra y se sale andando por las puertas; en los combates, paso a gris, pantalla cortada o ruedas, figuras que entran deslizándose, embestida, parpadeo y barra que baja poco a poco. De los animales se puede huir. Con «reducir movimiento» en el dispositivo, todo esto se simplifica.
- **Vista 3D (beta)**: se enciende en el menú. Las nueve zonas con cámara que gira (Q y E, botones ⟲ ⟳ o arrastrando), once interiores por los que se anda, combates, andenes, viajes en metro, tranvía, vaporetto y tren, y portada. Si el dispositivo no puede con ella, el juego vuelve solo a la vista de siempre.

## Voz y privacidad

- **Voces grabadas**: unas 25.100 palabras y frases del juego, con cuatro voces sintéticas (dos de mujer y dos de hombre). Están en `audio/`, en paquetes de unos 400 KB que se descargan la primera vez que hacen falta y se guardan en el dispositivo (`valigia-voci`). Los anuncios de tren, que cambian cada vez, se montan con trozos grabados. Lo que no se puede descargar lo dice la voz del dispositivo, que también se puede elegir en Opciones → Voz.
- Son sintéticas: los acentos de las palabras dudosas se han revisado a mano, pero puede quedar alguna mal dicha.
- Voz del dispositivo (solo si es italiana, `it-IT`): en iPhone conviene descargar una «mejorada» en Ajustes → Accesibilidad → Contenido leído → Voces → Italiano. Si no hay voz italiana, no se usa otra. Las voces marcadas con 🌐 son del navegador y envían la frase del juego a su proveedor.
- La grabación se queda en memoria y se borra al pasar de frase. No hay reconocimiento de voz.
- La partida, con los textos que escribas en los relatos, se guarda solo en el navegador (`localStorage`, claves `valigia-*`; cachés `valigia-*`).

## Estructura

| Archivo | Contenido |
|---|---|
| `js/vocab.js`, `gramatica.js`, `ejercicios.js` (A1–A2) y los terminados en `2` a `6` (B1–C2); `vocab6.js` a `vocab14.js`, ampliación de A1 a C2 | Palabras, reglas, verbos, prueba de nivel |
| `js/roma.js`, `historia.js`; `firenze.js`, `historia2.js`; `venezia.js`, `historia3.js` | Mapas, gente, retos; misiones, escenas, textos |
| `js/chiacchiere.js`, `chiacchiere2.js`, `parlare.js` | Conversaciones de respuesta libre (guiones A1–B2 y C1–C2) y su mecánica, con el repaso de lo que no salió |
| `js/frasi.js`, `dialoghi.js`, `fluidez.js`; `historia4.js`, `letture.js` a `letture5.js` | Frases, conversaciones y relatos, y cómo se practican; lecturas y escuchas por niveles y quién enseña los temas nuevos |
| `js/temi.js` (A1–B1), `temi2.js` (B2–C2), `scrivere.js` | Textos cortos: temas y cómo se revisan |
| `js/carte.js`, `reali.js` | Cosas reales: documentos, preguntas y palabras (formato en la cabecera; se añaden al final de su nivel), y su dibujo, ayudas y menú |
| `js/storie.js` (A1–B1), `storie2.js` (B2–C2), `forme.js`, `leggere.js` | Historias cortas, a qué palabra del diccionario corresponde cada forma que sale en ellas, y el lector |
| `js/anno.js`, `capitoli.js` | La historia por capítulos: textos y funcionamiento |
| `js/voz.js`, `voci.js`, `audio/` | Voz y efectos; índice de las voces grabadas (generado) y sus paquetes. Voces: «Paola» de Piper (datos CC0) y «Sara» y «Nicola» de Kokoro-82M (Apache 2.0) |
| `js/orecchio.js`, `dalvivo.js` | Escucha real: escenas y formas cortas; ruidos, reparto de voces y preguntas |
| `js/ascolti.js`, `esame.js`, `piano.js` | Escuchas y matices; simulacro; plan diario, papeles y timbros |
| `js/progreso.js` | Experiencia, rangos, ficha, misiones y «Mi progreso» |
| `js/viaje.js` | Trenes y transporte de ciudad |
| `js/tres.js`, `modelli.js`, `edifici.js`, `scene3.js` | Vista 3D: motor (WebGL2, sin librerías), mallas y gente, edificios y objetos, y escenas (combates, interiores, viajes, portada) |
| `js/pixel.js`, `personajes.js`, `escenario.js`, `bichos.js` | Dibujo |
| `js/motor.js`, `mundo.js`, `practica.js`, `repaso.js`, `hablar.js`, `voz.js`, `banda.js`, `guardado.js`, `menu.js` | Motor |

**Añadir palabras**: una línea bajo `@tema nivel` en `vocab.js`. **Añadir una historia**: al final de su nivel en `storie.js` o `storie2.js`; `herramientas/comprobar.js` dice qué palabras faltan en `forme.js`. **Añadir una ciudad**: un archivo como `firenze.js`: función en `PLANTAS`, ficha en `ZONAS`, reto en `RETOS`, sitio en `ORDEN` y su estación en `CIUDADES`.

Al publicar cambios, sube el número `?v=` en `index.html` (todos) para que los dispositivos se actualicen.

## Comprobar

```
node herramientas/comprobar.js        # contenido, mapas, versiones, aislamiento
node herramientas/partida.js movil    # juega la partida en Chrome, por partes (móvil)
node herramientas/partida.js pc       # lo mismo en ordenador
# voces grabadas: lista, grabación (Python con piper-tts y kokoro-onnx, modelos en .voci/modelos) y paquetes
node herramientas/voces/reunir.js .voci/lista.json
python herramientas/voces/grabar.py .voci/lista.json paola 0 1
python herramientas/voces/grabar.py .voci/lista.json kokoro 0 1
node herramientas/voces/empaquetar.js .voci/lista.json
node herramientas/musica/generar.js   # regenera la música
```
