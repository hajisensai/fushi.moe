---
title: "Un modelo de reconocimiento de voz, MOSS o un motor TTS local no se descarga: ¿qué hago?"
description: "Toca descargar otra vez y continúa donde se quedó; nada empieza de cero. El motivo real está en el texto del error (modelos de reconocimiento de voz, MOSS) o en el registro de instalación (Irodori-TTS local, VOICEVOX, AivisSpeech). Si el error menciona un certificado, un handshake o CERTIFICATE_VERIFY_FAILED, las causas habituales son el análisis HTTPS / protección web del antivirus o un reloj del sistema incorrecto."
category: "Solución de problemas"
order: 312
date: 2026-11-30
lang: es
---

Algunas funciones de Fushi necesitan descargar archivos al dispositivo para funcionar: los [modelos de reconocimiento de voz](/faq/asr-subtitles.es) para los subtítulos de vídeo y la transcripción de audiolibros, MOSS (el modelo de segmentación para los subtítulos de vídeo en japonés) y los [motores TTS locales que se configuran en un solo paso](/faq/tts-voices.es) (GPT-SoVITS, Irodori-TTS, VOICEVOX, AivisSpeech). Van desde unos cientos de MB hasta bastante más de 10 GB, así que lo más habitual es que una descarga se corte a medias.

## Primero reintenta: se reanuda

- **Modelos de reconocimiento de voz y MOSS**: la parte ya descargada se conserva, y al tocar de nuevo **Descargar modelo** o **Descargar MOSS** continúa desde donde se detuvo. Durante la descarga, Fushi también cierra y vuelve a abrir la conexión por sí mismo cuando se atasca o se ralentiza, y sigue adelante. En **Ajustes → Modelos → Modelos de reconocimiento de voz**, un idioma que no terminó aparece marcado como **Descargado parcialmente**.
- **Motores TTS locales**: bajo **Descargar e instalar** en la página de configuración dice «Las descargas interrumpidas se reanudan donde se quedaron»; lo mismo vale si tocaste **Cancelar**: la siguiente instalación continúa.

Así que con una conexión inestable no hace falta borrar nada y empezar de nuevo; tocar otra vez unas cuantas veces suele bastar.

## Dónde se muestra el motivo real

La frase en pantalla no siempre lo cuenta todo. El error en bruto está aquí:

- **Modelos de reconocimiento de voz**: si descargas desde el panel de generar subtítulos o desde el panel de Transcripción en el dispositivo, el texto del error aparece justo debajo del botón de descarga; si descargas desde **Ajustes → Modelos → Modelos de reconocimiento de voz**, un fallo muestra «Error en la descarga:» seguido del motivo.
- **MOSS**: se muestra en rojo debajo de **Segmentación** en el panel de generar subtítulos, o en la página **Ajustes → Modelos → Subtítulos de vídeo en japonés**.
- **Irodori-TTS local, VOICEVOX, AivisSpeech**: aparece un mensaje rojo en la página de configuración, y el error en bruto está en **Registro de instalación**, debajo de **Descargar e instalar** en la misma página: abre una ventana de registro de la que puedes seleccionar y copiar, con las líneas más recientes abajo.
- **GPT-SoVITS local**: la página de configuración solo muestra el mensaje rojo y no tiene registro de instalación. Qué significa cada mensaje está en [el artículo de los motores TTS locales](/faq/tts-voices.es).

Cuando nos informes de un problema de descarga, pega ese texto de error en bruto: es mucho más fácil de investigar que «la descarga falló».

## El error menciona un certificado o un handshake

Si el error o el registro contiene palabras como `HandshakeException`, `CERTIFICATE_VERIFY_FAILED`, certificado o handshake, la conexión HTTPS falló al comprobar el certificado, antes de transferir ningún dato. Causas habituales:

- **Análisis HTTPS o protección web del antivirus / software de seguridad**: estas funciones interceptan las conexiones cifradas y presentan su propio certificado para poder inspeccionar el contenido; cuando el descargador no acepta ese certificado, el handshake falla. Desactiva temporalmente opciones como «análisis HTTPS», «análisis de conexiones cifradas» o «protección web» en tu software de seguridad, o añade Fushi a sus exclusiones, y vuelve a activarlas tras la descarga.
- **Un reloj del sistema incorrecto**: los certificados tienen una fecha de inicio y otra de caducidad, y cuando la fecha del ordenador está muy desviada, un certificado perfectamente válido se juzga «aún no válido» o «caducado». Configura la hora del sistema para que se sincronice automáticamente, revisa la zona horaria e inténtalo de nuevo.
- **Redes de trabajo o de centros educativos**: algunas redes inspeccionan el tráfico HTTPS, con el mismo efecto que el análisis anterior. Prueba con otra red (por ejemplo tu conexión doméstica o un punto de acceso del móvil).

Si el error dice que el archivo no superó la verificación («El archivo descargado no superó la verificación y se eliminó. Inténtalo de nuevo.»), el archivo terminó de descargarse pero su contenido era incorrecto, de nuevo normalmente porque algo lo alteró por el camino; revisa lo mismo. Fushi ya eliminó el archivo defectuoso, así que basta con descargar de nuevo.

## Otras situaciones habituales

- **Poco espacio en disco**: GPT-SoVITS necesita unos 30 GB libres e Irodori-TTS unos 6–12 GB; el tamaño de los modelos de reconocimiento de voz y de MOSS se muestra en el botón de descarga o en Ajustes. Las descargas o la extracción fallan cuando se acaba el espacio.
- **Un archivo de modelo dañado**: cuando un modelo de reconocimiento de voz no se puede leer, Fushi lo elimina automáticamente y te pide que lo descargues otra vez.
- **Simplemente es lento**: un modelo de varios GB tarda un rato; si la barra de progreso avanza, ten paciencia. Cerrar el panel no detiene la descarga, y al reabrirlo recupera el progreso.
