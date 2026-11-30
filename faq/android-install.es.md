---
title: "¿Cómo instalo Fushi en Android? ¿Qué arquitectura de APK elijo?"
description: "En Android, descarga el APK de Android (arm64), que es el de casi todos los móviles, con Android 8.0 o posterior. Los dispositivos antiguos de 32 bits usan arm32, los emuladores y las tabletas x86 usan x86_64, y el canal de depuración tiene un único paquete arm64. Después la app busca actualizaciones y elige el paquete adecuado para tu dispositivo, así que puedes ver anime, leer novelas ligeras, buscar palabras, crear tarjetas y repasarlas enseguida."
category: "Instalación y configuración"
order: 41.2
date: 2026-11-30
lang: es
---

Fushi para Android no está en ninguna tienda de aplicaciones; descargas el APK desde la [página de descarga](/es/download) y lo instalas. El mínimo es **Android 8.0 (API 26)**: los sistemas más antiguos no pueden instalarlo (la versión 3.4.1 lo subió desde Android 7.0; los dispositivos con Android 7.x se quedan en versiones anteriores).

## ¿Qué APK debo descargar?

En «Estable», la página de descarga tiene tres filas de Android. Solo se diferencian en la arquitectura de la CPU:

| Fila en la página de descarga | El nombre del archivo termina en | Para quién |
|---|---|---|
| Android (arm64) | `-arm64-v8a.apk` | La mayoría de los móviles |
| Android (arm32) | `-armeabi-v7a.apk` | Dispositivos antiguos de 32 bits |
| Android (x86_64) | `-x86_64.apk` | Emuladores / tabletas x86 |

Si no estás seguro, elige **arm64**: los móviles, las tabletas y la mayoría de los lectores de tinta electrónica de los últimos años son ARM de 64 bits. Solo si no se instala (el sistema dice que es incompatible con tu dispositivo, falla al analizar el paquete, etc.), prueba arm32. Si ejecutas Fushi en un emulador de Android en un PC, elige x86_64.

Si cambias a «Depuración», Android tiene **un único paquete arm64** (el nombre del archivo termina en `-debug.apk`), así que no hay nada que elegir; los dispositivos antiguos de 32 bits y los emuladores x86 no pueden instalar la compilación de depuración y deben usar el paquete estable correspondiente. Para ver la diferencia entre los canales, consulta [Compilaciones estable, beta y de depuración](/faq/channels.es).

## Pasos de instalación

1. Abre la [página de descarga](/es/download) en el navegador del móvil y pulsa «Descargar» en la fila correcta. La página descarga en fragmentos paralelos y comprueba el SHA-256; «SHA-256 verificado» significa que el archivo está completo. Si la conexión es lenta, usa el «enlace directo de GitHub» que aparece al lado; consulta [La descarga es lenta o no se abre](/faq/download.es). También puedes descargarlo en un ordenador y copiarlo al móvil.
2. Abre el APK descargado. La primera vez que instalas una app desde un navegador o un administrador de archivos, el sistema te pide permitir la «instalación de apps desconocidas»; sigue el aviso para activarlo, vuelve y pulsa Instalar. La redacción cambia según el fabricante, y algunos ejecutan un análisis de seguridad adicional: elige continuar con la instalación.
3. Abre Fushi. El primer inicio lanza el asistente de bienvenida: elige el idioma de la interfaz y el tema, selecciona las funciones que quieras, descarga el paquete recomendado y elige «Cómo repasas» (por defecto es el **Repaso de Fushi**: no hay que instalar nada más y las tarjetas que crees pasan directamente al repaso; para seguir usando Anki, pulsa «Usar Anki en su lugar…» y conecta AnkiDroid). Consulta [Cerré el asistente de bienvenida a medias. ¿Cómo lo vuelvo a abrir?](/faq/onboarding.es)

El paquete recomendado (diccionarios de japonés + biblioteca de audio de pronunciación en japonés / inglés) pesa unos 9,5 GB. Antes de descargarlo en un móvil, asegúrate de tener espacio y, si es posible, usa Wi-Fi. Si estudias otro idioma, puedes omitirlo e importar tus propios diccionarios; consulta [¿Es solo para japonés?](/faq/languages.es)

## ¿Cómo funcionan las actualizaciones en Android?

No hace falta volver a la página de descarga cada vez. Fushi busca versiones nuevas por sí mismo; en **Configuración → Sistema e información → Actualizaciones de la app** hay:

- **Canal de actualización**: Estable / Beta / Depuración.
- **Fuente de descarga preferida**: Automático (recomendado) / Espejo de Cloudflare / GitHub directo; si la que elegiste no está disponible, se cambia automáticamente.
- **Buscar actualizaciones**: comprueba ahora mismo; «Ver registro de cambios» muestra qué cambió en cada versión.
- **Instalar actualizaciones automáticamente**: si está activado, la versión nueva se descarga y se lanza el instalador automáticamente.

Las actualizaciones dentro de la app **eligen el paquete de la arquitectura de tu dispositivo**: si tienes instalado arm64, seguirás recibiendo arm64, nunca uno equivocado. La primera vez que actualizas desde la app, el sistema muestra «Permitir instalar actualizaciones»: Android exige autorizar por separado a cada app que instala APK. Permite a Fushi instalar aplicaciones en los ajustes del sistema, vuelve y pulsa «Reintentar instalación».

## ¿Funciona en tabletas y lectores de tinta electrónica?

Sí. Las tabletas Android usan el mismo APK; el diseño se adapta al ancho de pantalla, así que funcionan tanto el anime en horizontal como la lectura a dos columnas. Con un teclado o un mando conectado, puedes moverte por la mayoría de las páginas con las flechas y confirmar.

En los lectores de tinta electrónica con Android (Boox, iReader y similares), para novelas ligeras y manga ve a **Configuración → Apariencia → Interfaz** y activa el «Modo e-ink»: un tema en blanco y negro puro, sin animaciones y con resaltados en forma de línea, que reduce el efecto fantasma al refrescar la pantalla de tinta electrónica. Los ajustes de búsqueda también tienen «Desplazamiento instantáneo de la ventana»; juntos reducen mucho los refrescos. Estos dispositivos también suelen ser ARM de 64 bits, así que usa el paquete arm64; algunos modelos antiguos son de 32 bits: cambia a arm32 si no se instala.

## Preguntas frecuentes y trampas

- **No puedes tener instaladas a la vez la versión estable y la de depuración.** Son la misma app (el mismo nombre de paquete): instalar la de depuración sustituye a la estable y conserva tus datos, y viceversa.
- **Volver a una versión anterior no se instala.** Android no permite instalar un paquete con un código de versión menor sobre uno mayor, así que pasar de una compilación de depuración más nueva a una estable más antigua se rechaza. La única forma es exportar una copia de seguridad en **Configuración → Sincronización y copia de seguridad**, desinstalar, instalar la versión anterior e importar la copia. Por eso mismo conviene exportar una copia de seguridad antes de cambiar de canal.
- **Desinstalar borra tus datos.** En Android, la base de datos de Fushi (progreso de lectura, registros de estudio, ajustes) y los diccionarios y libros que importaste están en el almacenamiento propio de la app y se borran al desinstalar; solo los archivos originales que referenciaste directamente desde el almacenamiento del móvil, como los vídeos, siguen donde estaban. Haz siempre una copia de seguridad antes de desinstalar, o configura la copia en la nube / la copia por [interconexión](/faq/interconnect.es).
- **Dónde está la biblioteca**: por defecto en el almacenamiento interno de la app, fuera del alcance de los administradores de archivos y las apps de limpieza (la base de datos siempre ha sido interna). La versión 3.4.0 colocó la biblioteca de las instalaciones nuevas en el almacenamiento externo `Android/data/…/files/data`, una carpeta que los administradores de archivos, los ordenadores y las apps de limpieza pueden borrar por accidente; desde 3.4.1 vuelve a ser interna, y las instalaciones cuya biblioteca sigue siendo externa reciben un aviso único en la página de inicio para devolverla al almacenamiento interno, o puedes moverla más tarde en **Configuración → Almacenamiento**. En los libros cuyos archivos ya se perdieron, desde 3.4.2 volver a importar los archivos originales los restaura en su sitio, con el progreso y las estadísticas intactos.
- **Abrir desde otras apps**: en un administrador de archivos, navegador o app de chat, «Abrir con» Fushi o «Compartir» un EPUB / PDF / TXT / CBZ con Fushi, y se importa y se abre al instante.
- **Qué repaso usar**: por defecto es el repaso integrado de Fushi; consulta [¿Puedo repasar sin Anki?](/faq/srs.es) **Si prefieres seguir usando Anki**: en Android eso significa AnkiDroid. Instala primero AnkiDroid desde tu tienda de aplicaciones, luego pulsa «Usar Anki en su lugar…» en el asistente de bienvenida, o cambia «Destino de las tarjetas» a Anki en **Configuración → Creación de tarjetas**, y conéctalo; consulta [¿Cómo conecto Anki?](/faq/anki.es)
- **Funciones solo de escritorio**: la captura de texto / voz de galgames es solo para Windows; en un móvil puedes jugar a los juegos de tu PC mediante [streaming de juegos](/faq/game-streaming.es). Si tu biblioteca es grande y no quieres importarla de nuevo en el móvil, convierte el ordenador en anfitrión de la [interconexión de Fushi](/faq/interconnect.es) y explora y reproduce desde el móvil.

Para otras plataformas, consulta [¿Cómo instalo Fushi en Windows?](/faq/windows-install.es) y [¿Cómo instalo la versión de iOS y por qué faltan algunas funciones?](/faq/ios-limits.es); para una comparación de todas las plataformas, consulta [¿Qué plataformas son compatibles?](/faq/platforms.es)
