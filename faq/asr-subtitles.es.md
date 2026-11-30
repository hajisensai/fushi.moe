---
title: "Mi anime / vídeo no tiene subtítulos en japonés: ¿puede el reconocimiento de voz generarlos?"
description: "Sí. Menú de subtítulos → \"Taller de subtítulos\" → \"Generar subtítulos\" en el reproductor de Fushi ejecuta un modelo de voz en el dispositivo sobre todo el episodio y produce subtítulos de texto en los que puedes tocar palabras para buscarlas y crear tarjetas de Anki. No se sube nada; la primera vez se descarga un modelo (unos 625 MB el modelo japonés para vídeo), y funciona en las cinco plataformas: no solo con vídeos locales, sino también con transmisiones en línea, vídeos web, DVD / Blu-ray y archivos fuera de la biblioteca."
category: "Vídeo"
order: 83
date: 2026-11-30
lang: es
---

La combinación ideal para aprender japonés con anime es «vídeo original + subtítulos en japonés»: subtítulos que puedes tocar para buscar palabras y convertir en tarjetas con el audio y la imagen originales de la línea. Pero muchos vídeos no tienen subtítulos en japonés en ninguna parte: series antiguas poco conocidas, dramas, programas de variedades, entrevistas guardadas de YouTube, clases que grabaste tú mismo. La respuesta de Fushi es dejar que el propio dispositivo «escuche»: un modelo de reconocimiento de voz (ASR) en el dispositivo convierte el diálogo de todo el episodio en un subtítulo de texto con tiempos, que luego usas como cualquier subtítulo externo.

La respuesta corta: **funciona, se ejecuta por completo en tu dispositivo y no se sube ningún audio**; el coste es una descarga de modelo la primera vez, algo de espera por episodio y una precisión inferior a la de un subtítulo hecho por humanos. Si existe un subtítulo ya hecho, [búscalo primero](/faq/subtitle-download.es): es más rápido y más preciso; transcribe cuando no haya nada que encontrar.

## Generar subtítulos desde el reproductor

1. Abre el vídeo, ve al menú de **subtítulos** del reproductor (el grupo de pistas de subtítulos) y toca **Taller de subtítulos**. Desde la 3.4.0 es una página a pantalla completa en las cinco plataformas: a un lado hay material de referencia (el fotograma actual, una tabla línea por línea de todo el subtítulo, subtítulos en otros idiomas en el mismo momento) y al otro las herramientas.
2. En la parte superior de las herramientas está **Generar subtítulos**, con sus opciones integradas directamente en el taller:
   - **Destino**: el episodio actual;
   - **Guardar archivo de subtítulos**: activado por defecto; escribe `<nombre del vídeo>.<idioma>.srt` junto al vídeo para que otros reproductores también puedan usarlo (en transmisiones en línea, discos y otras fuentes junto a las que no puede escribir, va a la carpeta de subtítulos propia de Fushi);
   - **Idioma**: solo **Japonés** y **Mandarín**; Fushi preselecciona uno a partir del idioma del contenido del vídeo, las etiquetas de la pista de audio o los metadatos obtenidos;
   - **Modelo de voz**: indica si el modelo de voz para vídeo de este idioma está descargado; si no lo está, toca **Descargar modelo**;
   - **Segmentación**: véase «¿Qué hace MOSS en “Subtítulos de vídeo en japonés”?» más abajo;
   - **Revisión con IA**: véase más abajo.
3. Toca **Iniciar**. El panel muestra el progreso fase por fase; puedes **Cancelar** a mitad, y **Continuar** más tarde retoma desde los pasos ya terminados.
4. Al terminar, el subtítulo se adjunta y se selecciona como subtítulo externo, y aparece una entrada nueva en la lista de pistas de subtítulos. Toca una palabra del subtítulo para buscarla y el signo más para [crear una tarjeta](/faq/first-card.es).

En algunos casos (por ejemplo cuando no se puede leer el audio del título de Blu-ray actual) el taller no muestra opciones integradas, solo una fila **Generar subtítulos**; al tocarla te explica el motivo o abre directamente el panel de transcripción descrito a continuación.

### ¿No es japonés ni mandarín? Desactiva «Guardar archivo de subtítulos»

Con **Guardar archivo de subtítulos** desactivado, Generar subtítulos conserva solo **Destino**, **Guardar archivo de subtítulos** y **Revisión con IA**, e **Iniciar** abre el panel **Transcripción en el dispositivo**. Esta vía es para usar dentro de Fushi y admite más idiomas de voz y motores; después aún puedes guardar un archivo con **Exportar archivo de subtítulos** en el panel de transcripción:

- **Idioma de la voz**: el idioma que se habla en el vídeo. Elegir mal el idioma produce galimatías y es la causa más común de fallos;
- **Modelo**: cada idioma tiene un modelo predeterminado; el desplegable indica si es «Dedicado · el más preciso para este idioma» o multilingüe, si es adecuado para móviles o escritorio y cuánto pesa la descarga;
- **Aceleración**: «Automático» por defecto, o «Solo CPU».

Si el modelo aún no está descargado, toca **Descargar modelo** y luego **Iniciar transcripción**. El panel muestra el progreso, el tiempo transcurrido, el tiempo restante estimado y la velocidad respecto al tiempo real. Puedes **Pausar** a mitad; el progreso se guarda en puntos de control, y **Reanudar transcripción** más tarde continúa donde se quedó en lugar de empezar de cero. El subtítulo generado se guarda por episodio, así que sigue ahí la próxima vez que lo abras.

La lista de modelos del panel de transcripción también incluye **Nube (API de Whisper)**: sube el audio al proveedor que asignaste a «Transcripción en la nube» en «Ajustes › IA», que te lo factura; si no lo eliges, no se sube ningún audio.

La **Revisión con IA** es opcional. Con Guardar archivo de subtítulos activado, primero crea un glosario de los nombres propios de la obra y luego corrige nombres y palabras mal entendidas y añade puntuación; con el guardado desactivado, la IA corrige erratas y puntuación tras la transcripción. Ninguna de las dos cambia el número de líneas ni los tiempos; ambas envían el texto reconocido al proveedor que asignaste a «Revisión de subtítulos» en «Ajustes › IA» y explican qué envían la primera vez que las activas; si la dejas desactivada, no se sube nada.

Qué vídeos sirven: todo archivo de vídeo local; desde la 3.4.0 también transmisiones en línea, vídeos que se reproducen en páginas web, discos DVD / Blu-ray y archivos que no están en la biblioteca: Fushi obtiene el audio completo del episodio y genera el subtítulo localmente.

Cuando ves un vídeo de otro dispositivo mediante la [interconexión de Fushi](/faq/interconnect.es), hay dos casos:

- **Guardar archivo de subtítulos activado** (el predeterminado): toda la generación se ejecuta en el host que tiene el vídeo, y el panel dice «Se ejecuta en `<host>`». El modelo de voz, MOSS y la revisión con IA son los del host (la revisión con IA usa el proveedor asignado a «Revisión de subtítulos» en el host); el subtítulo se escribe junto al vídeo en el host, y después se recupera y se adjunta como subtítulo externo en tu dispositivo. Si el Fushi del host es demasiado antiguo, el panel te pide que actualices primero el host.
- **Guardar archivo de subtítulos desactivado**: el host extrae la pista de audio completa actual del episodio y la envía, y se transcribe en el panel de transcripción de este dispositivo.

Además, esté donde esté el vídeo, cuando un host de interconexión emparejado ofrece transcripción, el panel de transcripción añade una opción **Ejecutar en**: **Este dispositivo** o «`<host>` (anfitrión de interconexión)», que entrega el audio a ese host para que lo transcriba.

## Otras herramientas del taller de subtítulos

- **Extraer el japonés de subtítulos bilingües**: si solo tienes un subtítulo bilingüe chino-japonés, guarda únicamente las líneas en japonés como un subtítulo nuevo y cambia a él, sin tocar el original;
- **Resincronizar con el modelo de voz**: ajusta cada línea al audio, véase «Resincronizar» más abajo;
- **Alinear con los subtítulos incrustados**: alinea un subtítulo externo con la pista de subtítulos de texto del propio vídeo.

Si te estorban unos subtítulos chinos incrustados en la imagen, la «Máscara de subtítulos» del grupo «Subtítulos incrustados» en **Ajustes → Vídeo → Subtítulos** puede taparlos; con el modo de posición **Inteligente** usa OCR en el dispositivo para encontrar el texto incrustado y lo tapa solo mientras hay texto en pantalla, y los subtítulos propios de Fushi se siguen mostrando sobre la máscara.

## Cuánto pesan los modelos y dónde se guardan

Los modelos se dividen por idioma; solo descargas los que usas:

- **Japonés** para vídeo usa NVIDIA Parakeet TDT-CTC 0.6B ja, un modelo dedicado al japonés: en anime y otros audios mezclados con música y efectos de sonido, su tasa de error de lectura es aproximadamente la mitad que la de ReazonSpeech. Los móviles y los ordenadores sin una GPU utilizable ejecutan la versión cuantizada a int8, de unos 625 MB; en Windows con una GPU de al menos 4 GB de memoria de vídeo se usa la versión fp32, de unos 2,5 GB. El k2-v2 de ReazonSpeech (unos 160 MB en int8) es el modelo japonés para voz limpia, como los audiolibros.
- **Inglés, mandarín, cantonés, coreano, ruso, vietnamita y tailandés** tienen cada uno un modelo dedicado.
- **Alemán, español, francés, italiano, neerlandés, portugués, turco, indonesio y árabe** comparten un modelo multilingüe (Omnilingual, del orden de 1 GB): amplia cobertura, pero menos preciso por idioma que un modelo dedicado; el panel de transcripción lo marca como «Grande · ideal para una GPU de escritorio».

Los modelos descargados se gestionan en **Ajustes → Modelos → Modelos de reconocimiento de voz**: cada idioma muestra si está descargado y cuánto espacio ocupa, cuánto necesita o que está descargado parcialmente. Borra los que no uses para liberar espacio; la próxima vez que transcribas ese idioma se te pedirá descargarlo de nuevo. Si un archivo de modelo se corrompe y no se puede leer, Fushi lo elimina automáticamente y te pide que lo descargues otra vez. Si una descarga falla o no termina nunca, consulta [un modelo no se descarga](/faq/model-download.es).

Si te gusta trastear con modelos, el panel de transcripción también ofrece **Añadir un modelo local…**: elige una carpeta que contenga una exportación de sherpa-onnx (el trío encoder / decoder / joiner, o un único modelo CTC, más tokens.txt). Los archivos se quedan donde están y no se copian.

## Cuánto tarda un episodio

Depende del dispositivo y de la aceleración. Aproximadamente:

- **Windows con GPU dedicada**: Automática ejecuta el modelo fp32 en la GPU (DirectML), la combinación más rápida. El panel de transcripción dice «Ejecutándose en …» para que veas si se usa la GPU o la CPU, y te avisa cuando la GPU no estaba disponible y se pasó a la CPU;
- **macOS / Windows sin GPU / Linux**: Automática usa int8 en la CPU, que es suficientemente rápido. macOS también ofrece la opción de aceleración **CoreML (FP32)**, pero en las pruebas no fue necesariamente más rápida que la CPU con el modelo japonés, por lo que no es la predeterminada;
- **Android / iOS**: el modelo japonés ligero también funciona en móviles, pero notablemente más lento y con más consumo de batería y calor: conéctalo al cargador y déjalo trabajar. El modelo multilingüe grande se marca como «Grande · funciona en móviles, pero despacio».

La cifra «velocidad ×N» del panel de transcripción es la velocidad actual respecto a la duración del audio; de un vistazo sabes cuánto vas a esperar.

En iOS 26 / macOS 26 la lista de modelos incluye además **Voz del sistema (Apple)**: usa el modelo de voz propio del sistema en lugar de descargar el de Fushi, aunque la primera vez que usas un idioma el sistema descarga igualmente sus propios recursos de idioma (los guarda el sistema y se comparten entre apps). Este motor no puede pausar a mitad de un archivo; al detenerlo se descarta el progreso del archivo actual.

## Qué precisión tiene y cuándo empeora

El reconocimiento de voz no es una transcripción humana; ajusta tus expectativas:

- Las escenas con **diálogo claro y música tranquila** (anime de la vida cotidiana, dramas, entrevistas, contenido tipo pódcast) salen precisas; el vocabulario cotidiano es básicamente correcto y más que suficiente para buscar y crear tarjetas;
- Las escenas con **mucha música y efectos de sonido** (combates, OP / ED, canciones insertadas) tienden a perder líneas o a equivocarse de caracteres;
- **Las voces superpuestas, los gritos, los dialectos y el farfullar** también salen perjudicados;
- Los nombres, nombres propios y palabras inventadas suelen escribirse como un homófono; de todos modos no podrías buscarlos, así que importa poco;
- No esperes mucho de las canciones.

Consejos prácticos:

- **Elige el idioma correcto**: el equivocado es la razón habitual de «salió galimatías»;
- En Blu-rays / películas con varias pistas de audio, cambia primero el reproductor a la pista japonesa; Fushi transcribe la pista de audio seleccionada en ese momento;
- Antes de crear una tarjeta, comprueba que la línea coincide con lo que oíste; si hay un carácter equivocado, corrígelo en el editor de tarjetas antes de guardar en lugar de memorizar un error de reconocimiento;
- Las líneas de un subtítulo generado se cortan por las pausas del habla, así que su longitud difiere de la de un subtítulo hecho por humanos; es normal.

## ¿Qué hace MOSS en «Subtítulos de vídeo en japonés»?

Antes de que el modelo de voz pueda transcribir un episodio, hay que cortar el audio en trozos cortos. Este paso se llama **segmentación**. Eliges cómo se hace en **Ajustes → Modelos → Subtítulos de vídeo en japonés**, y el panel de generación tiene la misma opción **Segmentación**:

- **Ventana deslizante**: corta el audio en ventanas fijas de 15 segundos. Funciona en cualquier dispositivo, pero los cortes ignoran quién habla y dónde termina una frase;
- **MOSS**: un modelo aparte, MOSS-Transcribe-Diarize (ejecutado mediante audio.cpp), escucha primero todo el episodio y lo divide en frases etiquetadas por hablante; después el modelo japonés para vídeo, Parakeet, las transcribe una por una. El texto que MOSS oyó por sí mismo se conserva como segundo borrador, con el que la revisión con IA compara cuando está activada;
- **Automático** (el predeterminado): usa MOSS cuando este ordenador puede ejecutarlo y los archivos de MOSS ya están descargados; si no, la ventana deslizante, y el panel indica por qué no se usó MOSS (por ejemplo «MOSS no disponible: el modelo MOSS no está descargado»). Si eliges **MOSS** de forma explícita y no puede ejecutarse, la generación se detiene con un error en lugar de cambiar en silencio.

MOSS no se limita al japonés: segmenta las dos opciones de **Idioma** del panel de generación, **Japonés** y **Mandarín**. En mandarín, las frases que corta MOSS las transcribe el modelo X-ASR zipformer en lugar de Parakeet.

Por qué merece la pena: en pruebas con 12 episodios de anime, pasar de la ventana deslizante a la segmentación con MOSS fue la mayor mejora de precisión por sí sola (la tasa de error de lectura antes de la revisión con IA bajó de un 14 % a un 11 % aproximadamente), y las líneas se cortan donde se corta el diálogo.

Qué dispositivos pueden usarlo:

- **Windows con tarjeta gráfica NVIDIA**: serie RTX 20 o posterior con el controlador R580 o posterior; Automático lo ejecuta en CUDA;
- **Linux (x64)**: cuando se detecta una GPU, Automático lo ejecuta en Vulkan;
- En Windows con tarjeta gráfica AMD o Intel puedes elegir manualmente Vulkan (sin probar) o CPU en **Backend de MOSS**;
- **macOS, Android e iOS** no tienen MOSS y usan siempre la ventana deslizante. Cuando la generación se ejecuta en un host emparejado (el panel dice «Se ejecuta en …»), que se use MOSS depende de la tarjeta gráfica de ese host.

MOSS es una descarga aparte y no viene con el modelo de reconocimiento de voz: toca **Descargar MOSS** en **Ajustes → Modelos → Subtítulos de vídeo en japonés**, o en **Segmentación** dentro del panel de generación. En Windows con CUDA son unos 2 GB incluido el entorno de ejecución de CUDA; con Vulkan o CPU, unos 1,2 GB. Si dejas de usarlo, **Eliminar archivos de MOSS** libera el espacio.

## ¿Ya tienes un subtítulo que solo está desincronizado? Usa «Resincronizar»

Si tienes un subtítulo en japonés cuyos tiempos no coinciden con esta versión del vídeo (cortes BD frente a WEB, o una diferencia de fotogramas por segundo que se desfasa cada vez más), no hace falta transcribir desde cero. **Resincronizar con el modelo de voz** en el taller de subtítulos escucha el episodio y usa el reconocimiento como referencia para corregir los tiempos de cada línea, **sin cambiar ni un solo carácter del texto ni su orden**, y guarda el resultado como un subtítulo nuevo, sin tocar el archivo original. Si solo coinciden unas pocas líneas, te indica que revises el idioma hablado y si este subtítulo pertenece a este episodio. Más formas de arreglar los tiempos: [los subtítulos no coinciden con la imagen](/faq/subtitle-sync.es).

## Los audiolibros usan la misma transcripción

La misma transcripción en el dispositivo impulsa también los audiolibros: al importar un audiolibro puedes generar subtítulos en el dispositivo, que luego se alinean con el texto para el resaltado línea por línea; consulta [cómo funcionan los audiolibros](/faq/audiobook.es).

Si todavía no tienes Fushi, consíguelo en la [página de descarga](/es/download); la transcripción en el dispositivo funciona en Android, iOS, Windows, macOS (Apple Silicon) y Linux.
