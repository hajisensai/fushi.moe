---
title: "¿Qué es el manga con voces? ¿Cómo convierto un tomo de manga en una versión de audio con varias voces en Fushi y lo escucho mientras leo?"
description: "El manga con voces es una novedad de Fushi 3.4: mantén pulsado un tomo de manga local en la estantería y abre el «Taller de manga con audio». Ejecuta OCR sobre los diálogos, hace que la IA lea las páginas para etiquetar quién dice cada línea, te permite asignar una voz TTS a cada personaje y genera el tomo entero, que después puedes revisar y rehacer línea por línea. Las líneas también pueden reutilizar un audiolibro de la misma obra o recortarse de un drama CD o de la pista de audio de un anime. Luego pulsa «Leer en voz alta» en el lector de manga para escuchar mientras lees, y las tarjetas que crees llevan la línea con voz. Funciona en las cinco plataformas; el etiquetado con IA necesita tu propio proveedor de IA con un modelo que acepte imágenes."
category: "Manga"
order: 74
date: 2026-11-30
lang: es
---

El manga con voces convierte un tomo de manga en una **versión de audio**. La reproducción avanza página por página y resalta cada bocadillo mientras se lee. Cada personaje recibe una voz distinta, y las páginas sin diálogo se quedan un momento en pantalla para que puedas mirar el dibujo. Una vez creado, puedes escucharlo mientras lees. Las palabras de las líneas se siguen buscando al tocarlas y se pueden convertir en tarjetas, y la tarjeta lleva el audio de voz de esa línea.

Es una novedad de la 3.4. Para abrirlo, ve a la estantería y **mantén pulsado (o haz clic derecho en) un tomo de manga → «Taller de manga con audio»**. En el escritorio, la vista rápida de la barra lateral del manga también muestra un botón «Añadir audio» para los tomos que aún no tienen audio, y abre el mismo taller.

## Lo que necesitas antes

| Qué | Notas |
|---|---|
| **Un tomo de manga local** | Solo funcionan los **tomos locales** (consulta [importar manga local](/faq/manga-local.es)). Los capítulos en línea que no estén descargados no se pueden poner voz. |
| **El texto de los diálogos (OCR)** | El primer paso del taller ejecuta OCR sobre todo el tomo y omite las páginas ya hechas. Si el reconocimiento es malo, consulta [cuando el OCR de manga lee mal](/faq/manga-ocr-tips.es). |
| **Un proveedor de IA** (solo para la vía «Etiquetado con IA + síntesis») | Configura un proveedor en **Ajustes → IA** y asígnalo a la función «Dirección de audio del manga». El modelo debe aceptar imágenes. Cuando etiqueta un tomo, Fushi envía a ese proveedor cada página que tiene texto como JPEG reducido, junto con el texto del OCR, y el proveedor te cobra según sus propias tarifas. Fushi pide tu consentimiento la primera vez y muestra un número aproximado de solicitudes antes de cada ejecución. Si lo rechazas, no se sube nada. |
| **Voces TTS** (solo para la síntesis) | Son las mismas voces que usa la lectura en voz alta de audiolibros: la voz del sistema, servicios en línea como Microsoft Edge y servicios que se ejecutan en tu propio equipo o en la red local, como VOICEVOX, GPT-SoVITS o Irodori-TTS. En un ordenador, Fushi también puede instalar Irodori-TTS por ti en un solo paso (Windows de 64 bits, Mac con Apple silicon o Linux de 64 bits). Cómo se diferencian los motores y cómo instalarlos: [voces de lectura en voz alta y motores TTS locales](/faq/tts-voices.es). |

El taller funciona en Windows, macOS, Linux, Android e iOS. Las voces que puedes usar dependen de la plataforma. Irodori-TTS local es solo para escritorio, así que los móviles suelen usar la voz del sistema, voces en línea o un servicio que se ejecute en otro equipo de la red local.

## Tres formas de dar voz a un tomo

Puedes elegir una vía distinta para cada obra:

1. **Etiquetado con IA + síntesis**: la vía general, que se explica con detalle en la siguiente sección.
2. **Reutilizar un audiolibro**: si el audiolibro de la novela original está en tu biblioteca y alineado, añádelo en «Fuente de audiolibro» → «Añadir audiolibro». Fushi busca cada línea del manga en la novela y usa ese tramo de la grabación para cada línea que encuentra. La «Política de fuente de audio» tiene tres opciones: **Primero el audiolibro** (usa la grabación donde la encuentra y sintetiza el resto), **Solo audiolibro** (las líneas no encontradas quedan en silencio) y **Solo síntesis**. Con el motor Irodori local instalado, las líneas sintetizadas usan la voz del narrador del audiolibro. Esta vía también necesita un guion de interpretación, así que etiqueta primero el tomo.
3. **Pista de audio de drama o anime**: en «Pista de audio de drama / anime», añade pistas de drama CD o vídeos de anime en orden de reproducción y pulsa «Transcribir y emparejar». Fushi transcribe el habla en tu dispositivo y la empareja con el tomo página por página, de modo que las páginas pasan solas durante la reproducción. Las partes que no coinciden se reproducen igualmente, solo que sin resaltado. Esta vía necesita el modelo de reconocimiento de voz en el dispositivo (se descarga en Ajustes la primera vez) y FFmpeg, pero **no necesita proveedor de IA**.

«Importar audio de manga», en el taller y en el menú de la tarjeta del libro, registra un manifiesto de audio terminado que ya tengas.

## Etiquetado con IA + síntesis, paso a paso

El taller muestra cuatro pasos, en un panel lateral en pantallas anchas o en la parte superior en las estrechas, cada uno con su progreso actual:

1. **Reconocer líneas**: OCR de todo el tomo. Sigue ejecutándose en segundo plano si sales de la página.
2. **Guion de interpretación**: pulsa «Anotar este volumen». La IA mira las imágenes de las páginas y marca, en cada línea, el **hablante**, el **tipo** (narración, pensamiento, habla, grito, murmullo, omitir…), el **tono** y el **orden de lectura**. El OCR suele devolver los bloques de texto fuera del orden de lectura, y este paso los vuelve a ordenar. Los efectos de sonido y los apuntes manuscritos se marcan como omitir. En una serie de varios tomos, «Anotar toda la serie» traslada los personajes de un tomo al siguiente. Después usa «Revisar las líneas en la página», que lista primero los hablantes «desconocidos» y las líneas que la IA marcó con «Confianza baja», y corrige los hablantes comparando con la página original. **Las líneas que edites se conservan cuando se vuelve a anotar el tomo.**
3. **Personajes y voces**: pulsa «Asignar voces» y elige una voz para cada personaje, incluida la narración. Por defecto, las elecciones se guardan para **toda la serie**, así que los tomos posteriores las toman automáticamente. Activa «Solo este volumen» para cambiar únicamente el tomo actual.
4. **Escuchar y exportar**: pulsa «Generar este volumen» para sintetizarlo todo, o «Procesar la serie entera». Después, reproduce las líneas una a una en el estudio.

### Revisar y rehacer líneas sueltas

- **Una línea suena mal**: abre «Editar la voz de esta línea» para cambiar el hablante, el tipo, el tono y la intensidad. También puedes escribir una «Nota de interpretación» (por ejemplo 「おずおずと」), que las voces que aceptan instrucciones interpretarán, o usar «Escribir qué leer» para corregir una errata del OCR. Solo se regenera esa línea, no todo el tomo.
- **Quieres otra toma**: «Nueva semilla» genera una versión nueva, que luego puedes «Conservar» o «Revertir».
- **Las líneas que no se pudieron sintetizar** aparecen en «Líneas sin voz» y, por ahora, quedan en silencio en el audio terminado. Usa «Reintentar con otra voz» (que recorre en orden tus «Voces de reintento»), «Elige una voz» o «Escribir el texto».

La emoción también se usa en la síntesis. Las voces con control de emoción la usan directamente, y las demás la expresan cambiando la velocidad, el tono y el volumen.

## Escuchar y crear tarjetas

- Cuando el audio esté listo, abre el tomo y pulsa «**Leer en voz alta**» en la barra de herramientas del lector. Reproduce el audio terminado empezando por la página en la que estás. La barra de reproducción tiene un control deslizante y un interruptor «Seguir las páginas»: desactívalo para pasar las páginas tú mismo sin que el audio salte.
- El audio terminado usa el mismo canal de reproducción que los audiolibros, así que sigue sonando en segundo plano.
- Busca y crea tarjetas como siempre mientras suena. El audio de la frase de la tarjeta procede de esa línea con voz cuando está disponible.

Sin audio terminado, «Leer en voz alta» funciona como antes: síntesis de una sola voz al vuelo, sin necesidad del taller.

## Pasar a otro dispositivo: paquetes de audio de manga

«Exportar paquete de audio de manga» en el taller reúne las imágenes de las páginas, el OCR, el guion de interpretación, el audio terminado y el reparto de la serie en un solo archivo. Ejecuta «Importar paquete de audio de manga» en otro dispositivo (desde el taller o desde el cuadro de diálogo de importación de manga) y se reproduce al instante, sin nada que regenerar. Estos paquetes solo están pensados para mover audio entre **tus propios dispositivos**.

## Situaciones habituales

- **«Primero asigna un proveedor de IA a la dirección de audio del manga en Ajustes › IA»**: la función aún no tiene ninguna IA asignada. Consulta la tabla de arriba.
- **«Se volvió a ejecutar el OCR; hay que volver a anotar el guion»**: el guion está anclado a los bloques de texto del OCR. Tras repetir el reconocimiento, los números de bloque cambian, así que anota de nuevo y luego regenera (tus líneas editadas a mano se conservan).
- **La generación es lenta**: la velocidad depende por completo del motor TTS. Las voces en línea y del sistema son rápidas. El modelo grande de Irodori local suena mejor, pero necesita una GPU dedicada con mucha VRAM, y un tomo completo puede tardar horas. La generación se ejecuta en una cola en segundo plano, así que puedes hacer otras cosas mientras tanto.
- **Fushi no incluye voces de personajes**: todas las voces proceden de motores TTS o paquetes de voces que configuras tú mismo.
