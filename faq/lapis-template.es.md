---
title: "¿Qué es la plantilla de tarjeta Lapis? ¿Qué va en cada campo cuando Fushi crea una tarjeta y cómo lo cambio?"
description: "Lapis es el tipo de nota de Anki que Fushi crea con un toque en Ajustes → Creación de tarjetas cuando tu destino es Anki (incluye Lapis 1.7.0; el repaso predeterminado de Fushi usa su versión más reciente, el tipo de nota Fushi Card): la palabra, la lectura, el audio de la palabra, la frase de origen, el audio de la frase, la captura o animación, el acento tonal, la frecuencia y la fuente tienen cada uno su propio campo, y el tipo de tarjeta predeterminado es \"palabra + frase\". Cambia la asignación de campos en Ajustes → Creación de tarjetas → Mapeo de campos y cambia el aspecto de las tarjetas en \"Estilo de tarjeta Lapis\" sin escribir CSS."
category: "Repaso y creación de tarjetas"
order: 59.5
date: 2026-11-30
lang: es
---

Cuando pulsas el botón de más en Fushi, la tarjeta no es un bloque de texto: Fushi rellena un conjunto de campos independientes definidos por un tipo de nota de Anki (plantilla de tarjeta) llamado **Lapis**. Si sabes qué va en cada campo, entiendes por qué la tarjeta se ve como se ve y dónde ir cuando quieras cambiarla. De forma predeterminada Fushi usa su [repaso de Fushi](/faq/srs.es) integrado, cuyas tarjetas usan Fushi Card, la versión más reciente de Lapis (consulta el final de este artículo); este artículo es sobre todo para quienes han elegido Anki. Para los pasos de configuración (instalar Anki y conectarlo con Fushi) consulta [¿Cómo conecto Anki?](/faq/anki.es); para crear tu primera tarjeta, [¿Cómo creo tarjetas mientras veo anime?](/faq/first-card.es).

## ¿Qué es Lapis?

Lapis es un tipo de nota de Anki de código abierto creado por Ruri, itokatsu y kuri (donkuri/lapis en GitHub), publicado bajo GPL-3.0. Está pensado para el flujo de buscar y crear tarjetas: una sola tarjeta reúne la palabra, la lectura, las definiciones, la frase de ejemplo, el audio de la frase y una imagen, y el anverso te muestra lo mínimo posible; la imagen completa está en el reverso.

Fushi incluye el anverso, el reverso y la hoja de estilos de Lapis **1.7.0** tal cual, más un pequeño bloque de CSS adicional que corrige problemas de estilo (como una etiqueta de acento tonal demasiado ancha o listas de definiciones con demasiada sangría en tarjetas antiguas). No cambia la estructura original.

Para crearlo: en **Ajustes → Creación de tarjetas**, pulsa **«Crear mazo Lapis»**. Añade a Anki un tipo de nota llamado Lapis y un mazo llamado Lapis, y los selecciona como destino de creación; el paso de Anki del asistente de bienvenida te guía por lo mismo. Si Anki ya tiene Lapis, Fushi dice «El tipo de nota y el mazo Lapis ya existen: se han seleccionado.» y no crea una segunda copia.

Un Lapis que hayas instalado tú también funciona: si el nombre del tipo de nota contiene «lapis», o tiene los tres campos `Expression`, `MainDefinition` y `Sentence`, Fushi lo trata como Lapis y aplica las asignaciones predeterminadas a los **campos que aún no están asignados**. Los campos que ya asignaste a mano no se tocan.

## ¿Qué pone Fushi en cada campo?

Estas son las asignaciones de campos de fábrica de Fushi para Lapis. La columna izquierda es el nombre del campo de Anki; la central, el marcador de Fushi (se escribe exactamente igual en **Ajustes → Creación de tarjetas → Mapeo de campos**):

| Campo de Lapis | Marcador | Qué se guarda |
|---|---|---|
| Expression | `{expression}` | La palabra en sí (forma de diccionario, p. ej. 食べる) |
| ExpressionFurigana | `{furigana-plain}` | La palabra con furigana |
| ExpressionReading | `{reading}` | La lectura |
| ExpressionAudio | `{audio}` | **Audio de la palabra**, de la biblioteca de audio de palabras que instalaste |
| SelectionText | `{popup-selection-html}` | La parte de una definición que resaltaste en la ventana de búsqueda, conservando los colores y el diseño del propio diccionario |
| MainDefinition | `{glossary-first}` | **Definición principal**: el diccionario que mantuviste pulsado en la ventana, o el primero si no elegiste ninguno |
| Sentence | `{sentence}` | **Frase de origen**: la línea donde apareció la palabra, con la palabra objetivo en negrita |
| SentenceAudio | `{sentence-audio}` | **Audio de la frase**: el audio original de esa línea en el vídeo, o esa frase de un audiolibro |
| Picture | `{card-image}` | **Imagen de la tarjeta**: una captura o animación en el caso de vídeo, la portada en el caso de libros |
| Glossary | `{glossary}` | Definiciones de todos los diccionarios |
| PitchPosition | `{pitch-accent-positions}` | Posición del acento tonal (requiere un diccionario de acento tonal) |
| PitchCategories | `{pitch-accent-categories}` | Patrón del acento tonal (heiban, atamadaka, …) |
| Frequency | `{frequencies}` | Las frecuencias que indica cada diccionario de frecuencias |
| FreqSort | `{frequency-harmonic-rank}` | Un rango de frecuencia agregado, usado por «Reordenar tarjetas nuevas por frecuencia» |
| MiscInfo | `{source-link} {clip-timestamp}` | **Fuente**: el título de la obra (un enlace al punto exacto en Fushi) + el tiempo del clip |
| IsWordAndSentenceCard | `x` | Interruptor del tipo de tarjeta, véase la siguiente sección |

**Campos que se dejan vacíos a propósito**: DefinitionPicture, SentenceFurigana, Hint, IsClickCard, IsSentenceCard e IsAudioCard. Dejar SentenceFurigana vacío es lo que recomienda el propio Lapis (el furigana de la frase te mostraría las lecturas en el anverso); los otros tres campos `Is…` son interruptores del tipo de tarjeta y solo debe estar relleno uno a la vez.

Algunos detalles más:

- **Captura o animación**: elige en «Imagen de tarjeta de vídeo» en **Ajustes → Creación de tarjetas → Multimedia de las tarjetas**: «Captura al momento de crear», «Captura al inicio del subtítulo», «GIF animado (clip de subtítulo)» o «Clip de vídeo con sonido». El formato de animación puede ser AVIF, WebP o GIF; «Calidad de imagen / GIF» y «Calidad de audio» están en la misma página.
- **Clip de vídeo con sonido** necesita un tipo de nota que pueda reproducir vídeo: adapta Lapis en «Adaptación de reproducción de vídeo» en la misma página. Sin la adaptación, Fushi recurre a GIF + audio y te avisa con «Este tipo de nota no está adaptado para vídeo…». Si repasas con AnkiMobile en un iPhone, pon «Formato del clip de vídeo» en MP4 (AnkiMobile no puede reproducir WebM).
- **Audio de la frase cortado al principio o al final**: ajusta «Margen de audio antes de la frase» y «Margen de audio después de la frase». El margen nunca invade la línea anterior ni la siguiente.
- **Una línea repartida en varios subtítulos**: selecciónalos todos en la lista de subtítulos antes de crear la tarjeta, y la frase y su audio abarcarán todo el tramo.
- **Campos de acento tonal o frecuencia vacíos**: normalmente falta instalar el diccionario correspondiente. El [paquete recomendado](/faq/pack.es) del asistente de bienvenida incluye diccionarios japoneses de acento tonal y de frecuencia.

## ¿Cómo cambio entre los cinco tipos de tarjeta de Lapis?

Lapis usa unos cuantos campos interruptor para decidir qué muestra el anverso. La regla: **pon cualquier cosa (por convención `x`) en como máximo uno de ellos y deja el resto vacíos.**

| Interruptor relleno | El anverso muestra |
|---|---|
| Ninguno | **Tarjeta de palabra**: solo la palabra |
| IsWordAndSentenceCard (predeterminado de Fushi) | **Tarjeta de palabra + frase**: la palabra, con la frase de origen debajo como pista |
| IsSentenceCard | **Tarjeta de frase**: la frase entera: ¿la entiendes? |
| IsClickCard | **Tarjeta de clic**: primero la palabra; púlsala (o pulsa C) para cambiar a la frase |
| IsAudioCard | **Tarjeta de audio**: la frase con su audio, con la palabra objetivo en negrita sustituida por [...] |

El valor predeterminado de Fushi es palabra + frase: sin audio en el anverso, solo la palabra y la frase de la que viene, de modo que un repaso comprueba «viendo esta palabra en un contexto real, ¿puedo recordar su lectura y su significado?». El motivo de que el audio no vaya en el anverso se explica en [¿Cómo uso Anki?](/faq/anki-basics.es)

Para cambiar el tipo de tarjeta, ve a **Ajustes → Creación de tarjetas → Mapeo de campos**, pulsa el campo y escribe `x` en el cuadro de entrada o bórralo. (Ese diálogo te permite elegir un marcador de la lista o escribir texto directamente; combinaciones como los dos marcadores de MiscInfo también se escriben allí.) Las asignaciones de campos solo afectan a las tarjetas que crees **a partir de ahora**; las tarjetas que ya están en Anki hay que editarlas en el explorador de Anki.

## ¿Cómo cambio el aspecto de las tarjetas Lapis en Fushi?

**Ajustes → Creación de tarjetas → Estilo de tarjeta Lapis** es un editor que no requiere escribir CSS. (Solo aparece con AnkiConnect y AnkiDroid; AnkiMobile no permite editar tipos de nota, así que en el iPhone no existe esa entrada.)

- **Editor visual**: una vista previa en vivo de la tarjeta Lapis en la parte superior, que se puede alternar entre anverso y reverso. Pulsa cualquier parte de la vista previa (palabra, lectura, frase, cuadro de definiciones, definición principal, …) para seleccionarla y ajusta debajo el tamaño de fuente, el color del texto, el resaltado de fondo, la negrita, la alineación, la altura de línea, el margen y el relleno, el borde y el radio de las esquinas.
- **Diseño**: usa los propios interruptores de diseño de Lapis, de modo que Anki de escritorio y móvil lo respetan: «Posición de la imagen» (a la izquierda de la palabra / a la derecha de la palabra / dentro de la frase), «Posición de la oración» (encima / debajo de las definiciones) y «Botones de audio» (junto a la lectura / dentro de la frase / fijados abajo).
- **Áreas personalizadas**: muestran campos existentes en otro lugar de la tarjeta (parte superior de la tarjeta, debajo de la palabra, debajo de la frase, debajo de las definiciones, parte inferior de la tarjeta). Solo es visualización: no se añade ni se elimina ningún campo de Anki.
- **Escala de fuente de tarjeta**, **CSS personalizado**, **CSS avanzado**: cambia la escala de todos los tamaños de fuente a la vez o añade tu propio CSS (va a una sección protegida del usuario en la hoja de estilos).

No llega nada a Anki hasta que pulsas **«Aplicar estilo a Anki»**, y Fushi hace antes una copia de seguridad. Si Fushi detecta que la plantilla Lapis de Anki se editó a mano, te pregunta antes de sobrescribirla («Plantilla cambiada en Anki»). Si algo se rompe, tienes tres formas de volver atrás: **«Respaldar plantilla Lapis»** para guardar tú mismo una copia, **«Restaurar desde respaldo»** y **«Restaurar Lapis de fábrica»** (sobrescribe el estilo y las plantillas de anverso y reverso con la versión integrada y restablece la escala de fuente, el CSS personalizado y las áreas personalizadas; los datos de tus tarjetas no se tocan).

## ¿Tengo que usar Lapis?

No. Elige otro mazo y otro tipo de nota en **Ajustes → Creación de tarjetas** y luego asigna un marcador a cada campo en «Mapeo de campos». Todos los marcadores de la tabla anterior funcionan con cualquier tipo de nota, y hay más, como «Título del documento» y «Oración de subtítulo». Ten en cuenta:

- El **primer campo** del tipo de nota debe estar asignado, o Anki rechaza la tarjeta («The first field of the selected note type is empty…»);
- si tras cambiar de tipo de nota ninguna de las asignaciones antiguas pertenece al nuevo, Anki también rechaza la tarjeta: vuelve a asignarlos;
- el editor «Estilo de tarjeta Lapis» solo entiende Lapis; para otras plantillas, cambia el aspecto tú mismo en Anki.

En caso de duda con Anki, usa Lapis: es la plantilla predeterminada de Fushi para Anki, las asignaciones de fábrica funcionan sin tocar nada, «Reordenar tarjetas nuevas por frecuencia» puede usar directamente su campo FreqSort, y el editor de estilo y la copia de seguridad/restauración existen solo para ella.

## ¿Y el repaso de Fushi?

Con el valor predeterminado, el repaso integrado de Fushi ([¿Puedo repasar sin Anki?](/faq/srs.es)), las tarjetas usan el tipo de nota **Fushi Card**: la versión más reciente de la plantilla Lapis, con campos que se corresponden con los de Lapis por significado y con un historial de repaso que viaja con la tarjeta. Al pasar un mazo Lapis antiguo de Anki al repaso de Fushi, puedes marcar «Convertir notas Lapis antiguas a tarjeta Fushi».
