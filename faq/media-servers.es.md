---
title: "¿Qué son Jellyfin, Emby y Plex, y qué relación tienen con Fushi?"
description: "Jellyfin, Emby y Plex son «servidores multimedia»: instalados en un NAS o en un PC siempre encendido, organizan los vídeos de tus discos en una biblioteca con pósters que móviles, televisores y otros ordenadores pueden reproducir en streaming. Fushi funciona como cliente de los tres (los subtítulos siguen siendo tocables para buscar palabras y crear tarjetas, y el progreso se sincroniza con el servidor), y también se conecta a SFTP / WebDAV / AList, Kavita, Audiobookshelf y OPDS, o a otro Fushi mediante la interconexión."
category: "Subtítulos y vídeo: lo básico"
order: 250
date: 2026-11-30
lang: es
---

## Qué es un servidor multimedia

Cuando has reunido suficiente anime aparece un problema: los archivos están en el PC de estudio (o en un NAS) y quieres verlos en el televisor del salón, en el móvil desde la cama o en el portátil del trabajo, sin copiarlos de un sitio a otro cada vez.

Un **servidor multimedia** lo resuelve: es un programa que se ejecuta en el equipo que guarda los archivos y hace tres cosas:

1. **Escanea** tus carpetas de vídeo, reconoce las series por el nombre de archivo, [extrae](/faq/scraping.es) de la web pósters, sinopsis y listas de episodios, y lo organiza todo en un muro de portadas.
2. **Lo sirve**: otros dispositivos se conectan por la red, exploran el muro, tocan una serie y se reproduce, sin copiar nada, mediante streaming mientras se reproduce.
3. **Recuerda el progreso por dispositivo**: medio episodio en el móvil, continúas en el televisor.

El equipo que ejecuta el servidor es el **lado servidor**; los dispositivos que se conectan son los **clientes**: las aplicaciones propias del proyecto, una página web, un reproductor para TV o Fushi.

## Los tres nombres

| | Jellyfin | Emby | Plex |
|---|---|---|---|
| Precio | Totalmente gratuito, código abierto | Lo básico es gratis; las funciones premium requieren Emby Premiere | Lo básico es gratis; muchas funciones requieren Plex Pass |
| Cuentas | Solo cuentas locales, nunca se comunica con el exterior | Cuentas locales + Emby Connect opcional | Requiere una cuenta de Plex; el inicio de sesión pasa por los servidores de Plex |
| Cobertura de clientes | Todas las plataformas principales, muchos clientes de terceros | Todas las plataformas principales | La más amplia, el mejor soporte para TV y decodificadores |
| Anime / lanzamientos de fansubs | Mediante plugins (AniDB / AniList) y scrapers de la comunidad | Tiene plugins de anime | No es amigable con los nombres de fansubs |
| Puerto predeterminado | 8096 | 8096 | 32400 |

**Jellyfin** se bifurcó en 2018 del código abierto de Emby, tras lo cual Emby pasó a ser de código cerrado. Sus API siguen siendo en gran medida compatibles, por eso muchos clientes (Fushi incluido) admiten ambos con un mismo código. **Plex** es una línea aparte: más comercial y que exige menos mantenimiento, pero las cuentas y algunas funciones dependen de los servicios propios de Plex y la API es distinta.

Para ver anime y aprender japonés, **Jellyfin** suele ser la mejor opción: gratuito, sin cuenta, buen manejo de pistas de subtítulos y subtítulos externos, y muchos plugins de scraping de anime.

## Términos que te encontrarás

- **NAS**: almacenamiento conectado en red; básicamente un pequeño ordenador siempre encendido lleno de discos (Synology, QNAP, montado por uno mismo). El lugar habitual de un servidor multimedia.
- **Reproducción directa frente a transcodificación**: si el cliente puede decodificar el archivo, el servidor lo transmite tal cual (reproducción directa) con casi nada de CPU; si no puede (un televisor que no admite HEVC de 10 bits), el servidor lo recodifica en tiempo real a algo que sí entienda, lo que exige mucha CPU / GPU. Fushi usa libmpv, lo decodifica todo y normalmente reproduce de forma directa desde Jellyfin / Emby / Plex.
- **Scraper / metadatos**: la parte que reconoce las series y obtiene los pósters; consulta [qué es el scraping](/faq/scraping.es).
- **SMB / WebDAV / SFTP**: no son servidores multimedia, sino protocolos para **compartir archivos en red**: exponen una carpeta sin muro de pósters ni progreso, pero son sencillos. Servidores como Jellyfin suelen leer sus archivos desde un recurso compartido SMB. Las fuentes de red de Fushi admiten **SFTP, WebDAV y AList / OpenList** (el vídeo y la música se reproducen directamente; los libros y el manga también admiten FTP y se descargan y luego se importan). Los recursos SMB no se pueden añadir directamente.
- **OPDS**: el estándar equivalente para libros. Servidores de bibliotecas como Calibre-Web, Komga y Kavita publican su catálogo por OPDS y los lectores se conectan para descargar.
- **DLNA**: un protocolo antiguo de transmisión en red local compatible con televisores y altavoces; pocas funciones, se mantiene sobre todo por compatibilidad.

## Cómo se relaciona con Fushi

Fushi no es un servidor multimedia; es un reproductor más una herramienta de aprendizaje: **tocar palabras en los subtítulos para buscarlas y crear tarjetas** es lo esencial. Pero puede tomar vídeo de todo lo anterior:

- **Jellyfin / Emby / Plex**: inicia sesión en tu servidor desde Fushi y explora sus carpetas en la sección «Servidores multimedia» de la biblioteca de vídeo; los vídeos se reproducen en streaming al tocarlos, las pistas de subtítulos siguen siendo tocables y el progreso de visionado se sincroniza en ambos sentidos con el servidor. Configuración: [¿Cómo reproduzco anime desde un servidor Jellyfin / Emby / Plex en Fushi?](/faq/jellyfin-setup.es) Las bibliotecas de música del servidor también se pueden reproducir en el módulo de música de Fushi; consulta [música](/faq/music.es).
- **SFTP / WebDAV / AList**: añade una fuente de red desde la página de importación de vídeo, música, libros o manga («Añadir fuente › Red»); el vídeo y la música se reproducen directamente, y los libros y el manga se descargan y se importan (también admiten FTP).
- **AList / OpenList**: también puedes añadir sitios en **Configuración → Servicios en línea → Sitios AList / OpenList** para explorar y descargar sus archivos en la página «Descubrir».
- **Kavita**: añádelo en **Configuración → Servicios en línea → Servidores de Kavita** para leer en línea el manga y los libros del servidor, descargarlos y sincronizar el progreso de lectura en ambos sentidos.
- **Audiobookshelf**: un servidor de audiolibros autoalojado, que se añade en **Configuración → Servicios en línea → Servidores de Audiobookshelf**; reproduce sus audiolibros y pódcasts en la pestaña Audiobookshelf de la biblioteca.
- **OPDS**: añade Calibre-Web, Komga, Kavita y servidores similares en **Configuración → Servicios en línea → Catálogos OPDS**, y luego explora y descarga libros y manga en la página «Descubrir».
- **Interconexión de Fushi**: sin ningún servidor; el Fushi de tu PC se convierte en el «anfitrión» con un solo interruptor, y el Fushi de tu móvil se conecta a él para ver el anime, los libros y el manga del PC y usar sus diccionarios y Anki; los servidores en los que el anfitrión ha iniciado sesión (Jellyfin, Plex, Kavita, etc.) también se pueden compartir con tus otros dispositivos para que no tengas que volver a iniciar sesión. Consulta [Interconexión de Fushi](/faq/interconnect.es).

Plex inicia sesión de forma distinta a los otros dos: autoriza con tu cuenta de Plex en el navegador, o introduce a mano la dirección del servidor y un X-Plex-Token; consulta [el artículo de configuración](/faq/jellyfin-setup.es).
