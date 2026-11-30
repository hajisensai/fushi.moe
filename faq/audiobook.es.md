---
title: "¿Cómo uso los audiolibros en Fushi? ¿Cómo sincronizo un audiolibro en japonés con el texto del EPUB y leo mientras escucho?"
description: "En Fushi, un audiolibro = el texto del libro (EPUB / TXT / PDF) + el audio de la narración + un archivo de subtítulos (SRT / VTT / ASS / LRC, etc.) que alinea ambos. Con los tres puedes leer mientras escuchas: la frase actual se resalta, al tocar una frase el audio salta hasta ella y las tarjetas que crees llevan la narración de esa frase. ¿Sin subtítulos? Genéralos con la transcripción en el dispositivo. ¿Sin libro? Basta con subtítulos + audio."
category: "Libros"
order: 60
date: 2026-11-30
lang: es
---

## Qué hace cada pieza

Un «audiolibro» en Fushi son tres cosas juntas:

| | Qué es | Para qué sirve |
|---|---|---|
| **Libro** | EPUB (o TXT y otros formatos convertibles a texto; desde la 3.4.0 también PDF con capa de texto) | El texto: maquetación, furigana, capítulos; la búsqueda de palabras depende de él |
| **Audio** | Narración en MP3 / M4B / M4A, un archivo por capítulo o uno para todo el libro | El sonido |
| **Subtítulos** (archivo de alineación) | SRT / VTT / ASS / SSA / LRC — el mismo tipo de archivo que los subtítulos de vídeo y las letras | **Une sonido y texto**: del segundo X al segundo Y se está leyendo esta frase |

El libro y el audio no se conocen: el libro es solo texto y el audio solo sonido. Los subtítulos son el puente: cada línea tiene un tiempo y una frase; Fushi encuentra esa frase en el EPUB y así sabe **en qué segundo del audio está**.

¿De dónde salen los subtítulos? A diferencia del vídeo, los audiolibros rara vez los traen. O bien el paquete que obtuviste ya incluye junto al audio un SRT alineado (las comunidades suelen compartirlos juntos), o bien generas uno con la transcripción de Fushi.

## Modo audiolibro: leer y escuchar a la vez

Con los tres elementos listos, abre el panel de audiolibro en el lector (atajo / barra inferior) y estarás «escuchando mientras lees»:

- la **frase actual se resalta** durante la reproducción y las páginas pasan solas;
- **toca cualquier frase** y el audio salta allí; los botones de frase anterior / siguiente, los atajos y las teclas de volumen del móvil avanzan frase a frase;
- las palabras de la frase siguen pudiendo **buscarse con un toque y guardarse con el más**; la tarjeta lleva **el audio de esa frase**;
- selecciona un pasaje para **exportar un vídeo clip** (audio + texto de ese pasaje, hasta 5 minutos);
- si la voz y el resaltado siempre van desfasados (un poco antes o después), **Sincronización A/V** ajusta el desfase global de este libro (pasos de ±50 ms / ±1 s) y se aplica al instante al resaltado, al salto con toque y a los clips de las tarjetas;
- **Modo de letras** (un modo propio desde la 3.4.0): el texto se dispone frase a frase y se desplaza con la narración, y la posición de lectura y las estadísticas se cuentan por frase — útil para echar un vistazo a la línea actual mientras sobre todo escuchas; consulta [el artículo sobre los modos de lectura](/faq/reader-modes.es);
- los **libros en PDF** también pueden llevar un audiolibro: durante la reproducción la frase actual se resalta en la página del PDF, las frases que ocupan dos páginas se dibujan en ambas y las páginas pasan automáticamente;
- con **Seguir tras salir** activado, la reproducción continúa en segundo plano al salir del lector; junto con el **subtítulo flotante** (la frase actual sobre otras apps, tocable para buscar, se activa en los ajustes de «Escucha») y la notificación multimedia, sirve como material de pura escucha.

### Importar

El diálogo **Importar libro** de la biblioteca (el paso «Importar un libro con audio» de la introducción es el mismo) admite los tres a la vez: **Elegir EPUB**, **Elegir archivos de subtítulos**, **Elegir archivos de audio** / **Elegir directorio de audio** (selección múltiple, asignados a los capítulos por orden de nombre de archivo). Para añadir audio a un libro que ya está en la biblioteca, **mantén pulsado el libro en la estantería → Importar audiolibro** y elige el audio y el archivo de alineación.

- Por defecto el audio se copia a la carpeta propia de Fushi; marca **Referenciar archivos originales** para reproducir desde la ruta original sin copiar: ahorra espacio, pero si los archivos se mueven el libro se rompe (se arregla con «Reubicar archivo»).
- Justo después de importar, Fushi ejecuta el **emparejamiento**: busca dónde cae cada línea en el texto y muestra un porcentaje de coincidencia en el panel. Por encima del 80 % va bien; si es menor, mira más abajo.

### Porcentaje de coincidencia bajo

La pestaña **Recursos** del panel de audiolibro tiene «Volver a emparejar»:

- **Ventana de búsqueda**: cuántos caracteres hacia delante en el texto puede mirar cada línea. Los valores por defecto sirven cuando subtítulos y texto siguen el mismo orden; si la narración se saltó un prólogo o a los subtítulos les falta un trozo, amplíala; si es demasiado grande, las líneas cortas de ruido («はい», «ええ») desvían el cursor.
- **Umbral de similitud**: la similitud mínima para las coincidencias aproximadas. Bájalo cuando la narración se desvía del texto (números, variantes de kanji, ediciones coloquiales); si es demasiado bajo, habrá emparejamientos erróneos.
- **Emparejamiento automático**: prueba varias ventanas y se queda con la de mejor tasa de aciertos.

«Todas las ventanas dieron 0» suele significar que **los subtítulos y el libro no van juntos**: otra edición, o un EPUB sin texto de capítulos (imágenes escaneadas).

## Sin subtítulos: transcribir uno

¿Solo libro y audio, sin archivo de alineación? Deja que Fushi **escuche el audio y escriba los subtítulos**. Al importar elige **Generado por transcripción en el dispositivo** como origen de los subtítulos, o pulsa **Generar subtítulos en el dispositivo** en el panel:

1. Elige el **idioma de la voz** (ja para japonés); la primera vez **descargas un modelo**: el modelo ligero funciona igual en móviles y en ordenadores; el grande es más preciso — se recomienda ordenador, y mejor aún con GPU dedicada. La GPU se usa automáticamente, se puede forzar la CPU; en Mac / iOS también puedes elegir **Voz del sistema (Apple)** y prescindir del modelo de Fushi.
2. **Iniciar transcripción**. Un libro entero tarda un rato: varias veces el tiempo real en una GPU de escritorio, posiblemente más lento que el tiempo real en un móvil. Puedes **pausar**; el progreso se conserva y, si más tarde eliges los mismos archivos de audio, se reanuda.
3. Al terminar, **Usar subtítulos** los empareja de inmediato con el texto; **Exportar archivo de subtítulos** guarda una copia o la comparte. En un audiolibro ya configurado, también puedes exportar más tarde como archivo los subtítulos que usa actualmente.

La transcripción se ejecuta íntegramente en el dispositivo; no se sube nada. Con un anfitrión de [Interconexión de Fushi](/faq/interconnect.es) configurado, **Ejecutar en** puede ser el anfitrión, de modo que el PC (o fushi_server en un NAS) haga el trabajo por el móvil.

El texto transcrito en sí importa poco: solo sirve para **localizar** las frases; lo que lees sigue siendo el original del EPUB. Unos cuantos errores de reconocimiento no afectan a la tasa de coincidencia.

Los audiolibros descargados suelen venir solo con audio. Activa «Transcribir automáticamente los audiolibros descargados» en **Ajustes → Escucha** y esas descargas se pondrán en cola para la transcripción en el dispositivo y luego se añadirán solas a la biblioteca (alineadas si hay texto del libro; si no, construidas como libro de subtítulos; un modelo de voz que falte se descarga automáticamente), con el progreso en las tareas de **Explorar → Descargas**.

## Sin libro: solo subtítulos + audio

A la inversa —audio y subtítulos pero sin EPUB— también se puede leer: en «Importar libro» selecciona solo los subtítulos y el audio y ponle un título, y Fushi **reconstruye un libro a partir del texto de los subtítulos** (archivado en «Audiolibros con subtítulos»). La paginación, el resaltado, las búsquedas y la creación de tarjetas funcionan; solo pierdes la maquetación original y el furigana, y las erratas de los subtítulos se muestran tal cual. Si luego consigues el EPUB, puedes cambiar al libro real desde el menú del libro y volver a emparejar; unos subtítulos nuevos se aplican con «Volver a importar», que reconstruye el texto.

## Sin audiolibro: simplemente leer

El libro solo ya es perfectamente utilizable: importa el EPUB y lee con normalidad — las búsquedas, la creación de tarjetas y la sincronización del progreso funcionan, solo faltan el sonido y el seguimiento de frases. Añade audio y subtítulos más tarde, o añade audio y transcribe: tu progreso y las tarjetas que hayas creado se mantienen.

## De paso: emparejamiento por lotes

Si tienes una carpeta con archivos de subtítulos / texto, añádela en **Ajustes → Escucha → Biblioteca de material de audiolibros** con los archivos nombrados por ID de la obra; a partir de entonces, cada vez que termine la descarga de un audiolibro, Fushi buscará allí los subtítulos y el texto correspondientes y los emparejará, sin importar a mano cada libro.

## Dónde conseguir material

Fushi lee EPUB / TXT **sin DRM** y archivos de audio normales. Las fuentes legales se dividen en tres grupos:

- **Comprar**: los archivos de las grandes tiendas de libros electrónicos y audiolibros (BookWalker, Kindle, honto, Audible…) suelen llevar DRM, que Fushi no puede abrir; antes de comprar, asegúrate de poder descargar archivos EPUB y de audio **sin DRM**, por ejemplo obras en BOOTH o en las tiendas propias de algunas editoriales.
- **Dominio público**: [Aozora Bunko](https://www.aozora.gr.jp/) para el texto más [LibriVox](https://librivox.org/) / [Aozora Roudoku](https://aozoraroudoku.jp/) para la narración: ahí están casi todos los clásicos, ideales para practicar la transcripción y la alineación.
- **Hazlo tú mismo**: cualquier libro con cualquier narración (incluso un amigo leyéndolo) se puede alinear mediante transcripción.

## Situaciones habituales

- **«Solo audio: se necesita un archivo de alineación (subtítulos) para abrirlo como libro»**: la descarga solo trajo audio; pulsa «Añadir archivo de alineación» y elige unos subtítulos, o transcribe unos.
- **Falta el archivo de audio**: en el modo de referencia se movieron los archivos originales; usa «Reubicar archivo» para señalarlos de nuevo.
- **El resaltado salta a otro párrafo durante la reproducción**: el porcentaje de coincidencia es demasiado bajo; vuelve a emparejar desde la pestaña Recursos, o bien los subtítulos y el libro son de ediciones distintas.
- **Eliminar audiolibro** solo borra el audio y los subtítulos de alineación que Fushi copió; el libro en sí, su progreso de lectura y los archivos originales que elegiste al importar se quedan.

El manga también puede tener versión con voz: consulta [¿Qué es el manga con voz?](/faq/voiced-manga.es).
