---
title: "SRT, ASS, VTT: ¿en qué se diferencian los formatos de subtítulos?"
description: "SRT son solo tiempos y texto, el más simple y universal; ASS añade fuentes, colores, posiciones y efectos y es el estándar del fansub; VTT es la versión web de SRT. Fushi los lee todos, y las búsquedas y las tarjetas usan el texto plano sin estilos."
category: "Subtítulos y vídeo: lo básico"
order: 210
date: 2026-11-30
lang: es
---

Todo subtítulo de texto es, en el fondo, una tabla: **esta línea se muestra desde este segundo hasta aquel.** Los formatos se diferencian en cuánto más puede contener esa tabla.

| Formato | Extensión | Puede contener | Origen típico |
|---|---|---|---|
| SubRip | `.srt` | tiempos + texto, como mucho negrita / cursiva | rips de streaming, Jimaku, generados automáticamente |
| SubStation Alpha | `.ass` / `.ssa` | fuentes, colores, contornos, posiciones, animación, karaoke | grupos de fansub, BDRips |
| WebVTT | `.vtt` | tiempos + texto, algo de estilo | reproductores web, fuentes en línea |

## SRT: el más simple

```
12
00:01:04,520 --> 00:01:07,180
魔法使いといえば、たったひとつ。
```

Índice, hora de inicio y fin, texto: eso es todo. Sin fuentes ni posiciones; el aspecto depende por completo del reproductor. Como no lleva nada extra, **funciona en cualquier sitio y cualquiera puede editarlo**: corregir una errata o desplazar todo dos segundos es tarea del Bloc de notas.

Los subtítulos en japonés de Jimaku y los extraídos de Netflix y otros servicios de streaming son casi siempre SRT.

## ASS: el estándar del fansub

```
[V4+ Styles]
Style: Default,Noto Sans JP,60,&H00FFFFFF,...

[Events]
Dialogue: 0,0:01:04.52,0:01:07.18,Default,,0,0,0,,{\an8}魔法使いといえば、たったひとつ。
```

Un archivo ASS define primero **estilos** (fuente, tamaño, color, contorno, sombra) y cada línea hace referencia a uno; el texto también puede contener **etiquetas de anulación** como `{\an8}` (colocar la línea en la parte superior de la pantalla), cambios de color, fundidos de entrada y salida, o colores de karaoke carácter a carácter. La traducción de carteles, mensajes de texto y letras de OP/ED depende de esto, por eso casi todas las publicaciones de fansub son ASS. `.ssa` es su versión anterior; cualquier reproductor que lea uno lee también el otro.

El precio es que exige más al reproductor: un mismo archivo ASS puede verse distinto en reproductores distintos, y si falta una fuente se usa una predeterminada.

## VTT: SRT para la web

```
WEBVTT

00:01:04.520 --> 00:01:07.180
魔法使いといえば、たったひとつ。
```

Casi idéntico a SRT, diseñado para el elemento `<video>` del navegador (punto en lugar de coma en los tiempos y una cabecera `WEBVTT`). Los reproductores web y las pistas de subtítulos que acompañan a las fuentes en línea de Aniyomi son casi siempre VTT.

## ¿Qué diferencia hay en Fushi?

**Ninguna que importe**: Fushi lee los cuatro (SRT, ASS, SSA, VTT), ya sean archivos externos o pistas incrustadas en un mkv. También admite **LRC** (el formato de letras: solo marcas de tiempo y texto), pero para audiolibros y música, no para subtítulos de vídeo.

Lo primero que hace Fushi con un subtítulo es **separar el estilo del texto**: las búsquedas, la creación de tarjetas y lo que se escribe en la tarjeta (en el repaso de Fushi o en Anki) son texto plano; etiquetas como `{\an8}` nunca se cuelan en una frase. Una parte del estilo ASS sí se muestra (alineación `\an`, `\pos`, cursiva y negrita, color, tamaño, saltos de línea); el karaoke, la animación y el dibujo vectorial se descartan sin avisar: los subtítulos de Fushi son una capa de caracteres pulsables y no se pueden pintar sobre la imagen como hace mpv, o dejaría de funcionar el toque.

Así que, para japonés, **no elijas por formato**, elige por contenido: un subtítulo japonés cuyas líneas coinciden con el diálogo vale más que cualquier efecto. El ASS en inglés con un estilo precioso de un grupo de fansub solo sirve de referencia; para crear tarjetas necesitas el japonés.

## Aparte: subtítulos gráficos

PGS (Blu-ray) y VobSub (DVD) no son texto sino mapas de bits y no tienen un «formato» propiamente dicho: Fushi los muestra y, al pausar, les aplica OCR para que puedas pulsar y buscar, o convierte toda la pista en un subtítulo de texto con OCR; consulta [subtítulos externos, incrustados y grabados en el vídeo](/faq/subtitle-types.es).
