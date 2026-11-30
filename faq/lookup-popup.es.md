---
title: "¿Cómo funciona la ventana de búsqueda de Fushi? Búsqueda al tocar, búsqueda al pasar el cursor, búsquedas dentro de la ventana y creación de tarjetas con el más"
description: "Toca una palabra mientras ves anime o lees novelas ligeras y manga y se abre la ventana de búsqueda: varios diccionarios en el orden que elijas, verbos y adjetivos devueltos a su forma de diccionario, palabras de una definición que se pueden tocar para buscar más, un altavoz para el audio de la palabra y un más que crea una tarjeta en el repaso de Fushi (o en Anki). Esta página recorre todos los botones y ajustes."
category: "Búsqueda y diccionarios"
order: 120
date: 2026-11-30
lang: es
---

Toda búsqueda en Fushi acaba en el mismo sitio: la **ventana de búsqueda**. El lector, los subtítulos de vídeo, el texto OCR del manga, la superposición de galgames, la página de búsqueda de la pantalla de inicio, la búsqueda global de escritorio y la extensión del navegador abren la misma ventana: mismo orden de diccionarios, mismo diseño y el mismo botón más para crear tarjetas. Aprendes una vez y lo sabes en todas partes.

Si aún no has instalado diccionarios, lee primero [¿Cómo importo diccionarios?](/faq/dictionaries.es) o instala directamente el [paquete recomendado](/faq/pack.es); una ventana vacía casi siempre significa que todavía no hay ningún diccionario cargado.

## Cómo activar una búsqueda: tocar, pasar el cursor, Shift

| Dónde | Cómo |
|---|---|
| Texto del lector, subtítulos de vídeo / anime, texto OCR del manga, superposición de diálogos de galgames | **Toca** la palabra |
| Escritorio (Windows / macOS / Linux) con «Buscar al pasar el cursor» activado | **Deja el ratón** sobre un carácter; no hace falta hacer clic |
| Extensión del navegador (cualquier página web) | **Mantén Shift** y mueve el ratón sobre la palabra; consulta [¿Cómo busco palabras en el navegador?](/faq/browser-lookup.es) |
| Páginas web del módulo «Navegador» integrado en Fushi | **Toca** la palabra |
| La página de búsqueda de la pantalla de inicio | Escribe o pega un texto y toca una palabra dentro de él |

Lo que tocas es una **posición**, no una palabra: Fushi toma un tramo de texto que empieza en el carácter tocado y se lo pasa al motor de diccionarios para una coincidencia más larga; la entrada más larga que coincide aparece primero. Si tocas el 食 de 食べられなかった obtienes 食べる; si tocas la べ, la coincidencia empieza desde べ. Tocar el primer carácter de una palabra da los mejores resultados.

Los ajustes de activación están en **Ajustes → Búsqueda → Disparador de búsqueda**:

- **Buscar al pasar el cursor**: busca automáticamente cuando el ratón se queda sobre un carácter; no hace falta hacer clic ni mantener Shift. Activa como máximo una capa de ventana. Solo en escritorio. Desactivado por defecto.
- **Reanudar al salir de la consulta**: tras una búsqueda por cursor en un vídeo, al apartar el puntero del subtítulo la ventana se cierra y se reanuda la reproducción. Activado por defecto; solo se aplica a las búsquedas iniciadas al pasar el cursor.
- **Escanear texto no japonés**: si está desactivado, la selección se detiene en los caracteres no japoneses en lugar de arrastrar las letras latinas o los dígitos vecinos. Activado por defecto. Déjalo activado si estudias un idioma que no sea el japonés.
- **Máximo de entradas en el resultado del diccionario**: cuántas entradas lista una búsqueda. Menos significa una ventana más corta; más muestra más candidatos del tipo «también podría ser esta palabra».

Además, «Pausar al buscar» en **Ajustes → Búsqueda → Pronunciación y retroalimentación** (activado por defecto) pausa el vídeo o el audiolibro mientras buscas y lo reanuda al cerrar la ventana.

## Qué hay en la ventana: varios diccionarios, notas de flexión, tono, frecuencia

Una entrada se lee más o menos de arriba abajo así:

1. **Entrada y lectura**, con un **altavoz** (reproducir el audio de la palabra) y un **más** (crear tarjeta) al lado.
2. **Etiquetas de desflexión**: tocaste 食べられなかった, la entrada es 食べる, y unas etiquetas pequeñas intermedias muestran las transformaciones por las que pasó (potencial, negativo, pasado…). Las etiquetas con explicación muestran una vista previa al pasar el cursor y fijan una breve nota gramatical al hacer clic.
3. **Acento tonal (pitch accent)**: solo con un diccionario de tonos instalado; líneas de alto/bajo dibujadas sobre la lectura, seguidas de números como `[0]` o `[2]`; consulta [¿Cómo muestro el acento tonal del japonés?](/faq/pitch-accent.es)
4. **Frecuencia**: solo con un diccionario de frecuencia instalado; el puesto de la palabra en cada lista de frecuencia; consulta [¿Qué es un diccionario de frecuencia?](/faq/frequency.es)
5. **Definiciones** de cada diccionario de términos, un diccionario tras otro, en el orden que fijaste en la gestión de diccionarios.

Con muchos diccionarios la ventana se alarga. Para eso hay varios interruptores en **Ajustes → Búsqueda → Contenido de la entrada**:

- **Contraer diccionarios** (activado por defecto): cada diccionario empieza contraído; toca su título para expandirlo. Combinado con «Auto-expandir filas» puedes mantener expandidas la primera fila o las dos primeras y contraer el resto.
- **Máximo de columnas de diccionario (auto-fill)**: coloca las cajas de diccionario en varias columnas en pantallas anchas; las pantallas estrechas usan menos columnas automáticamente.
- **Glosarios compactos**: muestra las entradas del glosario en línea, separadas por « | », en lugar de una por línea.
- **Mostrar etiquetas de expresión**: muestra las etiquetas de categoría gramatical / uso en las entradas.

El orden de los diccionarios, ocultarlos y contraerlos por diccionario están en **Ajustes → Búsqueda → Diccionarios**; las fuentes y los colores están en «Estilo del diccionario», donde cada diccionario puede tener su propio estilo.

### Desflexión: por qué una palabra flexionada encuentra su forma de diccionario

Los verbos y adjetivos japoneses se flexionan mucho y los diccionarios solo listan la forma base. El motor de diccionarios de Fushi incluye **reglas de desflexión**: recorre hacia atrás, paso a paso, el texto que tocaste (なかった → ない → la raíz previa a la negación → forma base), busca cada candidato, pone los aciertos en el resultado y muestra el camino como las etiquetas descritas arriba.

No es solo para japonés. Fushi tiene reglas de desflexión para más de una docena de idiomas, entre ellos japonés, inglés, alemán, francés, español, coreano, árabe y latín; el inglés además maneja formas irregulares y verbos con partícula (gave up → give up). Los idiomas sin reglas también se pueden buscar; solo hace falta acertar con la forma base. Qué idiomas puedes buscar depende de los diccionarios que importes; consulta [¿Es solo para japonés?](/faq/languages.es)

## Tocar palabras dentro de la ventana: búsqueda recursiva (anidada)

¿Una definición contiene otra palabra que no conoces? **Tócala allí mismo, en la ventana.** Fushi apila una ventana nueva sobre la actual y busca la palabra nueva; puedes seguir tocando dentro de esa y profundizar capa a capa. Los usuarios de Yomitan lo llaman búsqueda recursiva.

- Mientras hay una ventana hija abierta, tocar en cualquier punto de la ventana padre (incluido el texto de la definición) primero **cierra las ventanas que tiene encima** y te devuelve a esa capa; solo después, tocar una palabra de la ventana padre busca algo nuevo. Un toque accidental en una capa inferior nunca descarta la capa que estás leyendo.
- Los enlaces de referencia cruzada que los diccionarios MDX ponen en sus definiciones («→ ver …») también vuelven a ejecutar la búsqueda dentro de la ventana en lugar de sacarla de ahí.
- En pantallas de búsqueda independientes, como la página de búsqueda de inicio o la búsqueda del portapapeles, la barra superior de la ventana también tiene los botones «Atrás» y «Adelante» para moverte entre las palabras que has buscado.
- La búsqueda global de escritorio (la tarjeta de búsqueda fuera de Fushi) también admite anidación; consulta [¿Puedo buscar palabras en cualquier aplicación de mi ordenador?](/faq/global-lookup.es)

La única excepción es «Buscar al pasar el cursor»: pasar el cursor activa como máximo una capa de ventana; si no, deslizar el ratón por una definición dispararía una cadena de ventanas. Para seguir profundizando, toca.

## Crear tarjetas con el más: un toque, una tarjeta

El **más** junto a una entrada es el botón para crear tarjetas. Por defecto las tarjetas van al [repaso de Fushi](/faq/srs.es) integrado, sin necesidad de Anki; si prefieres seguir usando Anki, cambia el **Destino de las tarjetas** a **Anki** en **Ajustes → Creación de tarjetas** y conéctalo (consulta [¿Cómo conecto Anki?](/faq/anki.es)); la barra superior de la ventana de búsqueda también permite cambiarlo temporalmente. Una tarjeta lleva automáticamente la entrada, la lectura, la definición, el audio de la palabra, el acento tonal y la frecuencia, además de la **frase** en la que estabas, una captura de pantalla o un clip de vídeo y el audio original; qué va en cada campo lo decide **Ajustes → Creación de tarjetas → Mapeo de campos**. El tipo de nota predeterminado «Tarjeta Fushi» del repaso de Fushi y el mazo Lapis que Fushi crea para Anki no necesitan configuración.

Algunos detalles que se pasan por alto fácilmente:

- **Usar la definición de un diccionario concreto como definición principal**: mantén pulsado el título de ese diccionario; se pone en negrita con el color de énfasis para indicar que está seleccionado. Crea la tarjeta ahora y el campo de definición principal usará ese diccionario en lugar del primero.
- **La palabra ya tiene tarjeta**: el más se convierte en un ✓. Al tocarlo puedes elegir: qué tarjeta existente sobrescribir, verla / abrirla en el repaso de Fushi (abrirla en Anki si usas Anki), añadir una tarjeta duplicada nueva o cancelar.
- **Frase equivocada / quieres una más**: «**Creación avanzada**» en la ventana abre un panel en el que puedes «Añadir anterior», «Añadir siguiente» o «Editar frase», y previsualizar el audio si lo hay; luego pulsa «Confirmar creación». También puedes «Añadir esta frase a la tarjeta» con varias frases antes y convertirlas en una sola tarjeta.
- **Usas Anki y no está en ejecución**: la tarjeta no se pierde; espera en la cola pendiente y se envía la próxima vez que Anki esté accesible.

El recorrido completo de la primera tarjeta está en [¿Cómo hago mi primera tarjeta?](/faq/first-card.es); el repaso se explica en [¿Puedo repasar sin Anki?](/faq/srs.es); si usas Anki, los ajustes recomendados están en [¿Qué debo configurar en Anki tras conectarlo?](/faq/anki-basics.es)

## Teclado, ratón y mando

- La **rueda del ratón** desplaza la ventana; **Alt + rueda** salta a la entrada anterior / siguiente. La velocidad de desplazamiento es «Velocidad de desplazamiento del popup» en Ajustes → Búsqueda.
- El grupo de atajos «Popup del diccionario» (funciona mientras el puntero está sobre una ventana de diccionario) contiene «Reproducir audio de la palabra», «Crear tarjeta (mine)», «Entrada de palabra anterior» y «Entrada de palabra siguiente»; puedes reasignarlos en **Ajustes → General → Teclado y mando → Atajos**.
- En un mando, la cruceta arriba/abajo cambia de entrada por defecto.
- En el móvil puedes deslizar la ventana para descartarla; si deslizar la cierra, la sensibilidad del deslizamiento y la «Animación de cierre del popup» están en Ajustes → Búsqueda → Ventana emergente.

## La ventana es demasiado grande, demasiado pequeña o tapa el texto

**Ajustes → Búsqueda → Ventana emergente**:

- **Ancho máximo del popup / Altura máxima de la ventana**: tamaño de la ventana; en escritorio, arrastrar su esquina inferior derecha también cambia estos valores. Novelas, manga y vídeos los comparten.
- **Ventana acoplada abajo**: en lugar de seguir a la palabra, fija la ventana como un panel de ancho completo en la parte inferior de la pantalla. Se puede activar por contexto (Acoplar en novelas / Acoplar en manga / Acoplar en vídeos / Acoplar en juegos); ideal para leer novelas en el móvil en vertical.
- **Desplazamiento instantáneo de la ventana**: para pantallas de tinta electrónica; la ventana salta una distancia fija sin animación de desplazamiento.
- En las novelas verticales la ventana se coloca a la izquierda o a la derecha de la columna actual para no tapar la columna que estás leyendo.

## Problemas frecuentes

- **Tocar no hace nada / la ventana está vacía**: comprueba que los diccionarios estén importados y no ocultos; escribe una palabra común en la página de búsqueda de inicio: si tampoco encuentra nada, es un problema de diccionario.
- **El resultado siempre es un solo carácter**: probablemente tocaste el medio o el final de la palabra; toca su primer carácter, o te falta un diccionario para ese tipo de palabra.
- **El texto de la ventana es demasiado pequeño**: la barra superior de la ventana tiene botones para agrandar / reducir el texto del diccionario, y Ajustes incluye «Tamaño de fuente del diccionario».
- **Varios diccionarios repiten el mismo contenido**: mueve más abajo los que apenas lees y contráelos; consulta [¿Cómo importo diccionarios?](/faq/dictionaries.es)
