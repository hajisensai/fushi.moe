---
title: "¿Fushi admite atajos de teclado y mandos? ¿Cómo reasigno teclas y busco palabras con un mando?"
description: "Sí. El lector, el manga, el vídeo, la pantalla de inicio y la ventana emergente del diccionario tienen asignaciones predeterminadas de teclado y mando, y todas se pueden reasignar, buscar por tecla y resolver en caso de conflicto en Ajustes → General → Teclado y mando → Atajos. Mantén pulsado L1 en un mando para el «Modo de búsqueda con mando», mueve un cursor de búsqueda y pulsa X para crear una tarjeta; activa la navegación por foco con teclado y mando y podrás prescindir por completo del ratón y de la pantalla táctil: ver anime y leer novelas ligeras desde el sofá. Incluye tablas de teclas predeterminadas y diferencias entre plataformas."
category: "Instalación y configuración"
order: 57.9
date: 2026-11-30
lang: es
---

Sí. Los atajos de Fushi son un único registro unificado: teclado, mando, botones del ratón y rueda del ratón se pueden asignar a la misma acción, y casi todas las acciones se pueden reasignar. Los usos típicos son pasar páginas y buscar palabras con el teclado en tu escritorio, o conectar el ordenador a la tele y ver anime y leer desde el sofá con un mando.

## Dónde cambiar las asignaciones

**Ajustes → General → Teclado y mando → Atajos**.

La página está agrupada por ámbito: **Global**, **Atrás / Salir**, **Global (fuera de la app)**, **Inicio**, **Lector**, **Audiolibro**, **Manga**, **Vídeo**, el navegador integrado, **Música**, **Reproductor de música**, **Repaso SRS**, **Navegación por foco**, **Modo de búsqueda con mando**, **Popup del diccionario**. Cada acción muestra sus asignaciones actuales de teclado, mando y ratón; toca una para grabar una nueva (Esc cancela).

Algunas funciones útiles:

- **Búsqueda**: el cuadro de búsqueda de arriba encuentra nombres de acciones o teclas.
- **Buscar pulsando una tecla**: pulsa una tecla o un botón del mando y se listan las acciones asignadas a ella; es lo primero que conviene probar cuando una tecla parece no hacer nada.
- **Conflictos**: si la nueva tecla ya está ocupada, se te indica qué acción la tiene y puedes elegir **Reemplazar** (moverla a la acción actual), **Intercambiar** o **Conservar ambos** (cuando los dos están activos, el orden de los ámbitos decide cuál se ejecuta).
- **Distribución del mando**: además de la vista de lista, puedes cambiar a un diagrama del mando que muestra qué hace cada botón; «Estilo de botones del gamepad» elige las etiquetas de Xbox, PlayStation o Nintendo Switch.
- **Restaurar valores predeterminados**: por grupo, o «Restaurar todos los predeterminados». Las acciones que has cambiado se marcan como personalizadas.

En **macOS**, Ctrl en las asignaciones predeterminadas se convierte automáticamente en Cmd, y algunas teclas que el sistema se quedaría se sustituyen por equivalentes libres: reproducir / pausar el audiolibro es Option+Espacio, y la pantalla completa de la ventana es Ctrl+Cmd+F.

## Asignaciones predeterminadas habituales (escritorio)

### Lector (EPUB / novelas ligeras)

| Acción | Teclado | Mando |
|---|---|---|
| Página siguiente | PageDown / → / ↓ / Espacio | RB, cruceta derecha |
| Página anterior | PageUp / ← / ↑ / Shift+Espacio | LB, cruceta izquierda |
| Mostrar / ocultar controles | M | Y |
| Entrar al cursor de búsqueda / buscar | Enter | Usa el modo de búsqueda con mando (abajo) |
| Crear una tarjeta desde el popup | Ctrl+Enter | — |
| Abrir el menú de ajustes | T | — |
| Abrir la navegación (índice) | Ctrl+F | — |
| Abrir la galería de ilustraciones | G | — |
| Abrir las estadísticas de lectura | I | — |
| Abrir el panel del audiolibro | B | — |
| Pausar / reanudar el temporizador de lectura | P | — |
| Alternar furigana | — | R3 (pulsar el stick derecho) |

En los libros verticales de derecha a izquierda (el valor predeterminado del japonés), ← es la página siguiente y → la anterior, acorde con la dirección en que pasa el libro.

El cursor de búsqueda es para quienes usan el teclado sin ratón: pulsa Enter para que aparezca el cursor, muévelo sobre la palabra con las flechas y confirma para buscarla, sin necesidad de tocar. Mientras el cursor está en el popup del diccionario, `]` / `[` saltan al diccionario siguiente / anterior y `.` / `,` a la entrada siguiente / anterior.

### Modo de búsqueda con mando (lector, manga, vídeo, letras y más)

La búsqueda con mando funciona igual en todas partes mediante el «Modo de búsqueda con mando»: por defecto **mantienes L1 pulsado** para entrar (o lo cambias a «Select alterna» o «Desactivado» en **Ajustes → General → Teclado y mando**). Teclas predeterminadas dentro del modo:

| Acción | Mando |
|---|---|
| Mover el cursor una palabra a la izquierda / derecha (busca en cuanto se detiene) | Cruceta ← / → |
| Línea anterior / siguiente (línea de subtítulos, de texto, de letra, bloque OCR) | Cruceta ↑ / ↓ |
| Alternar entre mover por palabra y por carácter | L3 |
| Acortar / alargar el final de la selección un carácter | Stick derecho ← / → |
| Crear una tarjeta | X |
| Reproducir la pronunciación | Y |
| Entrada siguiente / anterior | RT / LT |
| Entrar en los resultados (elegir una palabra en el popup, búsqueda anidada) | A |
| Cerrar los resultados / salir del modo | B |

Todo esto se puede reasignar en el grupo «Modo de búsqueda con mando» de la página de atajos. Con «Mantener L1», un toque breve de L1 en páginas donde hay algo que buscar ejecuta su acción normal solo al soltar (por ejemplo, LB para pasar página en el lector); si te molesta, cambia a «Select alterna».

### Audiolibro (escuchar dentro del lector)

| Acción | Teclado | Mando |
|---|---|---|
| Reproducir / pausar | Ctrl+Espacio (Option+Espacio en macOS) | L3 (pulsar el stick izquierdo) |
| Frase siguiente | Ctrl+→ | X |
| Frase anterior | Ctrl+← | B |

Mientras hay un audiolibro activo, un simple Espacio también pasa de «pasar página» a «reproducir / pausar», como en la mayoría de reproductores. Ten en cuenta que entonces la B del mando es «frase anterior» en lugar de volver atrás; para salir del libro mientras escuchas, usa Esc en el teclado o el botón de volver en pantalla.

### Manga

| Acción | Teclado | Mando |
|---|---|---|
| Página siguiente / anterior | PageDown, →, ↓, Espacio / PageUp, ←, ↑ | RB, cruceta derecha / LB, cruceta izquierda |
| Alternar la interfaz del manga | M | Y |
| Desplazar (con zoom) | Ctrl+flechas | — |

La izquierda y la derecha se corrigen automáticamente según la dirección de lectura del manga (de derecha a izquierda por defecto en el manga japonés).

### Vídeo

La página de vídeo tiene muchas asignaciones y sigue sobre todo las convenciones de asbplayer: Espacio / P reproducir-pausar, ← / → avanzar o retroceder, Ctrl+← / Ctrl+→ subtítulo anterior / siguiente, R repetir la línea actual, F pantalla completa, L lista de subtítulos, B desenfoque de subtítulos, S captura de pantalla. En el mando: A reproducir-pausar, X / Y línea anterior / siguiente, LB / RB avanzar o retroceder, cruceta arriba / abajo volumen, RT pantalla completa, Start abre la lista de subtítulos, LT repite la línea actual; para buscar usa el modo de búsqueda con mando (mantén L1). La lista completa está en [¿Cuáles son los atajos del vídeo?](/faq/video-shortcuts.es)

### Inicio y global

| Acción | Teclado | Mando |
|---|---|---|
| Atrás / salir un nivel | Esc / Alt+← | B |
| Pestaña Estantería / Diccionario / Ajustes | Ctrl+1 / Ctrl+2 / Ctrl+3 | — |
| Pestaña anterior / siguiente | — | LT / RT |
| Enfocar la búsqueda de inicio | Ctrl+K | Y |
| Buscar dentro de una página de la biblioteca | Ctrl+F o / | — |
| Desplazar una pantalla abajo / arriba | PageDown / PageUp | RB / LB |
| Desplazar una línea abajo / arriba | ↓ / ↑ | — |
| Ir al principio / al final | Inicio / Fin | — |
| Alternar pantalla completa | F11 (Ctrl+Cmd+F en macOS) | — |

Hay exactamente una acción «Atrás / salir un nivel»: en el lector y el manga cierra primero el popup del diccionario si hay uno, y si no sale del libro; en el vídeo retrocede paso a paso (primero la lista de subtítulos, el panel lateral, la pantalla completa, etc., y la página al final). Reasígnala una vez y todas las páginas la siguen.

### Popup del diccionario

| Acción | Predeterminado |
|---|---|
| Entrada siguiente / anterior | Alt+rueda abajo / Alt+rueda arriba; mando: cruceta abajo / arriba |
| Crear tarjeta (botón más) | Ctrl+Enter; mando: X |
| Reproducir el audio de la palabra | Mando: Y |

Funcionan mientras el puntero está sobre el popup. La rueda sola está siempre reservada para desplazar el contenido del popup, así que las asignaciones de rueda necesitan una tecla modificadora.

### Búsqueda fuera de la app (Windows / macOS / Linux)

Selecciona texto en cualquier programa y pulsa el «Atajo de búsqueda fuera de la app» (Ctrl+Alt+D por defecto), y aparecerá una tarjeta de búsqueda junto al ratón; «Traer al frente y abrir la página de consulta» es por defecto Ctrl+Alt+F y «OCR de pantalla (en cualquier lugar)» es Ctrl+Alt+O (en macOS Ctrl vuelve a ser Cmd). Los disparadores de ratón de este grupo solo aceptan botones laterales. En el móvil lo activa el sistema (menú de selección de texto, compartir, bola flotante) y no se puede reasignar. Consulta [búsqueda global](/faq/global-lookup.es).

## Navegación por foco: sin ratón en absoluto

**Ajustes → General → Teclado y mando → Navegación por foco con teclado y mando**, desactivada por defecto. Cuando está activada:

- Las flechas o el stick del mando mueven el foco, y el control seleccionado muestra un anillo de foco;
- **Enter o la A del mando confirman** (pulsan botones, accionan interruptores); los controles deslizantes y segmentados se ajustan con las flechas;
- Un simple Espacio nunca activa un botón: confirmar siempre pasa por Enter / A, para que no actives nada por accidente mientras lees;
- Arriba / abajo dentro de un campo de texto te saca del campo;
- Atrás es siempre Esc / Alt+← / B del mando.

Con la navegación por foco desactivada, ↑ / ↓ siguen desplazando la página y PageUp / PageDown siguen desplazando una pantalla cada vez; simplemente no hay anillo de foco.

## Compatibilidad de mandos por plataforma

- **Windows**: los mandos se leen mediante el componente GameInput del sistema. Si en Atajos de teclado aparece «Componente GameInput no detectado: la compatibilidad con mandos no está disponible», instala Windows Gaming Services.
- **macOS / iOS**: usa el framework de mandos del sistema; empareja por Bluetooth y funciona.
- **Android**: el sistema entrega los botones del mando a la app como eventos de tecla; conecta un mando Bluetooth o USB y funciona.
- **Linux**: se lee de los dispositivos de entrada del sistema.

En móviles y tabletas los atajos de teclado de la pantalla de inicio están desactivados por defecto (solo quedan las asignaciones del mando), pero las asignaciones de teclado en las páginas de lector, manga y vídeo y para «Atrás / salir un nivel» siguen activas: conecta un teclado Bluetooth para pasar páginas y controlar la reproducción.

## Preguntas frecuentes

- **Una tecla no hace nada**: usa «Buscar pulsando una tecla» para ver qué acción la tiene. Una tecla activa solo una acción en una página dada; un ámbito anterior gana en silencio frente a uno posterior.
- **Asigné Esc a otra acción y ahora no puedo salir de la página**: las teclas específicas de la página tienen prioridad sobre «Atrás / salir un nivel», y esta anulación no genera aviso de conflicto. Cámbialo de nuevo en Atajos de teclado o restaura los valores predeterminados.
- **Jugar a galgames**: para buscar y crear tarjetas dentro del juego consulta [búsqueda y creación de tarjetas en galgames](/faq/galgame.es); para jugar en el móvil con pantalla táctil o mando consulta [streaming de juegos](/faq/game-streaming.es).
