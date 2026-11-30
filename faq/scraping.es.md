---
title: "¿Qué es el scraping y cómo funciona el scraping de Fushi?"
description: "Scraping = deducir de qué serie es un archivo a partir de su nombre y obtener de una base de datos en línea el póster, la sinopsis, la valoración y la lista de episodios. Las fuentes de vídeo configuradas como “Por obra” se procesan automáticamente: por defecto con AniDB como fuente principal (siguiendo el enfoque de Shoko) y TMDB como complemento, o con MAL / TMDB como principal si lo prefieres; lo que no esté claro espera en “Pendientes de confirmación” para que lo elijas tú. Los libros, el manga y los juegos también pueden obtener portadas y detalles de Bangumi, MangaBaka, VNDB, DLsite y otras fuentes."
category: "Vídeo"
order: 85
date: 2026-11-30
lang: es
---

## Qué es el scraping

Tienes un archivo en el disco llamado

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Para un ordenador, eso es solo una cadena de texto. **Scraping** es: primero reconocer por el nombre del archivo que se trata de *Frieren: Beyond Journey's End*, episodio 1, y luego obtener de una base de datos en línea el **póster, la sinopsis, la valoración, las listas de temporadas y episodios y las fechas de emisión** de la serie y guardarlos en local. Después, tu biblioteca de vídeo pasa de ser un montón de nombres de archivo a un muro de portadas, y al abrir una serie ves el título y la miniatura de cada episodio.

El término viene de programas de bibliotecas multimedia como Jellyfin / Plex / Kodi (un “scraper” rasca información de páginas web); las bases de datos son sitios como [TMDB](https://www.themoviedb.org/), [MAL](https://myanimelist.net/), [AniDB](https://anidb.net/), [Bangumi](https://bgm.tv/) y [VNDB](https://vndb.org/).

## Qué obtiene Fushi

| Tipo | Fuente de datos | Qué consigues |
|---|---|---|
| **Vídeo** (anime, series, películas) | Por defecto, AniDB primero (títulos y, opcionalmente, reconocimiento por hash de archivo); TMDB añade pósteres y sinopsis; MAL o TMDB pueden ser la fuente principal en su lugar | póster, sinopsis, valoración, listas de temporadas / episodios, datos de emisión |
| **Libros, manga** | Bangumi, MangaBaka, AniList, DLsite, openBD, NDL, Rakuten Books (requiere tu propio ID de aplicación) | portada (portadas por tomo en el manga) |
| **Juegos** (galgame) | VNDB, Bangumi, DLsite | portada, sinopsis, fecha de lanzamiento y más |

En vídeo es donde más importa el scraping; el resto de este artículo trata sobre todo de él.

## Vídeo: automático por defecto

Al importar una carpeta local hay dos maneras de organizarla:

- **Por obra** (predeterminado): reconoce series y episodios a partir de los nombres de archivo y luego asocia los datos de la serie; **esto sí hace scraping**.
- **Por carpeta**: una colección por subcarpeta de primer nivel, solo organiza. Pensado para carpetas ordenadas por dificultad, curso o tema.

Con “Por obra”, Fushi empieza el scraping en cuanto termina el escaneo (tanto “Obtener metadatos después del escaneo” de la fuente como el ajuste global “Obtener info de la serie automáticamente” vienen activados por defecto); los vídeos procedentes de descargas de anime también pasan por el scraping antes de entrar en la biblioteca (`descargar → organizar → subtítulos → scraping → biblioteca`). Después hay un paso más: **Obtener subtítulos automáticamente después de metadatos** descarga un subtítulo de tus fuentes en línea configuradas para los vídeos que aún no tengan ninguno.

El scraping funciona por **confianza**: solo se aplica automáticamente una **única coincidencia exacta** para el título analizado; si hay varios candidatos con el mismo nombre, o ninguna coincidencia en ninguna de las dos partes, no adivina: el elemento pasa a **Pendientes de confirmación** para que decidas tú. La biblioteca de vídeo muestra un aviso “N obras aún necesitan confirmar su identidad” con un botón “Confirmar”.

## Pendientes de confirmación: elige tú la serie

El panel **Tareas en segundo plano** de la página de la fuente de vídeo tiene tres pestañas: **Tarea actual / Pendientes de confirmación / Tareas recientes**. En “Pendientes de confirmación”, abre una serie:

- **Por título**: los resultados incluyen portadas y años; al seleccionar uno, se asocia.
- **Por ID**: elige MAL, película de TMDB o serie de TMDB, introduce el ID o simplemente pega la URL de la página oficial de la obra.

Una serie mal identificada también se puede corregir: menú de la colección → **Volver a extraer metadatos y portada** → elige la entrada correcta. Una asociación manual queda protegida: las ejecuciones automáticas posteriores no la cambiarán, y las portadas que hayas puesto tú (una imagen local que elegiste, un póster que venía con la carpeta) tampoco se sobrescriben nunca.

Si un episodio concreto acaba en la temporada / episodio equivocado, usa **Fijar a temporada/episodio…** en el menú de ese episodio; la fijación se conserva en cada scraping posterior. ¿Varias temporadas mezcladas en una colección? El menú de la colección tiene **Dividir por temporada**.

## Cómo nombrar los archivos para que se reconozcan

El analizador de nombres de archivo de Fushi sigue la línea de Jellyfin / anitomy: elimina las etiquetas de los fansubs, la calidad y el códec, y entiende `S01E01`, `第2季`, `2nd Season`, `Season 2`. Una estructura fiable:

```
Anime/
  Sousou no Frieren/
    [VCB-Studio] Sousou no Frieren [01][Ma10p_1080p].mkv
    [VCB-Studio] Sousou no Frieren [02][Ma10p_1080p].mkv
  Hibike! Euphonium/
    Season 2/
      Hibike! Euphonium - 01.mkv
```

Algunas reglas prácticas:

- **una carpeta por serie**; el número de temporada puede ir solo en la subcarpeta (`Season 2` / `S02` / `第2季`);
- **rellena con ceros los números de episodio** (`01`, no `1`): si `Show 2.mkv` es la temporada 2 o el episodio 2 es una apuesta a cara o cruz, aunque en un lote como `Show 1 … Show 12` dentro de una carpeta Fushi deduce los números de episodio comparando los archivos hermanos;
- **usa el título original o el título oficial en inglés** en lugar de un apodo inventado;
- si un nombre de archivo no se interpreta y no quieres renombrarlo, usa las **Reglas de identificación** (más abajo) o activa el reconocimiento de archivos de AniDB.

## Ajustes avanzados

La fuente principal, las palabras identificadoras y el idioma de los metadatos están en **Configuración → Vídeo → Biblioteca**; la cuenta de AniDB y la clave de API de TMDB, en **Configuración → Servicios en línea → Extracción de metadatos**; y cada fuente tiene sus propios **Ajustes de obtención de metadatos de fuente**:

- **Fuente principal de metadatos**: AniDB por defecto (identificación por hash + XML de anime), con temporadas y episodios organizados al estilo de AniDB y TMDB complementando siempre; se puede elegir MAL (vía Jikan) o TMDB en su lugar. Cuando la fuente principal no tiene una única coincidencia exacta o no está disponible, otra fuente completa los datos automáticamente. Cambiar la fuente principal no vuelve a identificar las obras ya reconocidas. El idioma de los metadatos (sinopsis, idioma del póster de TMDB) se puede definir por fuente.
- **Reglas de identificación**: reescriben los nombres de archivo antes del reconocimiento, una regla por línea; el bloqueo es una expresión regular simple; la sustitución, `A => B`; el desfase de episodios, `antes <> después >> EP+1` (por ejemplo, para devolver a 1 una segunda temporada que numera desde 13).
- **Identificar archivos con AniDB ED2K**: identifica la serie y el episodio a partir del hash del archivo en AniDB; funciona por muy estropeado que esté el nombre. El interruptor está activado por defecto, pero solo funciona cuando rellenas tu usuario y contraseña de AniDB y la **clave de API UDP de AniDB** (la defines tú en tu perfil de AniDB → Configuración → Cuenta). Solo se envían el tamaño y el hash del archivo, el inicio de sesión UDP va cifrado de extremo a extremo y la clave en sí nunca sale de tu dispositivo. “Probar inicio de sesión en AniDB” comprueba la configuración.
- **Clave de API de TMDB**: viene una integrada; introduce la tuya solo si el scraping falla o quieres usar tu propia cuota.
- **Política de escritura de NFO e imágenes**: los datos obtenidos pueden escribirse como archivos `.nfo` y `poster.jpg` junto a los vídeos; Jellyfin / Kodi leen el mismo formato. Por defecto, “Solo cuando faltan”; los archivos de terceros y los que hayas editado están protegidos y nunca se sobrescriben.
- **Campos bloqueados**: bloquea el título, la portada y otros campos en los detalles de la obra para que un nuevo scraping conserve tus valores.
- **Borrar todos los registros de metadatos**: elimina detalles, asociaciones y los NFO / portadas que generó Fushi; los archivos de vídeo, el progreso de reproducción y los subtítulos se conservan.

## Libros, manga, juegos

- **Libros / manga**: **Buscar portada en línea** en el cuadro de edición: elige una fuente y busca por título / autor (openBD necesita un ISBN), y luego pulsa “Usar” en el resultado correcto; en el manga, MangaBaka también ofrece portadas por tomo.
- **Juegos**: **Obtener metadatos** en el menú de la tarjeta busca en VNDB / Bangumi / DLsite con el nombre actual nada más abrirse; el cuadro de búsqueda también acepta el ID de una fuente (como un número RJ de DLsite) para fijar la entrada exacta, y los juegos cuyo nombre de carpeta contiene un número RJ se obtienen directamente con ese número. Los candidatos muestran portadas, y “Usar” escribe portada y sinopsis a la vez.
- **Curador de biblioteca** (desde la 3.4.0): “Organizar toda la biblioteca ahora” completa los metadatos y portadas que faltan, ordena las colecciones y vincula la misma obra entre medios, reuniendo las coincidencias dudosas en una única lista de pendientes. Algunos pasos usan el proveedor que asignaste en “Configuración › IA” y le envían títulos, autores, años y datos similares; sin IA solo se ejecutan los pasos que no la usan.
- **Obtener todo** en el menú de la biblioteca se ejecuta por lotes: los vídeos se puntúan por título, año y más; los libros y juegos requieren una coincidencia de título única y exacta para aplicarse automáticamente; el resto pasa a pendientes de confirmación.

## Con la interconexión

Cuando un teléfono reproduce vídeos remotos desde un anfitrión PC, los datos obtenidos en el anfitrión son los que mandan y se sincronizan automáticamente con el teléfono; para una serie que aún no se ha procesado, el teléfono puede elegir **Extraer en el anfitrión** o **Extraer localmente y escribir de vuelta en el anfitrión**. Consulta [Fushi Interconnect](/faq/interconnect.es).

## Situaciones habituales

- **Se reconoció una serie equivocada**: elígela manualmente en pendientes de confirmación o vuelve a extraer los metadatos; si un nombre de archivo sigue fallando, añade una regla de identificación.
- **Una serie dividida en varias**: normalmente por una notación de temporada / episodio incoherente en los nombres de archivo (`S02E01` aquí, `- 13` allá); unifícala o usa la regla de desfase de episodios; fija episodios sueltos con “Fijar a temporada/episodio…”.
- **Póster en el idioma equivocado**: cambia el “Idioma de metadatos” de la fuente.
- **La búsqueda falla / límite de peticiones**: AniDB y MAL (vía Jikan) tienen límite de peticiones, y AniDB bloquea temporalmente a los clientes que piden demasiado, así que es normal que el scraping masivo sea algo lento; si por ahora no puede conectar, inténtalo de nuevo un poco más tarde.
- **Scraping frente a “sincronización con Bangumi”**: el scraping trae datos; la sincronización con Bangumi envía tu progreso de visionado / lectura a tu cuenta de Bangumi.
