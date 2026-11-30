---
title: "¿Qué formatos de libro puede importar Fushi? ¿Cómo meto EPUB, PDF y TXT en mi estantería?"
description: "Se pueden importar EPUB, PDF y texto plano como TXT, HTML y Markdown (se convierte a EPUB automáticamente). También puedes leer texto pegado directamente, importar archivos 7z / zip / rar completos (incluidos los cifrados y de varias partes), crear un audiolibro solo con subtítulos + audio, escanear carpetas enteras y migrar desde una copia de seguridad de Hoshi Reader. No se admiten MOBI / AZW3 ni libros electrónicos con DRM."
category: "Libros"
order: 65
date: 2026-11-30
lang: es
---

El primer paso para leer novelas ligeras en Fushi y consultar palabras con un toque es meter los libros en tu estantería. Este artículo explica **qué puedes importar, qué no, qué puntos de entrada hay** y hasta dónde llega cada formato una vez importado.

## Formatos admitidos

| Formato | En qué se convierte | Toque para consultar | Notas |
|---|---|---|---|
| **EPUB** | El EPUB tal cual | Sí | Formato preferido: conserva el diseño original, el furigana, el índice y las ilustraciones |
| **PDF** | Un libro PDF, mostrado página a página | Sí, en PDF con capa de texto | Progreso por número de página, admite marcadores; los PDF escaneados no tienen texto (véase más abajo) |
| **TXT, HTML / HTM / XHTML, Markdown (.md)**, además de RST, Org, CSV, TSV, LOG, JSON, XML | Se convierte a EPUB automáticamente | Sí | Solo texto, sin el diseño original |
| **Subtítulos (SRT / VTT / ASS / SSA / LRC) + audio** | Un audiolibro reconstruido a partir del texto de los subtítulos | Sí | Una alternativa cuando no tienes el libro; consulta [¿Cómo uso los audiolibros?](/faq/audiobook.es) |

**No se admiten**: formatos de Kindle como MOBI, AZW3 y KFX, FB2, documentos de Word (DOCX) y cualquier archivo con **DRM** (protección contra copia). Los formatos de Kindle hay que convertirlos antes a EPUB con otra herramienta; Fushi no puede abrir libros con DRM ni ofrece forma de quitarlo; al comprar, prefiere tiendas que vendan EPUB sin DRM.

Cuando un mismo libro está disponible en varios formatos, **elige EPUB**: es el único que conserva el diseño vertical original, el furigana y el índice, y aun así te deja cambiar libremente el tamaño y el tipo de letra. El PDF es adecuado para libros en los que el diseño de página es el contenido (libros de texto, libros llenos de gráficos); el TXT es adecuado para archivos de novelas web en texto plano: lo más sencillo de leer, pero las consultas y la creación de tarjetas funcionan igual.

El manga no pasa por aquí: si eliges un archivo de manga como un archivo de imágenes CBZ / ZIP o un archivo `.mokuro` en «Importar libro», Fushi dice «Esto parece ser manga» y, cuando lo confirmas, lo pasa al importador de manga.

## Punto de entrada 1: Importar libro (de uno en uno)

En la barra inferior ve a **Libros → Importar** y toca **Importar libro** (con la estantería vacía, «Ir a importar» también te lleva aquí; el paso «Importar libros y audiolibros» de la introducción es el mismo diálogo):

1. **Elegir EPUB**: elige un archivo EPUB, PDF o de texto; el título se rellena con el nombre del archivo.
2. **Título del libro** y **Autor (opcional)** se pueden editar.
3. Para usar otra portada, **Elegir imagen de portada**.
4. Si solo quieres leer, ya puedes importar. Para un audiolibro, elige también **Elegir archivos de subtítulos** y **Elegir archivos de audio**, y Fushi alinea los subtítulos con el texto.

Si ya hay en tu estantería un libro con el mismo nombre, aparece el aviso «Libro duplicado»: «Sí, añadir sufijo» importa otra copia con un sufijo numerado y «No, cancelar» omite este libro. (Desde 3.4.2, si los archivos del libro que ya está en tu estantería han desaparecido, volver a importar el archivo original lo rellena en el sitio y conserva el progreso de lectura, las estadísticas y las colecciones.)

**Archivos comprimidos completos**: desde 3.4.0 puedes elegir un archivo 7z / zip / rar en «Elegir EPUB»; Fushi lo descomprime, importa por lotes todos los EPUB / PDF / TXT que contenga y termina con un resumen (cuántos se importaron, cuántos ya estaban en la estantería y cuántos fallaron). Los archivos cifrados piden la contraseña (puedes marcar «Recordar contraseña») y, en los de varias partes, eliges la primera (`.001`) con las demás partes en la misma carpeta. Un archivo que resulta contener solo imágenes de páginas se pasa a la importación de manga. zip y 7z se descomprimen en las cinco plataformas; rar necesita 7-Zip (incluido en el instalador de Windows; en macOS / Linux `7z` o `7za` deben estar en el PATH).

En el escritorio (Windows, macOS, Linux) también puedes **arrastrar archivos directamente a la ventana de la estantería**, lo que abre el mismo diálogo de importación con el archivo ya rellenado. Los móviles también tienen atajos:

- **Android**: en un gestor de archivos, navegador, app de chat o cualquier otra app, usa «Abrir con» Fushi o «Compartir» con Fushi sobre un EPUB / PDF / TXT (o un manga CBZ / CBR / CB7), y se importa y se abre al instante.
- **iOS**: pon los libros en la app Archivos, en En mi iPhone (o iPad) › Fushi › Books, y luego toca «Importar desde la app Archivos» en Fushi; consulta [¿Cómo instalo Fushi en iOS?](/faq/ios-limits.es).

## Sin ningún archivo: leer texto pegado

Cuando solo tienes un texto (un artículo web, un registro de chat, una letra de canción), ve a **Libros → Importar → Pegar texto**: pega o escribe el texto, ponle un título y toca «Leer». El texto se guarda en tu biblioteca como un libro con su posición de lectura recordada, y las consultas y la creación de tarjetas funcionan igual que en cualquier otro libro.

## Punto de entrada 2: Importar carpeta (en bloque)

Para un directorio entero de libros usa **Libros → Importar → Importar carpeta**, elige el directorio y luego una de las dos opciones:

- **Añadir como fuente de biblioteca**: Fushi recuerda el directorio y sigue escaneándolo, de modo que los libros nuevos que dejes ahí se añaden automáticamente.
- **Importar solo una vez**: escanea e importa, sin conservar la ubicación del escaneo.

El escaneo de carpetas solo recoge **EPUB y PDF** (importa TXT y otros archivos de texto uno a uno con «Importar libro»). Los archivos de subtítulos y audio con el mismo nombre que un libro se emparejan con él como material de audiolibro. Si eliminas un libro del directorio de una fuente de biblioteca, Fushi lo quita de la estantería en el siguiente escaneo (solo se toca la entrada de la biblioteca: nunca se borra ninguno de tus archivos de origen); si vuelves a poner el archivo, el siguiente escaneo lo importa de nuevo.

Una fuente de biblioteca también puede ser un directorio remoto: en **Añadir fuente** elige **Red** (biblioteca remota SFTP / FTP / WebDAV), y Fushi descarga los libros remotos al dispositivo antes de importarlos; es útil si guardas tus libros en un NAS.

## Punto de entrada 3: migrar desde otro lector

Si has usado Hoshi Reader, tus libros, posiciones de lectura y estadísticas de lectura pueden pasar juntos: en Hoshi Reader, haz una copia de seguridad de tu biblioteca en «Ajustes › Copia de seguridad» para obtener un archivo `Books_….hoshi`; luego, en Fushi, abre **Ajustes → Sincronización y copia de seguridad → Copia de seguridad local → Importación de terceros** y toca **Elegir archivo de copia de seguridad**. Antes de importar ves una vista previa de cuántos libros son nuevos y cuántos ya están en tu biblioteca; los libros que ya están no se importan dos veces, y volver a importar la misma copia no duplica ningún recuento.

Dos vías más que no implican importar archivos:

- **Novelas web en línea**: léelas en línea con los plugins de LNReader, o descarga un rango de capítulos como EPUB directamente a la estantería; consulta [¿Cómo leo novelas web en línea con los plugins de LNReader?](/faq/novel-online.es) (no disponible en iOS).
- **Libros en otro dispositivo**: una vez configurada la [interconexión de Fushi](/faq/interconnect.es), los libros de la biblioteca de un ordenador o servidor se pueden leer directamente en tu móvil.

## Cómo se diferencian los formatos una vez importados

**EPUB** da la experiencia más completa: se conservan el texto vertical, el furigana, el CSS del libro, las ilustraciones y el índice, y están disponibles los tres modos de lectura y todos los ajustes de tipografía; consulta [¿Cómo leo novelas ligeras EPUB en Fushi?](/faq/epub-reader.es).

**PDF** se muestra página a página en un lector de PDF independiente, con el mismo diseño que la edición impresa, pero no puedes cambiar el tamaño de letra ni alternar entre texto vertical y horizontal. Si el PDF tiene capa de texto (exportado directamente desde texto), tocar el texto consulta palabras y crea tarjetas; un **PDF escaneado** (cada página es una imagen) no contiene texto, así que no hay nada que tocar: mantén pulsado el libro en Libros y elige «Convertir a manga» para convertirlo en manga página a página, y cuando el OCR de manga lo haya reconocido el texto se podrá tocar; para volver al PDF, elige «Convertir de vuelta a libro». Los EPUB basados en imágenes se pueden convertir de la misma forma.

**TXT y otro texto plano** se convierte en un EPUB sencillo: los párrafos se separan en las líneas en blanco y cada unos 30 000 caracteres empieza un capítulo nuevo (los capítulos se llaman «Chapter 1», «Chapter 2»…; los encabezados como 「第一章」 del original no se detectan); los encabezados `#` de Markdown pasan a ser encabezados del texto. Una vez importado, el diseño depende por completo de los ajustes de tu lector; consulta [Ajustes de tipografía](/faq/reader-typography.es).

No tienes que elegir una codificación: además de UTF-8 / UTF-16, **las codificaciones antiguas como Shift-JIS, EUC-JP, GBK, Big5 y EUC-KR se detectan automáticamente en las cinco plataformas** (Android e iOS prueban primero la detección de juego de caracteres del sistema y, si no puede decidir, recurren a la detección integrada de Fushi, igual que las versiones de escritorio). El raro archivo que aun así no se puede identificar se decodifica como UTF-8 y sale con caracteres rotos; vuelve a guardarlo como UTF-8 en un editor de texto e impórtalo otra vez.

## Situaciones habituales

- **«Formato de archivo no compatible»**: la extensión no está en la tabla de arriba; por ejemplo, MOBI, AZW3 o DOCX.
- **Un libro importado no se abre**: lo más probable es que tenga DRM o que el propio EPUB esté dañado.
- **Un TXT importado sale con caracteres rotos**: no se reconoció su codificación; vuelve a guardarlo como UTF-8 en un editor de texto e impórtalo otra vez.
- **No se recogieron los archivos TXT de una carpeta**: el escaneo de carpetas solo reconoce EPUB y PDF; usa «Importar libro» para TXT.
- **Añadir un audiolibro a un libro ya importado**: mantén pulsado el libro en Libros y elige «Importar audiolibro»; consulta [¿Cómo uso los audiolibros?](/faq/audiobook.es).
- **Dónde se guardan los libros y los datos**: al importar, el contenido del libro se copia a la carpeta propia de Fushi, así que un libro importado por separado sigue funcionando aunque borres el archivo original; más detalles en [¿Dónde se guardan mis datos?](/faq/data.es).

¿Aún no has instalado Fushi? Elige tu plataforma en la [página de descarga](/es/download).
