---
title: "¿Puedo buscar palabras en cualquier aplicación de mi ordenador? La búsqueda global de Fushi, la bola flotante y la búsqueda en el portapapeles"
description: "Sí. En Windows, macOS y Linux, selecciona una palabra en cualquier programa y pulsa Ctrl+Alt+D (⌘⌥D en macOS): la tarjeta de búsqueda de Fushi se abre junto al puntero, con búsquedas anidadas, audio de la palabra y creación de tarjetas con un toque para el repaso de Fushi (o Anki), y puede llevarse la frase completa y la última línea de voz anterior a la búsqueda. La bola flotante añade búsqueda en el portapapeles y OCR de pantalla fuera de la app. Android usa el menú de texto del sistema y para las páginas web está la extensión del navegador."
category: "Búsqueda y diccionarios"
order: 124
date: 2026-11-30
lang: es
---

Sí. Los diccionarios de Fushi no se limitan a su propio lector y reproductor: mientras Fushi está en ejecución puedes buscar palabras en tu navegador, visor de PDF, aplicaciones de chat, juegos, en cualquier programa donde se pueda seleccionar texto. Lo que aparece es exactamente la misma tarjeta de búsqueda que dentro de la app: los mismos diccionarios, el mismo acento tonal y la misma frecuencia, el mismo botón de más para crear tarjetas.

Primero, las plataformas:

| Plataforma | Qué obtienes |
|---|---|
| **Windows** | Atajo de búsqueda global, bola flotante fuera de la app (búsqueda en el portapapeles / OCR de pantalla), extensión del navegador |
| **macOS** | Igual que Windows (concede «Accesibilidad» la primera vez) |
| **Linux** | Igual que Windows (desde la 3.4.0; requiere una sesión X11: el Flatpak se ejecuta mediante XWayland automáticamente en escritorios Wayland); el OCR de pantalla también funciona en el modo juego de Steam Deck |
| **Android** | Menú de texto del sistema / búsqueda desde Compartir, bola flotante fuera de la app, extensión del navegador (Vivaldi) |
| **iOS** | El sistema no permite que las apps aparezcan sobre otras apps, así que no hay búsqueda fuera de la app; pega el texto en la página de búsqueda de Fushi |

## Windows / macOS / Linux: selecciona texto y pulsa el atajo

1. **Resalta una palabra** en cualquier programa y mantenla seleccionada.
2. Pulsa **Ctrl+Alt+D** (**⌘⌥D** en macOS).
3. Fushi toma la selección y abre una tarjeta de búsqueda **junto al puntero**.

Lo importante:

- **La tarjeta no roba el foco**: flota sobre el programa actual, pero ese programa sigue en primer plano, así que la escritura y los controles del juego no se ven afectados. Pulsa Esc o haz clic fuera de la tarjeta para cerrarla.
- **Volver a pulsar busca la nueva selección**: selecciona otra palabra y pulsa el atajo; la tarjeta cambia a la nueva palabra sin cerrarse antes.
- **Puedes seguir buscando dentro de la tarjeta**: toca una palabra de una definición y la siguiente tarjeta se abre a su lado; puedes profundizar nivel a nivel (búsqueda anidada), igual que en la ventana emergente de la app. Consulta [¿Cómo funciona la ventana emergente de búsqueda?](/faq/lookup-popup.es)
- **El audio y la creación de tarjetas funcionan**: el altavoz reproduce el audio de la palabra y el botón de más crea una tarjeta que va al [repaso de Fushi](/faq/srs.es) (predeterminado) o a Anki según el **Destino de las tarjetas** en **Ajustes → Creación de tarjetas**; si la palabra ya está creada, la ✓ te permite sobrescribir una tarjeta, verla / abrirla en el repaso de Fushi (abrirla en Anki si usas Anki) o añadir un duplicado.
- **Fushi tiene que estar en ejecución**: la búsqueda usa los diccionarios del proceso principal de Fushi; si cierras Fushi, el atajo desaparece. Minimizado o en segundo plano no hay problema.

### Cambiar el atajo, usar los botones laterales del ratón o un mando

En **Ajustes → General → Teclado y mando → Atajos → Global (fuera de la app)** hay tres entradas:

- **Atajo de búsqueda fuera de la app**: la acción descrita arriba, Ctrl+Alt+D por defecto. Cámbialo por otra combinación o asigna un **botón lateral del ratón** (atrás / adelante): con el ratón solo se aceptan los botones laterales, porque los demás conservan su función normal en otras apps y se rechazan. También se pueden asignar botones de mando (ninguno por defecto, porque la asignación tiene prioridad sobre los controles de mando dentro de la página).
- **Traer al frente y abrir la página de consulta**: Ctrl+Alt+F por defecto. No toma ninguna selección; solo trae la ventana principal de Fushi al frente en la página de búsqueda para que puedas escribir o pegar.
- **OCR de pantalla (en cualquier lugar)**: Ctrl+Alt+O por defecto; es lo mismo que «OCR de pantalla» en la bola flotante (véase más abajo), sin hacer clic antes en la bola.

En macOS, Ctrl pasa a ser ⌘ en los tres.

El asistente de bienvenida tiene un paso «Buscar fuera de Fushi» que lo demuestra y muestra la tecla que tienes asignada actualmente.

### Llevar la frase completa: Capturar contexto de selección

Por defecto el atajo solo obtiene los caracteres que seleccionaste (Fushi simula una copia para leer la selección). Activa «**Capturar contexto de selección**» en **Ajustes → Búsqueda → Activación de búsqueda** y Fushi también lee el texto que rodea la selección desde la app en primer plano, muestra la frase actual en la tarjeta de búsqueda y la usa como frase de ejemplo al crear la tarjeta (Windows / macOS / Linux).

Está desactivado por defecto: lee texto de las ventanas de otros programas, lo cual afecta a la privacidad, así que actívalo solo si lo quieres. Los programas que no exponen su texto mediante interfaces de accesibilidad vuelven automáticamente a buscar solo la selección.

### Llevar la voz: Capturar el audio de otras apps

Cuando buscas algo mientras ves un directo, juegas a un juego móvil o escuchas la radio, a menudo quieres también el audio de esa línea. Activa «**Capturar el audio de otras apps**» en el grupo «Voz del juego» de **Ajustes → Bola flotante** (Windows y Android 10+): Fushi guarda en memoria los últimos 60 segundos de sonido, y las tarjetas creadas desde búsquedas fuera de la app (atajo, bola flotante, OCR de pantalla) reciben la línea de voz justo anterior a la búsqueda como audio de la frase; antes de crear la tarjeta puedes ajustar el audio de la frase arrastrando ambos extremos alrededor de la línea que quieras. Windows graba la mezcla del sistema; Android te pide aprobar el uso compartido de pantalla cada vez que lo activas. Algunos juegos bloquean la captura y se graba silencio.

### macOS: concede primero «Accesibilidad»

macOS necesita acceso de Accesibilidad para leer el texto seleccionado en otras apps; sin él, el atajo busca el texto actual del portapapeles. Fushi lo solicita la primera vez que pulsas el atajo, o puedes usar «**Conceder permiso de Accesibilidad para consultas fuera de la app**» en **Ajustes → Búsqueda → Activación de búsqueda**. Activa Fushi en Privacidad y seguridad > Accesibilidad de Ajustes del Sistema y vuelve a pulsar el atajo.

### Mantener la tarjeta fuera de capturas, grabaciones y directos

«**Bloquear captura de pantalla**» en **Ajustes → Búsqueda → Ventana emergente** excluye la ventana emergente de búsqueda de las capturas de pantalla, la grabación de pantalla y las retransmisiones en directo (Windows / macOS). Está desactivado por defecto, así que las capturas incluyen la tarjeta; actívalo cuando retransmitas o grabes tutoriales y no quieras que los espectadores vean tus búsquedas.

## La bola flotante fuera de la app: búsqueda en el portapapeles, OCR de pantalla

Hay texto que no se puede seleccionar, o prefieres pulsar un botón. Activa «**Mostrar sobre otras apps**» en **Ajustes → Bola flotante** y la bola seguirá flotando sobre otros programas después de que salgas de Fushi. Al desplegarla puede contener estos botones:

- **Consulta fuera de la app**: busca el texto seleccionado en ese momento en el programa en primer plano; es lo mismo que el atajo.
- **Consultar portapapeles**: lee el texto del portapapeles y abre una tarjeta de búsqueda junto a la bola. Útil para «copiar primero y buscar después», por ejemplo cuando una herramienta como Textractor copia las líneas del juego al portapapeles, un toque en la bola las busca.
- **OCR de pantalla**: captura la pantalla donde está la bola, encuentra el texto con el reconocimiento de texto integrado del sistema y superpone una copia congelada de la pantalla para que puedas **tocar caracteres y buscarlos**. El texto en imágenes, pantallas de juegos, fotogramas de vídeo y texto de interfaz que no se puede seleccionar funcionan así.
- **Consultar**: trae Fushi al frente y abre la página de búsqueda.
- **Abrir Fushi**, sincronizar ahora, etc.

Los tres primeros botones de búsqueda necesitan el módulo «Consultar» activado (**Ajustes → Navegación e inicio → Módulos de funciones**). Los botones de la bola se eligen por separado para cada contexto (lector de libros, lector de manga, reproductor de vídeo, otras páginas, fuera de la app).

Ten en cuenta que Fushi **no vigila el portapapeles en segundo plano**: lo lee una sola vez, únicamente cuando tocas «Consultar portapapeles». Para una configuración de juego en la que cada línea copiada aparezca automáticamente, usa el hook de texto descrito más abajo.

## Android: el menú de texto y la bola flotante

Android entrega el texto seleccionado a Fushi mediante el menú de texto o la hoja Compartir:

1. **Mantén pulsada una palabra** en otra app y ajusta los tiradores para cubrirla.
2. Toca **Fushi** en el menú de texto, o toca Compartir y elige Fushi.
3. La búsqueda se abre sobre la otra app; ciérrala para volver. Las búsquedas anidadas, el audio y la creación de tarjetas también funcionan ahí.

Android también tiene una bola flotante fuera de la app: activa «Mostrar sobre otras apps» en **Ajustes → Bola flotante**; necesita el permiso de mostrar sobre otras apps para mantenerse en pantalla. En Android la bola ofrece «Consulta fuera de la app» (abre una ventana de búsqueda con barra de búsqueda sin entrar en la app principal), «Consultar portapapeles», «OCR de pantalla» y «Consulta por foto» (fotografía un libro en papel, un cartel o la pantalla de otro dispositivo y luego toca el texto).

## Navegadores, juegos y otras herramientas

- **Páginas web**: mantén pulsada la tecla Shift y pasa el puntero sobre una palabra en cualquier página con la extensión del navegador de Fushi (Chrome, Edge y otros navegadores Chromium en ordenador, Vivaldi en Android), o abre la página en el módulo Navegador integrado de Fushi y toca las palabras. Los pasos de instalación están en [¿Cómo busco palabras en el navegador?](/faq/browser-lookup.es) Comparte sus diccionarios con la búsqueda global y en las páginas web es más fluida que el atajo.
- **Galgames**: en Windows, Fushi puede enganchar directamente el diálogo del juego y dejarte tocar palabras y crear tarjetas en una superposición; consulta [¿Cómo engancho un galgame a Fushi?](/faq/galgame.es)
- **Herramientas de captura de texto como Textractor / LunaTranslator / mpv**: «Texthooker (recibir texto)» en el grupo «Integraciones externas» de **Ajustes → Búsqueda** se conecta a su WebSocket; las líneas llegan a Fushi, donde tocas las palabras para buscarlas.
- **Herramientas que hablan el protocolo yomitan-api, como GameSentenceMiner**: activa el «Servidor Fushi API» en **Ajustes → Servicios locales** para que consulten los diccionarios de Fushi.
- **Referencias cruzadas de diccionario en las tarjetas de Anki**: al crear una tarjeta, Fushi reescribe los enlaces internos del diccionario en las definiciones como enlaces `fushi://lookup`; en Windows y Android, al hacer clic en uno se abre Fushi y se busca esa palabra.

## Problemas habituales

- **El atajo no hace nada**: asegúrate de que Fushi esté en ejecución y de que el módulo «Consultar» no esté desactivado; el atajo puede chocar con otro programa, así que elige otra combinación en Ajustes → General → Teclado y mando → Atajos → Global (fuera de la app).
- **Busca otra palabra / lo último que copié**: algunos programas no responden a la copia simulada, así que no se capturó la selección. Prueba con otro programa, o copia manualmente y usa «Consultar portapapeles» de la bola flotante.
- **En macOS solo busca el portapapeles**: no se ha concedido Accesibilidad; véase arriba.
- **No hay frase de ejemplo en la tarjeta**: «Capturar contexto de selección» está desactivado por defecto; si está activado y sigue sin haberla, ese programa no expone el texto circundante.
- **El OCR de pantalla no reconoce el texto**: el reconocimiento de texto del sistema tiene problemas con texto diminuto, fuentes estilizadas y bajo contraste; cuando el texto se puede seleccionar, es preferible el atajo.
- **La búsqueda con atajo o la bola flotante no aparece en Linux**: necesitan una sesión X11. Para tu propia compilación o el tar.gz, inicia Fushi con `GDK_BACKEND=x11` en un escritorio Wayland (el Flatpak ya lo hace); las diferencias entre plataformas están en [¿Qué plataformas son compatibles?](/faq/platforms.es)
