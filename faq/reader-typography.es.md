---
title: "¿Cómo configuro en el lector de Fushi el texto vertical / horizontal, las fuentes, el tamaño, el interlineado y el furigana?"
description: "Todo el diseño para leer novelas ligeras japonesas está en los ajustes del lector: cambia entre texto vertical y horizontal con un toque, importa tu fuente Mincho o Gothic favorita como fuente del cuerpo y ajusta tamaño, altura de línea, márgenes y páginas sueltas o dobles con vista previa en vivo; el furigana puede mostrarse tal cual, revelarse al tocar, atenuarse u ocultarse del todo para practicar las lecturas."
category: "Libros"
order: 63
date: 2026-11-30
lang: es
---

Con el mismo EPUB, una fuente distinta o un poco más de interlineado cambian mucho lo cansado que resulta leer. Todas las opciones de diseño del lector de Fushi se pueden cambiar mientras lees; el texto se reajusta al instante con el nuevo estilo, sin salir del libro. Este artículo repasa dirección → fuentes → espaciado → furigana → temas y estilos del libro, con los mismos nombres de ajustes que la app.

## Dónde se cambia

- **Mientras lees**: toca un espacio vacío para mostrar las barras de control y toca **Ajustes del lector**. El panel tiene varias páginas: **Tema y fuente** (papel de lectura, fuente del cuerpo, tamaño de fuente, grosor de fuente, visualización del furigana), **Diseño** (modo, dirección, altura de línea, márgenes, opciones avanzadas), **Paso de página y gestos**, **Audiolibro** y **Búsqueda**. Un breve texto de muestra en japonés dentro del panel te muestra los cambios a medida que los haces.
- **Fuera de un libro**: **Ajustes → Lectura** tiene los mismos ajustes, en grupos como «Modo y orientación», «Páginas y dobles páginas», «Tipografía» y «Márgenes».

Son ajustes globales del lector: un único conjunto compartido por todos los libros.

## Vertical u horizontal

**Ajustes del lector → Diseño → Uso frecuente → Dirección de escritura**: «Vertical» u «Horizontal». Por defecto es vertical, de derecha a izquierda como un bunkobon japonés; cambia a horizontal para novelas web horizontales, libros en inglés o si el texto vertical simplemente no es lo tuyo. Al cambiar no pierdes tu posición de lectura.

El texto vertical tiene algunas opciones de ajuste fino en **Diseño → Avanzado** (se ocultan al cambiar a horizontal):

- **Orientación del texto**: cómo se componen las letras latinas y los dígitos dentro del texto vertical. «Mixta» (por defecto) tumba las letras de ancho medio para que sigan la línea; «Vertical» pone cada letra de pie para que se apile hacia abajo como un kanji.
- **Interletraje (vertical)**: activa el kerning vertical propio de la fuente, de modo que los signos de puntuación y los kana pequeños queden más juntos.
- **VPAL (alt. vertical)**: activa los glifos verticales proporcionales de la fuente, con un espaciado de kana más natural. Solo notarás diferencia si la fuente incluye realmente estas funciones OpenType.

Cualquiera de los tres modos (paginado, desplazamiento, novela visual) se puede combinar con cualquiera de las dos direcciones; consulta [¿Qué modo de lectura debo usar?](/faq/reader-modes.es).

## Fuente, tamaño y grosor

**Fuente del cuerpo** abre la **Biblioteca de fuentes** de toda la app, donde puedes:

- **Importar archivo de fuente**: elegir un archivo de fuente TTF / OTF o similar de tu dispositivo;
- **Importar desde URL**: pegar la dirección de descarga de un archivo de fuente;
- **Añadir fuente del sistema**: usar una fuente ya instalada en tu ordenador;
- **Fuentes recomendadas**: algunas fuentes chinas / japonesas habituales, que se descargan con un toque.

Para cada fuente puedes marcar sus «Roles de fuente»: «Fuente del texto de la novela», «Fuente del diccionario», «Video Subtitle Font», etc. son independientes entre sí; arrastra las fuentes para fijar su prioridad, de modo que las de arriba se usan primero y las siguientes solo rellenan los caracteres que faltan. Lo predeterminado es «Predeterminada (fuente del libro / sistema)»: no se fuerza nada, se usan las fuentes declaradas por el propio EPUB y, si no hay ninguna, la fuente del sistema.

La cadena de fuentes también depende del **idioma del contenido**: el mismo kanji tiene formas estándar distintas en japonés, chino simplificado y chino tradicional, y Fushi elige las fuentes según el idioma del libro. Si el EPUB declara su idioma, se usa automáticamente; si es incorrecto o falta, mantén pulsado el libro en Libros y elige «Idioma del contenido» para fijarlo a mano. El valor global está en **Ajustes → General → Idioma de contenido predeterminado**.

**Tamaño de fuente**: 8–128, por defecto 22. En un teléfono suele ir bien entre 18 y 24; las tabletas y los ordenadores admiten más. **Grosor de fuente**: 100–900, por defecto 400 (normal); sube a 500–600 si la pantalla se ve apagada o la fuente es demasiado fina.

## Altura de línea, párrafos y márgenes

- **Altura de línea**: 1–3×, por defecto 1,65. En texto vertical es el espacio entre columnas; con furigana, una altura de línea demasiado pequeña aprieta las lecturas, así que recomendamos no bajar de 1,6.
- **Espaciado de párrafos**: espacio extra entre párrafos, 0–3 em, por defecto 0.
- **Sangría de párrafo**: cuántos caracteres se sangra cada párrafo, por defecto 0 (se usa la sangría del propio libro).
- **Justificación de texto**: alinea cada línea a ambos bordes (arriba y abajo en texto vertical).
- **Margen superior / inferior / izquierdo / derecho**: como porcentaje de la pantalla, por defecto 2 % a izquierda y derecha y 0 arriba y abajo. Redúcelos para que quepa más texto en un teléfono; auméntalos para tener más espacio en blanco en una tableta.
- **Doble página** (en **Diseño → Uso frecuente**): solo en modo paginado, con «Una», «Dos páginas» y «Automático»; el valor por defecto «Automático» coloca dos páginas una al lado de otra en plegables desplegados y en ventanas horizontales anchas.

## Furigana (lecturas ruby)

Cómo se muestran las pequeñas lecturas sobre los kanji en los libros japoneses se configura en **Ajustes del lector → Tema y fuente → Ocultar furigana** (también en **Ajustes → Lectura → Modo y orientación**), con cuatro opciones:

- **Desactivado** (por defecto): no se oculta nada, el furigana se muestra tal cual;
- **Alternar**: el furigana está oculto por defecto pero conserva su espacio (el interlineado no da saltos); al tocar una palabra se revela solo su lectura, y ese toque no activa una búsqueda: ideal para intentar adivinar la lectura primero y comprobarla después;
- **Oculto**: el furigana no se muestra en absoluto;
- **Atenuado**: se muestra como siempre pero desvanecido para que no compita con el texto; funciona tanto en temas claros como oscuros.

También hay un atajo «Mostrar/ocultar furigana» (asignado por defecto a pulsar el stick derecho, R3, del mando; no hay tecla de teclado por defecto, pero puedes asignar una; consulta [Atajos y mando](/faq/shortcuts-gamepad.es)): en «Alternar» revela / vuelve a ocultar todas las lecturas de la página a la vez, en «Atenuado» restablece temporalmente el brillo completo; en «Desactivado» y «Oculto» no tiene efecto. La búsqueda no depende del furigana: incluso con las lecturas ocultas, tocar una palabra te da su lectura.

## Temas, estilos del libro e ilustraciones

- **Papel de lectura**: la página **Tema y fuente** (o **Ajustes → Apariencia**) tiene dos filas, «Papel de lectura claro» y «Papel de lectura oscuro», ambas en «Seguir el tema» por defecto, que toma los colores del tema claro u oscuro actual de la app. También puedes elegir uno a mano: Crudo, Azul agua o Eye Care en modo claro; Gris, Oscuro o Negro en modo oscuro (el Negro ahorra más batería en pantallas OLED). Cuando la app cambia entre claro y oscuro, el lector cambia al papel correspondiente.
- **Priorizar estilos del libro**: activado por defecto, respeta el CSS propio del EPUB (estilos de títulos, diseños especiales). Cuando los estilos del libro chocan con tus ajustes (por ejemplo, un tamaño de fuente fijado en el libro), desactívalo para que manden tus ajustes. ¿Sigue sin convencerte? Mantén pulsado el libro en Libros y elige «Editar CSS del libro» para editar directamente la hoja de estilos de ese libro; si lo estropeas, «Restablecer todo» lo recupera.
- **Difuminar imágenes (protección de spoilers)**: las ilustraciones se muestran difuminadas hasta que las tocas para revelarlas, de modo que las láminas a color no destripen nada al pasar página.
- **Integrar páginas de ilustración en el texto**: activado por defecto; los capítulos sueltos que contienen solo una imagen se integran en el texto contiguo y se muestran de forma continua en lugar de ocupar una página propia.

## Situaciones habituales

- **Cambié la fuente pero no pasó nada**: primero comprueba si «Priorizar estilos del libro» está activado y si el CSS del libro fija una fuente; después comprueba que la fuente esté marcada como «Fuente del texto de la novela» en la biblioteca de fuentes y que esté cerca de la parte superior.
- **Los dígitos del texto vertical aparecen tumbados y se ven raros**: pon «Orientación del texto» en «Vertical».
- **El furigana se solapa con la línea anterior**: aumenta la altura de línea.
- **Los kanji del texto japonés parecen glifos de chino simplificado**: el idioma del contenido del libro se detectó mal; mantén pulsado el libro, elige «Idioma del contenido» y ponlo en japonés.

Para el resto del lector (tocar para buscar, crear tarjetas, progreso), consulta [¿Cómo leo novelas ligeras en EPUB con Fushi?](/faq/epub-reader.es); ¿aún no tienes Fushi? Ve a la [página de descarga](/es/download).
