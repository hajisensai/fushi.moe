---
title: "¿Cómo leo manga japonés en línea en Fushi y uso el OCR para buscar palabras y crear tarjetas?"
description: "Con una extensión de fuente de manga instalada, busca una serie en Explorar y toca un capítulo para leerlo en línea, o añádela a tu estante y descarga capítulos. Cuando el OCR del dispositivo haya leído los bocadillos, toca el texto para buscar palabras y crear tarjetas de Anki. Disponible en Windows, macOS, Android y Linux (iOS no tiene fuentes de manga en línea); si no quieres complicarte con extensiones, el catálogo Mokuro integrado ya incluye los datos de OCR."
category: "Manga"
order: 70
date: 2026-11-30
lang: es
---

Primero necesitas al menos una extensión de fuente de manga instalada (consulta [¿Qué son las extensiones de Mihon / Aniyomi?](/faq/mihon.es)). Disponible en Windows, macOS, Android y Linux; por las normas de la App Store, la versión de iOS no tiene fuentes de manga en línea.

## Encontrar → leer en línea o añadir al estante

Ve a **Explorar → Fuentes** (la pestaña «Fuentes» de la biblioteca de manga funciona igual), elige «Manga» y abre una fuente: tiene **Populares / Último / Buscar**; la página «Descubrir» también lista series populares, mejor valoradas y en tendencia, y las compara con tus fuentes activadas.

Abre una serie y **toca un capítulo para leerlo en línea**, sin descargar nada antes. Para las series que sigues, usa **Añadir al estante de manga**: pasa a estar en el estante como un manga local, y la lista de capítulos sigue al sitio de la fuente.

## Descargar capítulos

Para leer sin conexión, o para que se reconozcan capítulos enteros, descárgalos: «Descargar» junto a un capítulo, o «Descargar todo». Con «Descargar automáticamente los capítulos nuevos» activado, los capítulos nuevos se obtienen en cuanto el sitio los publica. El progreso está en **Explorar → Descargas**, y la cola de descargas se puede pausar y reanudar.

## Reconocer el texto (OCR)

Las páginas de manga son imágenes, así que hay que reconocer el texto de los bocadillos antes de poder tocarlo. El reconocimiento se ejecuta en el dispositivo; la primera vez, pulsa «Descargar modelos» en los ajustes de **OCR de manga** (si la descarga no funciona, también está «Importar modelos locales»).

- **Capítulos descargados**: pulsa **Reconocer este capítulo** o «Reconocer todo lo descargado»; con «Reconocer tras la descarga» marcado, los capítulos se reconocen en cuanto terminan de descargarse.
- **Reconocer mientras lees**: pon la «Activación de OCR» del lector en **Al abrir** y, al abrir un tomo o capítulo, el reconocimiento empieza en segundo plano desde la página actual, con el progreso en la esquina superior derecha. Los capítulos leídos en línea también se reconocen página a página desde donde estás, solo que los resultados no se conservan; descarga el capítulo si quieres procesar el tomo completo.
- **Otros motores**: en «Motor de OCR predeterminado» también puedes elegir el OCR propio del dispositivo (no hay modelo que descargar, pero es claramente peor con bocadillos verticales y escritura a mano; en iOS / macOS, Apple Vision se encarga del texto vertical) o Google Lens (en línea: las imágenes de las páginas se suben a Google). Con un anfitrión de [Interconexión de Fushi](/faq/interconnect.es) configurado, puedes delegar el trabajo en el servidor de Interconexión de Fushi emparejado, de modo que el teléfono no descarga ningún modelo. En Windows, los modelos locales pueden usar la GPU.

Una vez reconocido, abre el capítulo y **toca el texto de un bocadillo para buscarlo**; el signo más crea una tarjeta que lleva la imagen de esta página. La lectura viñeta a viñeta, la tira de texto de diálogos, el zoom en el propio bocadillo, el escalado con IA y la lectura en voz alta funcionan igual que con el manga local; consulta [el artículo sobre manga local](/faq/manga-local.es). El progreso del OCR de tomos enteros está en **Tareas de OCR**, en la barra superior del estante de manga.

## Sin extensiones: el catálogo Mokuro integrado

Entre las fuentes de manga hay un **catálogo Mokuro integrado**: manga preparado por la comunidad que ya incluye datos de OCR (`.mokuro`). Elige un tomo, descárgalo y léelo y tócalo de inmediato, sin paso de reconocimiento.

## Situaciones habituales

- **El sitio exige iniciar sesión**: el menú de la fuente tiene «Iniciar sesión»; inicia sesión en el sitio y luego toca «Hecho» para conservar la sesión. En escritorio también puedes usar «Importar desde el navegador», que trae la sesión de tu navegador del sistema mediante la extensión de navegador de Fushi.
- **Capítulo bloqueado**: los capítulos que el sitio vende o alquila aún no se pueden desbloquear iniciando sesión dentro de la app.
- **El reconocimiento sale desordenado / se pierden bocadillos**: la escritura a mano vertical y las tipografías decorativas tienen una precisión limitada; prueba con una fuente con mejores escaneos o comprueba si el catálogo Mokuro tiene el mismo título.
- **Verificación del sitio / no se encuentra nada**: consulta [las situaciones habituales del artículo de extensiones](/faq/mihon.es).
