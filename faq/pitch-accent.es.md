---
title: "¿Cómo muestra Fushi el acento tonal del japonés? ¿Qué diccionario necesito?"
description: "El acento tonal sale de un diccionario de tono: instala uno en formato Yomitan y la ventana de consulta dibuja líneas alto/bajo sobre la lectura junto con la posición del acento, como [0] o [1]. Al crear una tarjeta, el tono y su categoría (heiban / atamadaka / nakadaka / odaka) pasan a la tarjeta, y las tarjetas Lapis colorean la palabra según el tipo."
category: "Búsqueda y diccionarios"
order: 121
date: 2026-11-30
lang: es
---

El japonés es una lengua de **acento tonal**: la misma cadena de kana puede ser palabras distintas según dónde suba y baje el tono. はし leído bajo-alto es «puente»; alto-bajo, «palillos». Los libros de texto rara vez lo enseñan de forma sistemática, y si aprendes con anime y novelas ligeras solo cuentas con el oído, por lo que muchos estudiantes siguen sonando «extranjeros» tras años de estudio.

Fushi puede dibujar el acento tonal de cada palabra directamente en la ventana de consulta y llevarlo a la tarjeta cuando creas una ([repaso de Fushi](/faq/srs.es) o Anki). Solo hay un requisito previo: **instalar un diccionario de tono**.

## Primero, unos términos: núcleo del acento, heiban, atamadaka, nakadaka, odaka

El acento tonal del japonés de Tokio (la lengua estándar) se puede describir con un solo número: la **mora tras la cual baja el tono** (el núcleo del acento).

| Número | Nombre | Patrón | Ejemplo |
|---|---|---|---|
| `[0]` | Heiban (plano) | Primera mora baja y luego alto hasta el final; una partícula siguiente sigue alta | さくら [0] |
| `[1]` | Atamadaka (cabeza alta) | Primera mora alta, baja desde la segunda | いのち [1] |
| `[2]` o más, por debajo del número de moras | Nakadaka (medio alto) | Primera mora baja, sube y baja tras una mora intermedia | おかし [2] |
| Igual al número de moras | Odaka (cola alta) | Sube como el heiban, pero una partícula siguiente baja | はな (flor) [2] |

Los verbos y adjetivos no suelen dividirse en esos cuatro tipos; simplemente tienen acento o no lo tienen. Los acentuados se llaman **kifuku** y los no acentuados son heiban.

Las moras se cuentan en kana: las ゃゅょ pequeñas no cuentan por sí solas y se fusionan con el kana anterior (きょ es una mora), mientras que la marca de vocal larga ー, la っ pequeña y la ん cuentan cada una como una mora.

No hace falta memorizar esta tabla: Fushi convierte los números en líneas y categorías visibles. Pero saber que `[0]` es heiban y `[1]` es atamadaka te permite leer la ventana de un vistazo.

## Qué diccionario necesitas

Los datos de tono vienen de **diccionarios de tono en formato Yomitan**: guardan registros `pitch` (palabra clave + lectura + posición del acento) en el `term_meta_bank` de Yomitan, no un bloque de texto de definiciones. Una vez importados, Fushi los coloca en el grupo «Diccionarios de tono» de **Configuración → Consultar → Diccionarios**.

- Si instalaste el [paquete recomendado](/faq/pack.es), ya incluye un diccionario de tono.
- Para añadir uno tú mismo, busca un diccionario de tono mantenido libremente por la comunidad de Yomitan (un zip) e impórtalo en la gestión de diccionarios; los pasos están en [Cómo importar diccionarios](/faq/dictionaries.es). Con uno basta; dos o tres pueden contrastarse entre sí.
- **Los diccionarios MDX no pueden aportar tono estructurado**: algunos diccionarios monolingües MDX escriben «［0］» o marcas de tono en sus definiciones, pero eso es solo parte del texto de la definición. Fushi no lo reconoce como datos de tono y no aparece ninguna sección de tono. Para ver las líneas alto/bajo, instala un diccionario de tono en formato Yomitan.
- **Los diccionarios IPA** son de la misma familia: Yomitan tiene un modo `ipa` (habitual en inglés y otros idiomas) que guarda transcripciones fonéticas. Fushi las muestra en el mismo lugar que el acento tonal, como una etiqueta adicional del estilo `[ˈwɔːtər]` junto a la lectura, de modo que otros idiomas tienen su pronunciación en el mismo sitio.

## Cómo se ve el acento tonal en la ventana de consulta

Con un diccionario de tono instalado, cada entrada recibe una sección de «tono» bajo su lectura:

- **La lectura se divide en moras** con una línea encima o debajo de cada una: las moras altas llevan la línea arriba, las bajas abajo, y la mora donde baja el tono lleva un ángulo hacia abajo. Lo que ves es el contorno tonal de la palabra.
- **Sigue un número**, p. ej. `[0]` o `[3]`: la posición del acento descrita arriba.
- **Las palabras con varios tonos aceptados** (lecturas antiguas y nuevas, por ejemplo) tienen varias filas.
- **Cada fila indica su diccionario de origen.** Cuando varios diccionarios de tono dan exactamente el mismo resultado, se fusionan en una sola fila con una única etiqueta «Tono · N» (N = número de diccionarios); pasa el cursor para ver cuáles son o toca en una pantalla táctil para desplegar el nombre de cada diccionario.

«**Deduplicar acentos tonales**» en **Configuración → Consultar → Contenido de la entrada** (activado por defecto) decide cómo se tratan las repeticiones: mientras está activado, cada patrón de tono se muestra una vez, y un segundo diccionario que también diga `[0]` no dibuja otra fila; si lo desactivas, cada diccionario muestra el suyo. Con un solo diccionario de tono, el interruptor no cambia nada.

La fuente y los colores de la sección de tono se pueden cambiar por separado en **Configuración → Consultar → Estilo del diccionario** (el editor de estilos tiene una parte «Acento tonal»).

## Cómo pasa el tono a la tarjeta al crearla

Cuando tocas el signo más para crear una tarjeta, el tono produce dos valores de campo que puedes usar:

| Marcador | Contenido |
|---|---|
| `{pitch-accent-positions}` | La lista de posiciones del acento (números como `[0]`, `[2]`; también se incorporan las transcripciones de diccionarios IPA) |
| `{pitch-accent-categories}` | Las categorías: heiban, atamadaka, nakadaka, odaka, kifuku |

También existe un `{phonetic-transcriptions}` aparte que lleva solo IPA.

Con el **mazo Lapis** que Fushi crea con un toque, esto ya está asignado: `PitchPosition` ← `{pitch-accent-positions}` y `PitchCategories` ← `{pitch-accent-categories}`; no hay nada que configurar. Con tu propio tipo de nota, asigna los campos correspondientes a estos marcadores en **Configuración → Creación de tarjetas → Mapeo de campos**.

Cuando varios diccionarios dan el mismo tono, la creación usa el mismo resultado fusionado que muestra la ventana, así que cinco diccionarios de tono no ponen cinco `[0]` idénticos en tu tarjeta.

## Cómo se ve en la tarjeta: gráficos de tono y colores de Lapis

La plantilla de tarjeta Lapis lee el campo `PitchPosition`, **dibuja la lectura como un gráfico de tono** en la tarjeta (las mismas líneas alto/bajo y el mismo ángulo hacia abajo que en la ventana) y **colorea la palabra según el tipo de tono**, tanto la palabra de la parte superior de la tarjeta como la palabra objetivo en negrita de la frase de ejemplo:

| Tipo | Color |
|---|---|
| Heiban | Azul |
| Atamadaka | Rojo |
| Nakadaka | Naranja |
| Odaka | Verde |
| Kifuku | Morado |

Durante los repasos no necesitas el número; un vistazo al color te dice cómo se pronuncia la palabra, y con el tiempo color y tono se fusionan en tu cabeza. Para mucha gente es la forma que menos esfuerzo exige de aprender el tono: **no lo memorices, solo míralo pasivamente cada día en los repasos**.

Lapis también entiende la notación de tono en estilo kana escrita en el campo (lecturas con la marca de caída «＼») y algunos formatos que los diccionarios ponen en sus definiciones; aun así, la vía más fiable sigue siendo dejar que Fushi rellene `{pitch-accent-positions}`.

## Practicar el tono: combínalo con audio y shadowing

Las líneas solas no bastan; el tono se aprende de oído:

- Toca el **altavoz** durante una consulta para oír la palabra (el paquete recomendado incluye una biblioteca de pronunciación local) y escúchala varias veces mientras miras las líneas; consulta [Cómo instalar el audio de palabras](/faq/word-audio.es).
- Pon el audio de la palabra y el de la frase en el reverso de la tarjeta; en los repasos léela tú primero y compárala después con el original.
- Cuando una frase de un anime merezca práctica, vuelve a reproducirla y haz shadowing con el audio de frase de Fushi. Crea la tarjeta con la frase entera y el audio original irá a la tarjeta.
- Los diccionarios de tono describen una palabra **dicha de forma aislada**. En el habla continua, las partículas, los compuestos y la entonación cambian el tono real, así que no esperes que todas las palabras de una frase coincidan exactamente con el diccionario.

## Problemas comunes

- **No hay sección de tono en la ventana**: no hay un diccionario de tono instalado o está oculto; revisa el grupo «Diccionarios de tono» en la gestión de diccionarios.
- **Algunas palabras no tienen tono**: el diccionario de tono no incluye la palabra (habitual en préstamos, nombres propios y palabras raras) o la lectura no coincide; el tono se empareja por palabra clave + lectura, así que si el diccionario recoge otra lectura no se muestra nada.
- **No hay colores en la tarjeta**: comprueba si el campo `PitchPosition` está vacío; con un tipo de nota personalizado, el coloreado es una función de la plantilla Lapis que otras plantillas pueden no tener.
- **El mismo tono aparece dos veces**: activa «Deduplicar acentos tonales».
- **Quiero solo el número, no las líneas**: las líneas de la ventana forman parte de su renderizado; que la tarjeta muestre un gráfico depende de la plantilla. El estilo de Lapis se puede previsualizar y cambiar en **Configuración → Creación de tarjetas → Estilo de tarjeta Lapis**.
