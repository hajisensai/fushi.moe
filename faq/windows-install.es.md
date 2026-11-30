---
title: "¿Cómo instalo Fushi en Windows? ¿Instalador o versión portátil?"
description: "En Windows, descarga el instalador fushi-…-windows-setup.exe. No necesita permisos de administrador, se instala para el usuario actual, incluye la extracción de audio de Galgame y la búsqueda de texto en el escritorio, y se actualiza solo desde la propia app. Aquí tienes los pasos de instalación, dónde se guardan tus datos, qué hacer con SmartScreen y qué pasó con la versión portátil."
category: "Instalación y configuración"
order: 41.1
date: 2026-11-30
lang: es
---

Hay una sola forma recomendada de instalar Fushi en Windows: en la [página de descargas](/es/download), haz clic en «Descargar» en la fila de Windows, obtén `fushi-<version>-windows-setup.exe` y haz doble clic en él. La página de descargas describe esa fila como «Incluye la extracción de audio de Galgame y la búsqueda de texto en el escritorio»: la captura de texto y voz de Galgame solo existe en Windows.

## ¿Instalador o zip portátil?

**Ahora solo se publica el instalador.** La página de descargas tenía antes una fila «Windows (portátil)» con un `-windows-x64.zip` que bastaba descomprimir y ejecutar (sin accesos directos, sin asociaciones de archivos, sin actualización automática). Esa fila se ha eliminado y las versiones actuales de GitHub Releases solo incluyen `-windows-setup.exe`. Así que no hay nada que elegir: usa el instalador.

El instalador ya es ligero y evita lo que suele preocupar:

- **No necesita permisos de administrador.** Se instala por usuario (sin aviso de UAC), coloca el programa por defecto en `%LOCALAPPDATA%\Fushi` y solo escribe en la parte del registro del usuario actual.
- **No se apodera de tu reproductor predeterminado.** El paso «Asociación de archivos» tiene dos casillas opcionales: añadir Fushi a la lista «Abrir con» del menú contextual para mkv / mp4 y otros vídeos, y para epub / pdf / txt / cbz y otros archivos de libros y manga. En palabras del propio instalador: «estas opciones no cambiarán tu reproductor predeterminado».
- **El acceso directo del escritorio es opcional.** «Crear un acceso directo en el escritorio» viene marcado por defecto; desmárcalo si no lo quieres. Las actualizaciones automáticas posteriores no lo volverán a crear ni moverán un icono que ya hayas colocado.

Si actualizas desde Hibiki (el nombre de Fushi antes del cambio), basta con ejecutar el nuevo instalador: se actualiza sobre la instalación existente y migra tus datos automáticamente.

## Pasos de instalación

1. En la [página de descargas](/es/download), elige «Estable» (recomendada para el uso diario) o «Depuración» (las novedades llegan primero aquí; consulta [Compilaciones estable, beta y de depuración](/faq/channels.es)) y haz clic en «Descargar» en la fila de Windows. La página descarga el archivo en fragmentos paralelos desde varias fuentes dentro de tu navegador y después comprueba su SHA-256; «SHA-256 verified» significa que el archivo está completo. Si la descarga es lenta o falla, consulta [La descarga es lenta o no se abre](/faq/download.es).
2. Haz doble clic en `setup.exe`. El asistente de instalación sigue el idioma de pantalla de Windows; las páginas son, en orden: ubicación de instalación → (solo en instalaciones nuevas) **ubicación de almacenamiento de datos** → accesos directos y asociaciones de archivos → instalación.
3. Deja marcada «Iniciar Fushi» en la última página. El primer arranque abre el asistente de bienvenida: elige tus funciones, instala el paquete recomendado, elige «Cómo repasas» y listo (el valor predeterminado es **Repaso de Fushi**, sin nada más que instalar; para seguir usando Anki, haz clic en «Usar Anki en su lugar…» y conecta Anki, consulta [¿Cómo conecto Anki?](/faq/anki.es)). Consulta también [Cerré el asistente de bienvenida a medias. ¿Cómo lo vuelvo a abrir?](/faq/onboarding.es)

## ¿Dónde va el programa y dónde van mis datos?

Son dos cosas distintas, y el instalador las pregunta por separado:

- La **ubicación de instalación** contiene el programa en sí, que es pequeño.
- La **ubicación de almacenamiento de datos** contiene libros, manga, portadas, subtítulos, diccionarios y la base de datos. El instalador avisa de que «estos datos pueden ocupar mucho más que el propio programa: elige una ubicación con mucho espacio». Por defecto es una carpeta `Fushi` dentro de Documentos. Solo el paquete recomendado (diccionarios de japonés + biblioteca de audio de pronunciación) ocupa unos 9,5 GB, así que si tu unidad C: va justa, elige otra unidad aquí mismo.

Esa página **solo aparece en una instalación nueva**. Las actualizaciones, reinstalaciones y actualizaciones automáticas desde la app no vuelven a preguntar y nunca tocan tu biblioteca existente. Para mover tus datos más adelante, usa **Ajustes → Almacenamiento → Ubicación de almacenamiento de datos**: Fushi los migra y reescribe las rutas guardadas en la base de datos. No cortes y pegues la carpeta a mano. Si tus datos se quedan en tu equipo se explica en [¿Dónde se guardan mis datos? ¿Se sube algo?](/faq/data.es)

Al desinstalar Fushi (desde «Configuración → Aplicaciones» de Windows) se elimina la carpeta del programa. Tu ubicación de almacenamiento de datos no está dentro de ella, así que para borrarlo todo tienes que eliminar esa carpeta tú mismo; comprueba antes que tienes las copias de seguridad que necesites.

## «Windows protegió su PC» (SmartScreen): ¿qué hago?

El instalador de Windows y los archivos del programa de Fushi están firmados por la canalización de publicación. Pero SmartScreen no mira solo las firmas, sino también cuánta gente ha descargado un archivo. Una versión recién publicada empieza con cero descargas, así que a veces puede aparecer la pantalla azul «Windows protegió su PC». No significa que haya nada malo en el archivo:

1. Asegúrate de que lo conseguiste en la página de descargas de fushi.moe o en [GitHub Releases](https://github.com/hajisensai/Fushi/releases), y de que la página de descargas mostró «SHA-256 verified».
2. Haz clic en «Más información» en el aviso y después en «Ejecutar de todas formas».

Los falsos positivos del antivirus funcionan igual: el componente de captura de Galgame (se instala con el programa, en `voice_hook` dentro de la carpeta de instalación) inyecta una DLL en el proceso del juego, y el software de seguridad a veces marca ese comportamiento. Solo se ejecuta cuando usas la captura de Galgame; si lo bloquean, añade la carpeta de instalación de Fushi a la lista de permitidos de tu antivirus.

## Requisitos del sistema y problemas habituales

- **Windows de 64 bits**: el instalador es x64; se recomienda Windows 10 / 11. El lector, la ventana emergente de búsqueda y pantallas similares usan el componente Edge WebView2 del sistema, que Windows 10 / 11 normalmente ya tienen.
- **Actualización automática**: Fushi busca actualizaciones por sí mismo. En **Ajustes → Sistema e información → Actualizaciones de la app** puedes cambiar el «Canal de actualización», elegir una «Fuente de descarga preferida» y «Buscar actualizaciones» manualmente. Con «Instalar actualizaciones automáticamente» activado, se descarga una versión nueva, se instala en silencio y Fushi se vuelve a abrir (el equipo no se reinicia). Para elegir canal, consulta [Compilaciones estable, beta y de depuración](/faq/channels.es).
- **«Componente en uso» al actualizar**: si hay un juego en ejecución con la captura de Galgame conectada, la actualización avisa de que el componente de captura de Galgame está en uso: cierra el juego y actualiza. Si el componente del reproductor `libmpv-2.dll` está retenido, cierra los procesos de Fushi sobrantes que se indican; si no basta, reinicia Windows una vez e instala de nuevo.
- **Datos en una unidad de red o extraíble**: puedes poner la ubicación de almacenamiento de datos en una unidad externa, pero si esa unidad no está conectada al arrancar, Fushi muestra «La ubicación de datos no responde»: cuando la unidad esté lista, «Reintentar» vuelve a tus datos, o «Iniciar con ubicación predeterminada» inicia solo esta sesión en la ubicación predeterminada; los datos de la ubicación original no se tocan. Usa solo una unidad que esté siempre conectada.
- **Equipo nuevo**: en el antiguo, exporta una copia de seguridad en **Ajustes → Sincronización y copia de seguridad**, instala Fushi en el nuevo e impórtala; o activa la copia en la nube o la [copia por interconexión](/faq/interconnect.es) para no copiar archivos a mano.
- **Móviles y tablets**: para leer la misma biblioteca en el móvil, convierte el PC con Windows en anfitrión con la [interconexión de Fushi](/faq/interconnect.es) en lugar de volver a importarlo todo en cada dispositivo.

Para otras plataformas, consulta [¿Cómo instalo Fushi en Android?](/faq/android-install.es) y [¿Cómo instalo Fushi en macOS?](/faq/macos-install.es); para un resumen de las diferencias entre plataformas, consulta [¿Qué plataformas son compatibles?](/faq/platforms.es)
