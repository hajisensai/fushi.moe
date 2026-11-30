---
title: "¿Cómo conecto un galgame a Fushi para buscar palabras y crear tarjetas (Windows)?"
description: "En Windows, arrastra el exe del juego a la biblioteca de juegos y pulsa «Iniciar y capturar»: Fushi engancha el diálogo del juego y lo muestra en una ventana flotante. Toca los caracteres para buscarlos y toca el más para crear una tarjeta, que lleva automáticamente la voz de esa línea y una captura de pantalla. Los juegos que el hook no alcanza pueden usar el modo OCR para leer el diálogo directamente de la pantalla. También puede cambiar la configuración regional automáticamente y escalar las ventanas de juegos antiguos con Magpie; además, de forma experimental, puedes transmitir juegos a tu teléfono u otros dispositivos para jugar y buscar palabras."
category: "Juegos"
order: 86
date: 2026-11-30
lang: es
---

Los galgames son un material de inmersión casi perfecto: sonido, imagen y texto, con el texto entregado línea a línea. Antes había que encadenar Textractor + Yomitan + ShareX / GSM; Fushi reúne toda esa cadena en un único módulo (**solo Windows**).

## Paso 1: añadir el juego

Barra inferior **Juego** → **Añadir juego**, elige el exe del juego, o arrastra el exe directamente a la biblioteca de juegos. Los juegos añadidos obtienen una portada automáticamente (de la carpeta del juego o del icono del programa), y puedes usar **Obtener metadatos** para traer la sinopsis y la portada de VNDB, Bangumi o DLsite, o pegar el enlace de la página de una obra de esos sitios para elegir la entrada exacta (consulta [scraping](/faq/scraping.es)).

## Paso 2: iniciar y capturar

Pulsa **Iniciar y capturar**: Fushi inicia el juego, inyecta su componente hook y empieza a recoger el diálogo. Si el juego ya está en marcha, usa **Vincular y capturar**.

Al iniciar, Fushi se encarga de dos cosas de forma paralela:

- **Configuración regional japonesa**: evalúa si el juego necesita un cambio de configuración regional (indicios de Shift-JIS en la carpeta o el ejecutable) y, si es así, lo inicia en configuración regional japonesa mediante el Locale Emulator integrado; solo para juegos de 32 bits. ¿Texto ilegible o errores de script? Cambia «Configuración regional japonesa» de «Auto» a «Siempre activo» o «Apagado» en los ajustes de ese juego; las versiones parcheadas en chino o inglés deben usar «Apagado», o el juego se cerrará al iniciar.
- **Escalado de ventana**: los juegos antiguos tienen resoluciones nativas bajas; pon «Escalado de ventana del juego» en **Auto** en los ajustes del juego y Fushi usará su Magpie incluido para escalar la ventana a pantalla completa (si Magpie ya se está ejecutando en tu equipo, se usa el tuyo; para usar solo tu propio Magpie, elige «Solo si está instalado»). Si no se activa automáticamente, pulsa **Win+Shift+A**. Usa la GPU y se configura por juego.

## Paso 3: elegir el hilo de diálogo

La mayoría de los motores producen varios **hilos de texto** en el primer contacto (diálogo, nombres de personajes, mensajes del sistema, artefactos que repiten carácter a carácter…); elige el **hilo de diálogo limpio** en el panel de sesión y la captura comienza de verdad. El marcado con «N lines with audio» suele ser el diálogo; ignora los marcados como «artifact».

Para los juegos que el motor no reconoce (inyectado pero sin texto antes del tiempo de espera), puedes pegar un **código especial** (un código H al estilo Textractor como `/HQN4@4CE90:game.exe`, que normalmente se encuentra en la comunidad; se asocia a ese exe y se reutiliza la próxima vez). ¿Tampoco tienes código? Entonces el motor aún no es compatible: espera una actualización o usa el modo OCR de abajo.

## Paso 4: leer, buscar y crear tarjetas en la ventana flotante

El diálogo aparece en la **superposición de diálogo** que flota sobre la ventana del juego:

- **toca un carácter para buscarlo**, con el mismo popup que el lector;
- **el más para crear la tarjeta**: la tarjeta lleva la línea, **su voz** y una captura de ese momento, directamente al repaso de Fushi (o a Anki, si usas Anki);
- botones de la superposición: seguir las líneas nuevas / bloquear la posición / mantener encima / dejar pasar los clics al juego / alternar el fondo (transparente, al estilo de la letra de escritorio) / reproducir de nuevo la voz de esta línea / volver a grabar la voz (¿te la perdiste? reproduce la línea otra vez en el juego) / abrir el **banco de trabajo de captura** (revisa todas las líneas de esta sesión y crea tarjetas desde ahí);
- la fuente, el tamaño, el color, el contorno y la opacidad del fondo están en los grupos «Superposición de subtítulos de galgame» en **Ajustes → Juego**;
- para oír la línea actual leída por síntesis de voz (útil en líneas sin voz), asigna el atajo global «Galgame: leer en voz alta la línea actual», que funciona mientras el juego está en primer plano (en **Ajustes → Atajos → Global (fuera de la app)**).

Un paso más allá está la **búsqueda dentro del juego**: prescinde de la superposición y toca los caracteres directamente en la pantalla del juego. Esto sigue siendo **experimental y aún no verificado en ningún motor**: KiriKiri (krkr), SiglusEngine y otros tienen una implementación, CMVS admite buscar con Shift pulsado, y el estado real de cada motor está en [¿Qué motores admite el hook de texto de galgames de Fushi?](/faq/galgame-engines.es). Algunos juegos necesitan una calibración única del área de texto (tocar tres glifos de prueba en el juego), y un simple clic izquierdo también puede avanzar el diálogo o activar una elección, así que ten presente ese riesgo antes de usarlo. La sección «Búsqueda dentro del juego» del panel de sesión muestra el estado para el motor actual.

## Juegos que el hook no alcanza: modo OCR

Los juegos en línea, los que se ejecutan en emuladores y los que tienen un motor no compatible y sin código especial pueden usar el **modo OCR** (desde la 3.4.0): en lugar de inyectarse en el juego, Fushi reconoce de forma continua un área de diálogo fija de la pantalla. En el banco de trabajo de captura elige **Leer líneas con OCR** y arrastra un recuadro sobre la ventana de diálogo (podrás ajustarlo después); las líneas siguen llegando a la superposición, donde puedes tocar para buscar y crear tarjetas. Si se leen mal textos con contorno o de bajo contraste, activa «Binarizar texto», que se recuerda por juego.

## De dónde sale la voz

El audio de la frase en las tarjetas se toma primero de la propia voz del juego (sus archivos de recursos o el búfer de reproducción del motor: limpio, sin música de fondo); solo cuando ninguno de los dos funciona recurre a grabar la mezcla del sistema. Las líneas sin doblaje se convierten en tarjeta como siempre, solo que sin audio.

## Jugar a juegos de PC en tu teléfono

**Transmisión de juegos** (experimental): el juego y el hook permanecen en el PC con Windows; la imagen y el sonido se transmiten a otro dispositivo (Android, iOS / iPadOS, macOS, Linux u otro PC con Windows) junto con el diálogo, que puedes tocar para buscar (con los diccionarios del PC) y para crear tarjetas (el PC crea la tarjeta y la pone en su repaso de Fushi o en Anki), mientras que la entrada táctil y del mando vuelve al juego.

1. Empareja primero ambos con [Interconexión de Fushi](/faq/interconnect.es), en la misma red local;
2. en el PC, usa «Iniciar y capturar» como siempre y pulsa **Iniciar transmisión** en el espacio de trabajo de captura;
3. en el dispositivo receptor, abre **Juego** (en todas las plataformas excepto Windows es el cliente de transmisión; en Windows es la sección de transmisión de la página del juego): lista la biblioteca de juegos de cada anfitrión y las transmisiones en curso; toca **Unirse**. Si el PC tiene activado «Permitir inicio remoto», también puedes iniciar un juego desde la vista de la biblioteca en el teléfono y transmitirlo de inmediato.

La resolución, la tasa de fotogramas, la tasa de bits, el códec y las teclas del mando se pueden ajustar en los ajustes de transmisión, y funcionan el táctil, el ratón y el mando. Para los pasos completos del emparejamiento y cómo ajustar la calidad y la entrada, consulta [¿Puedo jugar a los galgames de mi PC desde un teléfono o iPad?](/faq/game-streaming.es).

## Estado de salud

La sección **Estado de salud** del panel de sesión muestra de un vistazo qué eslabón falta: proceso del juego / ventana del juego / fuente de texto / fuente de audio / ayudante del hook / escalado de ventana / salida a Anki. Lo que esté en rojo, ábrelo para ver el motivo.

## Situaciones habituales

- **Inyección bloqueada / el componente no responde**: añade Fushi y el juego a la lista blanca de tu antivirus y revisa la cuarentena.
- **El juego se ejecuta con privilegios más altos**: inicia Fushi como administrador y luego inicia el juego.
- **Los bits o la versión no coinciden**: cierra el juego por completo y vuelve a iniciarlo; si no ayuda, ejecuta de nuevo el instalador de Fushi (el juego estaba abierto durante la última actualización, así que no se pudo reemplazar el archivo del componente).
- **Inyectado pero sin texto**: el motor aún no es compatible; prueba un código especial (paso 3) o, si no, cambia al modo OCR o espera a que haya compatibilidad.
- **Texto ilegible**: pon la configuración regional japonesa en «Siempre activo»; los juegos de 64 bits no se pueden cambiar: instala una configuración regional japonesa para todo el sistema.
- **Sigue activa una sesión de captura anterior**: reinicia el juego una vez.
- **«Ventana aún no encontrada, no se puede hacer captura»**: es normal; se vincula en cuanto aparece la ventana.
