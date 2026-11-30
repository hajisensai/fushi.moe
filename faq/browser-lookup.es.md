---
title: "¿Cómo busco palabras en el navegador? ¿Qué es la búsqueda con Shift?"
description: "Con la extensión de navegador de Fushi instalada, mantén pulsado Shift y mueve el ratón sobre una palabra de cualquier página web: aparece el diccionario de Fushi, con creación de tarjetas con un clic para el repaso de Fushi (o para Anki), el mismo hábito que en Yomitan. La extensión funciona en navegadores Chromium como Chrome / Edge en Windows, macOS y Linux, y en Vivaldi en Android; o usa el Navegador integrado de Fushi, donde tocas las palabras de las páginas web para buscarlas. Incluye los pasos de instalación."
category: "Extensión del navegador"
order: 110
date: 2026-11-30
lang: es
---

## Primero, la «búsqueda con Shift»

En el lector y el reproductor de vídeo de Fushi buscas una palabra **tocándola**. En una página web, sin embargo, hacer clic sigue enlaces, pulsa botones y selecciona texto, así que no puede ser el gesto de búsqueda. Las herramientas de búsqueda para navegador ([Yomitan](https://yomitan.wiki/), antes Yomichan) adoptaron otro hábito:

> **Mantén pulsado Shift y mueve el ratón sobre una palabra**: aparece el diccionario; al soltar Shift o apartar el ratón, se cierra. Sin clics, sin seleccionar.

Los usuarios de Yomitan lo tienen en la memoria muscular; quien lo ve por primera vez cree que la extensión está rota, pero en realidad está esperando a Shift.

Tres lugares en Fushi, tres formas de activarlo:

| Dónde | Cómo |
|---|---|
| Lector de la app, subtítulos de vídeo / anime, manga | **Toca** la palabra (en el escritorio también puedes activar «Buscar al pasar el cursor» en Configuración → Búsqueda: al dejar el ratón sobre una palabra, se busca) |
| Páginas web del módulo «Navegador» integrado de Fushi | **Toca** la palabra (el interruptor «Tocar para buscar» de la barra de herramientas) |
| Los **subtítulos de Fushi** que la extensión superpone a los vídeos de los sitios de streaming | Funcionan tanto **tocar** como **Shift + pasar el ratón** (si activas la búsqueda automática de los subtítulos superpuestos en los ajustes de la extensión, no necesitas Shift) |
| Extensión del navegador (texto de cualquier página web) | **Shift + pasar el ratón** |

## Extensión del navegador: búsquedas en cualquier página web

Fushi incluye su propia extensión de navegador que te permite buscar palabras y crear tarjetas en cualquier página web con los diccionarios de la app. En ordenadores (Windows / macOS / Linux) se instala en navegadores Chromium como Chrome / Edge; en Android, en Vivaldi (Chrome para Android no admite extensiones); iOS no tiene extensión, así que usa el Navegador integrado de la app.

### Instalación

**Configuración → Servicios locales → Extensión**, y sigue la guía de instalación de la página (los pasos siguientes son para ordenadores):

1. Pulsa **Preparar archivos de extensión**. Fushi activa el servicio de búsqueda (el servidor Fushi API), descomprime la extensión en local y copia la ruta de la carpeta al portapapeles.
2. Abre `chrome://extensions` en la barra de direcciones (`edge://extensions` en Edge).
3. Activa el **Modo de desarrollador** arriba a la derecha.
4. Pulsa **Cargar descomprimida**, pega la ruta copiada y selecciona esa carpeta.
5. De vuelta en Fushi, pulsa **Verificar conexión**; «Extensión conectada» significa que has terminado. No hay nada más que configurar: los datos de conexión se escriben automáticamente.

**Android**: los dos primeros pasos pasan a ser «Instalar Vivaldi» y «En Vivaldi, toca el botón de extensiones de la barra de direcciones, elige Administrar extensiones y activa el Modo de desarrollador»; los archivos de la extensión van a Download › Fushi (Fushi necesita acceso a todos los archivos). La extensión habla con el Fushi de ese teléfono, así que mantén Fushi en segundo plano mientras buscas.

Para comprobarlo, pulsa **Abrir la página de prueba**: una página servida por el propio Fushi; el icono de la extensión arriba a la derecha debería abrir un panel, y al mantener Shift sobre una palabra de la frase de ejemplo debería aparecer el diccionario.

### Uso

- **Mantén Shift y mueve el ratón sobre una palabra** → el mismo popup de diccionario que en la app (mismos diccionarios, mismo diseño).
- Pulsa el **más** del popup para crear la tarjeta; se captura la frase completa y la tarjeta va al [repaso de Fushi](/faq/srs.es) (por defecto) o al Anki que hayas conectado, según el **Destino de las tarjetas** en **Configuración → Creación de tarjetas**.
- ¿Otra palabra desconocida en la definición? Shift sobre ella: las búsquedas se anidan.
- El tamaño del popup está en **Configuración → Búsqueda** («Ancho máximo / Altura máxima de extensión») y puede ser distinto del popup de la app.

### No se instala / no reacciona

- **«Servidor de búsqueda apagado»**: activa «Servidor Fushi API» en la página de la extensión, o pulsa de nuevo «Preparar archivos de extensión».
- **Puerto 19633 en uso**: lo más probable es el componente yomitan-api (un proceso de Python) iniciado por un Yomitan que instalaste antes. Fushi te lo indica; termina ese proceso directamente, o desactiva la API de Yomitan en los ajustes avanzados de Yomitan y reinicia el servidor de Fushi.
- **«La extensión cargada en el navegador no es la última versión»**: una actualización de Fushi renovó los archivos de la extensión; pulsa «Volver a cargar» en la extensión en `chrome://extensions`.
- **Algunas páginas no devuelven palabras**: el texto dibujado en un canvas o incrustado en imágenes (algunos sitios de manga, vistas previas de PDF) no puede ser leído por la extensión; es lo esperado.
- Al cerrar Fushi, la extensión se desconecta: consulta los diccionarios de tu Fushi local.

## Vídeo en la web: los subtítulos de Fushi de la extensión

En sitios de streaming, YouTube y similares, la extensión te permite ver y buscar directamente en el navegador:

- **Mostrar subtítulos de Fushi sobre el vídeo**: la pista de subtítulos actual se superpone al vídeo; toca una palabra o pasa el ratón con Shift para buscarla. Puedes arrastrar los subtítulos a donde quieras y cambiar su tamaño; con subtítulos palabra por palabra, como los automáticos de YouTube, «reemplazar los subtítulos nativos del sitio» muestra frases completas. La apariencia (fuente, color, fondo) se ajusta en la configuración de la extensión, incluidas fuentes de la biblioteca de fuentes de Fushi.
- **Barra lateral de subtítulos**: en Netflix, YouTube, TVer, Bilibili.tv, Hulu (Japón) y Prime Video los subtítulos de todo el episodio se capturan automáticamente en la lista de subtítulos; ábrela desde el menú de la barra de herramientas y haz clic en una línea para saltar a ella; otros sitios usan una captura genérica. También hay un botón de Fushi en los controles del reproductor del sitio.
- **¿El sitio no tiene subtítulos en japonés?** Busca subtítulos en línea (Jimaku / OpenSubtitles / AJATT) en el panel de subtítulos de la extensión, o arrastra un archivo SRT / ASS / VTT sobre el vídeo.
- **Creación de tarjetas**: crea la tarjeta desde el popup de búsqueda y se añade a la cola; después genera las tarjetas en cola desde el menú de la extensión (con la imagen y el audio de esa línea).
- Ver vídeo en la web cuenta para tu tiempo de inmersión en Fushi.

Si prefieres no instalar la extensión, abre el sitio de vídeo en el **Navegador** de Fushi (barra inferior): la página de reproducción pasa al reproductor de Fushi, con subtítulos de Fushi, búsquedas y progreso de visionado; consulta [¿puedo aprender japonés con YouTube usando Fushi?](/faq/youtube.es).

## ¿Ya usas Yomitan?

Pueden convivir o puedes quedarte con uno:

- **Conserva Yomitan para las páginas web** si quieres: la extensión de Fushi es simplemente una alternativa; ambas usan Shift, así que con las dos instaladas verás dos popups; deja solo una para las búsquedas en la web.
- Para que **herramientas que hablan el protocolo yomitan-api** (GameSentenceMiner y similares) consulten los diccionarios de Fushi: activa el servidor Fushi API en **Configuración → Servicios locales** (puerto 19633, clave opcional) y apunta la herramienta hacia él.
- Las herramientas de captura de texto como Textractor / LunaTranslator / mpv pueden enviar texto directamente al «Texthooker (recibir texto)» de Fushi (conéctate a su WebSocket en el grupo «Integraciones externas» de Configuración → Búsqueda) para buscar palabra por palabra y crear tarjetas dentro de Fushi, sin página de texthooker ni Yomitan.

## Fuera del navegador

- **Búsqueda global en Windows / macOS / Linux**: selecciona una palabra en cualquier aplicación y pulsa el «atajo de búsqueda fuera de la app» (**Configuración → General → Teclado y mando → Atajos → Global (fuera de la app)**); la tarjeta de búsqueda se abre junto al ratón. En macOS, concede a Fushi el permiso de Accesibilidad la primera vez. En el mismo grupo está «Traer al frente y abrir la página de consulta».
- **Búsqueda global en Android**: mantén pulsado para seleccionar texto en otra app, elige Fushi en el menú de texto (o mediante Compartir); el popup aparece sobre la app original. La bola flotante de todo el sistema también funciona.
