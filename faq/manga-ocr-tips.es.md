---
title: "El OCR de manga de Fushi lee mal el texto o no lo detecta: ¿qué puedo hacer? ¿Cómo funcionan el texto vertical/horizontal, los modelos y los motores?"
description: "Cuando el OCR de manga es impreciso, primero averigua qué tipo de problema es: Fushi enruta automáticamente el texto vertical y horizontal por cuadro de texto. Cambia el modelo local (Manga CTC, Charspot y más, o importa tu propio modelo PaddleOCR) o el motor (local / dispositivo / Google Lens / mokuro externo / servidor de interconexión), deja que «Reconocimiento con IA» vuelva a leer el texto dudoso y luego repite el OCR del volumen."
category: "Manga"
order: 73
date: 2026-11-30
lang: es
---

El OCR de manga adivina texto a partir de imágenes: bocadillos irregulares, texto vertical y horizontal mezclados, furigana apretado al lado, escritura a mano y onomatopeyas por toda la página; ningún reconocedor acierta nunca al 100 %. Este artículo explica qué puedes ajustar en Fushi cuando el reconocimiento falla y solo menciona opciones que existen de verdad en la app. Si todavía no has usado el OCR de manga, empieza por [importar manga local](/faq/manga-local.es) o [leer manga en línea](/faq/manga-online.es).

## Primero: ¿no lo detectó o lo leyó mal?

Abre en el lector **Ajustes del lector → OCR** (la barra de herramientas tiene un botón con el mismo nombre) y activa **Mostrar regiones de texto reconocidas**. Cada cuadro de texto reconocido recibe un contorno:

- **Sin cuadro sobre un bocadillo**: ese texto no se detectó (cuadro omitido). Es habitual con texto muy pequeño, texto pegado al borde de la página y letras de título muy estilizadas.
- **Hay un cuadro, pero la búsqueda muestra la palabra equivocada**: se detectó, pero los caracteres se leyeron mal.
- **Hay un cuadro con el texto correcto, pero al tocar no responde**: lo más probable es que toques fuera del cuadro o que, en escritorio, intentes buscar al pasar el cursor sin mantener Shift (o activa «Buscar texto OCR al pasar el cursor»).

Si una página entera no tiene cuadros, simplemente aún no se ha reconocido. Con «Activación de OCR» en **Manual**, pulsa **Reconocer este volumen** en la barra de herramientas; con **Al abrir**, el reconocimiento se ejecuta en segundo plano desde la página actual y el progreso aparece arriba a la derecha.

## ¿Tengo que cambiar entre texto vertical y horizontal?

No, y tampoco existe ese interruptor. Fushi decide la dirección **para cada cuadro de texto** de forma automática:

- un cuadro más alto que ancho (el típico bocadillo vertical) va entero al reconocedor principal;
- un cuadro al menos tan ancho como alto (párrafos horizontales como sinopsis de portada, presentaciones de personajes, notas del autor) se divide primero en líneas, cada línea se reconoce por separado y se filtra el furigana;
- un bocadillo ancho que en realidad son dos o tres columnas de diálogo vertical se decide mediante una votación entre las líneas detectadas: si ganan las líneas verticales, se reconoce igualmente entero como texto vertical en lugar de trocearlo.

Por eso, problemas como «un párrafo horizontal sale como basura» o «una línea vertical se corta por la mitad» se suelen arreglar cambiando de reconocedor, no buscando un ajuste de dirección.

## Cambiar de modelo local: Manga CTC, Charspot y otros

**Ajustes → Manga → OCR de manga** (la misma página que **Ajustes → Modelos → OCR**) ofrece esto en «Modelo de OCR local»:

- **Manga CTC (rápido)**: el modelo predeterminado. Un modelo PP-OCRv6 ajustado para manga (actualizado a Kellenok v0.3 en 3.4.0) que lee cada columna de texto por separado; descarga pequeña, rápido y **preciso incluso en páginas con mucho furigana**;
- **Charspot small (japonés, preciso)**: lee un bloque entero de una vez y es mucho más preciso que el predeterminado en manga japonés, pero un tercio más lento y más débil con texto horizontal y bloques muy largos;
- **Charspot nano (japonés, el más rápido)**: un Charspot small en miniatura: descarga de 7 MB, unas cuatro veces más rápido y algo menos preciso;
- **NAR small (japonés, descarga grande)**: tan preciso como Charspot small, pero más lento y con una descarga de 213 MB; tocar palabras es menos exacto que con los demás modelos;
- **PP-OCRv6 medium (chino)** y **PP-OCRv5 coreano**: para manga chino y coreano; peores que el predeterminado con manga japonés;
- **Modelo personalizado**: «Añadir modelo…» importa un modelo ONNX de reconocimiento de texto de PaddleOCR que hayas descargado, junto con su diccionario (.yml o .txt); Fushi comprueba antes que ambos encajen.

Los modelos Charspot y NAR tienen una licencia no comercial (CC BY-NC-SA 4.0). Si el furigana se sigue colando en el texto, activa **Ignorar furigana** (solo afecta a modelos basados en PaddleOCR como Manga CTC; Charspot omite el furigana por sí mismo). Un cambio se aplica a las tareas de OCR que se inicien después.

El mismo volumen puede salir distinto con modelos distintos, así que merece la pena probar varios. Los volúmenes ya reconocidos no se repiten automáticamente tras cambiar de modelo; usa **Volver a ejecutar el OCR de este volumen…** en el lector para rehacerlo con el modelo nuevo.

Si un modelo no se descarga, existe **Importar modelo local**: pulsa «Copiar enlaces de descarga», descarga los archivos tú mismo en un navegador (o empaquétalos en un zip) y luego «Elegir archivos» / «Elegir carpeta» para importarlos; un archivo con el tamaño incorrecto se notifica de forma explícita con el tamaño esperado y el real. Los modelos que no uses se pueden quitar con **Eliminar modelos** para liberar espacio.

## Cambiar de motor: ventajas e inconvenientes de cada uno

**Motor de OCR predeterminado** decide quién hace el reconocimiento:

- **ONNX local** (se muestra como «Local · nombre del modelo»): el valor de fábrica. Totalmente sin conexión, con el modelo local elegido arriba: el caballo de batalla para manga vertical.
- **Automático (nunca sube a Lens)**: prefiere un motor sin conexión que ya hayas configurado y nunca sube nada a Lens por su cuenta.
- **OCR del dispositivo**: el reconocimiento de texto integrado en el sistema (ML Kit en Android, Apple Vision en iOS / macOS, el OCR del sistema en Windows). Sin descarga, totalmente sin conexión, no se sube nada, pero claramente más débil que el modelo local con bocadillos verticales y escritura a mano, así que úsalo como alternativa. En Android depende de los servicios de Google Play y no funciona si faltan o están desactivados.
- **Google Lens**: necesita internet y sube imágenes de página reducidas a Google; antes de reconocer pide tu consentimiento y no se sube nada si no aceptas. Es rápido y sin descarga, pero la calidad es inferior al modelo local y no es una API pública oficial, así que puede dejar de funcionar en cualquier momento. Tiene un ajuste «Idioma de reconocimiento».
- **mokuro externo**: ejecuta tu propia línea de comandos de mokuro instalada, solo en escritorio; consulta [¿Qué es mokuro?](/faq/mokuro.es).
- **Servidor Fushi Interconnect**: con un host de [Fushi Interconnect](/faq/interconnect.es) configurado, el servidor emparejado hace el trabajo y este dispositivo no descarga ningún modelo, siempre que el servidor tenga el modelo descargado; si no, se te indica que lo descargues primero en el servidor.

Para la mejor precisión, prefiere un modelo local; si tu dispositivo es el cuello de botella, usa el servidor de interconexión; para un vistazo rápido, el OCR del dispositivo o Google Lens es lo más cómodo.

## Dejar que un modelo de IA vuelva a leer el texto dudoso

El grupo «Mejora con IA» tiene **Reconocimiento con IA** con tres opciones:

- **Desactivado** (predeterminado);
- **Solo texto dudoso**: los cuadros de texto se siguen detectando y reconociendo en el dispositivo, y solo los de baja confianza se recortan y se envían a un modelo de visión para que los vuelva a leer. Esta opción requiere un modelo local, porque los demás motores no informan de la confianza;
- **Todo el texto**: el texto de todos los cuadros va al modelo de IA.

Los cuadros de texto recortados se suben al proveedor asignado al OCR de manga en «Ajustes › IA», que te los factura; si no hay proveedor asignado, no se envía nada (un botón «Abrir ajustes de IA» te lleva allí). La respuesta del modelo debe superar comprobaciones locales antes de sustituir el texto original; si falla, se conserva el resultado del dispositivo. Los volúmenes reconocidos antes de activar esto no tienen registros de confianza, así que «Solo texto dudoso» los deja como están: vuelve a reconocer ese volumen primero con un modelo local.

## Velocidad, memoria y otras comprobaciones

- **Tareas de OCR**: **Tareas de OCR** en la barra superior de la pestaña Manga lista los reconocimientos en curso y en cola; puedes pausar, reanudar o cancelar por obra, o «Pausar todo».
- **Tareas de OCR en paralelo**: por defecto «Automático (1-2 tareas)»; los libros distintos se reconocen a la vez, mientras que los capítulos de un mismo libro se procesan en orden. Más tareas usan más memoria; con el «Modo de poca memoria» activado, se ejecuta como máximo una tarea.
- **Estado de la GPU**: en Windows muestra «Aceleración de OCR: …», y si la GPU no se puede usar, te dice a qué recurrió y por qué.
- **Capítulos leídos en línea**: se reconocen mientras lees, pero los resultados no se conservan; para resultados estables de todo el volumen, descárgalo primero y luego reconócelo.
- **Calidad del escaneo**: las páginas de baja resolución o muy comprimidas son difíciles para cualquier motor. Si existe una edición más nítida del mismo título, cambiar de versión ayuda más que retocar ajustes; los volúmenes que traen buenos datos de OCR como `.mokuro` también se pueden importar directamente.
- **Onomatopeyas manuscritas, fuentes decorativas**: un punto débil de todos los reconocedores, así que es normal que fallen algunas.

El lector de manga actualmente **no permite dibujar un recuadro sobre una zona y reconocer solo esa parte**; mejorar el reconocimiento se reduce a los pasos anteriores: cambiar de modelo, cambiar de motor, releer con IA y repetir el OCR. Una vez reconocido el texto, sigue el flujo normal de tocar para buscar y crear tarjetas; consulta [tu primera tarjeta](/faq/first-card.es).
