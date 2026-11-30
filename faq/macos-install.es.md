---
title: "¿Cómo instalo Fushi en macOS? ¿Funciona en Macs con Intel?"
description: "Fushi para macOS solo es compatible con Apple Silicon (serie M) y requiere macOS 13.4 o posterior; los Mac con Intel ya no son compatibles. Descomprime la descarga, arrástrala a Aplicaciones y, si Gatekeeper bloquea el primer inicio, haz clic en «Abrir de todos modos» en Privacidad y seguridad. Después se actualiza solo, y ver anime, leer, consultar palabras, crear tarjetas y repasarlas funcionan igual que en las demás plataformas."
category: "Instalación y configuración"
order: 41.3
date: 2026-11-30
lang: es
---

Comprueba primero tu chip: Fushi para macOS **solo es compatible con Apple Silicon** (M1 / M2 / M3 / M4 y otros chips de la serie M); **los Mac con Intel ya no son compatibles**. Requiere **macOS 13.4 o posterior**.

¿No sabes qué Mac tienes? Abre el menú Apple, arriba a la izquierda → «Acerca de este Mac». Si la línea «Chip» dice Apple M…, es Apple Silicon; si dice «Procesador Intel …», es un Mac con Intel.

## ¿Puedo instalarlo todavía en un Mac con Intel?

Desde octubre de 2026, la propia app de macOS y todos los componentes nativos que incluye (la interconexión P2P, el motor BitTorrent integrado, la sincronización con Anki, el ffmpeg reducido, el entorno de ejecución de extensiones de Mihon, etc.) se compilan solo para arm64, y la cadena de publicación tiene una comprobación que asegura que ninguna otra arquitectura se cuele en la app. Las versiones anteriores eran paquetes universales con código para Intel y para Apple Silicon; esa línea se ha interrumpido. Las versiones nuevas no se abren en un Mac con Intel, y los scripts de compilación terminan con un error en un host Intel, así que tampoco sirve compilarla uno mismo.

La alternativa para quienes tienen un Mac con Intel es usar otro dispositivo como principal: tanto los móviles como las tabletas ([Android](/faq/android-install.es) o [iOS](/faq/ios-limits.es)) funcionan. Si tu biblioteca es grande, guárdala en un PC con Windows o en el [servidor de Fushi](/faq/server.es) de un NAS, y usa la [interconexión de Fushi](/faq/interconnect.es) para explorarla, reproducirla en streaming y sincronizar el progreso desde el móvil o la tableta. Ten en cuenta que la extensión de navegador de Fushi funciona junto con la app de escritorio de Fushi que se ejecuta en el mismo equipo (las consultas usan los diccionarios de la app), así que tampoco sirve en un Mac con Intel; consulta [¿Cómo consulto palabras en el navegador?](/faq/browser-lookup.es)

## Pasos de instalación

1. En la [página de descargas](/es/download), elige «Estable» o «Depuración» (consulta [Compilaciones estables, beta y de depuración](/faq/channels.es)) y haz clic en «Descargar» en la fila de macOS. Esa fila dice «Solo Apple Silicon (serie M)»; obtienes un `.zip`, cuyo SHA-256 se comprueba al terminar la descarga.
2. Haz doble clic en el zip para extraer `fushi.app`. **Arrástrala a la carpeta Aplicaciones** antes de abrirla, en lugar de ejecutarla desde Descargas: las actualizaciones dentro de la app la reemplazan estés donde estés, y Aplicaciones es el sitio más sencillo para eso.
3. El primer inicio abre el asistente de bienvenida: elige idioma y tema, selecciona funciones, instala el paquete recomendado y elige «Cómo repasas». La opción predeterminada es **Repaso de Fushi**: no hay nada más que instalar y las tarjetas que crees pasan directamente al repaso; consulta [¿Puedo repasar sin Anki?](/faq/srs.es)
   - **Si prefieres seguir usando Anki**: haz clic en «Usar Anki en su lugar…» en ese paso, y el siguiente conecta Anki y elige un mazo y un tipo de nota (en un Mac eso significa Anki de escritorio + el complemento AnkiConnect; consulta [¿Cómo conecto Anki?](/faq/anki.es)).

Las versiones más recientes de GitHub Releases traen además, junto al zip, un `.dmg` con el mismo nombre: ábrelo y arrastra fushi.app al icono de Aplicaciones que aparece al lado. Instala la misma app.

## «Apple no ha podido verificar…» al abrir por primera vez: ¿qué hago?

La compilación de macOS aún no está notarizada por Apple (está firmada ad hoc), así que Gatekeeper bloquea el primer inicio con «Apple no ha podido verificar que “fushi.app” esté libre de software malicioso que pueda dañar tu Mac o poner en riesgo tu privacidad». El paquete no está dañado; solo tienes que permitirlo una vez, de cualquiera de estas dos formas:

1. Arrastra fushi.app a Aplicaciones y haz doble clic una vez (se bloquea). Después abre **Ajustes del Sistema → Privacidad y seguridad**, desplázate hacia abajo, busca fushi, haz clic en «Abrir de todos modos» y confirma.
2. O ejecuta esto en Terminal:

   ```bash
   xattr -dr com.apple.quarantine /Applications/fushi.app
   ```

   Después, haz doble clic como siempre.

Solo hace falta hacerlo una vez; las actualizaciones posteriores dentro de la app no lo necesitan de nuevo. El dmg incluye un archivo «打开说明 How to open.txt» con los mismos pasos.

## ¿Qué permisos del sistema necesita?

Fushi solo los pide cuando usas la función que los necesita; si no las usas, no tienes que conceder ninguno:

- **Accesibilidad**: la consulta fuera de la app (seleccionar texto en otra app y pulsar el atajo para buscarlo) tiene que leer el texto seleccionado en otras apps, así que activa Fushi en «Privacidad y seguridad → Accesibilidad». Sin ello, el atajo solo consulta el texto del portapapeles. Consulta la [consulta global](/faq/global-lookup.es) para ver cómo se usa.
- **Grabación de pantalla**: el OCR de pantalla de la bola flotante necesita que Fushi esté permitido en «Ajustes del Sistema → Privacidad y seguridad → Grabación de pantalla».

Estos permisos se mantienen tras las actualizaciones dentro de la app, así que no tienes que volver a marcarlos después de cada actualización.

## Actualizaciones y otras notas

- **Actualizaciones dentro de la app**: **Ajustes → Sistema e información → Actualizaciones de la app** te permite cambiar el «Canal de actualización», elegir una «Fuente de descarga preferida» y «Buscar actualizaciones». Con «Instalar actualizaciones automáticamente» activado, se descarga una versión nueva, reemplaza fushi.app en `/Applications` y se vuelve a abrir; si el reemplazo falla, se revierte a la versión anterior, de modo que nunca te quedas con una app a medio instalar que no se abre.
- **Actualizar desde una versión antigua requiere un paso manual**: cuando las compilaciones pasaron a ser solo para Apple Silicon, el nombre del paquete cambió de `-macos.zip` a `-macos-arm64.zip`. El actualizador de las versiones antiguas solo reconoce el nombre antiguo, así que puede decir «Tienes la última versión». En ese caso, descarga una vez la versión nueva desde la página de descargas y colócala en Aplicaciones sobre la antigua; a partir de entonces las actualizaciones automáticas funcionan con normalidad.
- **Ubicación de almacenamiento de datos**: en escritorio, **Ajustes → Almacenamiento → Ubicación de almacenamiento de datos** mueve los libros, el manga, los diccionarios y la base de datos a una unidad externa o a otra carpeta, y Fushi migra a la vez las rutas guardadas en la base de datos. El paquete recomendado ocupa unos 9,5 GB, así que conviene tenerlo en cuenta si la unidad interna de tu Mac es pequeña.
- **La captura de galgames es solo para Windows**: en un Mac, la página «Juegos» es un cliente de streaming: puede iniciar juegos en un PC con Windows emparejado y transmitirlos; consulta [streaming de juegos](/faq/game-streaming.es).

Para otras plataformas, consulta [¿Cómo instalo Fushi en Windows?](/faq/windows-install.es) y [¿Cómo instalo la versión de iOS y por qué faltan algunas funciones?](/faq/ios-limits.es); para todas las diferencias entre plataformas, consulta [¿Qué plataformas son compatibles?](/faq/platforms.es)
