---
title: "¿En qué se diferencia Fushi de asbplayer, Language Reactor, Migaku, Yomitan y Anki? ¿Puedo usarlos juntos?"
description: "Yomitan es una extensión del navegador para consultar palabras, asbplayer y Language Reactor añaden sobre todo subtítulos con consulta a los vídeos del navegador, Migaku es una suscripción de pago todo en uno y Anki se encarga del repaso espaciado. Fushi es una aplicación independiente, gratuita y de código abierto que reúne ver anime, leer novelas ligeras, OCR de manga, consulta de galgames, creación de tarjetas y repaso (integrado o con Anki), y funciona junto a todas estas herramientas."
category: "Acerca de Fushi"
order: 25
date: 2026-11-30
lang: es
---

Si aprendes un idioma por inmersión (consulta [¿Qué es el aprendizaje por inmersión?](/es/immersion)), seguramente ya tienes algunas herramientas en tu caja: Yomitan en el navegador, Language Reactor o asbplayer para Netflix y Anki para tus tarjetas. Fushi no te pide que las sustituyas todas; completa lo que ellas no cubren. Esta página repasa cada herramienta, en qué se diferencia y cómo combinarlas.

Primero, qué es Fushi: **una aplicación independiente que se instala** (Windows, macOS, Android, iOS y Linux; consulta [¿Qué plataformas son compatibles?](/faq/platforms.es)), no una extensión del navegador. Reúne en un solo programa un reproductor de vídeo local, un lector de EPUB, un lector de manga, audiolibros, música, un hook de texto para galgames y la consulta de diccionarios, y convierte una palabra consultada en una tarjeta con un toque, ya sea para el repaso integrado de Fushi o para Anki. Es de código abierto bajo GPLv3 y completamente gratuita (consulta [¿Fushi es gratis?](/faq/free.es)).

Lo que sigue sobre las demás herramientas se basa en sus materiales públicos. Las funciones y los precios cambian, así que consulta el sitio de cada herramienta.

## Las diferencias de un vistazo

| | Forma | Uso principal | Coste | Repaso (SRS) |
|---|---|---|---|---|
| **Fushi** | Aplicación independiente (escritorio + móvil), más una extensión del navegador | Anime / vídeo local, EPUB de novelas ligeras, manga, audiolibros, galgames, páginas web | Gratis, código abierto | Repaso integrado de Fushi, o pasarlo a Anki |
| **Yomitan** | Extensión del navegador | Consulta al pasar el ratón en páginas web | Gratis, código abierto | Se pasa a Anki |
| **asbplayer** | Extensión del navegador + reproductor web | Subtítulos y minado de frases en sitios de streaming y vídeo local | Gratis, código abierto | Se pasa a Anki |
| **Language Reactor** | Extensión del navegador | Subtítulos dobles y consulta en Netflix y YouTube | Nivel gratuito más Pro de pago | Consulta su sitio |
| **Migaku** | Extensión del navegador + aplicación | Consulta y creación de tarjetas en la web y en vídeo, seguimiento de vocabulario | Suscripción de pago | Integrado |
| **Anki** | Aplicación independiente | Repaso espaciado | Escritorio y AnkiDroid gratis, AnkiMobile de pago | Es el propio SRS |

## Fushi y Yomitan

[Yomitan](https://yomitan.wiki/) (el sucesor de Yomichan) es un diccionario emergente para el navegador: mantén pulsada la tecla Mayús, pasa el ratón sobre una palabra de una página web y aparece su definición, lista para convertirse en una tarjeta de Anki. Es el estándar de facto para consultar en la web, y su formato de diccionario se ha convertido en el formato común de la comunidad.

Cómo se relaciona con Fushi:

- **Los mismos diccionarios**: Fushi importa directamente los zip de diccionarios de Yomitan (y también MDict `.mdx` / `.mdd`, `.dsl` y StarDict), y usa las tablas de transformación de Yomitan para la desinflexión. Los diccionarios que has reunido para Yomitan funcionan tal cual; consulta [¿Cómo importo diccionarios?](/faq/dictionaries.es)
- **La misma base de datos de audio**: la base de datos del «servidor de audio local» de Yomitan se puede usar directamente: apunta la «base de datos de audio local» de Fushi a su `entries.db`.
- **Lugares distintos**: Yomitan vive en el navegador; en Fushi tocas una palabra dentro de la aplicación, lo que cubre lo que queda fuera del navegador (subtítulos de vídeo local, EPUB, texto dentro de imágenes de manga, diálogos de galgames), y también funciona en el móvil.
- **Funcionan juntos**: Fushi incluye su propia extensión del navegador, también con Mayús para consultar, que usa los diccionarios de Fushi. Con ambas extensiones instaladas, cada una abre su propia ventana, así que deja solo una para consultar en la web (consulta [¿Cómo consulto palabras en el navegador?](/faq/browser-lookup.es)). Fushi también puede ejecutar un «servidor API de Fushi» que habla el protocolo yomitan-api, de modo que las herramientas creadas para Yomitan pueden consultar los diccionarios de Fushi.

## Fushi, asbplayer y Language Reactor

[asbplayer](https://github.com/asbplayer/asbplayer) es una extensión del navegador y reproductor web de código abierto que muestra subtítulos seleccionables en sitios de streaming y vídeos locales, funciona con Yomitan para las consultas y convierte la línea actual (con captura de pantalla y audio) en una tarjeta de Anki. La parte de subtítulos de streaming de la extensión del navegador de Fushi lo tomó como referencia.

[Language Reactor](https://www.languagereactor.com/) es una extensión del navegador para Netflix y YouTube, conocida por sus subtítulos dobles, su diccionario emergente y su pausa automática. Tiene un nivel gratuito y un Pro de pago con más funciones.

La mayor diferencia con Fushi es **dónde ves el contenido**:

- Trabajan sobre todo en un navegador de escritorio, en torno a sitios de streaming;
- El reproductor de vídeo de Fushi es un reproductor local (basado en mpv). Reproduce anime desde tu disco, un NAS, un servidor multimedia Jellyfin / Emby / Plex (consulta [servidores multimedia](/faq/media-servers.es)) o un ordenador emparejado, y también funciona en el móvil. Toca una palabra de los subtítulos para consultarla; hay [subtítulos dobles / secundarios](/faq/secondary-subtitle.es), una lista de subtítulos, repetición de la línea actual y ajuste de la sincronización de subtítulos, y las tarjetas creadas reciben automáticamente la captura o el clip de la línea y su audio original.
- Para el vídeo web, la extensión del navegador de Fushi también puede superponer subtítulos de Fushi con consulta en sitios como Netflix y YouTube, y llevar los subtítulos a un panel lateral.

**¿Puedo usarlos juntos?** Sí. Un reparto habitual: seguir usando asbplayer o Language Reactor para el streaming en el navegador, y Fushi para el anime descargado y para ver en el móvil. Ten en cuenta que si ejecutas dos superposiciones de subtítulos y dos extensiones de consulta con Mayús en la misma página, se estorban entre sí, así que elige una por página.

## Fushi y Migaku

[Migaku](https://migaku.com/) es una herramienta de aprendizaje comercial todo en uno que se vende por suscripción: su extensión del navegador se encarga de la consulta y la creación de tarjetas en páginas web y vídeo, tiene su propio sistema de repaso con tarjetas, y registra qué palabras conoces y estima cuánto entenderás de un contenido.

En qué se diferencia Fushi:

- **Coste y apertura**: Migaku es una suscripción comercial de pago; Fushi es gratis, con el código fuente público y sin compras dentro de la aplicación.
- **Dónde se repasa**: Migaku tiene su propio sistema de repaso; Fushi también tiene un [repaso de Fushi](/faq/srs.es) integrado (programación con RWKV / FSRS-7, importación y exportación de .apkg de Anki), o cada tarjeta puede ir a Anki, con tus propios mazos, plantillas y FSRS.
- **Enfoque del contenido**: Fushi se inclina por el contenido local: anime local, novelas ligeras en EPUB, OCR de manga, audiolibros y un hook de texto para galgames en Windows.
- **Datos**: Fushi no necesita cuenta, y tus datos se quedan por defecto en tus dispositivos (consulta [¿Dónde se guardan mis datos?](/faq/data.es)).

Si ya has acumulado repasos en Migaku, no hace falta que los traslades a Fushi; los dos sistemas de tarjetas son independientes, y las tarjetas que crea Fushi van al repaso de Fushi o a Anki.

## Fushi y el propio Anki

Anki es un software de repaso espaciado. Fushi tiene su propio repaso integrado ([repaso de Fushi](/faq/srs.es)); es la forma predeterminada de repasar y no requiere instalar Anki. Si prefieres seguir con Anki, porque estás acostumbrado o porque quieres usar específicamente AnkiDroid / AnkiMobile / Anki de escritorio, Fushi le sigue enviando tarjetas:

- En escritorio, Fushi se conecta a Anki mediante el complemento AnkiConnect, a AnkiDroid en Android y a AnkiMobile en iOS; incluso puedes prescindir de instalar Anki y sincronizar directamente con un servidor de sincronización de Anki (consulta [¿Cómo conecto Anki?](/faq/anki.es)).
- Toca el signo más en la ventana de consulta y tendrás una tarjeta con la frase original, una captura / clip de vídeo, el audio original y la pronunciación de la palabra; la plantilla Lapis integrada se puede configurar con un toque.
- Las consultas reconocen las palabras que ya están en Anki, así que no creas duplicados.
- Con Anki como destino del minado, el repaso, la programación y FSRS se hacen en Anki; la introducción de Fushi te recuerda activar allí FSRS.

Así que «Fushi o Anki» no es una elección: Fushi se encarga de la entrada y de crear las tarjetas, y el repaso se hace por defecto en el repaso de Fushi, o en Anki si lo prefieres (eliges uno como destino del minado, y el .apkg mueve tarjetas entre ambos).

## Cuándo Fushi no es la mejor opción

Siendo sinceros, en algunas situaciones encajan mejor otras herramientas:

- **Solo lees artículos en el navegador**: Yomitan basta; no hace falta instalar una aplicación entera.
- **Ves sobre todo Netflix en un navegador de escritorio**: la combinación de asbplayer / Language Reactor a la que estás acostumbrado sigue funcionando bien; la extensión del navegador de Fushi merece una prueba, pero no es imprescindible.

En cambio, si tu contenido es sobre todo anime local, novelas ligeras, manga o galgames, o quieres la misma consulta y minado en el móvil que en el ordenador, para eso se creó Fushi. Instálala desde la [página de descarga](/es/download) y sigue la [introducción](/faq/onboarding.es): tu primera tarjeta está a unos minutos.
