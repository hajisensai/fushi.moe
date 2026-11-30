---
title: "Subtítulos externos, incrustados y quemados: ¿en cuáles puede Fushi buscar palabras?"
description: "Externo = un archivo de subtítulos aparte junto al vídeo; incrustado = una pista de subtítulos conmutable dentro del mkv / mp4; quemado = texto pintado en la imagen. Los archivos externos y las pistas de texto incrustadas se pueden tocar al instante en Fushi para buscar palabras y crear tarjetas; las pistas gráficas y los subtítulos quemados son solo píxeles y necesitan que actives «Reconocer texto en pantalla al pausar» (OCR) para poder tocar las palabras."
category: "Subtítulos y vídeo: lo básico"
order: 200
date: 2026-11-30
lang: es
---

Dónde vive un subtítulo decide si es «texto» o «imagen», y eso decide si Fushi puede buscar palabras y crear tarjetas a partir de él.

| | Dónde | Conmutable | ¿Es texto? | Búsqueda en Fushi |
|---|---|---|---|---|
| **Externo** | Un archivo aparte junto al vídeo (`.srt` / `.ass`…) | Sí | Sí | ✅ |
| **Incrustado** | Una pista de subtítulos dentro del contenedor mkv / mp4 | Sí | Normalmente | ✅ (pista de texto) / búsqueda por OCR al pausar (pista gráfica) |
| **Quemado** | Pintado en los fotogramas del vídeo | No | No: píxeles | No directamente; búsqueda por OCR al pausar una vez activado |

## Subtítulos externos

Un **archivo de subtítulos aparte** junto al vídeo, con el mismo nombre y distinta extensión:

```
[Sub] Frieren - 01.mkv
[Sub] Frieren - 01.srt
[Sub] Frieren - 01.ja.ass
```

Al abrir un vídeo, Fushi busca automáticamente en la misma carpeta un `.srt` / `.ass` / `.ssa` / `.vtt` con el mismo nombre. Los archivos con etiqueta de idioma tienen prioridad (si estudias japonés, primero `.ja.srt`) y después los que no la tienen. También puedes importar a mano cualquier archivo de subtítulos en el reproductor o dejar que [Jimaku encuentre uno](/faq/anime-download.es); los subtítulos importados de cualquiera de las dos formas se copian a la carpeta propia de Fushi y se recuerdan entre episodios y reinicios.

El externo es el tipo más flexible: cambiar, retocar el tiempo o corregir subtítulos solo toca el archivo pequeño, nunca el vídeo.

## Subtítulos incrustados

El subtítulo es **una pista empaquetada dentro del contenedor**, junto a los flujos de vídeo y audio; el reproductor puede cambiarla o desactivarla. Un mismo mkv suele llevar varias: japonés completo, «Signs & Songs» solo para texto en pantalla y letras, inglés, chino…

Hay dos tipos de pista incrustada, y la diferencia es grande:

- **Pistas de texto** (ASS / SRT / WebVTT / mov_text): por debajo siguen siendo texto. Al abrir un vídeo, Fushi enumera todas las pistas de subtítulos del contenedor; si eliges una, se extrae con ffmpeg y se comporta exactamente como un archivo externo, búsquedas incluidas.
- **Pistas gráficas** (PGS, VobSub): los subtítulos de Blu-ray y DVD son **imágenes de mapa de bits**, una por línea, sin texto. Fushi las muestra como subtítulos en pantalla, y el menú de subtítulos etiqueta estas pistas como «Subtítulo gráfico · se muestra en el vídeo · consulta tras pausar (OCR)»: **pausa** y Fushi aplica OCR al texto en pantalla para que puedas tocarlo y buscarlo. Este reconocimiento viene desactivado por defecto: la primera vez que pauses sobre un subtítulo gráfico, Fushi te ofrece «Activar», o puedes poner «Reconocer texto en pantalla al pausar» en «Solo subtítulos de imagen» dentro del grupo «Subtítulos incrustados» de **Configuración → Vídeo → Subtítulos**. Para buscar mientras reproduces, «Convertir en subtítulos de texto (OCR)» reconoce la pista entera una vez y después funciona como una pista de texto. «Generar subtítulos» en el «Taller de subtítulos» del menú de subtítulos también puede crear un subtítulo de texto a partir del audio.

Los BDRip caseros y los mkv de fansubs suelen llevar pistas de texto; los archivos remuxeados directamente de un Blu-ray muchas veces solo tienen PGS.

## Quemados (hardsubs)

El subtítulo se **pintó en los fotogramas durante la codificación** y es tan parte de la imagen como los personajes y los fondos: no se puede desactivar, cambiar ni extraer, y no hay texto que obtener. Los rips de streaming con subtítulos de traducción y los vídeos de muchos sitios en línea son así.

Para Fushi, un subtítulo quemado es solo una imagen, así que no puedes tocarlo como un subtítulo de texto. Para alguna línea suelta, pon **Configuración → Vídeo → Subtítulos → «Reconocer texto en pantalla al pausar»** en «Todos los vídeos»: al pausar, Fushi aplica OCR al texto de la imagen y puedes tocarlo para buscarlo (el botón «Reconocer texto en pantalla» del reproductor o la tecla **O** lo ejecuta una vez bajo demanda). Para buscar palabras mientras reproduces necesitas un subtítulo de texto aparte: uno externo ([Jimaku](https://jimaku.cc) tiene subtítulos en japonés para casi todo el anime) o uno generado a partir del audio con «Generar subtítulos» en el «Taller de subtítulos» del menú de subtítulos. El texto original sigue en la imagen; si estorba, la «Máscara de subtítulos» del mismo grupo puede taparlo, y su posicionamiento «Inteligente» solo lo tapa mientras haya texto. Más en [¿se pueden consultar los subtítulos gráficos?](/faq/graphic-subtitles.es).

## Por qué se confunden los nombres

«Incrustado» y «quemado» (en chino, 内封 y 内嵌) se confunden constantemente en internet: los «subtítulos incrustados» de alguien suelen ser los del mkv conmutable. Una prueba lo resuelve: **si el reproductor puede desactivarlo, es incrustado; si no, es quemado.**

## Elegir en Fushi

El menú de subtítulos del reproductor lista juntos los archivos externos de la carpeta y las pistas incrustadas del contenedor; elige cualquiera. Si estudias japonés, prefiere la pista de texto en japonés. Si los subtítulos y la imagen no coinciden, consulta [subtítulos desincronizados](/faq/subtitle-sync.es).
