---
title: "Paginado, desplazamiento o novela visual (VN): ¿en qué se diferencian los modos de lectura de Fushi y cuál debería usar?"
description: "El modo paginado pasa las páginas una a una como un libro de papel y es ideal para las light novels verticales; el desplazamiento es una tira continua y larga, buena para novelas web y para leer con una sola mano en el móvil; el modo novela visual muestra un párrafo o unas pocas frases por pantalla con efecto de máquina de escribir, perfecto para la lectura intensiva y los audiolibros. Los tres admiten buscar palabras tocándolas y crear tarjetas, y puedes cambiar en cualquier momento sin perder tu posición."
category: "Libros"
order: 62
date: 2026-11-30
lang: es
---

El lector de novelas de Fushi tiene tres formas de presentar un libro: **Paginado**, **Desplazamiento** y **Novela visual**. Leen el mismo EPUB con el mismo progreso, y la búsqueda de palabras y la creación de tarjetas funcionan igual; la única diferencia es cómo se dispone el texto en la pantalla y cómo avanzas. Este artículo explica el aspecto de cada modo, sus ajustes propios y cuándo conviene usarlo.

## Dónde cambiarlo

Hay dos puntos de acceso que modifican el mismo ajuste:

- Mientras lees, abre **Configuración del lector → Diseño → Uso frecuente → Modo de lectura**; las tres opciones son «Paginado», «Desplazamiento» y «Novela visual»;
- Fuera de un libro, **Configuración → Lectura → Modo y orientación → Modo de lectura**.

Es un ajuste global del lector compartido por todos los libros. Tras cambiarlo, el capítulo actual se vuelve a maquetar en el nuevo modo y tu posición de lectura se mantiene en el mismo carácter: no vuelves al principio del capítulo. La dirección de escritura (vertical / horizontal) es una opción aparte, y cualquiera de los tres modos se puede combinar con cualquiera de las dos direcciones. «Seguir el diseño del libro» está activado por defecto: cuando un libro declara su dirección de escritura y de páginas (metadatos del EPUB), eso prevalece, y tus ajustes solo se aplican a lo que el libro deja sin declarar.

## Paginado: pasar página a página como en un libro de papel

El paginado es el modo predeterminado. El texto se divide en páginas que caben en la pantalla; cada vez que pasas de página se sustituye toda la pantalla, los límites de página son fijos y siempre sabes dónde acaba una página.

- **Cómo pasar página**: deslizar a izquierda / derecha (en el escritorio también funciona arrastrar horizontalmente con el ratón), la rueda del ratón, las teclas de flecha o RePág / AvPág; en Android puedes activar «Pasar página con botones de volumen». Si la dirección te parece al revés, en **Configuración del lector → Paso de página y gestos → Dirección de paso de página** tienes «Invertir dirección de deslizamiento para pasar páginas» e «Invertir la dirección de pasar página con las flechas izquierda/derecha». Si la rueda pasa las páginas demasiado rápido, aumenta «Intervalo de pasar página con la rueda»; si el móvil pasa página sin querer, ajusta «Sensibilidad de pasar página al deslizar».
- **Doble página** (**Configuración del lector → Diseño → Uso frecuente**): solo en modo paginado, con tres opciones: «Una», «Dos páginas» y «Automático». «Automático» coloca dos páginas una al lado de la otra como un libro abierto en un plegable desplegado o en una ventana apaisada y ancha; el texto vertical a dos páginas requiere un WebView reciente. La opción no aparece en los modos de desplazamiento y novela visual.
- **Modo de extensión**: para las páginas de ilustraciones. Cuando está activado (o en «Automático»), dos ilustraciones a página completa contiguas que van juntas se muestran una al lado de la otra como una doble página; la «Dirección de extensión» puede ser de derecha a izquierda (libros japoneses) o de izquierda a derecha.

Ideal para: light novels y bunkobon japoneses en vertical. El paginado es lo más cercano al ritmo de un libro impreso y da la sensación más clara de «en qué página estoy».

## Desplazamiento: una tira larga y continua

El modo de desplazamiento dispone un capítulo como una tira continua sin páginas; empujas con el dedo y fluye.

- **El texto horizontal se desplaza arriba y abajo; el vertical, hacia los lados**: en vertical es una tira horizontal que empujas de derecha a izquierda.
- Al final de cada capítulo hay un poco de espacio en blanco, de modo que las últimas líneas se pueden desplazar hasta una zona cómoda en lugar de quedar pegadas al borde de la pantalla; sigue desplazándote para entrar en el capítulo siguiente. Para evitar cualquier pausa entre capítulos, activa «Capítulos continuos», que mantiene cargados el capítulo anterior y el siguiente para que el desplazamiento cruce los límites sin recargar.
- Si sigues desplazándote tras una búsqueda, la ventana se cierra sola («Cerrar la ventana al desplazar» en **Configuración del lector → Búsqueda → Cerrar la ventana emergente**, funciona con texto horizontal y vertical), así que no tienes que descartarla cada vez.

Ideal para: novelas web horizontales (sobre todo los libros de capítulos largos y sin florituras que descargas con los [complementos de LNReader](/faq/novel-online.es)), lectura con una mano en el móvil y quienes disfrutan avanzando poco a poco con el panel táctil o la rueda del ratón.

## Novela visual: un bloque por pantalla, revelado carácter a carácter

El modo de novela visual (VN) imita el cuadro de texto de un galgame: en pantalla solo hay un pequeño fragmento de texto cada vez, y cuando lo has leído pasas a la pantalla siguiente. Tu atención se queda en las pocas frases que tienes delante, lo que lo hace estupendo para la lectura intensiva, el shadowing o para seguir un audiolibro.

Tiene una serie de ajustes que solo aparecen en este modo, en **Configuración del lector → Diseño → Ajustes de novela visual**:

- **Contenido de pantalla**: «Un bloque» (predeterminado, un párrafo por pantalla) o «Oraciones».
- **Frases por pantalla**: aparece al elegir «Oraciones»; de 1 a 12, por defecto 1 frase por pantalla.
- **Mantener el diálogo junto**: al dividir por frases, una línea de diálogo completa entre 「」 o 『』 cuenta como una sola frase: aunque tenga varios puntos, no se corta por la mitad.
- **Velocidad de aparición del texto**: el texto de cada pantalla nueva aparece carácter a carácter como en un juego; por defecto son 45 caracteres por segundo, y 0 significa «Instantánea».
- **Tocar en blanco avanza**: desactivado por defecto. Al activarlo, tocar un punto vacío avanza a la pantalla siguiente; si las barras de control están ocultas en ese momento, el primer toque las devuelve y solo avanza un toque mientras están visibles, así que nunca te quedas sin acceso al menú. Con esta opción desactivada, avanza deslizando, con el teclado o con un mando.
- **Mantener la frase hablada en una sola pantalla** (en la página «Audiolibro»): con un audiolibro, evita que una frase narrada se parta entre dos pantallas, de modo que siempre ves entera la frase que estás oyendo.

Tocar para buscar palabras y el botón de más para crear tarjetas funcionan en el modo VN igual que en los demás, y el furigana del libro se muestra como siempre.

Ideal para: masticar el texto frase a frase, practicar shadowing con un audiolibro y jugadores acostumbrados al ritmo de los galgames. No es lo mejor cuando quieres hojear rápido o ir y volver por el texto anterior; para retroceder, saltar mediante **Navegación → Índice / Buscar** es más rápido.

## Entonces, ¿cuál?

| Tu situación | Recomendado |
|---|---|
| Light novels japonesas en vertical, con sensación de libro de papel | Paginado |
| Tableta apaisada o escritorio a pantalla completa, pantalla muy ancha | Paginado + Doble página en «Dos páginas» o «Automático» |
| Novelas web horizontales con capítulos muy largos | Desplazamiento |
| Lectura con una mano en el móvil en ratos libres | Desplazamiento |
| Lectura intensiva, búsquedas frase a frase, minado de frases | Novela visual (Oraciones, 1–2 por pantalla) |
| Leer mientras sigues un audiolibro | Novela visual (con «Mantener la frase hablada en una sola pantalla») o Paginado |

Si acabas de empezar con libros japoneses nativos, el modo VN es el menos intimidante: una o dos frases por pantalla, buscas esas pocas palabras y sigues, así que la sensación de avance llega enseguida. Cuando leer te resulte más fluido, vuelve al paginado o al desplazamiento para ganar velocidad. Cambiar de un lado a otro no pierde nada, así que elige lo que te convenga ese día.

## Modo de letras para audiolibros

Los libros con audiolibro tienen además un **modo de letras** (un modo propio desde la 3.4.0): como la letra en un reproductor de música, el texto se dispone frase a frase y se desplaza con la narración, resaltando la línea actual, con las ilustraciones intercaladas como tarjetas; la posición de lectura y las estadísticas se cuentan por frase. No es uno de los tres modos anteriores; se activa desde los controles de reproducción del audiolibro (o asignando el atajo «Cambiar modo de letras»), y tiene su propio «Tamaño de fuente de letras» en la página **Modo de letra** de la configuración del lector. Consulta [¿Cómo uso los audiolibros?](/faq/audiobook.es).

## Ajustes y artículos relacionados

- Tamaño de fuente, interlineado, fuentes, texto vertical / horizontal, furigana y más: [Ajustes de tipografía del lector](/faq/reader-typography.es).
- Conceptos básicos del lector, buscar tocando y crear tarjetas: [¿Cómo leo light novels en EPUB con Fushi?](/faq/epub-reader.es).
- Escuchar mientras lees con audiolibros: [¿Cómo uso los audiolibros?](/faq/audiobook.es).
