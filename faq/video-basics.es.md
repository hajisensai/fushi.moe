---
title: "MKV, MP4, H.264, HEVC, 1080p… ¿qué significan estos términos de vídeo?"
description: "El contenedor (mkv / mp4) es la caja donde va todo empaquetado, el códec (H.264 / HEVC / AV1) es cómo se comprime la imagen, 1080p es la resolución y la tasa de bits decide la nitidez y el tamaño del archivo. Con esto basta para elegir versiones."
category: "Subtítulos y vídeo: lo básico"
order: 220
date: 2026-09-20
lang: es
---

Un archivo de vídeo en realidad es varias cosas empaquetadas juntas: **imagen**, **sonido**, **subtítulos** y la **caja** que las contiene. La serie de abreviaturas del nombre de una versión indica cuál de cada tipo se usó.

## Contenedor: mkv y mp4 son cajas

La extensión del archivo nombra el **contenedor**, el formato que reúne las pistas de vídeo, las pistas de audio, las pistas de subtítulos y los capítulos. No dice nada sobre la calidad de imagen.

- **MKV** (Matroska): admite de todo: cualquier cantidad de pistas de audio y de subtítulos, fuentes adjuntas, capítulos. Los BDRip de anime y las versiones de fansubs son casi todos mkv.
- **MP4**: el más compatible (móviles, navegadores y televisores lo reproducen directamente), pero el soporte de subtítulos es débil y solo caben unos pocos formatos. Los vídeos de streaming y de sitios en línea suelen ser mp4.
- **WebM**: un mkv aligerado para la web, que solo contiene códecs abiertos como VP9 / AV1.

El mkv y el mp4 de una misma serie pueden tener una imagen idéntica; solo cambia la caja.

## Códec: H.264, HEVC y AV1 son métodos de compresión

El vídeo sin procesar es demasiado grande para almacenarlo; un **códec** es el algoritmo que lo reduce. Los códecs más nuevos dan archivos más pequeños con la misma calidad, pero necesitan más CPU / GPU para decodificar.

| Códec | También conocido como | Notas |
|---|---|---|
| H.264 | AVC, x264 | Antiguo y universal; todos los dispositivos lo decodifican por hardware |
| H.265 | HEVC, x265 | Entre un 30 y un 40 % más pequeño que H.264 con la misma calidad; el estándar de los BDRip |
| AV1 | — | Aún más pequeño, abierto y libre de regalías; los dispositivos antiguos no pueden decodificarlo |

**x264 / x265** en el nombre de una versión son los nombres de los codificadores y significan H.264 / HEVC. **Hi10P / 10-bit** quiere decir que cada componente de color se guarda con 10 bits, de modo que los degradados (cielos, sombras) no muestran bandas; a los codificadores de anime les encanta, pero los móviles antiguos pueden no tener decodificación por hardware para H.264 de 10 bits y ir a tirones.

## Resolución: 1080p, 720p, 4K

Las dimensiones en píxeles de la imagen. **1080p** = 1920×1080, **720p** = 1280×720, **4K / 2160p** = 3840×2160; la p significa progresivo y la i de **1080i** significa entrelazado, habitual en grabaciones de TV.

Ten en cuenta que la mayor parte del anime japonés se produce en realidad entre 720p y 900p, y el «Blu-ray 1080p» está reescalado: un BDRip de 720p suele bastar de sobra para ver; 1080p aporta sobre todo estabilidad de imagen y subtítulos más nítidos.

## Tasa de bits: nitidez y tamaño

La **tasa de bits** (bitrate) es la cantidad de datos por segundo que se dedica a la imagen, en Mbps. Con el mismo 1080p, un stream de 2 Mbps y un BDRip de 15 Mbps se ven claramente distintos: las escenas oscuras que se vuelven una papilla y los movimientos rápidos que se rompen en bloques son señales de poca tasa de bits.

Tamaño del archivo ≈ tasa de bits × duración: un episodio de 24 minutos ocupa unos cientos de MB como WEB rip de streaming y uno o dos GB como BDRip, y toda la diferencia es la tasa de bits.

## Fotogramas por segundo: 23,976 y 24

Fotogramas por segundo. El anime casi siempre va a **23,976 fps** (herencia de los estándares de TV); algunas versiones indican 24. La diferencia es del 0,1 %, pero si un subtítulo se hizo para la otra velocidad, **se desfasa varios segundos a lo largo de un episodio**, una de las causas habituales de los [subtítulos desincronizados](/faq/subtitle-sync.es).

## Audio: FLAC, AAC, 2.0 / 5.1

- **FLAC**: sin pérdida, común en BDRip, pesado; **AAC / Opus**: con pérdida, usado en streaming y codificaciones pequeñas; **AC3 / DTS**: formatos envolventes más antiguos.
- **2.0** es estéreo, **5.1** es envolvente. Un mkv puede llevar tanto la pista en japonés como el doblaje en inglés, que se cambian en el reproductor.

Para aprender japonés solo importa la pista original en japonés; el formato da igual.

## Un ejemplo

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Contenedor mkv, 1080p, 10 bits (Ma10p), HEVC (x265), audio FLAC sin pérdida. Encontrarás más sobre las demás partes del nombre de una versión en [cómo leer los nombres de las versiones](/faq/release-names.es).

## Lo que importa para Fushi

El reproductor de Fushi está basado en libmpv y reproduce prácticamente todos los contenedores y códecs anteriores. Lo que hay que mirar al elegir una versión son los **subtítulos**: si hay una pista de texto en japonés dentro del mkv, si hay un `.srt` / `.ass` al lado; consulta [subtítulos externos, incrustados y grabados en la imagen](/faq/subtitle-types.es).
