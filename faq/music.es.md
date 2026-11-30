---
title: "¿Puedo aprender japonés con canciones en Fushi? ¿Cómo funcionan la biblioteca de música, la búsqueda en las letras y las letras animadas?"
description: "Sí. El módulo Música de Fushi es un reproductor centrado en las letras. Puedes añadir carpetas de música locales, conectar un servidor Jellyfin / Emby / OpenSubsonic o reproducir la biblioteca de otro de tus dispositivos mediante la interconexión de Fushi. En la página de letras puedes tocar palabras para buscarlas, repetir una línea en bucle y crear tarjetas que incluyan esa línea de la canción. Las canciones sin letra pueden obtener subtítulos en japonés con reconocimiento de voz en el dispositivo. La versión 3.4 añade 18 estilos de letras animadas a pantalla completa, pistas de MV, una cola de reproducción, efectos de audio (ecualizador y más) e importación / exportación de listas .m3u. Está disponible en Windows, macOS, Linux, Android e iOS."
category: "Método de aprendizaje"
order: 405
date: 2026-11-30
lang: es
---

Sí. Las letras de las canciones son cortas y repetitivas, y escuchas las mismas canciones una y otra vez, lo que las hace útiles para ir cogiendo vocabulario hablado y sensibilidad para el idioma. Fushi tiene un módulo **Música** en la barra inferior. Lo que lo distingue de un reproductor corriente es que **está construido en torno a las letras**: cada palabra se puede buscar, una línea que busques puede convertirse en una tarjeta con el fragmento de la canción (en el repaso de Fushi o en Anki), y el tiempo de escucha y los caracteres de las letras cuentan en tus estadísticas de estudio.

El módulo Música está disponible en Windows, macOS, Linux, Android e iOS. Si no aparece en tu barra inferior, activa «Música» en **Ajustes → Navegación e inicio → Módulos de funciones**.

## De dónde sale la música

- **Archivos locales**: en la página Música, usa «Añadir carpeta de música» y Fushi escanea toda la carpeta y la incorpora a la biblioteca. Funcionan los formatos sin pérdida como FLAC, ALAC y APE, y también las extracciones CUE + archivo único. Los archivos de letras junto al audio y las letras incrustadas se detectan automáticamente.
- **Servidores multimedia**: en «Fuentes de música», en la página Música, elige «Añadir fuente» → «Servidor Jellyfin / Emby / OpenSubsonic». Desde la 3.4, las bibliotecas de servidor tienen álbumes, favoritos, letras del servidor y **descargas sin conexión** (descargar al dispositivo y escuchar sin conexión). Para configurar un servidor de anime, consulta [reproducir anime de Jellyfin en Fushi](/faq/jellyfin-setup.es).
- **La biblioteca de tu otro dispositivo**: cuando el teléfono y el ordenador están emparejados con la [interconexión de Fushi](/faq/interconnect.es), el módulo Música del teléfono añade automáticamente una fuente llamada «Dispositivo Fushi (interconexión)». Reproduce directamente la biblioteca del ordenador, trae sus letras, MV y listas, y puede descargar pistas al teléfono.

## La página de letras: búsqueda, bucle y creación de tarjetas

Mientras suena algo, toca la barra de reproducción actual para abrir la página del reproductor / letras:

- **Toca una palabra** de la letra para abrir la misma ventana de búsqueda que usas en libros y anime. Activa «Pausar al buscar palabras» para detener la música mientras buscas.
- **Repetir esta línea** cuando no la hayas entendido, y usa «Añadir la siguiente línea al bucle» para alargarlo.
- **Crea tarjetas** con el signo más de la ventana. La frase de la tarjeta es la línea de la letra desde la que buscaste, el audio es el fragmento de esa línea en la canción (con un pequeño margen a cada lado) y la imagen es la carátula del álbum.
- **«Mostrar traducción», «Mostrar romanización» y «Mostrar furigana»** solo funcionan si la fuente de letras los incluye. El furigana siempre procede de la fuente de letras; Fushi nunca lo genera.
- **Buscar en la letra** encuentra una palabra en la letra de la canción actual, y al tocar un resultado se salta a esa línea.
- **Fuente de letras**: cuando no hay letras locales, Fushi busca una coincidencia exacta en «Letras en línea (LRCLIB)» por título, artista, álbum y duración. Si falla (una versión o un título que en realidad es el de un vídeo), abre «Elegir fuente de letras» y busca con el título real de la canción. Si la sincronización no es correcta, ajústala con «Letra antes» / «Letra después».

Con «Contar la escucha como tiempo de estudio» activado en **Ajustes → General → Temporizador de estudio**, el tiempo de escucha y los caracteres de la letra (cada línea se cuenta una vez) pasan a tus [estadísticas de estudio](/faq/stats.es). Si está desactivado, solo cuentan las partes en las que buscaste una palabra, creaste una tarjeta o repetiste una línea en la página de letras.

## ¿Sin letra? Genérala en el dispositivo

Las canciones de anime, los CD drama y el ASMR a menudo no tienen letra en ninguna parte. Puedes hacer que Fushi **transcriba subtítulos en japonés en el dispositivo** desde varios sitios: la página de letras (hay un botón cuando una canción no tiene letra, y también está en el menú de fuentes), los detalles de la pista, «Generar subtítulos para este álbum» de un álbum, o «Generar subtítulos para esta fuente» de una fuente de música. El resultado se convierte en la fuente «Subtítulos generados (ASR en el dispositivo)», y puedes alternar entre ella y las letras en línea en cualquier momento. Usa los mismos modelos que la [generación de subtítulos de vídeo](/faq/asr-subtitles.es) y la transcripción de audiolibros, y no se sube nada. También se pueden transcribir las canciones de servidores Jellyfin / Subsonic.

Si solo tienes **letra simple sin sincronización**, usa «Sincronizar automáticamente la letra con el audio». Fushi separa las voces, las transcribe, sincroniza la letra simple línea por línea y guarda el resultado como un LRC local.

## Letras animadas a pantalla completa (novedad de la 3.4)

Pulsa «**Letra animada**» en la barra de herramientas de la página de letras para pasar a las letras animadas a pantalla completa, con **18 estilos**: Luminous, Mindscape, Metaphor, Lumiere, Hanabi, Nebbia, Diorama, Monet y más. Elige uno en el selector o activa «Estilo aleatorio para cada canción». La animación sigue el ritmo, la batería y la voz de la canción. Ese análisis se ejecuta en tu dispositivo: sin los modelos de análisis usa un análisis ligero, y se vuelve más preciso cuando descargas los modelos en **Ajustes → Música**. La «Intensidad de la animación» va de Tranquila a Normal y a Caótica, y un «Tema de IA» puede generar colores para cada canción (antes asigna un proveedor de IA a esa función en Ajustes → IA).

Dos cosas que conviene saber:

- Las letras animadas **necesitan letras sincronizadas con el tiempo**. Las letras simples no las abren.
- La animación a pantalla completa es **solo para mirar**, así que no se pueden buscar palabras en ella. Un toque, Esc o la tecla de retroceso te devuelve a la página de letras normal, que es donde se busca.

## Pistas de MV

Desde la 3.4, los archivos de vídeo dentro de las carpetas de música se incorporan a la biblioteca como **pistas de MV** (marcadas con «MV» en las listas), así que saca antes de esas carpetas los vídeos que no sean videoclips. En «Videoclip», dentro de los detalles de la pista, puedes «Buscar MV local», «Vincular» uno a mano y «Reproducir MV». Con «Mostrar el MV detrás de la letra» activado, la página de letras y las letras animadas reproducen el MV de la canción en silencio de fondo, alineado con el audio de la biblioteca.

En la biblioteca de vídeo también puedes usar «Escuchar (solo audio)» en los vídeos locales. Se reproducen como audio en el reproductor de música, en segundo plano, y se incorporan a la biblioteca de música como MV. Añádelos a una lista para mantener una lista de escucha.

## Cola de reproducción, efectos de audio, listas

- **Cola de reproducción**: ábrela desde la barra de reproducción actual o la página de letras para reordenar lo que suena a continuación.
- **Efectos de audio**: ecualizador (EQ), graves / agudos, balance de canales, anchura estéreo, mono y un limitador antisaturación. Con todo a cero, o con «Activar efectos de audio» desactivado, no se inserta ningún filtro y la reproducción se mantiene bit a bit.
- **Listas**: usa «Nueva lista». «Importar archivo de lista» acepta .m3u / .m3u8, y «Exportar como .m3u8» lleva una lista a otros reproductores.

## No es lo mismo que el «Modo de letra» de los audiolibros

Los audiolibros de la estantería tienen un modo de lectura llamado «**Modo de letra**» (modo de lectura propio desde la 3.4). Dispone el texto frase a frase, mantiene la frase actual centrada y se desplaza junto con la narración, y también ahí puedes tocar palabras para buscarlas. Pertenece a los [audiolibros](/faq/audiobook.es) y es independiente de la página de letras del módulo Música.

## Diferencias entre plataformas

- La reproducción, las letras, la búsqueda, la creación de tarjetas, las letras animadas, los servidores multimedia y el uso compartido por interconexión están disponibles en las cinco plataformas.
- Los **complementos de fuentes de música en línea** (fuentes de terceros instaladas desde archivos .fushiplug) no están disponibles en iOS. Consulta [las limitaciones de iOS](/faq/ios-limits.es) para saber por qué.
- Generar letras requiere reconocimiento de voz en el dispositivo, y sus botones solo aparecen en los dispositivos compatibles.
