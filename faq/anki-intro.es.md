---
title: "¿Qué es Anki? ¿Cuál instalo? ¿Cómo es una tarjeta y cómo se repasa?"
description: "Fushi usa por defecto su repaso integrado, el repaso de Fushi; Anki es la alternativa. Anki es un programa gratuito de repetición espaciada (SRS): si lo eliges, Fushi convierte las palabras que buscas en tarjetas y Anki programa los repasos según tu curva de olvido. En el escritorio instala la versión oficial de apps.ankiweb.net (las descargas antiguas de terceros rompen la importación), AnkiDroid en Android y AnkiMobile, de pago, en iOS. Incluye qué muestran el anverso y el reverso de la tarjeta Lapis y la rutina diaria de repaso."
category: "Repaso y creación de tarjetas"
order: 56.7
date: 2026-11-30
lang: es
---

## Qué es Anki

**Anki** (del japonés 暗記, «memorización») es un programa gratuito de **repetición espaciada** (SRS): conviertes lo que quieres recordar en tarjetas y te muestra cada una justo antes de que la olvides; las que dominas aparecen cada vez menos y las que fallas siempre vuelven a menudo. Máxima retención con el mínimo tiempo de repaso: la repetición espaciada es la única pieza de «estudio activo» de la que el aprendizaje por inmersión no puede prescindir, y es lo que hace el repaso de Fushi (o Anki).

Cómo se relaciona con Fushi: cuando usas Anki, **Fushi crea las tarjetas y Anki las repasa.** Mientras ves un vídeo o lees, una palabra que buscas se convierte, con un toque en el signo más, en una tarjeta con la frase, el audio y una captura, y se envía a Anki; cada día abres Anki y haces lo que toca.

**Lo que Fushi usa por defecto no es Anki, sino su repaso integrado, el repaso de Fushi**: desde la 3.4 viene incluido en Fushi en las cinco plataformas (la pestaña «Repaso»), y con «Destino de las tarjetas» en «Repaso de Fushi» no necesitas Anki para nada; consulta [¿Puedo repasar sin Anki?](/faq/srs.es). Anki es la alternativa, y este artículo es para quien la elige: si ya estás acostumbrado a Anki, quieres AnkiWeb y mazos compartidos, o simplemente prefieres repasar en AnkiDroid / AnkiMobile / Anki de escritorio, instálalo como se explica a continuación.

## Cuál instalar

| Dispositivo | Qué instalar | Notas |
|---|---|---|
| Windows / macOS / Linux | **Anki de escritorio** | Desde el sitio oficial [apps.ankiweb.net](https://apps.ankiweb.net/), gratis; después añade el complemento [AnkiConnect](https://ankiweb.net/shared/info/2055492159), que Fushi usa para enviar tarjetas |
| Android | **AnkiDroid** | Google Play o [GitHub](https://github.com/ankidroid/Anki-Android/releases), gratis |
| iOS / iPadOS | **AnkiMobile** | App Store, de pago con compra única (unas decenas de dólares): así financia el proyecto oficial su desarrollo |

**Descarga solo desde el sitio oficial y los lugares indicados arriba.** Los resultados de los buscadores suelen llevar a espejos de terceros con versiones **de hace años**; las consecuencias típicas: un mazo compartido (`.apkg`) no se puede importar, el mazo Lapis que crea Fushi no se reconoce, no aparece por ningún lado el interruptor de FSRS. Si te ocurrió, desinstala y vuelve a instalar desde el sitio oficial; tus datos se conservan (están en `collection.anki2`, que una reinstalación respeta; por si acaso, haz antes una copia con Archivo → Exportar en Anki).

Varios dispositivos: crea una cuenta gratuita de **AnkiWeb**, inicia sesión en el ordenador y el móvil, y sincroniza después de cada sesión. Así podrás repasar en el móvil las tarjetas que Fushi creó en el PC.

Una vez instalado, conéctalo con Fushi: [¿Cómo conecto Anki?](/faq/anki.es)

## Cómo es una tarjeta

El mazo que Fushi crea con un toque usa el tipo de nota **Lapis** (una de las plantillas de tarjetas de japonés más comunes en la comunidad de inmersión). Una tarjeta tiene dos caras:

**Anverso**: una palabra y, debajo, como pista, la frase de la que la extrajiste (el tipo de tarjeta predeterminado de Fushi, «palabra + frase»).

```
   気配
 （ふと誰かの気配を感じた。）
```

Tu tarea: mirar la palabra y recordar su lectura y su significado; la frase solo te recuerda dónde la encontraste. **El anverso no tiene audio ni definición a propósito**: cuando te topes con la palabra en unos subtítulos o en un libro, tampoco tendrás más que la palabra y su frase. Para un anverso solo con la palabra, consulta los tipos de tarjeta en [la plantilla Lapis](/faq/lapis-template.es).

**Reverso** (al darle la vuelta, de arriba abajo):

- la palabra + furigana + marcas de **acento tonal** (dónde sube y baja el tono);
- **pronunciación**: el audio de la palabra, de tu biblioteca de pronunciación;
- **la frase**: la línea de diálogo o el texto de donde la extrajiste, con la palabra resaltada, junto a la **captura** de ese momento y el **audio** de esa línea;
- **definición**: la entrada del diccionario que elegiste en la ventana de búsqueda o, si no elegiste ninguno, del primero;
- frecuencia y otra información de apoyo.

Dónde se colocan la frase, la imagen y el audio en el reverso y cómo se resaltan se ajusta en **Configuración → Creación de tarjetas** de Fushi, en «Estilo de tarjeta Lapis»; no hace falta tocar el código de plantillas de Anki. Lapis también admite «tarjetas de frase» (la frase completa en el anverso, adivinar la palabra en negrita); es un interruptor de campo de la plantilla para más adelante.

## El repaso diario

1. Abre Anki y toca el mazo que creó Fushi.
2. Te muestra **las tarjetas que vencen hoy** y **un número fijo de tarjetas nuevas** (20 nuevas al día por defecto, modificable en las opciones del mazo; entre 10 y 20 es un buen rango: la constancia vale más que el volumen).
3. Para cada tarjeta: mira el anverso y recuerda → dale la vuelta → pulsa «Otra vez» o «Bien» (qué botón y cuándo: [¿Cómo uso Anki?](/faq/anki-basics.es)).
4. Cuando el mazo marque 0, has terminado; suele llevar de 15 a 30 minutos. ¿Hiciste demasiadas tarjetas? Baja el número de nuevas; solo no lo dejes.

**Las tarjetas siempre salen de lo que tú mismo ves y lees.** No descargues el «mazo de vocabulario N1» de otra persona como dieta principal: esas palabras llegan sin tu contexto y son un trabajo lento y aburrido; la única excepción es un mazo de iniciación para principiantes absolutos como [Kaishi 1.5k](/es/immersion).

## Situaciones habituales

- **Error al importar un mazo / «formato de archivo no compatible»**: es un Anki antiguo de un sitio de terceros; reinstala la última versión desde el sitio oficial.
- **Fushi dice que no puede conectar con Anki**: en el escritorio, Anki debe estar abierto y con AnkiConnect instalado; para móviles consulta [conectar Anki](/faq/anki.es).
- **Las tarjetas llegan vacías / campos desplazados**: vuelve a asignar los campos en **Configuración → Creación de tarjetas** de Fushi, o deja que Fushi recree el mazo Lapis.
- **Los repasos se acumularon por cientos**: baja las tarjetas nuevas, activa [FSRS](/faq/anki-basics.es) y sigue con normalidad: una acumulación es el aspecto de un hábito roto, no un problema del programa.
