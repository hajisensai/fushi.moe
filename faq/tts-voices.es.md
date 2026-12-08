---
title: "¿Qué voz uso para leer en voz alta? ¿Cómo instalo motores TTS locales como GPT-SoVITS, Irodori-TTS y VOICEVOX?"
description: "La lectura en voz alta de libros de Fushi, el manga con voces y la voz de respaldo de las tarjetas comparten una sola lista de «Voces de lectura en voz alta»: la voz del sistema (en las cinco plataformas, funciona sin conexión), servicios en línea de Microsoft y Google, y servicios externos que se ejecutan en tu ordenador o en tu red local. En un ordenador, Fushi también puede configurar en un solo paso GPT-SoVITS local (solo Windows, paquete de unos 11 GB), Irodori-TTS (Windows / Mac con Apple silicon / Linux, entorno de 2–6 GB más un modelo de unos 3,5 GB), VOICEVOX (unos 1,8 GB) y AivisSpeech (unos 200–330 MB)."
category: "Libros"
order: 60.5
date: 2026-11-30
lang: es
---

Cuando tienes un libro pero no un audiolibro narrado por una persona, Fushi puede leértelo con síntesis de voz (TTS): en el lector toca **Escuchar** → **Leer en voz alta desde aquí**. La frase actual se resalta y las páginas avanzan solas, y igual que con un audiolibro grabado puedes tocar palabras para buscarlas y crear tarjetas. Las «voces» que leen en voz alta forman una única lista para toda la app, y las mismas voces las usan **Crear audiolibro**, el [manga con voces](/faq/voiced-manga.es) y la [voz de respaldo para las tarjetas](/faq/word-audio.es) cuando una palabra no tiene audio grabado.

La lista se gestiona en **Ajustes → Modelos → Síntesis de voz (TTS) → Voces de lectura en voz alta** (la entrada **Voces de lectura en voz alta** del menú **Escuchar** del lector abre la misma página). Toca **Añadir voz** y elige un tipo en «Elige un servicio de voz»; tras crear la voz, toca **Reproducir una prueba** en su página de edición y, cuando te guste, **Usar para leer en voz alta**.

## Tres tipos de voz

| Tipo | Qué es | Ideal para |
|---|---|---|
| **Voz del sistema** | La voz integrada en este dispositivo, funciona sin conexión. Disponible en las cinco plataformas; qué voces tienes y cómo suenan depende de las voces instaladas en el sistema | Empezar sin instalar nada |
| **Servicio en línea** | **Microsoft Edge**, **Microsoft Translator** y **Google Translate** no necesitan clave; **Microsoft Azure** y **Google Cloud** necesitan tu propia clave. Requieren conexión y el texto que se lee se envía a ese servicio | Una voz más natural que la del sistema en un móvil |
| **Servicio externo** | Un servicio de voz que se ejecuta en este ordenador o en tu red local; basta con escribir su dirección | Ya ejecutas tu propio servicio de voz, o quieres clonar una voz concreta |

Tras crear una voz de servicio externo, elige cuál es en **Servicio** dentro de su página de edición. Fushi trae integrados estos:

- **GPT-SoVITS** (dirección predeterminada `http://127.0.0.1:9880`), **Estudio de Irodori**, **Irodori-TTS (servidor oficial)** (predeterminado `:8088`);
- Motores compatibles con VOICEVOX: **VOICEVOX**, **AivisSpeech**, **SHAREVOX** (otros motores compatibles funcionan cambiando la dirección);
- **Unsloth Studio**: un Unsloth Studio local con un modelo de texto a voz y tus voces clonadas guardadas (predeterminado `http://127.0.0.1:8888`);
- **API de voz compatible con OpenAI**: servidores locales o autoalojados con `/v1/audio/speech`, como VPTTS (predeterminado `http://127.0.0.1:8000`);
- **API HTTP personalizada**: cualquier TTS autoalojado que no encaje en lo anterior (forks de GPT-SoVITS y similares), con los marcadores `{text}` `{lang}` `{speed}` `{api_key}`;
- **VOICEPEAK**: software de pago, solo para ordenadores. Fushi no puede descargarlo por ti: cómpralo e instálalo desde el sitio oficial y luego toca **Buscar VOICEPEAK instalado**, o elige tú mismo voicepeak.exe.

## Configurar un motor local en un ordenador en un solo paso

Si prefieres no montar un servicio por tu cuenta, Fushi puede instalar cuatro motores locales en un ordenador en un solo paso: descarga desde la fuente oficial, extrae y configura todo, sin línea de comandos. Una vez instalado, el motor arranca solo al leer en voz alta y se detiene cuando Fushi se cierra. Hay dos formas de llegar:

- En la parte superior de «Elige un servicio de voz» (el cuadro que abre **Añadir voz**) verás «Configurar GPT-SoVITS en este ordenador», «Configurar Irodori-TTS en este ordenador», «Configurar VOICEVOX en este ordenador» y «Configurar AivisSpeech en este ordenador» (las entradas que este ordenador no puede ejecutar no aparecen);
- **Ajustes → Modelos → Síntesis de voz (TTS)** también tiene las filas **GPT-SoVITS local** e **Irodori-TTS local**, que muestran si están instalados y si el servicio está en marcha.

Android e iOS no los tienen. En un móvil usa la voz del sistema, un servicio en línea o un servicio que ejecutes tú en otro equipo de tu red local.

| Motor | Plataformas | Descarga y espacio | Hardware |
|---|---|---|---|
| **GPT-SoVITS local** | Solo Windows | Paquete oficial de unos 11 GB, unos 19 GB una vez extraído; necesita unos 30 GB libres, la descarga se borra tras la extracción | Tarjeta gráfica NVIDIA; sin ella funciona con la CPU, mucho más lento |
| **Irodori-TTS local** | Windows de 64 bits, Mac con Apple silicon, Linux de 64 bits | Su propio Python y PyTorch (2–6 GB) más el modelo v4.1 (unos 3,5 GB); necesita unos 6–12 GB libres | GPU NVIDIA (CUDA 12.8), GPU AMD (ROCm, solo Linux), Apple silicon (Metal) o CPU |
| **VOICEVOX local** | Windows de 64 bits, Mac con Apple silicon, Linux (x64 / ARM64) | Motor oficial 0.26.0, unos 1,8 GB; la versión NVIDIA unos 3,3 GB | Funciona con la CPU; DirectML (cualquier tarjeta gráfica) en Windows, tarjeta gráfica NVIDIA (CUDA) en Windows y Linux x64 |
| **AivisSpeech local** | Windows de 64 bits, Mac con Apple silicon, Linux (x64 / ARM64) | Motor oficial 1.2.0, unos 200–330 MB según la plataforma; el primer arranque también descarga el modelo de voz predeterminado | CPU |

Cómo es cada uno:

- **GPT-SoVITS**: una vez instalado, basta una muestra de voz de 3–10 segundos para leer con esa voz. La página de configuración detecta tu **Tarjeta gráfica** y elige la **Edición del paquete** adecuada (**Estándar** o **Serie RTX 50**); en **Fuente de descarga** puedes alternar entre **Hugging Face (oficial)** y **ModelScope (espejo en China continental)**. Si ya descargaste y extrajiste el paquete tú mismo, toca **Usar un paquete extraído** y elige esa carpeta (debe contener runtime y api_v2.py) para saltarte la descarga.
- **Irodori-TTS**: sube un clip limpio de un solo hablante (de unos segundos a dos minutos) y lee con esa voz, o describe una voz con palabras; sin subir nada, también lee con la voz integrada «none». El **Backend de cálculo** usa CUDA por defecto si se detecta una tarjeta NVIDIA y la CPU en caso contrario (en un Mac aparece como Apple silicon (Metal)). Hay tres opciones de **Modelo**: **v4.1 Small (mejor calidad)**, **v4.1 Small MF (varias veces más rápido, bueno para CPU)** y **v4 Large (paquetes de voces y producción sin conexión; unos 13 GB, necesita una GPU con mucha VRAM)**. La **Fuente de descarga** puede ser **Hugging Face (oficial)** o **hf-mirror.com (espejo en China continental)**.
- **VOICEVOX**: voces gratuitas de personajes japoneses; tras la configuración, elige un personaje y un estilo y reproduce una prueba. Cada personaje tiene sus propias condiciones de uso, y al publicar el audio generado debes acreditarlo como «VOICEVOX:nombre del personaje».
- **AivisSpeech**: también voces japonesas gratuitas; cada modelo de voz tiene su propia licencia, así que revísala antes de publicar el audio generado.

Una vez instalado, toca **Crear una voz con este servicio** en la página de configuración y aparece en tus voces de lectura una voz que apunta al servicio local. El primer arranque carga los modelos y puede tardar un minuto o dos. Para deshacerte de un motor, toca **Eliminar GPT-SoVITS local** en su página de configuración (los demás son «Eliminar Irodori-TTS local», etc.): detiene el servicio y borra toda la carpeta de instalación. Si apuntaste GPT-SoVITS a un paquete que extrajiste tú mismo, **Dejar de usar este paquete** solo hace que Fushi lo olvide y no borra ningún archivo.

## Dónde encontrar el registro de instalación

El botón de la página de configuración es **Descargar e instalar**. Puedes **Cancelar** una descarga, y al tocar **Descargar e instalar** otra vez tras una interrupción, continúa donde se quedó.

- **Irodori-TTS local / VOICEVOX / AivisSpeech**: justo debajo de **Descargar e instalar** hay una fila **Registro de instalación**. Abre una ventana de registro de la que puedes seleccionar y copiar, con la salida más reciente abajo. Si la instalación falla, aparece un mensaje rojo en la página y el texto real del error está en el registro de instalación.
- **GPT-SoVITS local**: su página de configuración no tiene registro de instalación; un fallo solo muestra el mensaje rojo (véase la tabla de abajo).
- Si el servicio no arranca tras la instalación («El servicio se detuvo al iniciarse. Revisa el registro.» o «El servicio no estuvo listo a tiempo. Revisa el registro.»), mira **Registro del servicio** en la página del motor ya instalado; los cuatro motores lo tienen.

## Qué significan los mensajes de error de instalación

| Mensaje | Qué significa y qué hacer |
|---|---|
| La descarga falló. Revisa tu red o cambia la fuente de descarga e inténtalo de nuevo; se reanudará donde se detuvo. | Una conexión interrumpida, un tiempo de espera agotado o una conexión HTTPS que no se pudo establecer acaban aquí. Reintentar continúa la descarga; GPT-SoVITS e Irodori-TTS también pueden cambiar a otra **Fuente de descarga**. VOICEVOX y AivisSpeech solo descargan de las versiones oficiales de GitHub, así que no hay fuente a la que cambiar. |
| El archivo descargado no superó la verificación y se eliminó. Inténtalo de nuevo. | El archivo terminó de descargarse pero su suma de comprobación no coincidía (dañado o alterado por el camino). Se ha eliminado; basta con descargar de nuevo. |
| No se puede escribir en la ubicación de instalación | La carpeta de instalación no admite escritura o está en uso; elige otra **Ubicación de instalación**. |
| Error en la extracción. Asegúrate de que el disco tenga suficiente espacio libre. | Normalmente falta espacio; libera lo que indica la tabla de arriba e inténtalo de nuevo. |
| Esta versión de Windows no puede extraer archivos 7z… | GPT-SoVITS extrae con una herramienta integrada en Windows que las versiones antiguas no tienen: actualiza Windows, o extrae el paquete tú mismo y elige **Usar un paquete extraído**. |
| No se encontró ninguna herramienta para desempaquetar el paquete… | VOICEVOX / AivisSpeech: en Linux instala unzip (VOICEVOX) o p7zip (AivisSpeech); en Windows, actualiza el sistema. |
| Falló la configuración del entorno de Python. Revisa el registro de instalación e inténtalo de nuevo. | Irodori-TTS encontró un error al instalar su propio Python y PyTorch; el motivo está en el **Registro de instalación**. |
| Este ordenador no es compatible / No hay paquete oficial para esta plataforma | El sistema o la arquitectura de este ordenador no figura en la tabla de arriba (por ejemplo Windows en ARM). |

Si la descarga sigue fallando y el error menciona un certificado o un handshake, consulta [un modelo o motor TTS local no se descarga](/faq/model-download.es).

## Cuál elegir

- **Empezar a escuchar ya**: la voz del sistema o **Microsoft Edge**, sin nada que configurar;
- **Voces de personajes japoneses en un ordenador modesto**: VOICEVOX o AivisSpeech: descargas pequeñas que funcionan con la CPU;
- **Leer con una voz concreta**: GPT-SoVITS (Windows + tarjeta NVIDIA) o Irodori-TTS: una muestra de voz basta para clonarla;
- **Producir un libro entero o un tomo de manga sin conexión con la mejor calidad**: v4 Large de Irodori-TTS con paquetes de voces, pero necesita una GPU dedicada con mucha VRAM, y un tomo completo puede tardar horas.

Fushi no incluye voces de personajes; todas las voces proceden de un motor que configuras o conectas tú mismo. Si todavía no tienes Fushi, consíguelo en la [página de descarga](/es/download).
