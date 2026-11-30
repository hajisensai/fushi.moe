---
title: "¿Puedo buscar palabras en subtítulos de imagen como PGS de Blu-ray o VobSub de DVD?"
description: "Sí. Con «Reconocer texto en pantalla al pausar» activado, Fushi ejecuta OCR cuando pausas sobre la imagen del subtítulo y vuelve a colocar el texto en su sitio, para que puedas tocar una palabra, buscarla y crear una tarjeta de Anki que conserva el audio y el clip de la línea. «Convertir en subtítulos de texto (OCR)» reconoce la pista completa una vez para que puedas buscar mientras reproduces. Admite PGS, VobSub y DVB, tanto en reproducción local como remota."
category: "Vídeo"
order: 87
date: 2026-11-30
lang: es
---

Los subtítulos de los discos Blu-ray, los BDRip y los DVD suelen no ser texto, sino **imágenes**: Blu-ray usa PGS (`.sup`), DVD usa VobSub (`dvd_subtitle`) y las emisiones de televisión europeas usan subtítulos DVB. El reproductor dibuja esas imágenes directamente sobre la imagen del vídeo, así que parecen subtítulos de texto, pero la pista no contiene ningún dato de texto: los reproductores corrientes pueden mostrarlos, pero no seleccionarlos ni buscar nada en ellos.

El enfoque de Fushi es el **OCR (reconocimiento óptico de caracteres)**: lee los caracteres de la imagen del subtítulo y los convierte en texto que se puede tocar. Hay dos formas de usarlo; elige la que prefieras. Para conocer la diferencia entre los propios formatos, consulta [formatos de subtítulos](/faq/subtitle-formats.es) y [subtítulos incrustados, externos y fijos](/faq/subtitle-types.es).

## Cómo saber que es un subtítulo de imagen

En el menú de subtítulos del reproductor, las pistas de subtítulos de imagen tienen un icono de imagen, y el subtítulo aparece como «Subtítulo gráfico · se muestra en el vídeo · consulta tras pausar (OCR)» o «Los subtítulos de imagen se reconocen con OCR al pausar; toca una palabra para consultarla. Usa «Convertir en subtítulos de texto» abajo para consultar durante la reproducción.» Una vez seleccionado, el reproductor sigue dibujando el subtítulo sobre la imagen como siempre.

Los subtítulos de texto (SRT / ASS / WebVTT, pistas de texto dentro de un mkv) no necesitan nada de esto: puedes tocar sus palabras directamente.

## Opción 1: pausar y tocar una palabra

El reconocimiento al pausar está desactivado por defecto (cada pausa ejecuta OCR y, con el motor Google Lens, se sube el fotograma), así que actívalo una vez: la primera vez que pausas sobre un subtítulo de imagen, Fushi muestra «Los subtítulos de imagen necesitan OCR para tocar y buscar»; toca **Activar**. O bien ajusta «**Reconocer texto en pantalla al pausar**» en «Solo subtítulos de imagen» dentro del grupo «Subtítulos incrustados» de **Configuración → Vídeo → Subtítulos** («Todos los vídeos» también te permite consultar así el texto incrustado y los carteles). Después:

1. Selecciona la pista de subtítulos de imagen y mira con normalidad.
2. Cuando quieras buscar algo, **pausa**. Fushi captura el fotograma actual junto con la imagen del subtítulo y le aplica OCR; bajo la barra superior aparece «Leyendo subtítulo…».
3. Al terminar, muestra «Subtítulo reconocido · toque una palabra» y el texto reconocido se superpone a la imagen del subtítulo en su posición original. **Toca cualquier carácter para empezar una búsqueda desde él** y aparece la misma ventana de búsqueda que con los subtítulos normales.
4. Toca el signo más de la ventana para [crear una tarjeta](/faq/first-card.es). La tarjeta es igual que la creada desde un subtítulo de texto: el **audio de la frase** de la línea, el clip de vídeo o imagen animada sincronizados y la captura de pantalla se toman de los tiempos reales de inicio y fin de ese subtítulo en pantalla.

Si no hay subtítulo en el fotograma actual, aparece «No hay texto de subtítulo aquí».

Este modo reconoce **solo la línea que necesitas, cuando la necesitas**, así que no hay espera previa; la contrapartida es que solo puedes buscar con el vídeo en pausa, y no están disponibles las funciones que dependen de una línea de tiempo de texto completa, como la lista de subtítulos o la pausa automática.

## Opción 2: convertir toda la pista en texto y buscar mientras se reproduce

Para tener exactamente la misma experiencia que con un subtítulo de texto (tocar palabras durante la reproducción, saltar entre líneas en la lista de subtítulos, pausa automática tras cada línea), convierte la pista una vez:

1. En el menú de subtítulos, debajo de la pista de subtítulos de imagen, está **Convertir en subtítulos de texto (OCR)** («Reconoce la pista completa una vez; luego toca palabras para consultarlas durante la reproducción»).
2. Un cuadro explica que cada línea de la pista se reconocerá con tus ajustes de OCR (compartidos con el OCR de manga) y que los archivos grandes tardan en leerse. Toca **Iniciar**; para cambiar antes el motor de reconocimiento, toca **Ajustes de OCR**.
3. Arriba a la izquierda aparece una tarjeta de progreso: primero «Preparando el motor OCR…», luego reconoce mientras lee la pista de subtítulos («Leyendo x % · n líneas listas, reproduciendo a la vez») y después «Reconociendo x/y». **Las líneas cercanas a la posición de reproducción se reconocen primero**, y cada línea reconocida se convierte al instante en un subtítulo que se puede tocar, de modo que puedes empezar a buscar antes de que termine toda la pista.
4. La tarjeta de progreso se puede **contraer** en un pequeño icono con un anillo de progreso para que no tape la imagen; toca cancelar si quieres detenerlo.
5. Al terminar, el resultado se adjunta y se selecciona como subtítulo externo de texto. A partir de ahí es un subtítulo externo normal: toca palabras para buscarlas y usa la [lista de subtítulos](/faq/video-shortcuts.es), la pausa automática, el ajuste de tiempos y los subtítulos secundarios.

El reconocimiento es rápido: cada imagen de subtítulo ya es una línea de texto recortada, por lo que Fushi la reconoce como «una línea de texto» en lugar de tratarla como una página de manga entera, ejecuta varias sesiones de reconocimiento en paralelo y reconoce cada imagen de subtítulo distinta una sola vez. Leer la pista de subtítulos implica recorrer una vez todo el archivo de vídeo, así que con archivos grandes, discos lentos o un NAS ese paso tarda un poco.

## Precisión y motores de reconocimiento

Los ajustes de OCR se comparten con el OCR de manga (**Configuración → Modelos → OCR**, o toca **Ajustes de OCR** en la tarjeta de progreso o en el cuadro de inicio para ir directamente). Opciones:

- **Automático (nunca sube a Lens)**: prefiere un motor sin conexión que ya tengas configurado;
- **ONNX local**: totalmente sin conexión; el modelo elegido se descarga la primera vez que se usa, y la velocidad y la precisión dependen del modelo y del hardware;
- **OCR del dispositivo**: el reconocimiento de texto integrado en el sistema; sin descargas, totalmente sin conexión y sin subir nada;
- **Google Lens**: necesita conexión y sube la imagen a Google; no requiere descargar modelos;
- Con la [interconexión de Fushi](/faq/interconnect.es), también puedes delegar el trabajo en un servidor de interconexión emparejado.

Los subtítulos están impresos y bien ordenados, por lo que suelen ser más fáciles de leer que los bocadillos de manga; pero las letras estilizadas con contornos y sombras marcados, los subtítulos con efectos y los que se superponen a fondos recargados pueden producir caracteres incorrectos, y los subtítulos con mucho furigana merecen una revisión más atenta. También puedes activar el **reconocimiento con IA** (también en los ajustes de OCR, desactivado por defecto): tras el reconocimiento local, los caracteres de los que no estaba seguro (o todos) se envían al modelo de visión asignado en «Configuración › IA» para una nueva lectura. Esa nueva lectura nunca retrasa el resultado local: el texto local aparece primero y la nueva lectura lo sustituye cuando llega. Esto sube las imágenes recortadas del subtítulo al proveedor que hayas asignado, que es quien factura; si no hay ningún proveedor asignado, no se envía nada.

Antes de crear una tarjeta, comprueba que la línea reconocida coincide con la imagen; corrige los caracteres erróneos en el editor de tarjetas antes de guardar.

## Reproducción remota, ocultar subtítulos y otros detalles

- **Formatos admitidos**: los tres formatos de subtítulos de imagen (PGS, VobSub y DVB) funcionan tanto para buscar al pausar como para convertir la pista completa.
- **La reproducción remota también funciona**: cuando ves un vídeo en otro dispositivo mediante la interconexión de Fushi, ese equipo extrae la pista de subtítulos completa y te la envía, así que tu teléfono no tiene que leer toda la película; cuando reproduces desde un [servidor multimedia](/faq/media-servers.es) o una dirección de red, la pista se extrae del flujo. Cada línea tiene tiempos reales de inicio y fin, de modo que las tarjetas siguen llevando audio de la frase. Los equipos de interconexión muy antiguos no pueden enviar pistas completas; en ese caso la conversión de la pista completa informa de un fallo, mientras que la búsqueda al pausar sigue funcionando con los tiempos registrados durante la reproducción.
- **Ocultar subtítulos**: la opción «Ocultar subtítulos» para practicar la escucha (desenfocar / ocultar) desenfoca los subtítulos de imagen justo donde está la imagen del subtítulo, en lugar de desenfocar toda la parte inferior de la imagen; consulta [usar subtítulos secundarios como puente](/faq/secondary-subtitle.es).
- **El reconocimiento se ejecuta en la CPU**: en las pruebas, la aceleración por GPU no aportó ninguna ventaja con imágenes de subtítulo cuyo ancho varía de una línea a otra, así que el OCR de subtítulos se ejecuta deliberadamente en la CPU; la línea «Motor: …» de la tarjeta de progreso muestra el motor que se está usando realmente.
- **Conversiones anteriores con líneas duplicadas**: las primeras versiones de la conversión de pista completa podían repetir varias veces la misma línea con fragmentos de furigana mezclados. Ya está corregido, pero un subtítulo convertido antiguo conserva el resultado antiguo: basta con volver a ejecutar «Convertir en subtítulos de texto».

## Si existe un subtítulo de texto, mejor ese

Por precisa que sea, el OCR sigue siendo reconocimiento. Si puedes encontrar un subtítulo de texto en japonés de la misma obra (la mayoría de los anime tienen uno en Jimaku), usarlo es más sencillo; consulta [cómo encontrar subtítulos en japonés para anime](/faq/subtitle-download.es).

Si aún no tienes Fushi, consíguelo en la [página de descarga](/es/download).
