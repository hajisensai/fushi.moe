---
title: "¿Qué es mokuro y cómo lee Fushi el manga en formato .mokuro?"
description: "mokuro es una herramienta OCR de código abierto para manga japonés que genera archivos .mokuro con los cuadros de texto y su contenido. Fushi importa .mokuro junto con las imágenes de las páginas para consultar palabras con un toque y crear tarjetas de Anki, y guarda en el mismo formato los resultados de su propio OCR de manga; en escritorio puede llamar al mokuro que tengas instalado y, fuera de iOS, un catálogo Mokuro integrado ofrece volúmenes que ya incluyen OCR."
category: "Manga"
order: 72
date: 2026-10-12
lang: es
---

Si alguna vez has buscado en una comunidad de aprendizaje de japonés «cómo consulto palabras en el manga», seguramente has oído hablar de mokuro. Este artículo explica qué es, qué contiene un archivo `.mokuro` y las tres cosas relacionadas con mokuro que hay en Fushi: importar archivos `.mokuro` existentes, llamar a tu propia herramienta de línea de comandos de mokuro y explorar el catálogo Mokuro integrado.

## ¿Qué es mokuro?

[mokuro](https://github.com/kha-white/mokuro) es una herramienta de línea de comandos de código abierto: le das una carpeta con imágenes de páginas de manga y, en tu ordenador, detecta los bocadillos página por página, reconoce el japonés que contienen y escribe los resultados. Si los abres en su lector complementario en un navegador, puedes seleccionar texto en las páginas del manga y consultarlo con un diccionario de navegador como Yomitan.

Lo que hace es eliminar la barrera de «el manga son solo imágenes, no se puede seleccionar el texto». El coste es instalar un entorno de Python y modelos en un ordenador, ejecutar el reconocimiento sobre cada volumen completo, y que el reconocimiento, la consulta y la creación de tarjetas queden repartidos entre herramientas distintas.

Las versiones recientes de mokuro (desde la v0.2) escriben los resultados de un volumen en un único archivo `.mokuro`, que es básicamente JSON: el tamaño de cada página, la posición de cada cuadro de texto, si es vertical y el texto de cada línea del cuadro. Las imágenes de las páginas no van dentro: suelen estar en una carpeta con el mismo nombre que el archivo `.mokuro`, y solo ambos juntos forman un volumen completo.

## ¿Cómo lee Fushi los .mokuro?

El lector de manga de Fushi usa internamente el formato de datos de mokuro: tanto si el texto lo reconoció mokuro como si lo hizo el OCR de manga propio de Fushi, los resultados acaban en la misma estructura, y el lector la usa para superponer una capa de texto invisible sobre la página: **toca el texto para consultarlo**, toca el signo más para crear una tarjeta (la tarjeta lleva la frase completa de ese bocadillo y la imagen de la página; consulta [Importar manga local](/faq/manga-local.es)).

Para importar un volumen de mokuro existente: barra inferior **Manga** → **Importar** → **Importar manga**, y luego cualquiera de estas opciones:

- **Elegir el archivo `.mokuro`**: Fushi busca las imágenes de las páginas junto a él usando las rutas registradas en el `.mokuro`.
- **Elegir la carpeta que contiene el `.mokuro` y su carpeta de imágenes de páginas**: cuando la carpeta contiene exactamente un `.mokuro`, se importa como ese volumen con su OCR; no se confundirá con una carpeta de imágenes normal ni perderá el texto.
- **Elegir una carpeta con varios volúmenes**: cuando contiene directamente varios archivos `.mokuro`, se importa por lotes como un libro por volumen, cada uno con su propio OCR.
- **CBZ / ZIP más un `.mokuro` del mismo nombre**: un `book.cbz` con un `book.mokuro` al lado también se reconoce.

**Una nota para iOS**: al elegir un único archivo `.mokuro` en iOS no se pueden traer las imágenes de las páginas que están a su lado (el sistema solo concede acceso a ese archivo). Elige la carpeta completa del volumen (el .mokuro y su carpeta de imágenes) o empaqueta el volumen en un .zip / .cbz e impórtalo.

Cuando las imágenes de las páginas no coinciden, Fushi no importa en silencio un volumen sin texto o con páginas que faltan; indica exactamente qué página no tiene imagen para que puedas revisar la estructura de carpetas. Si después de importar ejecutas el reconocimiento en un volumen así, el asistente de OCR te recuerda que todas las páginas ya tienen datos de OCR y que no hace falta volver a ejecutarlo (volver a ejecutarlo sobrescribe los datos existentes).

## No necesitas mokuro para obtener el texto: el OCR de manga integrado de Fushi

Mucha gente da por hecho que el manga hay que procesarlo con mokuro antes de que Fushi pueda leerlo. No es así. Fushi tiene su propio **OCR de manga**: descarga un modelo local en **Configuración → OCR de manga** y cualquier CBZ / ZIP / PDF / carpeta de imágenes que importes podrá reconocerse directamente en el lector, con los resultados guardados en formato mokuro para que no haya que repetir nada la próxima vez. El reconocimiento se ejecuta en el dispositivo, el modelo local predeterminado funciona en las cinco plataformas y, si un teléfono es demasiado lento, puedes pasar el reconocimiento a un servidor de Fushi Interconnect emparejado (consulta [Fushi Interconnect](/faq/interconnect.es)). Las diferencias entre motores y cómo ajustarlos están en [El OCR de manga reconoce mal el texto: ¿qué puedo hacer?](/faq/manga-ocr-tips.es).

Así que, dentro de Fushi, mokuro es más bien un «motor externo opcional» y una «fuente de datos ya preparados»: una biblioteca de manga que procesaste con mokuro en el pasado puede traerse tal cual y seguir funcionando.

Cómo elegir entre ambos:

- **Solo lees en móvil o tableta**: el reconocimiento integrado de Fushi es suficiente; no hace falta ordenador ni terminar de procesar un volumen entero antes: «Al abrir» empieza a reconocer desde la página que estás viendo, así que el texto aparece mientras lees.
- **Ya tienes una biblioteca entera procesada con mokuro**: importa los archivos `.mokuro` directamente; no hace falta volver a reconocer cientos de volúmenes.
- **Prefieres un reconocedor concreto**: en escritorio puedes alternar entre los modelos integrados y mokuro externo para compararlos; al volver a reconocer un volumen, sus resultados se sustituyen por los del nuevo motor.
- **No quieres reconocer una y otra vez**: con el motor que uses, los resultados se guardan en los datos propios de ese manga (en formato mokuro), así que a partir de entonces se abre con texto y solo se vuelve a ejecutar cuando eliges «Volver a ejecutar el OCR de este volumen…».

## Llamar a tu mokuro instalado desde Fushi (solo escritorio)

Si ya tienes mokuro instalado en tu ordenador y te gustan sus resultados, Fushi puede llamarlo directamente:

1. En **Configuración → OCR de manga**, dentro del grupo «Herramientas externas», rellena **Ruta del CLI de mokuro externo**; déjala vacía para la detección automática (primero la variable de entorno `FUSHI_MOKURO`, luego `mokuro` en tu PATH).
2. Pulsa **Detectar**: si muestra «Detectado: `<version>`», se ha encontrado.
3. Establece **Motor de OCR predeterminado** en **mokuro externo** («Llama a una línea de comandos de mokuro que instaló usted. Solo escritorio.»).

A partir de entonces, cuando uses el asistente de importación con OCR o «Reconocer este volumen» del lector, Fushi ejecuta mokuro sobre la carpeta de imágenes e importa el `.mokuro` resultante. Los fallos habituales tienen cada uno un mensaje claro (no se encuentra el ejecutable de mokuro, mokuro no produjo salida durante mucho tiempo y se detuvo, mokuro terminó con un código distinto de cero, mokuro terminó pero no se encontró ninguna salida .mokuro), así que comprueba la ruta y si mokuro funciona por sí mismo desde la línea de comandos.

## El catálogo Mokuro integrado: descarga volúmenes que ya tienen OCR

Entre las fuentes de manga hay un **Catálogo Mokuro integrado** (por defecto, el catálogo de mokuro.moe), con manga preparado por la comunidad que ya incluye datos de OCR `.mokuro`:

1. **Explorar → Fuentes** (la pestaña «Fuentes» de la biblioteca de manga funciona igual), elige «Manga» y abre el **Catálogo Mokuro integrado**.
2. Busca un título con «Buscar series», marca los volúmenes que quieras y pulsa **Descargar seleccionados**.
3. Cada volumen pasa por tres etapas (descarga de los datos de OCR, descarga del archivo del volumen y descompresión); los archivos grandes se reanudan tras una interrupción y los fallos temporales del servidor se reintentan automáticamente. El progreso está en «Descargas del catálogo de manga» en la cola de descargas, y los volúmenes terminados aparecen como «Importado».

Una vez descargado, puedes leer y tocar de inmediato, sin paso de reconocimiento. Esta entrada está en la misma lista que las fuentes de manga proporcionadas por extensiones; si desactivas el interruptor de su izquierda, desaparece de Explorar. La dirección del sitio del catálogo se puede cambiar en **Configuración → Manga**, en el grupo «Catálogo en línea» («URL del catálogo en línea»; vacío significa el sitio predeterminado).

**Límites de plataforma**: el catálogo Mokuro integrado cuenta como fuente de manga en línea, por lo que **la versión para iOS no lo incluye por las normas de la App Store** (igual que las fuentes de extensiones Mihon); está disponible en Android, Windows, macOS y Linux. Los usuarios de iOS pueden preparar en un ordenador archivos `.mokuro` y las imágenes de las páginas, empaquetarlos como CBZ / ZIP e importarlos en un iPhone / iPad; consulta [¿Qué falta en la versión de iOS?](/faq/ios-limits.es).

Para más fuentes de manga en línea, consulta [¿Qué son las extensiones de Mihon / Aniyomi?](/faq/mihon.es) y [leer manga en línea](/faq/manga-online.es).
