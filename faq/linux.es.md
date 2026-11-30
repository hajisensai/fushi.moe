---
title: "¿Funciona Fushi en Linux? ¿Hay un paquete para Linux?"
description: "Sí: las versiones oficiales incluyen la app de escritorio para Linux desde la 3.4.1, principalmente como Flatpak oficial (x86_64) con WPE WebKit, mpv y el resto de dependencias dentro, que se actualiza desde la propia app y está disponible en la página de descarga, además de un tar.gz portátil en GitHub Releases; también puedes compilarla desde el código fuente. Para ejecutar Fushi en un servidor Linux o un NAS, usa el fushi_server sin interfaz, que también ofrece paquetes oficiales para Linux."
category: "Instalación y configuración"
order: 41.5
date: 2026-11-30
lang: es
---

Hay dos respuestas, según a qué te refieras:

- **La app de escritorio para Linux**: hay paquetes oficiales, sobre todo un **Flatpak (x86_64)** en la fila de Linux de la [página de descarga](/es/download), además de un **tar.gz** portátil para distribuciones sin Flatpak, que solo está en [GitHub Releases](https://github.com/hajisensai/Fushi/releases). Las versiones oficiales lo incluyen desde la 3.4.1, y cada compilación de depuración trae uno. Si lo prefieres, también puedes compilarla tú mismo desde el código fuente (ver más abajo).
- **Servidores Linux / NAS**: hay un paquete oficial. El servidor sin interfaz **fushi_server** incluye una compilación para Linux x64 que instalas en un servidor doméstico, NAS o VPS como anfitrión de la biblioteca multimedia para Fushi en tus móviles y ordenadores; consulta [¿Qué es el servidor de Fushi (fushi_server)?](/faq/server.es)

## ¿Cómo instalo el Flatpak?

1. Necesitas Flatpak en el sistema (la mayoría de las distribuciones lo traen o se instala con un comando; el modo escritorio de la Steam Deck lo incluye).
2. Descarga `fushi-<version>-linux-x86_64.flatpak` de la página de descarga y ejecuta `flatpak install --user fushi-<version>-linux-x86_64.flatpak`. El runtime de GNOME que necesita se descarga automáticamente de Flathub.
3. O sáltate el archivo e instala directamente desde el repositorio Flatpak de Fushi: `flatpak install --user https://hajisensai.github.io/Fushi/app.fushi.reader.flatpakref` (compilaciones beta y de depuración: `app.fushi.reader.beta.flatpakref` y `app.fushi.reader.debug.flatpakref`).

Después abre Fushi desde el menú de aplicaciones. Actualizaciones: «Buscar actualizaciones» dentro de la app descarga la nueva versión mediante el portal de Flatpak y se reinicia, o simplemente ejecuta `flatpak update`. El canal de actualización sigue a la rama que instalaste (`stable` para versiones oficiales, `beta` para betas, `debug` para compilaciones de depuración); para cambiar de canal, instala la otra rama.

El Flatpak ya incluye **WPE WebKit** (el WebView que hay detrás del lector, la ventana emergente de búsqueda y las fuentes de novelas) y **mpv** (reproducción de vídeo), así que no tienes que instalar esos paquetes de tu distribución.

## Sin Flatpak: el tar.gz portátil

`fushi-<version>-linux-x64.tar.gz` en [GitHub Releases](https://github.com/hajisensai/Fushi/releases) (no en la página de descarga) es la carpeta completa del programa; descomprímelo y ejecuta `fushi` dentro. No tiene instalador en la app: cuando «Buscar actualizaciones» encuentra una versión nueva, solo abre la página de la versión y tú reemplazas la carpeta con el nuevo paquete. Se compila en Debian 13 (trixie), así que el equipo de destino necesita al menos esa glibc (Debian 13, Ubuntu 25.04, Fedora 42 o posterior, o una distribución de lanzamiento continuo como Arch / SteamOS), y las bibliotecas de ejecución las instalas tú mismo igual que en una compilación desde el código fuente (consulta «Otras dependencias de ejecución» y la sección de WPE WebKit más abajo).

## ¿En qué se diferencia de los otros escritorios?

En funciones es básicamente igual que las apps de escritorio de Windows / macOS: novelas ligeras EPUB, manga, anime local, búsqueda y creación de tarjetas (el repaso integrado de Fushi, o Anki de escritorio + AnkiConnect), búsqueda fuera de la app y OCR de pantalla, extensiones de Mihon, interconexión y copia de seguridad en la nube, todo está ahí. **La captura de texto / voz de galgames es solo para Windows**; en Linux la página «Juegos» es un cliente de streaming que puede iniciar juegos en un PC con Windows emparejado y transmitírtelos. Las versiones no se prueban una por una en cada distribución de Linux; si algo falla solo en Linux, se agradecen los comentarios y las correcciones.

## Compilar desde el código fuente: ¿de qué dependen el lector y la ventana de búsqueda? (WPE WebKit)

Las siguientes secciones se aplican a una compilación que **tú mismo compilas desde el código fuente**, y el tar.gz necesita las mismas bibliotecas de ejecución; el Flatpak ya incluye estas dependencias.

El lector EPUB de Fushi, la ventana emergente de búsqueda, las fuentes de novelas de LNReader y pantallas similares se ejecutan dentro de un WebView. En Linux ese WebView es **WPE WebKit**, y es una dependencia de ejecución **opcional**:

- **Con WPE instalado**: todo funciona. En Debian / Ubuntu 25.04 y posteriores instala `libwpewebkit-2.0-1 libwpebackend-fdo-1.0-1`; en Fedora / Arch instala `wpewebkit`.
- **Sin WPE**: la app sigue arrancando y funciona todo lo que no necesita un WebView; donde irían el lector, la ventana de búsqueda o las fuentes de novelas, muestra el motivo y una pista de instalación en lugar de cerrarse.
- **Cuidado con Ubuntu 24.04**: los repositorios oficiales **no tienen** WPE. Además, desde Ubuntu 24.04 AppArmor restringe por defecto los espacios de nombres de usuario sin privilegios, y el sandbox de WPE los necesita; cuando están restringidos, el WebView tampoco está disponible (Fushi muestra el motivo). Los contenedores Docker tampoco tienen espacios de nombres de usuario por defecto.

Lo mismo ocurre al compilar: la biblioteca de implementación del WebView solo se compila si la máquina de compilación tiene los paquetes de desarrollo de WPE; sin ellos obtienes igualmente una compilación que arranca, pero sin WebView.

## Otras dependencias de ejecución (compilaciones desde el código fuente)

El equipo que ejecuta una compilación propia necesita estos paquetes de la distribución:

- **GTK 3**, **libmpv2** (reproducción de vídeo), **libkeybinder-3.0** (atajos globales);
- **ffmpeg / ffprobe** en el PATH (la compilación para Linux no incluye el ffmpeg reducido; usa el del sistema);
- **parecord** (grabación; lo proporciona PulseAudio o PipeWire-pulse);
- opcional: **Open JTalk** (último recurso para el audio de palabras en las tarjetas, puede leer kanji; en Debian / Ubuntu: `open-jtalk open-jtalk-mecab-naist-jdic hts-voice-nitech-jp-atr503-m001`) o **espeak-ng** (solo kana).

La biblioteca del motor BitTorrent integrado solo se incluye si existe: si tu compilación no la incluye, las descargas recurren a un qBittorrent externo; consulta [¿Qué es BitTorrent?](/faq/bittorrent.es)

## ¿Cómo lo compilo desde el código fuente?

Los pasos completos están en la [sección Building del repositorio de GitHub](https://github.com/hajisensai/Fushi#building); los detalles específicos de Linux (lista de dependencias, notas de empaquetado, cómo verificar en Docker) están en `docs/agent/build.md` del repositorio, sección «Linux 桌面（源码构建）» (escritorio Linux, compilación desde el código fuente). A grandes rasgos:

1. Instala **Flutter 3.50.0** (el repositorio está fijado a esta versión; con la 3.44 y anteriores no compila).
2. Instala las dependencias de compilación. En Debian trixie, por ejemplo: `clang cmake ninja-build make pkg-config g++` (g++ 14 o posterior), `libgtk-3-dev liblzma-dev libmpv-dev libsecret-1-dev libkeybinder-3.0-dev`; para el WebView, añade `libwpewebkit-2.0-dev libwpebackend-fdo-1.0-dev libwpe-1.0-dev libepoxy-dev libwayland-dev`.
3. Ejecuta `bash tool/bootstrap.sh` en la raíz del repositorio (descarga las dependencias y aplica los parches de una vez) y luego, en `fushi/`, `flutter build linux --release`.
4. El resultado queda en `build/linux/x64/release/bundle/`. Copia el directorio bundle completo para ejecutarlo, no solo el ejecutable.

El repositorio no incluye un archivo `.desktop`, así que para las asociaciones de archivos y los enlaces `fushi://` tienes que escribir y registrar uno tú mismo. Fushi es de instancia única dentro de una sesión: si lo inicias de nuevo, entrega el archivo que hay que abrir a la ventana que ya está en marcha.

## Mi compilación no arranca en otro equipo: ¿qué hago?

Cuando funciona bien en el equipo de compilación pero no en otro, casi siempre falta una biblioteca de ejecución. Comprueba en este orden:

1. En el directorio bundle del equipo de destino, ejecuta `ldd ./fushi | grep "not found"`; lo que aparezca es lo que falta. Normalmente solo deberían faltar los paquetes de la distribución de «Otras dependencias de ejecución» más arriba: instálalos.
2. Ejecuta `find lib -xtype l` para asegurarte de que no hay enlaces rotos en `lib/` que apunten de vuelta al equipo de compilación. Conserva toda la estructura del directorio bundle al copiar: el motor de diccionarios de Fushi, el motor BitTorrent, pdfium y otras bibliotecas nativas se cargan por ruta absoluta desde el `lib/` junto al ejecutable.
3. Ten en cuenta que las comprobaciones en el equipo de compilación siempre salen bien: los plugins guardan en la compilación rutas de búsqueda de bibliotecas que apuntan de vuelta al directorio de compilación. Para estar seguro de que un paquete se puede distribuir de verdad, verifícalo en un equipo limpio o en un contenedor.
4. Si arranca pero el lector o la ventana de búsqueda salen en blanco, lee el motivo que se muestra en esa zona: normalmente WPE no está instalado, o el sistema prohíbe los espacios de nombres de usuario sin privilegios (ver arriba).

Si lo empaquetas para la comunidad (por ejemplo, en un repositorio de una distribución), declara estas dependencias de ejecución en el paquete e incluye un archivo `.desktop` para que los usuarios puedan abrirlo desde el menú nada más instalarlo.

## ¿Solo lo quieres en un servidor Linux? Usa fushi_server

Si tu equipo Linux es un NAS o un servidor arrinconado y no necesitas la app de escritorio, usa **fushi_server** directamente:

- Descarga `fushi_server-…-linux-x64.tar.gz` de [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases) (los canales oficial, beta y de depuración se publican automáticamente junto con la app) y descomprímelo; también hay una imagen Docker oficial; el motor BitTorrent integrado y el onnxruntime que se usa para OCR / reconocimiento de subtítulos van incluidos;
- necesita glibc 2.35 o posterior (Debian 12 / Ubuntu 22.04 y posteriores), y ffmpeg / ffprobe en el PATH o sus rutas en la configuración;
- tiene una WebUI y puede escanear tus carpetas de vídeo / libros / manga para crear una biblioteca, hacer OCR de tomos enteros de manga, reconocer subtítulos y descargar por ti; Fushi en tus móviles y ordenadores se empareja con él mediante la [Interconexión de Fushi](/faq/interconnect.es) y navega y reproduce directamente desde él.

Para los pasos de despliegue, consulta [¿Qué es el servidor de Fushi (fushi_server)?](/faq/server.es) Para otras plataformas, consulta [¿Qué plataformas son compatibles?](/faq/platforms.es) y [¿Cómo instalo Fushi en Windows?](/faq/windows-install.es)
