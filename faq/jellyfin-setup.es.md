---
title: "¿Cómo reproduzco anime de un servidor Jellyfin / Emby / Plex en Fushi?"
description: "Configuración → Servicios en línea → Jellyfin · Emby (o Plex): introduce la dirección del servidor e inicia sesión. Después, explora las carpetas del propio servidor en la sección «Servidores multimedia» de la biblioteca de vídeo; los vídeos se reproducen en streaming directo, las pistas de subtítulos siguen siendo pulsables para consultar y crear tarjetas, y el progreso se sincroniza en ambos sentidos con el servidor. Funciona en Windows, macOS, Linux, Android e iOS."
category: "Vídeo"
order: 82
date: 2026-11-30
lang: es
---

Si tienes Jellyfin, Emby o Plex en casa, no hace falta copiar el anime otra vez a Fushi: inicia sesión una vez y los vídeos del servidor se reproducen dentro de Fushi, con palabras pulsables y creación de tarjetas como siempre. Jellyfin y Emby comparten la misma API, así que los pasos siguientes valen para ambos; Plex está al final. (¿No sabes qué son? Empieza con [¿Qué son Jellyfin, Emby y Plex?](/faq/media-servers.es).)

## Antes de empezar

- El servidor está instalado, ha escaneado sus bibliotecas y ves tu anime en su propia interfaz web o app.
- Conoces la dirección del servidor: en una LAN suele ser `http://192.168.x.x:8096` (Jellyfin y Emby usan por defecto el puerto 8096; Jellyfin con HTTPS activado usa el 8920; detrás de un proxy inverso es tu propio dominio). En el móvil usa la dirección IP: Android e iOS no resuelven nombres `.local` ni nombres de equipos Windows.
- Una cuenta en el servidor (usuario + contraseña). Los usuarios de Emby que inician sesión con Emby Connect necesitan una contraseña local definida en el servidor para ese usuario.

## Paso 1: iniciar sesión

**Configuración → Servicios en línea → Jellyfin · Emby**

1. Pulsa **Añadir un servidor** e introduce la dirección anterior como **URL del servidor**. Cuidado con los dos puntos y los puntos de ancho completo si escribes con un método de entrada CJK.
2. Introduce usuario y contraseña y pulsa **Iniciar sesión**. Si todo va bien, aparece en «Servidores con sesión iniciada». Puedes iniciar sesión en varios servidores.

El token de inicio de sesión se guarda en el dispositivo; **Cerrar sesión** lo elimina junto con la caché de ese servidor.

Si un servidor tiene varias direcciones (LAN, pública, proxy inverso), añádelas en sus **Rutas** con «Añadir ruta» y cambia cuando quieras; el inicio de sesión vale en todas las rutas.

## Paso 2: explorar en la sección «Servidores multimedia»

La biblioteca de vídeo tiene arriba una sección **Servidores multimedia**: servidor → biblioteca → serie → temporada → episodio, explorando el árbol de carpetas del propio servidor, además de «Buscar en este servidor». Pulsa un episodio:

- **Streaming directo**: sin transcodificación; el servidor envía el archivo original y el reproductor propio de Fushi lo decodifica, así que HEVC / 10 bits / mkv funcionan sin problema.
- **Subtítulos**: los subtítulos de texto del servidor para ese vídeo (`.srt` / `.ass` externos o pistas de texto dentro del mkv) se descargan automáticamente y se cargan como subtítulos externos: **pulsables y aprovechables para tarjetas**. Las pistas gráficas tipo PGS no llevan texto y necesitan OCR; consulta [subtítulos externos, incrustados y quemados](/faq/subtitle-types.es). ¿No hay subtítulo japonés en el servidor? Importa uno a mano o deja que Jimaku lo asocie, igual que con un vídeo local.
- **Progreso sincronizado en ambos sentidos**: el servidor guarda por dónde vas (cada 10 segundos, como el cliente web de Jellyfin) y Fushi lee el punto de reanudación del servidor: si lo dejas a medias en la app móvil de Jellyfin, Fushi continúa desde ahí, y viceversa.
- **Descargar a este dispositivo**: para ver sin conexión o exportar clips, descarga el archivo completo desde el menú de la tarjeta; la exportación de clips solo funciona con archivos locales.
- Crear tarjetas desde un stream es más lento; «Configuración → Creación de tarjetas → Creación de tarjetas con vídeo en línea» permite crearlas en segundo plano o después de ver el vídeo; consulta [el artículo sobre streaming](/faq/anime-online.es).

## Mezclarlos con vídeos locales

Por defecto, los elementos de servidores multimedia solo aparecen en la sección «Servidores multimedia». Para que aparezcan junto a los vídeos locales en las vistas de inicio, series y todos los vídeos, activa **Mostrar en la biblioteca de vídeo** en los ajustes del servidor y, si hace falta, ajusta dos opciones:

- **Bibliotecas a listar**: sin ninguna marcada = todas las bibliotecas de vídeo. En un servidor grande (decenas de miles de elementos, o uno público) **marca solo la una o dos bibliotecas que realmente ves**: mezclar implica paginar el listado del servidor, y enumerar un servidor entero es lento y puede parecerle un abuso al servidor.
- **Listar elementos al entrar en Vídeo**: en servidores muy grandes desactívalo y lista solo al **tirar para actualizar** en la biblioteca de vídeo.

## Plex

**Configuración → Servicios en línea → Plex**: **Iniciar sesión con Plex** (autoriza Fushi en el navegador; los servidores accesibles de la cuenta se añaden automáticamente) o **Conectar manualmente** con la dirección del servidor y un X-Plex-Token. Después, explóralo en la misma sección «Servidores multimedia»; la reproducción envía el archivo original directamente, sin transcodificación de Plex. El progreso también se sincroniza con el servidor Plex: tu posición se guarda mientras ves el vídeo y un episodio se marca como visto al pasar del 90 %.

## También música

Este artículo trata de vídeo. Las bibliotecas de música de tu servidor también se pueden reproducir en el módulo de música de Fushi: los servidores Jellyfin / Emby en los que iniciaste sesión aquí aparecen automáticamente en los ajustes de servidores de música, donde un interruptor añade sus álbumes a tu biblioteca; los servidores OpenSubsonic como Navidrome se añaden allí por separado. Desde la 3.4.0 se admiten álbumes, descargas sin conexión, favoritos y letras del servidor; consulta [música](/faq/music.es).

## Situaciones habituales

- **Falla el inicio de sesión**: abre primero la misma dirección en un navegador del móvil o del ordenador para comprobar que carga; incluye el puerto; detrás de un proxy inverso con HTTPS usa `https://`; en Jellyfin / Emby el usuario y la contraseña son los de la cuenta del servidor, no los de una cuenta en la nube como Emby Connect.
- **La lista está vacía**: la biblioteca no es de tipo vídeo (en Jellyfin el tipo de biblioteca debe ser Películas / Series / Contenido mixto); en modo mixto también puede estar desactivado «listar automáticamente»: tira para actualizar.
- **El modo mixto lista solo una parte del servidor**: los servidores con cientos de miles de elementos activan el cortacircuitos de paginación y Fushi te avisa de que la lista está incompleta; marca menos bibliotecas o explora directamente en la sección «Servidores multimedia».
- **El servidor rechaza la app**: algunos servidores solo permiten clientes concretos; pregunta al administrador del servidor.
- **No quieres montar ningún servidor**: Fushi en tu ordenador puede ser el propio anfitrión; consulta [Interconexión de Fushi](/faq/interconnect.es).
