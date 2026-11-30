---
title: "¿Puedo jugar a los galgames de mi PC desde el móvil o el iPad, y buscar palabras y crear tarjetas mientras juego?"
description: "Sí, con la transmisión de juegos de Fushi (experimental): el juego y el hook de texto se quedan en el PC con Windows, mientras la imagen, el sonido y los diálogos se transmiten a un móvil o tableta emparejados. Toca el diálogo para buscar palabras (con los diccionarios del PC) y crear tarjetas (las genera el PC y las escribe en su propio repaso de Fushi o en Anki); la entrada táctil y del mando vuelve al juego, e incluso puedes iniciar juegos del PC de forma remota desde el móvil."
category: "Juegos"
order: 87.5
date: 2026-11-30
lang: es
---

El hook de texto de los galgames solo funciona en Windows (consulta [¿Cómo engancho un galgame a Fushi?](/faq/galgame.es)), pero mucha gente prefiere jugar tumbada con un móvil o un iPad. La **transmisión de juegos** de Fushi está pensada justo para eso: el juego sigue ejecutándose en el PC y el hook sigue capturando los diálogos en el PC, mientras Fushi envía a otro dispositivo la imagen y el sonido de la ventana del juego junto con los diálogos capturados. Allí ves y escuchas el juego, tocas palabras para buscarlas y crear tarjetas, y tu entrada táctil y del mando se envía de vuelta al juego en el PC.

La función es actualmente **experimental**: el audio y el vídeo, la sincronización de diálogos y la búsqueda se han probado con juegos reales en dispositivos Android, pero aún no se han completado todas las comprobaciones de extremo a extremo de que la entrada surta efecto, el inicio remoto y la escritura real de tarjetas. Los informes de problemas son bienvenidos a través de los [comentarios](/faq/feedback.es).

## ¿Cómo funciona y qué hace cada lado?

Conocer el reparto evita mucha confusión:

- **El PC con Windows (anfitrión)**: ejecuta el juego, inyecta el hook, captura la imagen de la ventana del juego y su sonido, guarda los diccionarios y además crea las tarjetas, escribiéndolas en el destino de creación del PC (repaso de Fushi por defecto, o el Anki conectado al PC si usas Anki);
- **El móvil / la tableta (receptor)**: solo muestra la imagen, reproduce el sonido, muestra el diálogo y envía la entrada. El receptor **no necesita tener diccionarios instalados**: la palabra que tocas se envía al PC, se busca con los diccionarios del PC y el resultado se devuelve;
- **La conexión**: los dos dispositivos se emparejan con [Fushi Interconnect](/faq/interconnect.es), negocian por una conexión cifrada y después transmiten audio y vídeo directamente por la **red local**. Por ahora no se admite la transmisión a través de internet (no hay servidor de retransmisión), así que el móvil y el PC deben estar en la misma LAN.

Lo que se transmite es **esa ventana del juego**, no todo el escritorio: la transmisión continúa aunque otras ventanas tapen el juego (si lo minimizas, se detiene). Una transmisión atiende a un solo dispositivo receptor a la vez.

## ¿Qué dispositivos pueden ser receptores?

El módulo Juegos tiene dos formas según la plataforma:

- **Windows**: la biblioteca local de juegos más el espacio de trabajo del hook de texto; la página del juego también tiene una sección **Stream**, de modo que un PC con Windows puede actuar como receptor de otro PC con Windows;
- **Android, iOS / iPadOS, macOS** (y la compilación de Linux): el módulo Juegos es el cliente de transmisión, con el subtítulo «Inicia juegos en tu PC y transmítelos aquí».

Así que el anfitrión es siempre un PC con Windows, y el receptor puede ser un móvil, una tableta o un Mac. Los dispositivos Android con segunda pantalla (consolas portátiles de doble pantalla como la AYN Thor, o un móvil con un monitor externo) también pueden poner «Segunda pantalla» en «Automático» en «Configurar controles»: el juego llena esta pantalla y la línea actual y el diccionario pasan a la otra. La versión de iOS carece de algunas funciones en línea por cumplir las normas de la App Store (consulta [¿Qué falta en la versión de iOS?](/faq/ios-limits.es)), pero se mantiene el cliente de transmisión de juegos.

## ¿Cómo me conecto la primera vez?

1. **Emparejar**: empareja el móvil y el PC como se explica en [Fushi Interconnect](/faq/interconnect.es). Si la página de juegos del receptor dice que aún no hay un anfitrión Windows emparejado, pulsa **Abrir ajustes de Interconnect** para hacerlo.
2. **Activar el cifrado en el anfitrión**: en los ajustes de interconexión de Windows, activa **Cifrado de Interconnect (HTTPS/TLS)**. Sin él, el receptor te avisa de que el anfitrión tiene HTTPS desactivado.
3. **Mantener activado el módulo Juegos en el anfitrión**: el lado de Windows necesita el módulo «Juegos» activado; de lo contrario, el receptor avisa de que el anfitrión no tiene biblioteca de juegos.
4. **Iniciar la transmisión en el PC**: **Inicia y captura** un juego como de costumbre (solo se puede transmitir cuando el hook está conectado; si no, se te indica que primero inicies un juego con una sesión de Hook activa) y luego pulsa **Iniciar transmisión** en el espacio de trabajo de captura; el estado cambia a «La transmisión está activada. Esperando un dispositivo emparejado.»
5. **Unirse desde el móvil**: abre la página **Juegos** del receptor. Muestra cada anfitrión («En línea · N juegos») y las sesiones que están **Transmitiendo ahora**; pulsa **Unirse**.

También hay una entrada «Unirse a la transmisión del juego» en los ajustes de interconexión de Fushi.

## Iniciar juegos del PC directamente desde el móvil

Si no quieres levantarte e ir al PC a pulsar «Iniciar y capturar» cada vez, activa **Permitir inicio remoto** en los ajustes de interconexión de Windows (desactivado por defecto): los dispositivos emparejados podrán elegir un juego de la biblioteca del anfitrión, iniciarlo y transmitirlo directamente. El móvil muestra por turnos «Iniciando el juego…», «Esperando la ventana del juego…» y «Conectando con la transmisión…».

Algunos mensajes habituales:

- «El inicio remoto está desactivado en este anfitrión»: activa el interruptor anterior en el PC; aunque esté desactivado, puedes seguir uniéndote a las transmisiones iniciadas en el PC;
- «El anfitrión ya está ejecutando otro juego»: solo se ejecuta un juego a la vez; ciérralo en el PC o únete a su transmisión;
- «Al anfitrión le falta su ayudante de captura»: hay que reinstalar o actualizar Fushi en el PC;
- «El juego se inició, pero su ventana no apareció a tiempo»: les pasa a los juegos con lanzador, aviso de actualización o carga lenta; ve a echar un vistazo al PC.

Una sesión iniciada de forma remota queda reservada para el dispositivo que la inició.

## ¿Cómo juego, busco y creo tarjetas en el móvil?

- **Diálogo**: junto a la imagen está el panel **Línea actual**: una barra lateral en horizontal y un panel inferior en vertical. Puedes arrastrarlo para cambiar su tamaño o contraerlo con «Mostrar u ocultar diccionario» para ver solo la imagen.
- **Búsqueda**: toca un carácter de la línea y el texto a partir de ese punto se pasa a los diccionarios del PC; la ventana emergente es la misma que se usa en los subtítulos de vídeo. Con un teclado conectado, también puedes mover el cursor por la línea y pulsar Intro para buscar.
- **Crear tarjetas**: pulsa el signo más en el resultado y la tarjeta la crea **el PC** y la escribe en **el destino de creación del PC** (repaso de Fushi o Anki); verás «Tarjeta creada en el anfitrión». La tarjeta usa la captura de pantalla tomada para esa línea y la voz de esa línea (si la tiene); si no hay una voz que coincida, la tarjeta se escribe sin audio de la frase, nunca con la voz de otra línea. Si la línea pasó hace mucho, se te avisa de que ha caducado en el anfitrión y de que busques la línea actual.
- **Táctil**: hay dos modos, que se cambian desde el menú: **toque directo** (donde tocas es donde haces clic en el juego; un toque con dos dedos es clic derecho y arrastrar con dos dedos desplaza) y **trackpad** (mueves el cursor como en el trackpad de un portátil y tocas para hacer clic izquierdo).
- **Mando**: se puede mostrar un mando en pantalla («Mostrar u ocultar controles») y **Configurar controles** te permite reasignar botones solo para esta sesión de transmisión; también funcionan los mandos físicos y los teclados externos, y hay un teclado en pantalla. Algunos juegos no aceptan clics táctiles; en ese caso se te indica que uses los botones del mando. El chip «Juego / Búsqueda» en pantalla cambia lo que hace el mando: en modo **Búsqueda**, ←→ se mueve por la línea, A busca, ↑↓ cambia de entrada, Y crea la tarjeta, X reproduce el audio y B vuelve al juego.
- **Sonido**: puedes silenciar o reproducir el audio del juego en cualquier momento; los ajustes de la transmisión también tienen **Volumen del stream** (amplifica el audio bajo del juego solo en este dispositivo) y **Silenciar el PC anfitrión** (silencia los altavoces del PC mientras la transmisión conserva su sonido).

## La imagen va a tirones o la entrada no responde: ¿qué puedo ajustar?

Los **Ajustes de la transmisión** (con un botón «Recomendado» para restablecerlo todo) permiten cambiar:

- **Límite de resolución**: de 360p a 4K, por defecto 1080p, sin escalar nunca por encima del tamaño de la ventana del juego en el anfitrión;
- **Velocidad de fotogramas**: 30 / 60 / 90 / 120, por defecto 60; las pantallas de los galgames son casi siempre estáticas, así que 30 suele bastar;
- **Tasa de bits**: 0,5–150 Mbps, por defecto 20 Mbps; la **Tasa de bits adaptativa** está activada por defecto y empieza a la mitad de la tasa de bits y va subiendo;
- **Cuando falta ancho de banda**: Equilibrado / Mantener velocidad de fotogramas / Mantener resolución, por defecto Mantener resolución; en juegos con mucho texto, mantener la resolución conserva la nitidez del texto;
- **Códec de vídeo**: Automático / H.264 / VP8 / VP9 / AV1, se aplica desde la siguiente conexión y vuelve a uno compatible automáticamente si el dispositivo no puede decodificarlo;
- **Entrada en la ventana del juego**: por defecto **Solo ventana** (el juego puede quedarse en segundo plano y la entrada va directa a su ventana); algunos motores ignoran la entrada en segundo plano, así que, si el toque no hace nada, cambia a **Traer al frente**.

Activa «Mostrar estadísticas de rendimiento» para ver la resolución, la velocidad de fotogramas, la tasa de bits, la pérdida de paquetes y los fotogramas descartados reales. Cuando veas «No se entregó la entrada», mira el motivo que sigue: la ventana del juego está minimizada u oculta, o hay que traerla al frente. La transmisión se detiene automáticamente cuando la ventana se minimiza en el PC, el juego se cierra, la sesión del hook termina o ningún receptor ha estado activo durante 10 minutos.

¿Aún no tienes Fushi? Tanto el anfitrión de Windows como las aplicaciones móviles están en la [página de descargas](/es/download). Si prefieres que la tarjeta de búsqueda aparezca directamente en la pantalla del juego en el PC, consulta [¿Qué motores admite el hook de texto de galgames de Fushi?](/faq/galgame-engines.es).
