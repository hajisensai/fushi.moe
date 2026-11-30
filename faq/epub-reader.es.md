---
title: "¿Cómo leo novelas ligeras en EPUB en Fushi, consulto palabras con un toque y creo tarjetas?"
description: "Importa una novela ligera en EPUB a Libros y se abrirá en un lector de texto vertical: toca cualquier palabra para ver una ventana de diccionario y toca el más para convertirla en una tarjeta con la frase y la portada del libro (y el audio de la narración en los audiolibros). Va por defecto al repaso de Fushi, o a Anki si lo prefieres. Modos paginado, desplazamiento y novela visual; el progreso y la velocidad de lectura se registran automáticamente."
category: "Libros"
order: 61
date: 2026-11-30
lang: es
---

Lo molesto de leer novelas ligeras japonesas no es la cantidad de palabras desconocidas, sino que **cada consulta te saca del libro**: cambiar a una app de diccionario, escribir el kana, volver y encontrar de nuevo el punto donde estabas. El lector de Fushi lo reduce a un solo toque: la ventana del diccionario flota sobre el texto, la cierras y sigues leyendo, y una palabra que merece la pena guardar va al repaso de Fushi (o a Anki) con un toque más. Aquí tienes todo el camino: añadir a Libros → abrir → consultar → crear tarjeta → seguir el progreso. Los ejemplos están en japonés, pero los libros en otros idiomas funcionan igual.

## Paso 1: poner el libro en Libros

En la barra inferior ve a **Libros → Importar**, toca **Importar libro**, elige tu `.epub` en **Elegir EPUB**, rellena el título e importa. Con **Importar carpeta** puedes escanear de una vez una carpeta entera de libros; en el escritorio también puedes arrastrar archivos directamente a la ventana. Además de EPUB puedes importar PDF, texto sin formato como TXT y archivos comprimidos completos, y si solo tienes un poco de texto puedes usar «Pegar texto» y leerlo directamente; detalles en [¿Qué formatos de libro puede importar Fushi?](/faq/book-import.es).

Fushi solo puede abrir archivos **sin DRM**. Si un libro que compraste en una tienda de libros electrónicos tiene DRM (cifrado), el lector no puede abrirlo, y Fushi no puede saltarse eso; al comprar, elige tiendas que vendan EPUB sin DRM.

¿Aún no tienes libros y quieres novelas web gratuitas para practicar? Consulta [¿Cómo leo novelas web en línea con los plugins de LNReader?](/faq/novel-online.es).

## Paso 2: abrir el libro y conocer el lector

Toca un libro en Libros para abrir el lector. Por defecto está el modo **paginado** con «Seguir el diseño del libro» activado: los EPUB de novelas ligeras japonesas suelen declarar texto vertical con paso de página de derecha a izquierda, así que se abren igual que un bunkobon en papel; los libros que no declaran nada usan la dirección de escritura de los ajustes del lector. En pantallas anchas y plegables desplegados, **Doble página** te permite elegir Una, Dos páginas o Automático.

Hay barras de control arriba y abajo de la pantalla. La «Barra de control flotante» está activada por defecto: si la dejas unos segundos, se oculta sola; toca un punto vacío del texto para recuperarla. Los botones que más usarás:

- **Navegación**: tres páginas: **Índice** (saltar a un capítulo), **Favoritos** (frases guardadas), **Buscar** (buscar en todo el libro o saltar directamente a una posición de carácter);
- **Explorar ilustraciones**: todas las ilustraciones del libro en una cuadrícula; toca una para saltar allí;
- **Estadísticas de lectura**: cuánto has leído en esta sesión, en este capítulo y en este libro, y el **Tiempo para terminar** a tu velocidad actual;
- **Audiolibro**: abre el panel de reproducción cuando el libro tiene audio de narración; consulta [¿Cómo uso los audiolibros?](/faq/audiobook.es);
- **Ajustes del lector**: el tamaño de letra, el interlineado, el texto vertical / horizontal, el tema y el paso de página están aquí y se aplican al instante; consulta [Ajustes de tipografía del lector](/faq/reader-typography.es).

Hay más de una forma de pasar página: deslizar a izquierda o derecha (en el ordenador también sirve arrastrar horizontalmente con el ratón), la rueda del ratón, las flechas o RePág / AvPág; tocar un punto vacío del texto muestra / oculta las barras de control. En Android también puedes activar «Pasar página con botones de volumen» en **Ajustes del lector → Paso de página y gestos**. Si el texto vertical paginado no te va, cambia al modo de desplazamiento o de novela visual; las diferencias se explican en [Paginado, desplazamiento o novela visual: ¿qué modo de lectura debo usar?](/faq/reader-modes.es).

## Paso 3: tocar una palabra para consultarla

Este es el corazón del lector. Necesitas al menos un diccionario instalado (para japonés, basta con instalar el paquete recomendado; consulta [¿Qué es el paquete recomendado?](/faq/pack.es)).

- **Móvil / tableta**: toca una palabra. Fushi toma un fragmento de texto que empieza en el carácter que tocaste y deja que el diccionario encuentre la coincidencia más larga, así que nunca tienes que seleccionar nada a mano: toca el primer carácter de 「食べられなかった」 y el diccionario lo resuelve a 「食べる」 y explica la conjugación.
- **Ordenador**: hacer clic funciona igual; también puedes mantener **Mayús** y mover el ratón sobre el texto para obtener la ventana directamente. Si mantener Mayús es un fastidio, activa «Buscar al pasar el cursor» en **Ajustes del lector → Búsqueda** y bastará con dejar el ratón sobre un carácter para consultarlo (solo escritorio).
- **Teclado / mando**: el atajo «Activar cursor de búsqueda» coloca un cursor en el texto; muévelo carácter a carácter con las flechas y pulsa confirmar para consultar; puedes terminar un libro entero sin tocar el ratón.

¿Palabras desconocidas dentro de una definición? **Sigue tocando dentro de la ventana** y consúltalas capa por capa; cuando termines, toca fuera de la ventana o deslízala para quitarla. Si la ventana flotante tapa el texto al leer novelas, activa «Acoplar en novelas» en los ajustes de búsqueda: la ventana se convierte en un panel a todo el ancho fijado en la parte inferior de la pantalla. Este interruptor solo afecta a las novelas; el manga y los juegos tienen los suyos. Con «Leer palabra automáticamente al buscar» activado, cada consulta también reproduce la pronunciación de la palabra.

Si el libro tiene furigana (lecturas ruby) y has puesto el furigana en «Alternar», tocar una lectura oculta solo revela la lectura de esa palabra sin lanzar una consulta; útil para adivinar primero la lectura y luego comprobarla.

## Paso 4: tocar el más para guardar una palabra que vale la pena

Junto a cada entrada de la ventana hay un más. Tócalo y la palabra se convierte en tarjeta. Por defecto, la tarjeta va al repaso integrado de Fushi, sin nada más que instalar; consulta [¿Qué es el repaso de Fushi? ¿Puedo repasar sin Anki?](/faq/srs.es).

Si prefieres seguir usando Anki: ajusta **Ajustes → Creación de tarjetas → Destino de las tarjetas** a **Anki**; si aún no has conectado Anki, lee primero [¿Cómo conecto Anki?](/faq/anki.es).

Una tarjeta creada desde un libro incluye:

- **La frase**: la frase en la que consultaste la palabra, con la palabra en negrita;
- **Una imagen**: la portada del libro, para que en los repasos reconozcas de un vistazo de qué libro viene;
- **Audio de la frase**: cuando el libro tiene un audiolibro y esta frase está vinculada al audio, la tarjeta incluye la narración de esa frase;
- **Audio de la palabra**: se añade automáticamente cuando hay una biblioteca de audio de pronunciación instalada.

Las tarjetas del repaso de Fushi usan el tipo de nota integrado «Fushi Card»; las que se envían a Anki usan por defecto la plantilla Lapis integrada. Para saber qué palabras merece la pena guardar y cuántas al día, mira los consejos de [Ya lo instalé: ¿cómo creo tarjetas mientras veo anime?](/faq/first-card.es).

## Paso 5: progreso, estadísticas y cambio de dispositivo

- **La posición de lectura se guarda automáticamente**, hasta el carácter; cierra la app, ábrela de nuevo y estarás en la misma frase.
- **Estadísticas de lectura**: el tiempo y la velocidad de lectura (caracteres/h) se registran por libro y por día; las «Estadísticas de lectura» del lector muestran este libro y la página de estadísticas, las tendencias a largo plazo.
- **Varios dispositivos**: con la [Interconexión de Fushi](/faq/interconnect.es) o la sincronización configurada, retoma en el ordenador donde lo dejaste en el móvil.

## Situaciones habituales

- **Tocar una palabra no hace nada / la ventana está vacía**: lo más probable es que aún no haya ningún diccionario instalado o que el idioma del diccionario no coincida con el del libro.
- **«No se pudo abrir el libro» al instante**: el archivo puede tener DRM o el EPUB puede estar dañado; si otros lectores tampoco pueden abrirlo, es el archivo.
- **Todo el libro son imágenes y no se puede tocar nada**: es un libro escaneado (cada página es una imagen) sin texto dentro. Mantén pulsado el libro en Libros y elige «Convertir a manga»; cuando el OCR de manga lo haya reconocido, el texto se podrá tocar; consulta [¿Cómo leo manga en línea y uso OCR en el texto para crear tarjetas?](/faq/manga-online.es).
- **No te gusta la fuente, el tamaño o el diseño vertical / horizontal**: todo está en **Ajustes del lector**; consulta [Ajustes de tipografía del lector](/faq/reader-typography.es).

Fushi es gratuito y de código abierto; el lector funciona en Windows, macOS (Apple Silicon), Android, iOS y Linux. Elige tu plataforma en la [página de descarga](/es/download).
