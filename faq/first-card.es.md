---
title: "Ya instalé Fushi: ¿cómo creo tarjetas mientras veo anime? De la guía inicial a la primera tarjeta"
description: "Sigue la guía inicial para instalar los diccionarios (el pack recomendado) y elegir cómo repasas (por defecto el repaso integrado de Fushi, o Anki si lo prefieres). Importa o descarga anime en la videoteca, toca palabras en los subtítulos para consultarlas y toca el signo más junto a la definición para crear una tarjeta con la frase, una captura y el audio original. El proceso es el mismo en Windows, macOS, Linux, Android e iOS."
category: "Repaso y creación de tarjetas"
order: 58
date: 2026-11-30
lang: es
---

Mucha gente se atasca en el mismo punto tras descargar Fushi: está instalado, pero ¿cómo encajan los diccionarios, el repaso y el anime? Aquí tienes el camino desde cero hasta la primera tarjeta, usando el japonés como ejemplo.

## Paso 0: completar la guía inicial

La guía se abre automáticamente la primera vez que inicias la app y configura varias cosas en orden:

1. **Para qué quieres usar Fushi** — desmarca los módulos que no vayas a usar; desaparecen de la barra de navegación. ¿Aprendes con anime? Con Vídeo y Repaso basta; puedes cambiarlo cuando quieras.
2. **Pack recomendado** — diccionarios japoneses de vocabulario, acento tonal y frecuencia, más bibliotecas locales de pronunciación en japonés / inglés, unos 9,5 GB. Instálalo si estudias japonés y te ahorras elegir los diccionarios uno por uno.
3. **Cómo repasas** — adónde van las tarjetas una vez creadas:
   - **Repaso de Fushi** (recomendado, la primera opción): la repetición espaciada integrada. Sin Anki ni configuración; las tarjetas van directamente a la pestaña «Repaso» y se programan por defecto con RWKV. Consulta [¿Qué es el repaso de Fushi?](/faq/srs.es).
   - **Si prefieres seguir con Anki**: toca «Usar Anki en su lugar…» y continuarás con el paso «Configurar Anki». En el escritorio, instala Anki con el complemento [AnkiConnect](https://ankiweb.net/shared/info/2055492159) y mantén Anki abierto; Android usa AnkiDroid e iOS usa AnkiMobile. Una vez conectado, «Crear mazo Lapis» prepara el mazo con un solo toque; consulta [¿Cómo conecto Fushi con Anki?](/faq/anki.es).

Puedes cambiarlo después en «Destino de las tarjetas» dentro de **Configuración → Creación de tarjetas**. ¿Cerraste la guía a medias y quieres repetirla? **Configuración → General → Guía de primeros pasos**.

## Paso 1: meter anime en Fushi

Tres formas:

- **Archivos locales**: ¿ya tienes archivos de vídeo y subtítulos? Impórtalos a la videoteca (funciona en las cinco plataformas).
- **Servidor multimedia**: si tienes Jellyfin / Emby / Plex en casa, conéctate y reproduce desde ahí; consulta [servidores multimedia](/faq/media-servers.es).
- **Descarga en la app** (Windows, macOS, Linux, Android): primero añade tu propio sitio BT o indexador Torznab en **Configuración → Servicios en línea → Indexadores de recursos** (Fushi no incluye sitios BT); luego busca la obra en **Explorar → Descubrir**, pulsa «Buscar recursos» y descarga una temporada entera de una vez; se añade a la biblioteca automáticamente y se reproduce mientras se descarga; suscríbete y los episodios nuevos llegan solos. libtorrent viene integrado, no hace falta un cliente de descargas aparte; consulta [¿Ver en streaming o descargar anime?](/faq/anime-download.es). Con la IA configurada, también puedes decirle el título a la [descarga con IA](/faq/ai-download.es).

## Paso 2: ver y tocar cualquier palabra que no conozcas

Los subtítulos se pueden tocar durante la reproducción. Toca una palabra y aparece la entrada del diccionario; ¿hay en la definición una palabra que tampoco conoces? Sigue tocando: las consultas se anidan. Cierra la ventana emergente y sigue viendo; en esta fase no tomes notas, y no pasa nada si omites lo que no entiendas. La inmersión solo funciona si ves algo que de verdad te gusta.

## Paso 3: ¿merece la pena recordarla? Toca el más

Junto a la definición hay un signo más. Un toque y la tarjeta está creada, con el lugar donde nació:

- **la frase**: la línea de diálogo de la que salió la palabra;
- **la imagen**: una captura o un clip de vídeo de esa línea;
- **el audio**: esa línea de diálogo, más la pronunciación de la propia palabra.

Con el repaso de Fushi, las tarjetas van al mazo predeterminado (el tipo de nota «Fushi Card»); si cambiaste a Anki, usan el tipo de nota Lapis y van al Anki que conectaste en el paso 0. Al repasar más tarde no ves una palabra suelta, sino la escena en la que la viste.

## ¿Qué palabras merecen una tarjeta?

Una regla aproximada pero útil: **solo una palabra desconocida en la frase.** Una frase que no entiendes en absoluto tampoco se quedará como tarjeta: sáltala; una frase a la que le falta exactamente una palabra es la mejor tarjeta, porque el contexto ya explica casi todo.

Menos es mejor. Una decena de tarjetas nuevas al día mientras sigues viendo supera a cien un día y no querer repasar al siguiente; consulta [¿Cuántas tarjetas nuevas al día?](/faq/cards-per-day.es).

## Siguiente

- Por qué las tarjetas llevan frase, imagen y audio: [¿Qué es el sentence mining?](/faq/sentence-mining.es)
- Cómo se programan los repasos y qué retención objetivo usar: [¿Qué es el repaso de Fushi?](/faq/srs.es), [¿Qué hace mejor la programación con RWKV?](/faq/rwkv.es)
- Si usas Anki, qué va en cada campo de la tarjeta y cómo cambiar su estilo: [la plantilla Lapis](/faq/lapis-template.es)
- La ruta completa de inmersión (por qué inmersión, kana, Kaishi 1.5k): [guía de inmersión](/es/immersion)
