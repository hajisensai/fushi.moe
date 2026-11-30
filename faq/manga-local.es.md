---
title: "¿Cómo importo manga local (CBZ / ZIP / PDF / carpetas de imágenes) en Fushi, busco palabras y creo tarjetas?"
description: "En la página Importar de la biblioteca de manga, usa “Importar manga” o “Importar carpeta”: se admiten CBZ / ZIP / PDF / .mokuro / carpetas de imágenes, y CBR / RAR / CB7 necesitan 7-Zip. Tras importar, el OCR de manga en el dispositivo lee los bocadillos para que puedas tocar el texto, buscarlo y crear tarjetas con la frase y la imagen de la página (por defecto al repaso de Fushi, o a Anki)."
category: "Manga"
order: 71
date: 2026-11-30
lang: es
---

El manga es uno de los materiales con los que más fácil resulta no abandonar el japonés: las imágenes ayudan a adivinar el significado, los diálogos son cortos y coloquiales, y el vocabulario crece de forma notable con un solo tomo. El inconveniente es que las páginas de manga son imágenes, así que no puedes seleccionar el texto. La respuesta de Fushi es ejecutar primero el **OCR de manga**: reconoce el texto de los bocadillos y coloca una capa de texto invisible sobre la página; después puedes tocar palabras y crear tarjetas igual que en un libro electrónico. Este artículo trata de los archivos de manga que ya tienes: cómo importarlos, reconocerlos y crear tarjetas con ellos. Para el manga que sigues en línea, consulta [¿Cómo leo manga en línea y le aplico OCR al texto para crear tarjetas?](/faq/manga-online.es).

La importación y la lectura locales funcionan en todas las plataformas, iOS incluido (según las normas de la App Store, a la versión de iOS solo le faltan las fuentes de manga en línea).

## ¿Qué formatos de manga admite Fushi?

Un “tomo” de la biblioteca de manga puede ser cualquiera de los siguientes; Fushi decide por el contenido del archivo, no solo por la extensión:

- **Carpeta de imágenes**: una carpeta con las páginas de un tomo, en JPG / JPEG / PNG / WebP / GIF / BMP.
- **CBZ / ZIP**: imágenes de páginas dentro de un archivo comprimido. `.zip` es también la extensión de los diccionarios de Yomitan, así que Fushi abre el archivo para comprobar que realmente contiene imágenes de páginas antes de importarlo como manga.
- **CBR / RAR / CB7**: necesitan 7-Zip para descomprimirse. El instalador de Windows lo incluye; en macOS / Linux hay que tener `7z` o `7za` instalado y en el PATH. Si no se importan en el móvil, conviértelos antes a CBZ o descomprímelos en una carpeta de imágenes desde un ordenador.
- **PDF**: el manga escaneado suele venir en un único PDF; la biblioteca de manga lo renderiza página por página en imágenes. Ten en cuenta que el mismo PDF importado desde la estantería se convierte en un libro PDF en el lector de PDF; para leerlo como manga, impórtalo desde la biblioteca de manga.
- **EPUB (escaneado)**: un EPUB que solo contiene imágenes de páginas también puede importarse como manga; un EPUB normal con texto real va a la estantería, consulta [el lector de libros electrónicos](/faq/epub-reader.es).
- **.mokuro**: el archivo de resultados de OCR que produce la herramienta mokuro. Impórtalo junto con sus imágenes de páginas y el texto ya estará ahí, sin necesidad de reconocimiento; consulta [¿Qué es mokuro?](/faq/mokuro.es).

Si importas por error un archivo de manga en la estantería, Fushi muestra “Esto parece ser manga”; pulsa **Importar como manga** para pasar al flujo de manga. En Android también puedes usar “Abrir con” Fushi o “Compartir” un CBZ / CBR / CB7 con Fushi desde un gestor de archivos u otra app para importarlo directamente.

## Cómo importar: un tomo, un lote o una carpeta que Fushi sigue explorando

Ve a **Manga** en la barra inferior → la pestaña **Importar** de arriba. Hay tres botones:

1. **Importar manga**: abre el diálogo de importación, donde puedes “Elegir archivo de manga” o “Elegir carpeta de manga”, o simplemente arrastrar archivos al diálogo (escritorio). Para un único tomo puedes escribir un título; si lo dejas vacío se usa el nombre del archivo.
2. **Importar carpeta**: tras elegir una carpeta, se te pregunta qué hacer con ella: **Añadir como fuente de biblioteca** (seguir explorando esta carpeta en busca de manga nuevo, ideal para una carpeta a la que sigues añadiendo tomos) o **Importar solo una vez**.
3. **Red**: añade como fuente una biblioteca remota SFTP / FTP / WebDAV, para manga guardado en un NAS.

Regla de importación por lotes: si la carpeta que eliges no tiene imágenes de páginas, pero contiene directamente un conjunto de archivos de tomos completos (CBZ / ZIP / EPUB / .mokuro, etc.), Fushi te indica que ha encontrado N archivos de tomos y los importará cada uno como un libro propio, titulado con su nombre de archivo, e informa de cuántos se importaron, se omitieron y fallaron. Una carpeta que contiene a la vez imágenes de páginas y archivos de tomos se trata como una carpeta de imágenes.

## Reconocer al importar: el asistente de importación con OCR

En la parte inferior del diálogo de importación hay un botón **Importar manga con OCR** que abre el asistente de OCR: elige una carpeta de imágenes, escribe opcionalmente un título y después elige:

- **Ejecutar OCR**: reconocer primero todo el tomo y luego añadirlo a la biblioteca, con el progreso mostrado como “Página x / y”;
- **Importar sin OCR**: añadirlo ahora y reconocerlo más tarde en el lector.

El asistente tiene un botón **Ajustes de OCR** que lleva directamente a los ajustes del motor, de modo que un modelo recién descargado se pueda seleccionar al volver. Si la carpeta ya tiene un archivo `.mokuro`, el asistente te dice que uses la importación normal; ejecutar el asistente sobre un libro que ya está en la biblioteca se llama “Reconocer el texto del volumen”, y si todas las páginas ya tienen datos de OCR te avisa de que no hace falta repetirlo (volver a ejecutarlo sobrescribe los datos).

## Reconocer el texto y tocar para buscar

El reconocimiento local necesita un modelo la primera vez: **Ajustes → Manga → OCR de manga** (la misma página que **Ajustes → Modelos → OCR**), elige un “Modelo de OCR local” y pulsa **Descargar modelos**; si la descarga dentro de la app no funciona, usa **Importar modelo local** para traer archivos que hayas descargado tú (o un zip que los contenga). Cómo elegir modelos y motores se explica en [El OCR de manga lee mal el texto: ¿qué puedo hacer?](/faq/manga-ocr-tips.es). El “Motor de OCR predeterminado” de fábrica es el modelo local: totalmente sin conexión, sin subir nada; también puedes cambiar a “OCR del dispositivo” o a Google Lens, que necesita conexión de red y sube imágenes de páginas a Google (pide tu consentimiento antes de reconocer). El reconocimiento de tomos completos se pone en cola en segundo plano; **Tareas de OCR**, en la barra superior de la estantería de manga, muestra el progreso y te deja pausar o reanudar.

Hay dos formas de activar el reconocimiento, en **Ajustes del lector → OCR** del lector, en “Activación de OCR”:

- **Al abrir**: al abrir un tomo empieza a reconocerse en segundo plano todo el tomo desde la página actual, con el progreso en la esquina superior derecha;
- **Manual**: la barra de herramientas muestra un botón **Reconocer este volumen** para cuando lo quieras.

Los resultados se escriben de nuevo en los datos del manga (en el mismo formato que usa mokuro), así que la próxima vez que lo abras no hay que repetir nada. Una vez reconocido:

- **toca el texto de un bocadillo** para abrir el diccionario, igual que en un libro electrónico;
- en escritorio, mantén pulsado **Shift** mientras mueves el ratón para buscar al pasar el cursor; con “Buscar texto OCR al pasar el cursor” activado, no necesitas Shift;
- activa “Mostrar regiones de texto reconocidas” para ver el contorno de cada cuadro de texto, lo que ayuda a distinguir “no reconocido” de “fallé al tocar”.

## Crear tarjetas: ¿qué lleva la tarjeta?

Pulsa el signo más de la ventana de búsqueda para crear una tarjeta. Usa los mismos ajustes de creación de tarjetas que cualquier otro tipo de medio: por defecto las tarjetas van al [repaso de Fushi](/faq/srs.es); si prefieres seguir con Anki, configura **Ajustes → Creación de tarjetas → Destino de las tarjetas** en Anki (si Anki aún no está conectado, lee [¿Cómo conecto Anki?](/faq/anki.es)). Para una guía desde cero, consulta [tu primera tarjeta](/faq/first-card.es):

- **Frase**: la frase completa reconstruida a partir de la geometría del OCR: el bocadillo que tocaste, no solo la palabra suelta;
- **Imagen**: la página donde está realmente el texto que tocaste. Con dos páginas mostradas una al lado de otra, toma la página en la que está el texto, no simplemente la primera de las dos;
- la palabra, la lectura, las definiciones y los demás campos salen del diccionario como de costumbre.

El manga no tiene pista de voz, así que normalmente la tarjeta no lleva audio de la frase (salvo en los tomos convertidos en [manga con voz](/faq/voiced-manga.es), donde las líneas tienen voz); la pronunciación de la propia palabra sí puede añadirse como siempre, consulta [audio de palabras](/faq/word-audio.es).

## Leer con más comodidad: viñeta a viñeta, zoom de bocadillos, escalado, lectura en voz alta

Los tomos reconocidos ofrecen estas ayudas de lectura en el lector (desde la 3.4.0):

- **Leer viñeta a viñeta**: avanza por la página bocadillo a bocadillo con el resto atenuado (la intensidad de la atenuación es ajustable); junto con la **Franja de texto de diálogos**, que presenta como texto las líneas reconocidas de la página, las letras pequeñas o manuscritas resultan fáciles de leer y tocar. Con la **Navegación por viñetas con IA** activada, las viñetas detectadas se enfocan una a una antes de pasar de página.
- **Ampliar los bocadillos en su sitio**: detente sobre un bocadillo (en escritorio, mantén Ctrl o deja el cursor quieto, a tu elección) para ampliar solo ese bocadillo, sin hacer zoom en toda la página.
- **Escalado con IA para páginas de baja resolución**: los escaneos de baja resolución se escalan en tu dispositivo, con un modo ligero y rápido y un modo de alta calidad que necesita una GPU en Windows.
- **Lectura en voz alta**: “Leer en voz alta” en la barra de herramientas pronuncia las líneas reconocidas una a una con síntesis de voz, con controles de línea anterior / siguiente.

## Ajustes del lector y problemas habituales

Los ajustes del lector se dividen en las páginas “Modo / Filtros / OCR”. Los más usados: **Dirección de lectura** (elige “Derecha a izquierda” para el manga japonés), **Modo de lectura** (Doble página / Webtoon / Vertical, etc.), **Desfase de doble página** (si los pares de páginas salen mal, cambia a “Portada sola” o “Emparejar desde la página 1”), **Páginas anchas solas**, **Recortar bordes**, **Dividir páginas anchas**, además de filtros como brillo, contraste, Invertir colores y Escala de grises. Los ajustes pueden ser globales o solo para el título actual.

- **No hay páginas tras importar**: comprueba que las imágenes estén en uno de los formatos indicados arriba; elegir el nivel equivocado (una carpeta superior llena de subcarpetas) también lo causa: elige la carpeta del tomo concreto o usa la importación por lotes.
- **CBR / RAR no se importa**: instala 7-Zip en escritorio (Windows ya lo trae); en el móvil, convierte a CBZ.
- **Sin imágenes de páginas al elegir un .mokuro en iOS**: elegir un único archivo .mokuro en iOS no permite traer consigo las imágenes de páginas que están a su lado. Elige la carpeta completa del tomo (el .mokuro junto con su carpeta de imágenes) o empaqueta el tomo en un .zip / .cbz e impórtalo.
- **Al tocar no pasa nada**: asegúrate primero de que la página se haya reconocido (“Mostrar regiones de texto reconocidas” muestra recuadros). Si no hay recuadros, no se ha reconocido o el motor no está configurado; si dice que no hay ningún motor de OCR disponible, descarga un modelo o cambia de motor en los ajustes de OCR de manga.

Si todavía no tienes Fushi, ve a la [página de descarga](/es/download); para más formas de aprender, consulta [inmersión](/es/immersion).
