---
title: "¿Cómo encuentro subtítulos en japonés para anime? ¿Puede Fushi buscar y descargar subtítulos?"
description: "Sí. Toca «Buscar subtítulos en línea» en el menú de subtítulos del reproductor y Fushi busca a la vez en Jimaku, OpenSubtitles, SubDL y la biblioteca de subtítulos de AJATT, asocia los archivos con los episodios y puede descargar una temporada entera por lotes; los subtítulos descargados se alinean automáticamente con la pista de subtítulos incrustada del vídeo, listos para consultar palabras y crear tarjetas para el repaso de Fushi o Anki."
category: "Vídeo"
order: 84
date: 2026-11-30
lang: es
---

Cuando aprendes japonés con anime, lo primero son los subtítulos: solo con subtítulos en japonés puedes tocar palabras para consultarlas y crear tarjetas línea por línea. Los vídeos sin procesar casi nunca incluyen subtítulos en japonés, así que necesitas un subtítulo externo aparte. Fushi integra toda la cadena —buscar → descargar → asociar con los episodios → alinear los tiempos— en el reproductor, para que no tengas que rebuscar en sitios web, descargar, descomprimir y renombrar archivos por tu cuenta.

Este artículo explica cómo usarlo, qué fuentes existen y qué necesita cada una, y qué hacer cuando los tiempos de una descarga no cuadran. Si no hay subtítulos en japonés en ningún sitio, como último recurso puedes [generar uno con reconocimiento de voz](/faq/asr-subtitles.es).

## Primero, configura las fuentes de subtítulos

Las fuentes de subtítulos se configuran en un único lugar, **Ajustes → Servicios en línea → Fuentes de subtítulos**. Hay cuatro:

| Fuente | Ideal para | Qué necesita |
|---|---|---|
| **Jimaku** | Subtítulos en japonés para anime y acción real japonesa; la primera opción para quien aprende | Una clave de API gratuita: regístrate o inicia sesión en Jimaku, genera una en la página de la cuenta (jimaku.cc/account) y pégala |
| **OpenSubtitles** | Subtítulos multilingües para películas y series | La app ya incluye una clave de API, así que funciona de inmediato; opcionalmente inicia sesión con tu propia cuenta para usar tu cuota personal de descargas, o introduce tu propia clave; puedes indicar los idiomas deseados como códigos separados por comas, p. ej. `ja,en` |
| **SubDL** | Subtítulos en inglés y multilingües para películas y series, asociados por id de IMDb / TMDB | Una clave de API gratuita (subdl.com/panel/api); las descargas usan una cuota diaria anónima por IP |
| **AJATT** | Una biblioteca gratuita de subtítulos en japonés (un espejo de kitsunekko) | Nada: está activada por defecto; los archivos de subtítulos se descargan desde GitHub |

Cada una tiene su propio interruptor; si está desactivada, no se busca en ella aunque haya una clave rellenada. Además, en **Ajustes → Vídeo → Subtítulos → Obtención y alineación** está «**Idioma para buscar subtítulos**»: por defecto sigue el idioma del propio vídeo (pista de audio / metadatos obtenidos); elige un idioma para priorizarlo siempre; ponlo en japonés si es lo que estudias y los resultados en japonés aparecerán primero.

Las credenciales de API nunca se exportan con las copias de seguridad; si usas la [interconexión de Fushi](/faq/interconnect.es), se pueden sincronizar con los dispositivos emparejados para que no tengas que volver a introducirlas en el otro dispositivo.

## Buscar subtítulos de un episodio en el reproductor

1. Abre el episodio, ve al menú de **subtítulos** del reproductor, toca **Buscar subtítulos en línea** para abrir la página de búsqueda de subtítulos a pantalla completa y elige el ámbito **Este episodio**.
2. El nombre de la serie y el episodio se rellenan a partir del título y de los metadatos obtenidos; corrígelos si hace falta: escribe el nombre de la obra en **Nombre de la serie** (prueba en japonés, inglés o rōmaji) y deja **Episodio (opcional)** vacío para listar todos los episodios.
3. Jimaku primero confirma la **Serie** en AniList para que no se mezclen temporadas distintas con el mismo nombre; cuando no puede confirmarla, avisa de que los resultados se buscaron directamente por título y pueden incluir otras temporadas de la serie.
4. Toca **Buscar subtítulos**, elige una entrada de fuente más abajo y luego un archivo de los resultados para descargarlo. Los resultados se pueden filtrar por **Idioma** y tipo, y puedes escribir una palabra clave en **Filtrar resultados (p. ej. WEBRip, BD)** para filtrar por versión.
5. Cuando termina la descarga, el subtítulo se adjunta al episodio y queda seleccionado; el subtítulo externo aparece en la lista de pistas de subtítulos y puedes tocar palabras para consultarlas.

Consejo: los sitios de subtítulos suelen tener tanto un tiempo **BD** como uno **WEB** para la misma serie; elegir el que coincide con la versión de tu vídeo te ahorra casi todo el trabajo de alineación ([cómo leer los nombres de las versiones](/faq/release-names.es)). Los **paquetes de temporada** publicados por grupos de fansub también funcionan: Fushi extrae este episodio del paquete por su número. Los paquetes ZIP se descomprimen directamente; los paquetes RAR / 7z todavía no se pueden descomprimir: descárgalos del sitio, extráelos manualmente y adjunta el archivo con **Importar archivo de subtítulos…**.

## Descargar una temporada entera por lotes

No hace falta buscar episodio por episodio cuando ves una serie completa. En la página de búsqueda de subtítulos cambia el ámbito a **Colección completa** (el menú contextual de una colección en la biblioteca y la página de detalle de la colección también tienen la entrada **Obtener subtítulos para colección**):

- Vincula la serie y elige una fuente de subtítulos; Fushi asocia cada episodio con un archivo de subtítulos según el número de episodio del nombre del archivo y divide automáticamente los subtítulos de los paquetes de temporada;
- Toca **Descargar todo** para descargar y adjuntar cada episodio; al terminar indica cuántos se obtuvieron;
- Los **Ajustes de subtítulos de la colección** te permiten fijar un **Idioma de subtítulos predeterminado** solo para esta obra (vacío = seguir el idioma del propio vídeo) y una **versión preferida**: las descargas por lotes eligen primero esa versión para que toda la temporada comparta los mismos tiempos, en lugar de un episodio en BD y el siguiente en WEB.

## Sin querer buscar a mano: subtítulos automáticos

Dos vías automáticas, ambas activas solo cuando hay una fuente de subtítulos configurada:

- **Subtítulos con las descargas de anime**: cuando [descargas anime](/faq/anime-download.es) con Fushi y eliges incluir subtítulos, tras la descarga se buscan subtítulos en japonés en Jimaku y se emparejan episodio por episodio.
- **Obtención automática de subtítulos tras obtener metadatos**: con «Obtener subtítulos automáticamente después de metadatos» activado en **Ajustes → Vídeo → Subtítulos → Obtención y alineación**, los vídeos que siguen sin subtítulo tras la [obtención de metadatos](/faq/scraping.es) reciben automáticamente una de tus fuentes de subtítulos en línea configuradas. **Nunca sobrescribe un subtítulo existente**.

## El subtítulo descargado está desincronizado: alinéalo con la pista incrustada

Un subtítulo externo no se hizo para tu archivo de vídeo exacto, así que es común que vaya unos segundos adelantado o atrasado. Muchos vídeos llevan su propia pista de subtítulos de texto (incluso en inglés o chino) cuyas entradas de línea están perfectamente alineadas con este vídeo, y Fushi la usa como referencia:

- **Automático**: **Alinear automáticamente los subtítulos descargados**, en **Obtención y alineación** (activado por defecto), alinea los subtítulos descargados con la pista de subtítulos del propio vídeo; solo cambia algo cuando hay indicios sólidos y, si no, deja el subtítulo como está;
- **Manual**: durante la reproducción abre el **Taller de subtítulos** desde el menú de subtítulos y toca **Alinear con los subtítulos incrustados** en sus herramientas. Si coincide, se guarda un subtítulo nuevo ya alineado (el original no se toca); cuando el resultado es incierto, un cuadro de diálogo muestra el desplazamiento sugerido y te deja decidir; si no coincide (episodio equivocado, otro montaje), te lo dice y deja todo como estaba;
- Si este subtítulo se alineó automáticamente al descargarlo, el mismo botón ofrece **Restaurar el original**, que recupera los tiempos originales como un subtítulo nuevo.

Si el vídeo no tiene una pista de subtítulos de texto que sirva de referencia, usa el control deslizante de sincronización, **Alinear subtítulos**, **Alineación de forma de onda** o **Resincronizar con el modelo de voz** para corregirlo línea por línea; consulta [los subtítulos no coinciden con la imagen](/faq/subtitle-sync.es).

## Situaciones habituales

- **La búsqueda dice que no hay ninguna fuente de subtítulos configurada o que todas las fuentes de subtítulos en línea están desactivadas**: ve a **Ajustes → Servicios en línea → Fuentes de subtítulos** y activa al menos una. Para probar sin más, AJATT y OpenSubtitles no necesitan que rellenes nada.
- **Una fuente «rechazó la clave de API»**: la clave es incorrecta o ha caducado; genera una nueva en ese servicio y pégala de nuevo.
- **«No se encontraron subtítulos para el episodio N»**: vacía el campo del episodio para ver todos los resultados; algunos archivos de subtítulos no tienen número de episodio y Fushi te avisa de que hay archivos sin etiquetar que puedes probar; o prueba otra grafía del título (original japonés / inglés) u otra fuente.
- **Los resultados son de otra temporada**: elige la temporada correcta en el campo de la serie o añade la temporada al nombre de la serie.
- **Quieres chino / inglés al lado como referencia**: descarga uno como subtítulo secundario; consulta [usar subtítulos secundarios (bilingües) como puente](/faq/secondary-subtitle.es).
- **Ya tienes un archivo de subtítulos en local**: un subtítulo externo en la misma carpeta y con el mismo nombre se detecta automáticamente; para archivos con otro nombre usa **Importar archivo de subtítulos…** en el menú de subtítulos. Para las diferencias entre formatos de subtítulos consulta [formatos de subtítulos](/faq/subtitle-formats.es).
- **Los subtítulos chinos incrustados en la imagen estorban a los japoneses**: activa «Máscara de subtítulos» en el grupo «Subtítulos incrustados» de **Ajustes → Vídeo → Subtítulos** y pon su posicionamiento en **Inteligente**; usa OCR en el dispositivo para tapar el texto incrustado solo mientras haya texto en pantalla.

Si todavía no tienes Fushi, consíguelo en la [página de descarga](/es/download).
