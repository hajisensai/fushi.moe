---
title: "Los subtítulos no coinciden con la imagen (adelantados o atrasados): ¿qué hago?"
description: "Si los subtítulos van desfasados unos segundos fijos de principio a fin, subtítulo y vídeo son versiones distintas (BD frente a WEB, con o sin el OP); si el desfase crece a lo largo del episodio, los fotogramas por segundo son distintos. El reproductor de Fushi tiene «Sincronía de subtítulos» con deslizador, alineación automática y alineación de forma de onda, que se recuerda por episodio; el menú de subtítulos también permite alinear con los subtítulos incrustados o resincronizar línea a línea con un modelo de voz."
category: "Subtítulos y vídeo: lo básico"
order: 240
date: 2026-11-30
lang: es
---

Un subtítulo externo no se hizo para tu archivo de vídeo exacto, así que es normal que no coincidan. Primero identifica de qué tipo de desfase se trata y luego corrígelo según corresponda.

## Dos tipos de desfase

**Desfase constante**: de principio a fin el subtítulo va adelantado (o atrasado) respecto al sonido por los mismos pocos segundos. La causa son **versiones distintas** de subtítulo y vídeo:

- las ediciones de Blu-ray y de TV / WEB difieren: la versión BD puede añadir segundos de negro, quitar las transiciones de los cortes publicitarios o empezar con o sin un avance antes del OP;
- una versión recortó el OP / ED mientras que el subtítulo se hizo para la completa.

**Deriva creciente**: al principio es correcto, pero a los veinte minutos va dos o tres segundos tarde. Eso es la **tasa de fotogramas**: el subtítulo se hizo para una versión PAL a 25 fps y el vídeo es de 23,976 fps, o al revés; unos pocos fotogramas por minuto suman segundos al final. Un desfase fijo no lo arregla; hay que estirar el subtítulo.

Hay un tercer caso: **solo algunas líneas están mal**; el propio subtítulo tiene mala sincronización, consigue otro.

## Ajustar en Fushi

Los ajustes rápidos del reproductor incluyen «Sincronía de subtítulos»:

- **Deslizador / pasos**: arrástralo o ajusta en pasos de ±100 ms y similares. Subtítulo adelantado → mueve a positivo (retrasar); atrasado → negativo. Haz coincidir el momento en que empieza una línea con el momento en que aparece el subtítulo y listo.
- **Alinear subtítulos**: deja que Fushi calcule un desfase.
- **Alineación de forma de onda** (vídeos locales): abre toda la forma de onda del audio con el inicio de cada línea dibujado como una raya; arrastra hacia los lados y coloca las rayas sobre los picos de voz. Hacerlo a ojo una vez es mejor que probar a ciegas con el deslizador; puede que en los móviles no se pueda generar la forma de onda, así que usa el deslizador allí.

El desfase se **recuerda por episodio**: al cambiar de episodio o volver a abrirlo se conserva. Además, al crear tarjetas el audio y la imagen se recortan con el desfase aplicado, así que las tarjetas nunca toman la línea vecina.

El **Taller de subtítulos** del menú de subtítulos del reproductor (una página a pantalla completa desde la 3.4.0) tiene dos herramientas de alineación más:

- **Alinear con los subtítulos incrustados** (vídeos locales): cuando el vídeo trae su propia pista de subtítulos de texto (aunque sea en inglés), se usan los inicios de sus líneas como referencia para sincronizar tu subtítulo externo. Si no coinciden (episodio equivocado, otro montaje), no cambia nada. Cuando las descargas de anime asocian subtítulos a un vídeo con pista incrustada, ya se han alineado así una vez.
- **Resincronizar con el modelo de voz**: el reconocimiento de voz en el dispositivo escucha el episodio y resincroniza cada línea, generando un archivo de subtítulos nuevo; corrige desfases fijos, así como la deriva de fotogramas y los desplazamientos por tramos que se describen más abajo, sin cambiar ni un carácter del texto ni su orden. Primero debes descargar un modelo de voz y elegir el idioma de voz correcto, y un episodio completo tarda un rato.

## Sigue desfasado tras alinear

Entonces es la tasa de fotogramas y un desfase fijo no lo salvará. Opciones:

- prueba primero **Resincronizar con el modelo de voz** en el taller de subtítulos: sincroniza cada línea en lugar de depender de un único desfase;
- busca un subtítulo en [Jimaku](https://jimaku.cc) **para la versión de tu vídeo**: las entradas suelen indicar tanto la versión BD como la WEB y el nombre del archivo dice cuál es;
- o consigue la versión del vídeo que coincida con el subtítulo;
- para arreglarlo tú mismo, usa [Aegisub](https://aegisub.org/) o [Subtitle Edit](https://www.nikse.dk/subtitleedit): la «conversión de tasa de fotogramas» o la «sincronización por dos puntos» estira el subtítulo hasta la duración correcta; después lo vuelves a importar.

## Elegir la versión correcta desde el principio evita el problema

Si el subtítulo con el que las descargas de anime de Fushi coincidieron mediante «Incluir subtítulos» no encaja, añade uno a mano: comprueba si el nombre de la publicación dice **BDRip** o **WEB-DL** ([cómo leer los nombres de publicación](/faq/release-names.es)) e importa la versión correspondiente desde Jimaku.
