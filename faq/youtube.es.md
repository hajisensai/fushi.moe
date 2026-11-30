---
title: "¿Puedo aprender japonés con YouTube en Fushi? ¿Puedo buscar palabras en vídeos en línea?"
description: "Sí. Pega un enlace de YouTube en «Importar vídeo» de Fushi y se reproduce en el reproductor integrado, hasta en 4K; los subtítulos japoneses del propio vídeo (incluidos los generados automáticamente) se pueden tocar para buscar palabras y convertir en tarjetas (repaso de Fushi por defecto, o Anki) con el audio original de la línea y su clip. Netflix, Bilibili y otros vídeos web se reproducen por defecto en el reproductor propio de Fushi y pueden generar subtítulos; en las repeticiones de directos de YouTube se puede mostrar la repetición del chat."
category: "Vídeo"
order: 89
date: 2026-11-30
lang: es
---

YouTube es un tesoro para aprender japonés: vlogs diarios de youtubers japoneses, comentarios de partidas, noticias, entrevistas, canales para aprender japonés; una variedad mucho más amplia que el anime, y muchos vídeos incluyen subtítulos en japonés, ya sea subidos por el creador o generados automáticamente por YouTube. Fushi puede reproducir vídeos de YouTube directamente y convertir esos subtítulos en unos que puedes tocar para buscar palabras y convertir en tarjetas.

Primero, los límites: Fushi **no es un cliente de YouTube**: no hay búsqueda dentro de la app, suscripciones, recomendaciones, comentarios ni inicio de sesión. Encuentras el vídeo en YouTube y **lo importas enlace por enlace**. Una vez importado, funciona de forma muy parecida a un vídeo local.

## Importar un vídeo de YouTube en Fushi

1. Busca el vídeo en YouTube (web o app móvil) y copia el enlace. Se reconocen `youtube.com/watch?v=…`, `youtu.be/…`, `shorts/…` y `m.youtube.com/…`.
2. En la videoteca de Fushi, toca **Importar vídeo**, pega el enlace en **URL del flujo de vídeo** y toca **Importar**.
3. En el escritorio también puedes **arrastrar** el enlace desde la barra de direcciones del navegador directamente a la ventana de la videoteca de Fushi; la importación se abre y se completa automáticamente.
4. El vídeo se añade a la biblioteca como una entrada de streaming: Fushi obtiene una sola vez su título real y su miniatura para la portada. Se escriba el enlace como se escriba, el mismo vídeo se reconoce como una única entrada, así que no hay duplicados. Si lo abres más tarde desde la biblioteca, continúa donde lo dejaste.

Fushi resuelve el flujo de vídeo de nuevo cada vez que lo abres, así que necesitas una red que pueda acceder a YouTube con normalidad; los vídeos eliminados, privados o bloqueados por región no se abrirán.

## Calidad

Fushi reproduce los flujos de vídeo y audio separados de YouTube, **hasta en 4K**. La calidad por defecto se define en **Configuración → Vídeo → Reproducción → «Calidad de YouTube»**: «Automático» prioriza la fluidez (hasta 1080p); elige 2160p para 4K. Durante la reproducción también puedes cambiarla temporalmente en el menú de calidad del reproductor. Los pocos vídeos sin flujos separados solo pueden reproducirse a 360p; es una limitación del lado de YouTube.

## Subtítulos: elige la pista en japonés y toca las palabras

Después de abrir el vídeo, ve al menú **Subtítulos** del reproductor; cada pista de subtítulos que el vídeo tiene en YouTube aparece en su propia fila:

- Los **subtítulos manuales** (subidos por el creador) van primero y muestran solo el nombre del idioma;
- Los **subtítulos generados automáticamente** llevan «(generado automáticamente)» tras el nombre del idioma: YouTube los creó con reconocimiento de voz;
- Los **subtítulos traducidos** llevan «(traducido)» tras el nombre del idioma: es la traducción automática de YouTube.

Al abrir el vídeo, Fushi adjunta automáticamente primero la pista más adecuada (los subtítulos manuales tienen prioridad sobre los generados automáticamente); si no es el idioma que quieres, cámbiala en el menú.

Elige una pista en japonés y el subtítulo aparece en la imagen: **toca las palabras para buscarlas, toca el más para crear una tarjeta**, igual que con el anime. Una pista solo se descarga cuando la eliges, así que abrir un vídeo no descarga todos los idiomas a la vez. Si una pista indica que no tiene texto, prueba con otra.

Algunos consejos:

- **Prefiere los subtítulos manuales en japonés**: son los más precisos. Muchos youtubers japoneses subtitulan sus propios vídeos, sobre todo los canales de enseñanza;
- Los **subtítulos generados automáticamente** son utilizables, pero contienen caracteres erróneos y sus saltos de línea no siempre son correctos; sirven si solo quieres buscar unas pocas palabras; compáralos con el audio antes de crear una tarjeta y corrige los errores en el editor de tarjetas;
- Los subtítulos traducidos solo valen para echar un vistazo rápido de referencia: no aprendas de ellos;
- Si un vídeo no tiene ningún subtítulo en japonés, aún puedes adjuntar un archivo de subtítulos propio con **Importar archivo de subtítulos…** en el menú de subtítulos.

Al crear una tarjeta, el audio de la frase y la imagen animada / clip de la tarjeta se cortan directamente de los flujos reales de vídeo y audio de YouTube según el tiempo de la línea, sin grabación de pantalla, así que el sonido y la imagen tienen la calidad original. Más sobre la creación de tarjetas: [crear tu primera tarjeta](/faq/first-card.es); sobre la ventana de búsqueda: [cómo usar la ventana de búsqueda](/faq/lookup-popup.es).

## ¿Sin subtítulos en japonés? Genéralos

Desde la versión 3.4.0, los flujos en línea como YouTube también pueden **Generar subtítulos** en el **Taller de subtítulos**: Fushi trae el audio del episodio a tu dispositivo, lo transcribe con el modelo de voz del dispositivo y borra el audio temporal una vez guardado el subtítulo; consulta [¿sin subtítulos en japonés? ¿Qué hago?](/faq/asr-subtitles.es). **Alinear con los subtítulos incrustados** en el taller necesita extraer una pista de referencia de un archivo de vídeo local, así que no funciona con YouTube; cuando una herramienta no puede obtener el audio o el archivo que necesita, el taller explica el motivo debajo.

En las **repeticiones de directos** que incluyen repetición del chat, el reproductor puede abrir un panel **Repetición del chat** cuyos mensajes siguen la posición de reproducción, con «Volver al momento actual» para regresar al presente; en **Configuración → Vídeo** puedes elegir si el panel del chat se abre automáticamente cuando una repetición tiene chat y si se muestran los nombres de usuario.

Todo lo demás del reproductor (saltar línea a línea, repetir la línea actual, pausa automática, la lista de subtítulos, la velocidad) funciona como siempre; consulta [controles eficientes para aprender con vídeo](/faq/video-shortcuts.es).

## ¿Y Netflix, Bilibili y otros sitios de vídeo?

Los sitios de vídeo distintos de YouTube (Netflix, Bilibili, niconico, Prime Video, TVer, etc.) sirven una página con un reproductor web en lugar de un archivo de vídeo. Desde la 3.4.0, estos vídeos web **se reproducen por defecto en el reproductor propio de Fushi**: abre el sitio en el **Navegador** de Fushi (la pestaña «Navegador», en las cinco plataformas) y la página de visionado se pasa al reproductor de Fushi, con subtítulos de Fushi, búsquedas y progreso de visionado; Fushi controla la pantalla completa y la rotación. Si no quieres esto para un sitio, elige «Dejar de reproducir los vídeos de este sitio en Fushi» en el menú del sitio. En Windows, pegar una dirección así en «Importar vídeo» también la abre en el reproductor web integrado (en otras plataformas, ábrela desde el Navegador). Los vídeos web también pueden generar subtítulos en el taller de subtítulos, y la cola de creación de tarjetas muestra por qué falló una tarjeta y te permite reintentarla individualmente.

Aún puedes usar la **extensión del navegador de Fushi**: reproduce el vídeo en el navegador de tu ordenador como siempre y la extensión superpone subtítulos sobre el vídeo para que toques una palabra o pases el cursor con Mayús para buscarla, con una barra lateral de subtítulos de todo el episodio, mientras que la creación de tarjetas la gestiona la app de escritorio de Fushi. También puedes ver YouTube en el navegador de esta forma, lo que va bien para vídeos que prefieres ver en la web en lugar de importarlos. Consulta [buscar palabras con la extensión del navegador](/faq/browser-lookup.es).

Para los sitios donde puedes obtener directamente la dirección del archivo de vídeo (enlaces directos mp4, HLS / m3u8), pégala en **URL del flujo de vídeo** igual que un enlace de YouTube, rellenando Referer / User-Agent en «Avanzado (cabeceras anti-leeching)» si hace falta.

## Situaciones habituales

- **Tras importar, sigue cargando o da error**: comprueba primero en un navegador que el vídeo en sí aún se reproduce (no eliminado, no privado, sin restricción de región ni de edad) y luego que tu red actual puede abrir YouTube con normalidad;
- **El menú de subtítulos no tiene ninguna pista de YouTube**: el vídeo simplemente no tiene subtítulos en YouTube (ni siquiera generados automáticamente); la única opción es importar un archivo de subtítulos manualmente;
- **La reproducción se entrecorta**: en **Configuración → Vídeo → Reproducción → «Calidad de YouTube»** baja de 2160p a «Automático», o baja temporalmente un nivel en el menú de calidad del reproductor: el 4K exige mucho tanto a la red como a la decodificación;
- **La biblioteca muestra una portada de marcador**: falló la descarga de la miniatura al importar (se reintenta una vez y después se usa un marcador); la reproducción no se ve afectada.

## Consejos para aprender japonés con YouTube

- **Empieza con contenido que ya disfrutes**: partidas, cocina, vlogs de viajes, canales de actores de doblaje o VTubers que te gusten; poder seguir viendo importa más que cualquier otra cosa;
- **Empieza con vídeos que tengan subtítulos manuales en japonés** y pasa a los que solo tienen subtítulos automáticos cuando mejore tu comprensión auditiva;
- Con quienes hablan rápido, pulsa **[** para bajar un nivel la velocidad y combínalo con **Ctrl+Mayús+P** «Pausar tras cada línea» para escuchar línea a línea;
- Basta con crear tarjetas de unas pocas de las líneas más útiles de cada vídeo; no hagas una tarjeta por cada palabra nueva.

Si aún no tienes Fushi, consíguelo en la [página de descarga](/es/download); para saber más sobre el aprendizaje por inmersión, consulta [inmersión](/es/immersion).
