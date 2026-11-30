---
title: "¿Cómo instalo el audio de palabras en Fushi? ¿Cómo lo escucho al buscar y lo pongo en mis tarjetas?"
description: "La pronunciación de las palabras viene de las fuentes de audio: la biblioteca local de pronunciación del paquete recomendado (japonés + inglés), una base de datos de audio con el mismo formato que el Local Audio Server de Yomitan, un enlace en línea personalizado o la biblioteca de tu ordenador a través de Fushi Interconnect. Una vez configurado, toca el altavoz de la ventana de búsqueda para escucharlo, y las tarjetas que crees (repaso de Fushi o Anki) reciben el audio de la palabra automáticamente."
category: "Búsqueda y diccionarios"
order: 123
date: 2026-11-30
lang: es
---

Cada entrada de la ventana de búsqueda tiene un **altavoz** al lado: tócalo para oír la pronunciación estándar de la palabra. En japonés esto importa mucho: cómo se lee una palabra en kanji, su tono, las vocales largas y las consonantes dobles son fáciles de errar solo con el kana y se notan al instante tras una escucha. Al crear una tarjeta, ese clip también va a la tarjeta, para que puedas oírlo al repasar en el repaso de Fushi (o en Anki).

Eso sí, el altavoz no suena por sí solo: busca el audio en tus **fuentes de audio**. Esta página explica qué tipos hay, cómo instalarlas y cómo usarlas.

Primero, dos cosas distintas: el **audio de palabra** es a nivel de diccionario, «cómo se dice esta palabra», un clip corto por palabra; el **audio de oración** es la línea original del anime o audiolibro que estás consumiendo, recortada del propio medio. Esta página trata solo lo primero. El audio de oración no requiere configuración: Fushi lo recorta de lo que se esté reproduciendo cuando creas la tarjeta.

## La forma fácil: la biblioteca local del paquete recomendado

Después de instalar el [paquete recomendado](/faq/pack.es) en el asistente de bienvenida, tienes una **biblioteca local de audio de pronunciación** que cubre japonés e inglés. Está en tu dispositivo, así que las búsquedas no usan la red ni esperan: toca el altavoz y suena. Si solo estudias japonés o inglés, el paquete es todo lo que necesitas.

Si estudias otro idioma, o no quieres el paquete (es grande), sigue leyendo para configurarlo tú mismo.

## Tipos de fuente de audio

Todo está en **Ajustes → Búsqueda → Pronunciación y retroalimentación → Gestionar fuentes de audio** (el «Configurar el audio de pronunciación» del asistente de bienvenida abre el mismo cuadro de diálogo). Puedes añadir varias fuentes; se prueban en el orden de la lista:

| Fuente | Qué es | Útil para |
|---|---|---|
| **Audio local** | Un archivo de base de datos de audio en este dispositivo | Sin conexión, rápido, búsquedas frecuentes |
| **Audio remoto** | Una plantilla de enlace http(s) que devuelve un archivo de audio | Un servicio de pronunciación en línea que ya uses |
| **Fushi Interconnect** | La biblioteca de pronunciación de otro dispositivo emparejado (normalmente tu ordenador) | Móviles donde no quieres un archivo grande |

### Base de datos de audio local

Toca «**Agregar base de datos de audio local**» y elige un archivo de base de datos de audio. El formato es **el mismo** que usa el Local Audio Server de Yomitan: si ya descargaste esos datos para Yomitan (grabaciones de NHK, diccionarios, jpod, forvo y otros), elige su archivo de base de datos (`entries.db`; la versión de Android suele usar `android.db`) y funciona sin conversión.

El selector tiene la opción «**Referenciar archivo original (no copiar)**»: deja la base de datos donde está y lee desde su ruta original; la fuente deja de funcionar si el archivo se mueve o se borra. Estas bases de datos suelen pesar varios GB, así que referenciar te ahorra una segunda copia. En Android, si el sistema solo entrega a Fushi una copia temporal (sin ruta real), verás «El archivo seleccionado es una copia temporal. Se importará una copia persistente en su lugar.»: entonces copiar es la única opción.

Una base de datos suele contener varias fuentes de grabación (distintos diccionarios, distintos hablantes). Tras añadirla, usa «**Editar fuentes**» en esa fuente para marcar qué subfuentes usar y fijar la «**Prioridad de las fuentes**»: por ejemplo, pon NHK antes que forvo para que prevalezca la lectura estándar del locutor.

Si alguna vez ves «Base de datos de audio no disponible. Vuelve a seleccionar el archivo DB original.», lo más probable es que hayas movido o borrado un archivo referenciado; usa «Seleccionar de nuevo la base de datos de audio» para apuntar otra vez a él: se conservan los ajustes de tus subfuentes.

### Audio remoto (enlace personalizado)

Introduce una dirección http(s) con `{term}` (palabra principal) y `{reading}` como marcadores; se sustituyen por la palabra actual al buscar. El enlace debe ser http(s) y contener un marcador de term o reading, o no se podrá guardar. El enlace puede devolver el propio archivo de audio o un JSON con la lista de fuentes de audio al estilo de Yomitan (el que devuelve el servidor de audio local de Yomitan); ambos funcionan.

Los enlaces que apuntan a este dispositivo (`127.0.0.1`, `localhost`, etc.) muestran una advertencia: vuelve a apuntarlos al cambiar de equipo. Podrías, por ejemplo, conectar así un Yomitan Local Audio Server que ejecutes tú mismo; pero como Fushi puede leer esa base de datos directamente, el «Audio local» de arriba es más sencillo.

### Fushi Interconnect

¿No quieres varios GB de audio en el móvil? Cuando tu ordenador ejecute un host de [Fushi Interconnect](/faq/interconnect.es) y el móvil esté emparejado, añade en el móvil una fuente «**Fushi Interconnect**» y las búsquedas obtendrán el audio de la biblioteca del ordenador. Mientras el ordenador esté apagado, esa fuente no puede responder, así que conviene poner después una fuente remota como alternativa.

## Escuchar durante las búsquedas

- **Tocar el altavoz**: reproduce la fuente predeterminada, la primera de tu lista que tenga la palabra.
- **Mantener pulsado el altavoz (táctil) / clic derecho (escritorio)**: abre un menú «Elegir fuente de audio» que lista todas las grabaciones que cada fuente activada encontró para esta palabra (nombre de la fuente + hablante / variante); toca una para reproducirla. Con el foco del teclado en el altavoz, también lo abren Mayús+F10 o la tecla de menú. La elección **solo afecta a esa reproducción**.
- **Atajo**: «Reproducir audio de la palabra» en el grupo «Popup del diccionario» funciona mientras el puntero esté sobre la ventana; reasígnalo en Ajustes → General → Teclado y mando → Atajos.
- **Leer palabra automáticamente al buscar** (Ajustes → Búsqueda → Pronunciación y retroalimentación, activado por defecto): reproduce el audio de la primera fuente en cuanto se abre la ventana. Desactívalo si resulta demasiado ruidoso.
- **Volumen del audio de consulta**: un control deslizante en el mismo grupo que ajusta solo el volumen del audio de palabras, independiente de los vídeos y audiolibros.

Cuando no se encuentra nada, aparece «No hay audio disponible» junto al altavoz. No es un fallo: la base de datos no contiene la palabra, o la palabra principal / lectura no coincide (frecuente con nombres propios, palabras nuevas y lecturas poco comunes).

### Síntesis de voz como último recurso

Cuando ni el audio local ni el de línea tienen la palabra, Fushi recurre a la síntesis de voz (TTS) para generar la pronunciación, y las tarjetas también la usan. Por defecto usa la **Voz del sistema** (el motor de voz integrado de cada plataforma); en el grupo «Alternativa de pronunciación» de **Ajustes → Modelos → Síntesis de voz (TTS)** puedes elegir otra voz que hayas configurado en «Voces de lectura en voz alta», o «No usar TTS», y fijar una «Velocidad de la voz de respaldo» independiente. Con una voz en línea, el texto de la entrada se envía a ese servicio. Las lecturas sintetizadas no igualan a las grabaciones reales (en especial el acento tonal puede fallar), así que tómalo solo como alternativa.

## Cómo llega el audio de la palabra a las tarjetas

Al crear con el botón de más, el audio de la palabra va a la tarjeta automáticamente. El [repaso de Fushi](/faq/srs.es) predeterminado usa el tipo de nota ya preparado «Fushi Card»: el audio entra directamente y se guarda en la biblioteca de repaso, sin nada que configurar.

### Si prefieres seguir con Anki

El audio de la palabra rellena el campo asignado a `{audio}`, y el archivo de audio se guarda en la colección de medios de Anki: la tarjeta lo reproduce incluso fuera de Fushi.

- Con el **mazo Lapis** que Fushi crea con un toque, `ExpressionAudio` ya está asignado a `{audio}`; no hay nada que configurar.
- Con tu propio tipo de nota, asigna el campo de audio a `{audio}` en **Ajustes → Creación de tarjetas → Mapeo de campos**.
- La creación usa la **fuente predeterminada** (el mismo clip que reproduce el altavoz), no una que hayas elegido temporalmente en el menú de pulsación larga. Para que las tarjetas usen siempre una fuente de grabación concreta, ponla la primera en «Gestionar fuentes de audio» / «Editar fuentes».
- La tarjeta también recibe el **audio de oración** (`{sentence-audio}`, la línea original): no confundas ambos.

Si el audio de la palabra debe ir en el anverso de la tarjeta es una cuestión de método de estudio; recomendamos no ponerlo en el anverso y escucharlo en el reverso; los motivos están en [¿Qué debo configurar en Anki después de conectarlo?](/faq/anki-basics.es) (el mismo razonamiento vale para el repaso de Fushi).

## Plataformas y problemas comunes

- **Poco almacenamiento en el móvil**: usa «Referenciar archivo original» para evitar copiar, o simplemente usa una fuente «Fushi Interconnect» y deja que el móvil consulte al ordenador.
- **Elegir una base de datos grande en Android es lento / falla**: asegúrate de haber elegido el archivo de la base de datos, no un archivo comprimido; con «Referenciar archivo original (no copiar)» marcado y una ruta de archivo real disponible, Fushi no hace otra copia de varios GB.
- **Este archivo no es una base de datos de audio utilizable**: archivo equivocado (no es una base de datos de Local Audio Server, o no tiene audio).
- **La fuente remota agota el tiempo / no resuelve el host**: el enlace es incorrecto, el servicio no está en marcha o la red no llega a él; elimina las fuentes remotas que no uses para que las búsquedas no las esperen.
- **Solo algunas palabras tienen audio**: ninguna biblioteca cubre todas las palabras. Añadir otra fuente (otra base de datos o una en línea) cubre algunos huecos, pero no persigas el 100 %.
- El acento tonal y el audio funcionan mejor juntos; consulta [¿Cómo muestro el acento tonal del japonés?](/faq/pitch-accent.es) Los demás botones de la ventana se explican en [¿Cómo funciona la ventana de búsqueda?](/faq/lookup-popup.es)
