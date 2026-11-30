---
title: "¿Cómo instalo Fushi en iOS? ¿Por qué no hay Descubrir ni fuentes en línea en el iPhone?"
description: "Fushi para iPhone / iPad se instala mediante TestFlight y requiere iOS 15.1 o posterior. Por las normas de revisión de la App Store, la versión de iOS no tiene el módulo Explorar: no hay página Descubrir, ni fuentes en línea de manga / vídeo / novelas, ni centro de descargas. Las novelas ligeras, el manga y el anime importados localmente funcionan como siempre, y la búsqueda y creación de tarjetas, el repaso de Fushi, los servidores multimedia y la interconexión también están. La página Juegos es un cliente de streaming."
category: "Instalación y configuración"
order: 41.4
date: 2026-11-30
lang: es
---

Fushi en iPhone y iPad se instala mediante **TestFlight** y requiere **iOS 15.1 o posterior**. Es la misma interfaz, el mismo lector y el mismo reproductor que en las demás plataformas, pero las normas de la App Store dejan fuera algunos tipos de funciones. A continuación: primero cómo instalarlo, y luego qué falta, por qué y cómo solucionarlo.

## ¿Cómo lo instalo en iPhone / iPad?

1. Instala la app **TestFlight** de Apple desde la App Store.
2. En tu iPhone / iPad, abre el enlace público de invitación de TestFlight de Fushi: [testflight.apple.com/join/j88d69jx](https://testflight.apple.com/join/j88d69jx) (la fila de iOS de la [página de descargas](/es/download) también dice «Instalar con TestFlight»).
3. En TestFlight, toca «Aceptar» → «Instalar»; después Fushi aparece en tu pantalla de inicio.
4. El primer arranque abre el asistente de bienvenida: elige idioma y tema, selecciona funciones, instala el paquete recomendado y elige «Cómo repasas». Lo predeterminado es el **repaso de Fushi**, que también viene integrado en iOS; las tarjetas que crees pasan directamente al repaso. Consulta [¿Puedo repasar sin Anki?](/faq/srs.es)
   - **Si prefieres seguir usando Anki**: toca «Usar Anki en su lugar…» en ese paso; en iOS eso conecta AnkiMobile. Consulta [¿Cómo conecto Anki?](/faq/anki.es)

**Actualizaciones**: las versiones nuevas llegan por TestFlight, normalmente unos días después que en las demás plataformas (primero pasan por el procesamiento de Apple). En Fushi, ve a **Ajustes → Sistema e información** y toca «Buscar actualizaciones»; si hay una versión nueva, aparece un botón «Abrir TestFlight» que te lleva allí para actualizar. iOS no permite instalar desde dentro de la app, así que no hay un interruptor «Instalar actualizaciones automáticamente».

GitHub Releases también tiene un `fushi-<version>-ios.ipa`. Ese paquete **no está firmado** y es solo para quienes firman e instalan apps por su cuenta (sideload); todos los demás deben usar TestFlight. Una instalación por sideload tiene las mismas funciones que la de TestFlight, así que las limitaciones de abajo también le afectan.

## ¿Qué funciones faltan en iOS?

La versión de iOS no tiene el módulo **Explorar**. En concreto, nada de lo siguiente está disponible en iPhone / iPad:

| Lo que falta | Qué es en otras plataformas |
|---|---|
| **Descubrir** | La pestaña «Descubrir» del módulo Explorar, además de la subpestaña «Descubrir» de cada página de biblioteca (libros, manga, vídeo, juegos); las fuentes externas de descubrimiento integradas y los indexadores de recursos de vídeo (los servidores cuya dirección introduces tú mismo —OPDS, AList / OpenList, Kavita, Audiobookshelf— no se ven afectados y siguen pudiendo explorarse, leerse y descargarse al dispositivo) |
| **Fuentes de manga en línea** | Extensiones de Mihon y descargas de volúmenes de mokuro.moe; consulta [¿Cómo leo manga en línea y extraigo el texto con OCR para crear tarjetas?](/faq/manga-online.es) |
| **Fuentes de vídeo en línea** | Extensiones de Aniyomi; consulta [¿Cómo veo anime en streaming con una fuente de vídeo?](/faq/anime-online.es) |
| **Fuentes de novelas en línea** | Plugins de LNReader |
| **Centro de descargas** | La cola de descargas por BitTorrent / enlace magnet / enlace directo, incluido un qBittorrent externo |
| **Fuentes de música en línea** | Las fuentes por plugin del módulo de música que se conectan a plataformas de música de terceros, y la fuente integrada de YouTube (tu biblioteca local y tus propios servidores Jellyfin / Subsonic funcionan como siempre) |
| **Descifrado AACS de Blu-ray** | Los discos Blu-ray cifrados no se pueden reproducir directamente (las copias descifradas y los discos sin cifrar se reproducen como siempre) |

La «descarga con IA», que está en la página Descubrir, tampoco está; consulta [¿Qué es la descarga con IA?](/faq/ai-download.es)

## ¿Por qué faltan? No es porque iOS no pueda

Nada de esto es técnicamente imposible: el mismo código funciona en Android, Windows y macOS. El motivo es que las **normas de revisión de la App Store no permiten** este tipo de funciones: los índices de contenido y las fuentes torrent de terceros integrados, los anfitriones de fuentes de contenido que cargan en tiempo de ejecución repositorios de extensiones de terceros arbitrarios (extensiones de Mihon / Aniyomi y plugins de LNReader; los plugins en sí son código de terceros), los descargadores generales de BitTorrent / magnet y la eliminación de la protección contra copia de los discos hacen que se rechacen las apps.

Por eso Fushi quita exactamente estas capacidades de la versión de iOS y nada más; las otras cuatro plataformas no se distribuyen a través de una tienda y no se ven afectadas en absoluto. Lo que decide es «¿es iOS?», no si instalaste mediante TestFlight o por sideload.

## ¿Qué conserva iOS?

Aparte de esa tabla, todo funciona como en las demás plataformas:

- **Importación, lectura y reproducción locales**: se pueden importar novelas ligeras EPUB, manga, vídeos y anime locales y audiolibros; el lector, el reproductor de vídeo, la búsqueda al tocar y los subtítulos bilingües están todos.
- **Importar desde la app Archivos** (desde la 3.4.0): en la app Archivos, pon los archivos en la carpeta Books / Manga / Video dentro de En mi iPhone (o iPad) › Fushi; luego, en Fushi, toca «Importar desde la app Archivos» en la página de importación para importarlos de una vez. Los archivos que copies en el nivel superior de la carpeta de Fushi desde un ordenador con el uso compartido de archivos de iTunes se importan después de que Fushi te pregunte.
- **Diccionarios y creación de tarjetas**: importación de diccionarios, el paquete recomendado, la ventana emergente de búsqueda y tarjetas con un toque (con frase, captura y audio original); consulta [Ya lo instalé: ¿cómo creo tarjetas mientras veo anime?](/faq/first-card.es)
- **Repaso de Fushi**: la forma predeterminada de repasar; la repetición espaciada integrada funciona también en iOS y las tarjetas que creas pasan directamente al repaso; consulta [¿Puedo repasar sin Anki?](/faq/srs.es). Si prefieres seguir usando Anki, cambia el «Destino de las tarjetas» a Anki en **Ajustes → Creación de tarjetas** y crea tarjetas en AnkiMobile.
- **Servidores multimedia**: conectar, explorar y reproducir desde Jellyfin / Emby / Plex como siempre; consulta [¿Qué son Jellyfin, Emby y Plex?](/faq/media-servers.es)
- **Interconexión de Fushi**: vincula el dispositivo con un ordenador o con el [servidor de Fushi](/faq/server.es) para explorar su biblioteca multimedia, reproducir en streaming desde ella y sincronizar progreso y copias de seguridad.
- **La página Juegos es un cliente de streaming**: la captura de texto / voz de galgames es solo para Windows; en iPhone / iPad la página «Juegos» lista las bibliotecas de juegos de los PC con Windows vinculados, te permite iniciar un juego de forma remota y te lo transmite en streaming; las tarjetas se crean en el PC.

## Entonces, ¿cómo veo contenido en línea en el iPhone?

Lo más cómodo es dejar que otro dispositivo sea la «fuente» mientras el iPhone solo mira:

1. Usa las fuentes en línea o las funciones de descarga de Fushi en un ordenador Windows / Mac para traer libros, manga y anime a una biblioteca local; si tienes un NAS, el [servidor de Fushi](/faq/server.es) instalado en él también puede descargar e importar por ti.
2. Haz que ese ordenador o servidor sea el anfitrión y vincula el iPhone con él mediante la [interconexión de Fushi](/faq/interconnect.es) (el iPhone es el cliente); después podrás explorar su biblioteca, reproducir en streaming y sincronizar el progreso directamente en el iPhone.
3. O pon el contenido en tu propio Jellyfin / Emby / Plex y míralo en el iPhone como servidor multimedia.

Así, todo lo que hay en el iPhone es «tu propia biblioteca», fuera de lo que restringen las normas de revisión, y la búsqueda y la creación de tarjetas funcionan exactamente igual. Para una visión general de todas las plataformas, consulta [¿Qué plataformas se admiten?](/faq/platforms.es); para instalar en otras plataformas, consulta [¿Cómo instalo Fushi en Android?](/faq/android-install.es) y [¿Cómo instalo Fushi en macOS?](/faq/macos-install.es)
