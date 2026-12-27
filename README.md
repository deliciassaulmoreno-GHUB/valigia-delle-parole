# La valigia delle parole

RPG para aprender **italiano desde el español** (nombre provisional). Heredas la maleta de tu tía abuela Lucia, fotógrafa: sus postales se han borrado y solo vuelven a leerse cuando entiendes sus palabras. La primera ciudad es **Roma**: Coliseo, centro histórico y Trastevere.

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

- **A1 y A2**: 295 entradas de vocabulario (artículo, género, plural, ejemplo y notas de falsos amigos y consonantes dobles) y 28 fichas de gramática. B1–C2 aparecen en el camino, sin contenido todavía.
- Tres zonas, seis misiones, tres retos, cinco escenas, siete lecturas y escuchas, y encuentros con animales ladrones de palabras.
- Prueba de nivel prudente (10 de 12 para subir), examen de A1 y de A2.
- Repaso con intervalos crecientes por palabra, palabras que se resisten y respuestas escritas (en A1, solo como extra).
- Hablar en voz alta: modelo, grabación, comparación y autovaloración. Fallar nunca quita lo aprendido.

## Voz y privacidad

- Usa la voz italiana (`it-IT`) del dispositivo. En iPhone conviene descargar una «mejorada» en Ajustes → Accesibilidad → Contenido leído → Voces → Italiano. Si no hay voz italiana, no se usa otra. Las voces marcadas con 🌐 son del navegador y envían la frase del juego a su proveedor.
- La grabación se queda en memoria y se borra al pasar de frase. No hay reconocimiento de voz.
- La partida se guarda solo en el navegador (`localStorage`, claves `valigia-*`; cachés `valigia-*`).

## Estructura

| Archivo | Contenido |
|---|---|
| `js/vocab.js`, `gramatica.js`, `ejercicios.js` | Palabras, reglas, verbos, prueba de nivel |
| `js/roma.js`, `historia.js` | Mapas, gente, retos; misiones, escenas, textos |
| `js/pixel.js`, `personajes.js`, `escenario.js`, `bichos.js` | Dibujo |
| `js/motor.js`, `mundo.js`, `practica.js`, `repaso.js`, `hablar.js`, `voz.js`, `banda.js`, `guardado.js`, `menu.js` | Motor |

**Añadir palabras**: una línea bajo `@tema nivel` en `vocab.js`. **Añadir una ciudad**: función en `PLANTAS`, ficha en `ZONAS`, reto en `RETOS` y sitio en `ORDEN` (`roma.js`).

Al publicar cambios, sube el número `?v=` en `index.html` (todos) para que los dispositivos se actualicen.

## Comprobar

```
node herramientas/comprobar.js        # contenido, mapas, versiones, aislamiento
node herramientas/partida.js movil    # juega la partida en Chrome, por partes (móvil)
node herramientas/partida.js pc       # lo mismo en ordenador
node herramientas/musica/generar.js   # regenera la música
```
