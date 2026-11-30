---
title: "¿Cómo veo anime en streaming con una fuente de vídeo?"
description: "Con una extensión de fuente de vídeo de Aniyomi instalada, busca una serie en Explorar → Fuentes y toca un episodio: se reproduce en el reproductor integrado de Fushi y continúa solo; si el stream trae subtítulos en japonés, puedes tocar palabras para consultarlas y crear tarjetas (por defecto al repaso de Fushi, o a Anki). También puedes añadir series a tu biblioteca o descargarlas. Windows, macOS, Linux y Android; no en iOS."
category: "Vídeo"
order: 80
date: 2026-11-30
lang: es
---

Primero necesitas tener instalada al menos una extensión de fuente de vídeo (consulta [¿Qué son las extensiones de Mihon / Aniyomi?](/faq/mihon.es)). Disponible en Windows, macOS, Linux y Android; por las reglas de la App Store, la versión de iOS no tiene fuentes de vídeo en línea.

## Buscar → tocar un episodio → reproducir

Ve a **Explorar → Fuentes**, cambia a «Fuentes» a la derecha y elige «Vídeo» (la pestaña «Fuentes» de la parte superior de la videoteca es la misma página) y abre una fuente: Populares / Último / Buscar. La página de una serie muestra los detalles y la lista de **episodios**; al tocar un episodio pasa directamente al reproductor integrado:

- usa el stream que la extensión pone en primer lugar (las preferencias de calidad / idioma se ajustan en las preferencias de la propia fuente de la extensión); para cambiar, elige otro stream en el menú **Calidad** del reproductor: tu elección se recuerda para ese episodio;
- al terminar se reproduce solo el siguiente episodio; la posición de reproducción, la posición de los subtítulos y el desfase de sincronización se recuerdan por episodio;
- «Abrir en el sitio web» te lleva al sitio de la fuente.

## De dónde vienen los subtítulos

Si el stream trae una pista de subtítulos (en el ecosistema Aniyomi, casi siempre WebVTT), se carga como subtítulo externo: **solo los subtítulos en japonés permiten tocar palabras y crear tarjetas**; el idioma que obtengas depende del sitio. Si el sitio solo ofrece subtítulos en inglés / chino, importa un subtítulo en japonés a mano como con un vídeo local ([Jimaku](https://jimaku.cc) tiene la mayoría de las series) y [ajusta la sincronización](/faq/subtitle-sync.es) si está desfasada.

## Añadir a la biblioteca, descargar

La página de la serie también ofrece:

- **Añadir a la videoteca**: cada episodio pasa a ser una entrada en línea de tu videoteca, agrupada en una colección por serie, así que puedes retomar directamente desde la videoteca; si lo tocas de nuevo, solo añade los episodios nuevos. «Quitar de la videoteca» elimina solo las entradas en línea: los episodios descargados se conservan.
- **Descargar este episodio / Descargar todo**: guarda el vídeo en local, con el progreso en **Explorar → Descargas**; después, al tocar ese episodio se reproduce el archivo local, sin conexión, y también funciona la exportación de clips.

## Crear tarjetas desde vídeo en línea

Crear tarjetas desde un stream exige obtener el audio y las imágenes al momento, lo que es más lento que con archivos locales; por eso, al tocar crear, la ventana de consulta se cierra enseguida, el vídeo sigue reproduciéndose y la tarjeta se crea en segundo plano. «Creación de tarjetas con vídeo en línea» en **Configuración → Creación de tarjetas** decide adónde va:

- **En segundo plano** (predeterminado): cuando el contenido multimedia está listo, la tarjeta se escribe directamente en tu destino (repaso de Fushi o Anki); los fallos se notifican y se pueden reintentar;
- **Después de ver**: las tarjetas esperan en una lista de pendientes y se escriben juntas en tu destino al salir del reproductor o al pulsar «Añadir todo»; antes puedes borrar las que tocaste por error.

## En qué se diferencia de las descargas de anime

Las fuentes en línea ganan en reproducción instantánea; para subtítulos japoneses automáticos de Jimaku, suscripciones por episodio y elegir tú mismo la versión, usa las [descargas de anime](/faq/anime-download.es).

## Situaciones habituales

- **No hay ningún stream reproducible para este episodio**: no se pudo resolver ninguno de los streams del sitio para ese episodio; prueba otro stream, otra fuente o «Abrir en el sitio web» para comprobar si el propio sitio sigue activo.
- **Mala calidad / se entrecorta**: cambia de stream en el menú «Calidad»; con un solo stream, obtienes lo que da el sitio.
- **La extensión de fuente de vídeo no está instalada o está desactivada**: las entradas en línea de tu biblioteca dependen de la extensión original; vuelve a instalarla o actívala en «Explorar → Fuentes → Extensiones».
- **Verificación del sitio / no se encuentra nada**: consulta [las situaciones habituales del artículo de extensiones](/faq/mihon.es).
