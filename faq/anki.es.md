---
title: "¿Cómo conecto Fushi con Anki? ¿Qué instalo en PC, Android y iPhone?"
description: "Fushi usa por defecto su repaso integrado, el repaso de Fushi, sin necesidad de Anki. Si prefieres seguir con Anki: en Windows / macOS / Linux instala Anki de escritorio y el complemento AnkiConnect, en Android instala AnkiDroid, en iOS instala AnkiMobile y luego pulsa «Crear mazo Lapis» en Ajustes → Creación de tarjetas de Fushi. Las tarjetas creadas con Anki cerrado esperan en Tarjetas pendientes; también puedes sincronizar directamente con un servidor de Anki sin instalar Anki."
category: "Repaso y creación de tarjetas"
order: 57
date: 2026-11-30
lang: es
---

Por defecto, Fushi usa su [repaso de Fushi](/faq/srs.es) integrado: las tarjetas que creas van directamente a sus mazos, sin instalar Anki y sin conectar nada. Este artículo es para quienes prefieren seguir usando Anki (AnkiDroid, AnkiMobile o Anki de escritorio).

## Si prefieres seguir con Anki

Fushi envía tarjetas a tres clientes de Anki; instala el que corresponda a tu dispositivo:

- **Windows / macOS / Linux**: instala Anki y después el complemento [AnkiConnect](https://ankiweb.net/shared/info/2055492159) (con Anki en ejecución, «Instalar AnkiConnect» en los ajustes de creación de tarjetas de Fushi lo descarga y se lo entrega a Anki; confirma y reinicia cuando Anki lo pida). Mantén Anki abierto mientras creas tarjetas, o activa «Iniciar Anki al abrir Fushi» en los ajustes de creación de tarjetas para no tener que hacerlo tú.
- **Android**: instala AnkiDroid.
- **iOS**: instala AnkiMobile.

Pulsa «Usar Anki en su lugar…» en el paso «Cómo repasas» del asistente de bienvenida, o establece «Destino de las tarjetas» en **Anki** en **Ajustes → Creación de tarjetas**; una vez conectado, «Crear mazo Lapis» configura con un toque un mazo con el tipo de nota Lapis integrado.

A partir de ahí, cada vez que busques una palabra mientras ves vídeo, lees o juegas, el signo más junto a la definición crea una tarjeta con la frase original, una captura de pantalla / clip de vídeo y el audio original.

Las tarjetas con clip de vídeo necesitan un tipo de nota que pueda reproducir vídeo: si usas tu propia plantilla (Kiku y similares) en lugar del mazo Lapis que crea Fushi, pulsa «Activar / actualizar» en «Adaptación de reproducción de vídeo» dentro de **Ajustes → Creación de tarjetas** para adaptarla (antes se hace una copia de seguridad y puedes restaurar la plantilla original); los tipos de nota que no se adaptan recurren a GIF + audio.

## ¿Qué pasa si Anki está cerrado o no es accesible?

Las tarjetas creadas mientras no se puede acceder a Anki no se pierden: van a **Tarjetas pendientes** del dispositivo y se envían automáticamente la próxima vez que Anki sea accesible; también puedes pulsar «Enviar todas» en **Ajustes → Creación de tarjetas → Tarjetas pendientes**. Para acumular un lote y enviarlo de una vez, activa «Creación de tarjetas por lotes».

Dos formas más de crear tarjetas en un dispositivo sin Anki:

- **Pasar tarjetas a otro dispositivo**: una vez emparejado el móvil con la [Interconexión de Fushi](/faq/interconnect.es), activa «Enviar tarjetas al servidor de Interconexión de Fushi» y las tarjetas irán al Anki de tu ordenador; mientras el ordenador está apagado esperan en el móvil y se entregan en cuanto sea accesible. Con la sincronización en la nube (Google Drive, WebDAV, etc.) puedes, en cambio, activar «Recibir tarjetas de otros dispositivos» en el dispositivo que tiene Anki, y las tarjetas creadas en otros se le entregan mediante la sincronización.
- **Sincronizar directamente con un servidor de Anki**: **Ajustes → Creación de tarjetas → Sincronización de Anki (sin necesidad de Anki)**; activa «Sincronizar tarjetas directamente con Anki», introduce tu servidor de sincronización autoalojado y tu cuenta, y pulsa «Iniciar sesión y descargar la colección». Dejar el servidor vacío significa AnkiWeb, pero los términos de AnkiWeb solo permiten sincronizar a los clientes oficiales; Fushi se identifica con honestidad, así que AnkiWeb puede rechazar la conexión o actuar contra tu cuenta. Un servidor de sincronización autoalojado no tiene esa restricción.

## ¿Cómo vuelvo al repaso de Fushi?

Fushi tiene su propio repaso con repetición espaciada (la pestaña **Repaso**). Elige **Repaso de Fushi** como «Destino de las tarjetas» en **Ajustes → Creación de tarjetas** y las tarjetas irán directamente a los mazos de Fushi. Funciona en las cinco plataformas, importa archivos `.apkg` / `.colpkg` de Anki y exporta `.apkg`; consulta [¿Puedo repasar sin Anki?](/faq/srs.es).
