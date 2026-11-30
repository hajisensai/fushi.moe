---
title: "¿Ver anime en streaming o descargarlo en Fushi? ¿Cuál elegir y cómo consigo subtítulos en japonés?"
description: "Streaming: instala una extensión de fuente de vídeo y pulsa reproducir. Descarga: primero añade tu propio sitio BT o indexador Torznab, luego busca la obra en Explorar → Descubrir, pulsa \"Buscar recursos\" y elige un lanzamiento (o pídele a la IA que lo descargue); reproduce mientras descarga, empareja automáticamente los subtítulos japoneses de Jimaku y suscríbete para recibir episodios nuevos. Para consultar palabras y crear tarjetas, descargar es mejor. Disponible en Windows, macOS, Linux y Android, no en iOS."
category: "Descargas"
order: 90
date: 2026-11-30
lang: es
---

Hay dos formas de ver anime en Fushi, cada una con su utilidad:

| | Streaming (extensiones de fuente de vídeo) | Descarga |
|---|---|---|
| Cómo | Instala una extensión de fuente de vídeo de Aniyomi y pulsa reproducir | Busca la obra → elige un lanzamiento (BitTorrent) → descarga → se añade a la biblioteca |
| Subtítulos | Los que traiga el stream, no necesariamente en japonés | Subtítulos japoneses de [Jimaku](https://jimaku.cc) emparejados automáticamente, episodio por episodio |
| Biblioteca / sin conexión | Se puede añadir a la biblioteca o descargar | En la biblioteca, agrupado por serie, con metadatos obtenidos automáticamente |
| Episodios nuevos | Los compruebas a mano | Suscríbete: los episodios nuevos se descargan y se colocan en la estantería solos |
| Ideal para | Echar un vistazo rápido | Inmersión en serio + creación de tarjetas |

Si estás aprendiendo japonés y quieres tocar palabras y crear tarjetas, **descarga primero**: vídeo sin traducir + subtítulos de Jimaku es la combinación más fluida para consultas y tarjetas. El streaming se explica en [¿Cómo veo anime en streaming a través de una fuente de vídeo?](/faq/anime-online.es); el resto trata de la descarga.

**Windows, macOS, Linux y Android; la versión de iOS no tiene búsqueda ni descarga por las normas de la App Store.**

## Primero, añade una fuente de recursos

Fushi **no incluye sitios BT**, así que antes de descargar le indicas dónde buscar: **Ajustes → Servicios en línea → Indexadores de recursos** y, en «Sitios BT», pulsa «Añadir sitio BT» con la dirección de un sitio que uses (Fushi averigua cómo buscar en él al añadirlo; para sitios que no reconoce puedes pegar una regla de análisis), o conecta Jackett / Prowlarr en «Indexadores Torznab». Si actualizaste desde una versión anterior, las antiguas fuentes integradas se convirtieron automáticamente en tus propios sitios BT. Los detalles están en [el artículo de BitTorrent](/faq/bittorrent.es).

## Encontrar la obra

Barra inferior **Explorar → Descubrir** (la pestaña «Descubrir» de la biblioteca de vídeo funciona igual): busca películas, series y anime, o elige entre los populares, el anime de esta temporada o el calendario de emisión. En la página de una obra:

- **Buscar recursos**: Fushi busca en los sitios BT e indexadores Torznab que añadiste con el título original / los alias de la obra (cada sitio BT puede configurarse para cubrir anime, películas, series, etc.). Los resultados se agrupan en «versiones» por grupo de lanzamiento y resolución; cambia a «Todos los lanzamientos» para ver la lista sin procesar.
- **Suscribirse**: para una serie en emisión, sigue los episodios nuevos del grupo de lanzamiento y la resolución que elijas.
- **Buscar subtítulos**: busca subtítulos de esta obra por separado.
- **⋯ → Pedir a la IA que descargue una obra**: con una frase, la IA encuentra la obra y elige un lanzamiento; consulta [¿Qué es la descarga con IA?](/faq/ai-download.es).

Cuando completas episodios que faltan de una colección que ya está en tu biblioteca, o vas a descargar desde «obras relacionadas», se abre el cuadro **Descarga de anime**: elige la obra en AniList y los «Términos de búsqueda en BT» se rellenan con su título original; los resultados se pueden filtrar por **Sin traducir / Traducido al inglés / No inglés** (elige sin traducir para japonés), limitar a **Solo de confianza** y ordenar por **Seeders / Publicado / Tamaño**; los paquetes de temporada se marcan como «Lote».

Si no aparece nada, normalmente son los términos de búsqueda; consulta [¿No encuentras un anime?](/faq/search-tips.es).

## Descargar

Elige un lanzamiento y descárgalo; la tarea entra en la cola y el progreso se ve en **Explorar → Descargas**. libtorrent viene integrado, no hace falta otro cliente; también puedes conectar qBittorrent y usar «Enviar descarga» para pasarle las tareas.

- **Reproducir mientras descarga**: una vez iniciada la tarea, se puede colocar en la estantería y reproducir desde la biblioteca de vídeo.
- Las descargas terminadas se añaden automáticamente, agrupadas por serie / carpeta y con los metadatos emparejados.
- La subida (seeding) está desactivada por defecto; para devolver algo al enjambre, activa «Activar subida / seeding» en los ajustes de descarga.
- ¿Tienes un enlace magnet o un archivo torrent? Pulsa **Añadir tarea** arriba a la derecha en **Explorar → Descargas**: pega el enlace magnet o «Elegir archivo torrent»; en escritorio también puedes arrastrar un archivo `.torrent` a la ventana.
- Con la [Interconexión de Fushi](/faq/interconnect.es) configurada, «Descargar en» puede apuntar al anfitrión de la interconexión, de modo que tu ordenador o servidor Fushi descargue en nombre del teléfono.

## Subtítulos

Elige **Incluir subtítulos** (o «Subtítulos requeridos») y Fushi empareja los subtítulos japoneses de la serie en Jimaku, asignando los archivos a los episodios al terminar la descarga; si el vídeo ya trae una pista de subtítulos incrustada, la sincronización también se corrige automáticamente con ella. Antes necesitas una clave de API de Jimaku en **Ajustes → Servicios en línea → Fuentes de subtítulos** (gratis en el sitio web de Jimaku). Los episodios que no se emparejaron se pueden completar a mano.

Con los subtítulos puestos, toca palabras durante la reproducción para consultarlas y el signo más para crear tarjetas; la tarjeta incluye la imagen y el audio de esa línea.

## Suscripciones

**Suscríbete** desde la página de la obra o los resultados de búsqueda: «En curso» comprueba periódicamente si hay episodios nuevos y, si los encuentra, los pone en cola, los descarga y los coloca en la estantería; «Una vez» solo obtiene el lote actual. El estado de cada episodio está en **Explorar → Descargas → Suscripciones**.

¿Ya tienes archivos de vídeo? No hace falta buscar: impórtalos a la biblioteca de vídeo desde una carpeta local o una fuente remota como WebDAV.
