---
title: "¿Cómo leo novelas web en línea en Fushi con plugins de LNReader y las descargo como EPUB a mi estantería?"
description: "Fushi admite los plugins de novelas de LNReader: añade tú mismo un repositorio de plugins, instala fuentes de novelas y luego busca y lee novelas web en línea, con consulta al tocar y creación de tarjetas; o descarga un rango de capítulos como EPUB con tabla de contenidos e ilustraciones para leerlo sin conexión desde tu estantería. Disponible en Windows, macOS, Android y Linux; iOS no tiene esta función."
category: "Libros"
order: 64
date: 2026-11-30
lang: es
---

¿Quieres practicar la lectura con novelas web japonesas sin copiar páginas web a mano? Fushi tiene un entorno de ejecución integrado para plugins de [LNReader](https://github.com/LNReader/lnreader-plugins): cada plugin corresponde a un sitio web de novelas y, una vez instalado, puedes buscar, explorar listas de capítulos y leer en línea dentro de Fushi. Mientras lees, **tocas las palabras para consultarlas y tocas el signo más para crear tarjetas**, igual que con un EPUB normal, y la posición de lectura y las estadísticas se registran como siempre. Para leer sin conexión, descarga un rango de capítulos como un único EPUB a tu estantería.

## Primero, comprueba tu plataforma

- **Windows, macOS, Android**: disponible.
- **Linux**: disponible; los plugins se ejecutan sobre WPE WebKit (incluido en el Flatpak; la compilación tar.gz usa el WPE instalado en tu sistema y, si falta ese componente, la página de fuentes de novelas te dice qué falta y qué instalar).
- **iOS**: **no disponible**. Según las normas de revisión de la App Store, la versión de iOS no incluye ninguna fuente en línea (ni de manga, ni de vídeo, ni de novelas); la estantería, la lectura de libros locales, las consultas y la creación de tarjetas no se ven afectadas. Para leer novelas web en iOS, descárgalas como EPUB en un ordenador e impórtalas, o léelas desde el ordenador mediante la [interconexión de Fushi](/faq/interconnect.es).

## Paso 1: añade un repositorio de plugins (Fushi no incluye ninguno)

Los plugins de LNReader son scripts de terceros que obtienen contenido de sitios web; Fushi no los mantiene. **Fushi no incluye ningún repositorio de plugins de novelas**: la lista está vacía la primera vez que la abres y tienes que añadir tú mismo un repositorio de confianza.

1. Abre «Explorar → Extensiones» en la barra inferior y elige «Novelas» como tipo de contenido en la parte superior. La subpestaña «Extensiones» de Libros es la misma página.
2. Toca «Repositorios» en el encabezado y luego «Añadir tienda de extensiones».
3. Pega la URL del índice del repositorio. El índice de un repositorio de LNReader es un archivo JSON (normalmente llamado `plugins.min.json`) que proporciona el autor del repositorio; si la dirección es incorrecta o el contenido no es un índice de plugins de LNReader, verás un error y no se añadirá nada. Antes de añadirlo, Fushi te advierte de que «solo añadas repositorios en los que confíes»: los plugins son scripts que se ejecutan en tu dispositivo y visitan sitios web en tu nombre, así que no añadas repositorios de origen desconocido.

Más adelante, toca «Actualizar tiendas» cuando un repositorio tenga novedades; si cambia su dirección, usa «Editar URL del repositorio»; cuando ya no lo necesites, «Eliminar tienda de extensiones».

Una nota para usuarios veteranos: las versiones anteriores traían integrado el repositorio oficial de LNReader. Si entonces instalaste plugins de él, tras actualizar se conserva como una entrada de repositorio normal que puedes eliminar como cualquiera que hayas añadido tú; si nunca lo usaste, ya no aparecerá.

¿Falta «Explorar» en la barra inferior? «Explorar» es un módulo de funciones que puedes activar y desactivar; actívalo en **Ajustes → Navegación e inicio → Módulos de funciones**. Las subpestañas «Fuentes» y «Extensiones» de la página Libros no dependen de ese interruptor.

## Paso 2: instala fuentes de novelas

Una vez añadido un repositorio, la lista de extensiones muestra los plugins que ofrece. Puedes filtrar por «Idioma» (elige japonés si estás aprendiendo japonés) y buscar por nombre de plugin.

- Toca «Instalar» para un solo plugin, o «Instalación masiva» para varios a la vez;
- Cuando el repositorio tenga una versión más reciente, toca «Actualizar» o «Actualizar todo».

Los plugins instalados aparecen en «Explorar → Fuentes» (elige «Novelas») y en la subpestaña «Fuentes» de Libros. Fija arriba los que uses a menudo con «Fijar arriba»; si un plugin guarda datos como tokens de inicio de sesión y quieres borrarlos, usa «Borrar datos de fuente» (el plugin sigue instalado).

## Paso 3: busca y lee en línea

Abre una fuente:

- «Populares» / «Último» exploran las clasificaciones del sitio, y «Buscar novelas» en la parte superior encuentra obras por palabra clave; si el plugin lo admite, también hay «Filtros» (género, estado, etc.).
- Al tocar una obra se abre su página de detalle: portada, autor, estado (En curso, Completado, En pausa…), sinopsis y la lista completa de «Capítulos (N)».

Toca «Leer en línea» para abrirla en el lector de Fushi. La primera vez que abres una obra en línea, Fushi crea el libro en tu estantería con su tabla de contenidos y su portada, y solo obtiene el texto de un capítulo del sitio web cuando llegas a ese capítulo, así que no hay que esperar a que se cargue todo el libro. Los capítulos leídos se guardan en caché; si estás sin conexión y abres un capítulo que no se ha cargado, verás «Este capítulo aún no se ha cargado»: vuelve a abrir el capítulo cuando recuperes la conexión.

Un libro leído en línea es simplemente un libro normal de tu estantería: los modos paginado / desplazamiento / novela visual, el texto vertical y horizontal, las fuentes y los tamaños funcionan todos (consulta [¿Qué modo de lectura debo usar?](/faq/reader-modes.es) y [Ajustes de tipografía](/faq/reader-typography.es)), y las consultas, la creación de tarjetas y las estadísticas de lectura son exactamente iguales que con un EPUB normal; consulta [¿Cómo leo novelas ligeras en EPUB en Fushi?](/faq/epub-reader.es).

Para seguir una obra a largo plazo, toca «Añadir a la estantería» en su página de detalle; en las obras que ya están en tu estantería, el botón principal pasa a ser «Seguir leyendo». ¿Ya no la quieres? Toca «Quitar de la estantería»: esto también elimina los capítulos en caché y tu progreso de lectura.

## Paso 4: descarga un rango de capítulos como EPUB

La lectura en línea depende del sitio web. Para estar totalmente sin conexión o leer en otro dispositivo, descarga:

1. Toca «Descargar» en la página de detalle para abrir el diálogo «Descargar capítulos»;
2. Arrastra el control deslizante de rango para elegir el primer y el último capítulo; el diálogo muestra «Los capítulos X–Y (N) se guardarán en tu estantería como un único EPUB»; para toda la obra, toca «Todos los capítulos»;
3. Toca «Descargar»; el progreso muestra qué capítulo se está obteniendo y luego «Generando EPUB…»; al terminar se te avisa de que se añadió a la estantería.

También puedes tocar «Descargar desde este capítulo» junto a un capítulo de la lista para iniciar el rango justo ahí.

El resultado es un EPUB estándar: **cada título de capítulo entra en la tabla de contenidos**, y la portada y las ilustraciones dentro de los capítulos van incluidas. A partir de ahí es exactamente como un libro que hubieras importado tú mismo: ya no depende del sitio web, e incluso puedes emparejarlo con un audiolibro. Si un capítulo falla a mitad de la descarga, se te indica cuál, para que puedas volver a descargar desde ahí; cancelar a medias no deja medio libro.

## Situaciones habituales

- **Aviso de verificación del sitio**: el sitio web usa una comprobación humana como Cloudflare y se bloquearon las solicitudes del plugin. Toca el botón «Verificación del sitio» que aparece y supera la comprobación en la página que se abre; las solicitudes posteriores llevan el resultado automáticamente. Fushi nunca muestra páginas de verificación en segundo plano: solo cuando tocas el botón.
- **El sitio requiere iniciar sesión**: toca «Iniciar sesión» en el menú «⋯» de la lista de fuentes o en el menú de la página de la obra e inicia sesión en la página que se abre; las solicitudes posteriores del plugin llevan tu sesión automáticamente. En el escritorio también puedes usar «Importar desde el navegador» para traer una sesión de tu navegador del sistema mediante la extensión de navegador de Fushi.
- **La página Fuentes dice que aún no hay fuentes de novelas**: no hay ningún plugin instalado; instala uno primero en «Extensiones».
- **La lista de extensiones está vacía**: todavía no se ha añadido ningún repositorio; consulta el paso 1.
- **No se encuentra nada / los capítulos no cargan**: normalmente el sitio web cambió y el plugin no se ha puesto al día; espera a que el repositorio actualice el plugin y toca «Actualizar». También puedes usar «Abrir en el sitio web» en el menú de la página de detalle para comprobar si el propio sitio funciona.
- **Derechos de autor**: los plugins solo ayudan a acceder a los sitios web; el contenido procede de los sitios de origen. Respeta las condiciones de uso de cada sitio y prefiere las plataformas donde los autores publican su propia obra.

Para manga y vídeo existen extensiones de fuentes en línea similares; para saber cómo funcionan, consulta [¿Qué son las extensiones de Mihon / Aniyomi?](/faq/mihon.es). ¿Aún no has instalado Fushi? Elige tu plataforma en la [página de descarga](/es/download).
