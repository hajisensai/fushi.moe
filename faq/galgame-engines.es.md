---
title: "¿Qué motores admite el hook de texto de galgames de Fushi? ¿Cómo funciona y cómo aparece la tarjeta de búsqueda en la pantalla del juego?"
description: "En Windows, Fushi captura el diálogo de los galgames con un ayudante de inyección aislado y LunaHook incluido, y luego usa adaptadores por motor para la voz de cada línea y las tarjetas de búsqueda dentro del juego. El estado de compatibilidad sigue el manifiesto de compatibilidad de motores: SiglusEngine y Unity IL2CPP están verificados, KiriKiri, TyranoScript y otros son parciales, y el resto está implementado pero sin verificar."
category: "Juegos"
order: 87.6
date: 2026-11-30
lang: es
---

[¿Cómo conecto un galgame a Fushi?](/faq/galgame.es) explica cómo usarlo; este artículo responde a las preguntas de más bajo nivel: cómo saca Fushi el diálogo de un juego, por qué solo funciona en Windows, qué motores son compatibles y hasta qué punto, y cómo funciona eso de «tocar el texto directamente en la pantalla del juego para buscarlo».

En resumen: **el hook de texto es solo para Windows**, y «compatible» tiene varios grados. La lista de motores de abajo está copiada del manifiesto de compatibilidad de motores del repositorio de Fushi (`native/galgame_hook/engine-support.yaml`), y todo lo que no se ha verificado en un juego real aparece como «sin verificar».

## Cómo funciona: ayudante de inyección + LunaHook + adaptadores de motor

Cuando pulsas **Iniciar y capturar** (o **Vincular y capturar** si el juego ya está en ejecución), Fushi hace aproximadamente esto:

1. **Inicia un inyector aislado**: los componentes de inyección son ayudantes x86 y x64 compilados por separado (un exe inyector más una DLL de hook) que **no están enlazados al programa de Fushi**: el programa principal solo lanza el inyector como proceso hijo. Ambos ayudantes se colocan en la carpeta del programa con el instalador de Windows en el momento de la compilación, y no se descarga nada en tiempo de ejecución. Los juegos de 32 bits usan el conjunto x86 y los de 64 bits el x64; Fushi elige según el juego.
2. **Inyecta el hook en el proceso del juego**: el ayudante incluye el LunaHook de código abierto (tomado de una versión de [LunaTranslator](https://github.com/HIllya51/LunaTranslator), GPLv3 como Fushi) para la captura de texto general. Conoce las funciones de texto de muchísimos motores y separa lo que captura en «hilos de texto», por eso la primera vez eliges el hilo del diálogo limpio en el panel de sesión.
3. **Completa el resto con adaptadores de motor**: LunaHook solo se ocupa del texto. La voz de cada línea y la búsqueda dentro del juego dependen de adaptadores que Fushi escribe para cada motor: obtener la voz original de **esta línea** de los archivos de voz del juego o de su decodificador, o capturar PCM en la salida de audio del motor (XAudio2 / DirectSound). Solo cuando nada de eso funciona recurre a grabar la mezcla del sistema (loopback, que incluye música de fondo y efectos de sonido).
4. **Lo devuelve todo mediante memoria compartida**: el ayudante escribe el diálogo, la voz y el estado en memoria compartida; el programa principal de Fushi la lee, empareja «esta línea + la voz de esta línea + una captura de pantalla de ese momento» y te deja tocar palabras y crear tarjetas en la superposición de diálogo.

Los motores se reconocen por **sus propias características estructurales** (funciones exportadas, interfaces de complementos, módulos de ejecución, formatos de archivo, etc.), no por el nombre de archivo o el título de un juego. Eso significa que otros juegos del mismo motor suelen beneficiarse también y, a la inversa, una versión más nueva o empaquetada del mismo motor que cambie su estructura puede necesitar su propia adaptación.

## ¿Por qué solo Windows?

La inmensa mayoría de los galgames son programas de Windows, y el hook de texto consiste fundamentalmente en inyectar código en el proceso del juego e interceptar sus llamadas a funciones, algo que solo puede ocurrir en el PC con Windows donde se ejecuta el juego. El hook, los ayudantes y los adaptadores de motor de Fushi son solo para Windows (x86 / x64); Android, iOS, macOS y Linux no tienen hook de texto y no se declara compatibilidad allí.

Para jugar en el móvil o en un iPad, deja el juego y el hook en el PC con Windows y usa la **transmisión del juego** para enviar la imagen, el sonido y el diálogo al móvil, y buscar y crear tarjetas desde allí. Consulta [¿Puedo jugar desde el móvil o un iPad a los galgames de mi PC?](/faq/game-streaming.es).

## ¿Qué motores son compatibles? El estado real del manifiesto

El manifiesto clasifica cada motor en cuatro niveles:

- **Verificado**: las capacidades indicadas se verificaron en la ruta de inicio original de un juego real; solo abarca las versiones y capacidades registradas.
- **Parcial**: al menos una vía de captura se verificó en un juego real, pero las capacidades clave siguen limitadas o sin verificar.
- **Implementado, sin verificar**: el código existe, pero no hay pruebas suficientes con juegos reales, así que **no cuenta como compatible**.
- **No disponible**: todavía no hay nada implementado.

**Verificado** («verified» en el manifiesto):

- **SiglusEngine**: en anemoi (versión completa, x86) se verificaron la voz de cada línea (entradas Ogg originales en los archivos de voz OVK de koe, idénticas byte a byte a la fuente) y la captura DirectSound; la captura de texto y la búsqueda dentro del juego siguen marcadas como sin verificar.
- **Unity IL2CPP**: en manosaba (x64) se verificaron la captura de texto genérica de LunaHook, los eventos de texto de TextMeshPro y el emparejamiento de recursos de voz AudioClip. Unity Mono es una entrada aparte, véase más abajo.
- **Captura genérica XAudio2 / DirectSound**: no es un motor sino la capa genérica de captura de audio; capturó PCM no silencioso en las muestras de KiriKiriZ y Siglus. Ten en cuenta que lo que captura puede ser toda la salida mezclada por software, no necesariamente voz limpia.

**Parcial** («partial»):

- **KiriKiri2 / KiriKiri Z**: la captura genérica obtuvo PCM, pero la muestra verificada mezcla voz, música de fondo y efectos de sonido en una sola salida; los hooks de archivo y decodificador se instalaron en una demo oficial, pero todavía no se ha reproducido ninguna línea con voz, así que **no se afirma voz limpia por línea**.
- **TyranoScript / NW.js**: en el juego gratuito totalmente doblado «かえりみち» (x64), la voz exportada por línea coincidió byte a byte con el recurso del juego; solo se reconoce la convención `data/sound/v_*` con archivos OGG / M4A, no carpetas de voz personalizadas ni archivos cifrados.
- **Artemis Engine (PF8)**: en la demo de «アマナツ» (x64) se verificó la voz Ogg en `sound/vo` del archivo PF8; el análisis de PF6 está implementado, pero no se ha ejecutado con una muestra real.
- **CatSystem2 (KIF / INT)**: verificado con Ogg en `pcm_*.int` sin cifrar, usando el «CatSystem2 入門セット» oficial y una voz generada localmente; los archivos comerciales cifrados con `__key__.dat` se rechazan a propósito y no se afirma compatibilidad de voz para títulos comerciales.
- **QLIE (FilePack)**: en la demo de «美少女万華鏡 -理と迷宮の少女-» (x86) se verificó PCM decodificado y separado por fuente de audio; solo cubre esa versión medida.

**Implementado, sin verificar** («implemented_unverified»: el código existe pero las pruebas no, así que no es compatibilidad): elf AI6, RealLive / VisualArt's antiguo, CMVS (Purple Software), Ren'Py / FFmpeg, BGI / Ethornell, Malie System (LIBP), Leaf / AQUAPLUS (un único perfil exacto de WHITE ALBUM2, no toda la marca), HUNEX GGE, smash / fzmedia (TYPE-MOON), M2 wind3d11 (STEINS;GATE RE:BOOT), Unreal Engine (IoStore), AOS / SFA, Unity (Mono), YU-RIS, FVP, el motor Hy de Kogado, SoftPal ADV System, AliceSoft System 4 (nuevo en 3.4.0; solo la generación SACT2 de 32 bits, sin emparejamiento de voz), Nitroplus N2System (nuevo en 3.4.0; solo se ha medido Kikokugai de 2011, sin búsqueda dentro del juego), LucaSystem, knife (el port para PC de Tsukihime -A piece of blue glass moon-), EntisGLS (solo texto). El adaptador de TyranoScript también llegó a las versiones estables con 3.4.0 (estado en «Parcial», más arriba).

**Cuando el hook no puede entrar**: los juegos en línea, los emuladores y los juegos fuera del manifiesto que no producen texto pueden usar el **modo OCR** (desde 3.4.0): sin inyección, reconoce continuamente el área de diálogo que marcaste en la pantalla; consulta [¿Cómo conecto un galgame a Fushi?](/faq/galgame.es).

**Motores que no están en el manifiesto**: la captura de texto genérica de LunaHook sigue intentándolo, y muchos juegos producen texto así; simplemente no tienen un adaptador específico de voz o búsqueda, así que la voz recurre a la captura genérica o a la mezcla del sistema. Si no sale texto, prueba un **código especial** (H-code); consulta [¿Cómo conecto un galgame a Fushi?](/faq/galgame.es).

## ¿Cómo aparece la tarjeta de búsqueda en la pantalla del juego?

Además de la superposición de diálogo, Fushi trabaja en la **búsqueda dentro del juego**: en lugar de mirar la superposición, tocas el texto en el propio juego y la tarjeta de búsqueda aparece sobre él. Hay dos partes difíciles:

1. **Saber dónde está cada carácter en la pantalla** (geometría). Hay tres fuentes: la información de diseño en tiempo de ejecución del motor, el diseño de texto interno exacto del motor y la **calibración manual**: en «Búsqueda dentro del juego» del panel de sesión, pulsa **Calibrar** y sigue las indicaciones para hacer clic en el primer carácter, uno intermedio y el último en el juego, y Fushi registra el cuadro de texto y la cuadrícula de caracteres. La búsqueda dentro del juego **no usa OCR** y por ahora solo gestiona texto horizontal. Los modos son «Automático / Solo capa calibrada / Solo nativo / Desactivado».
2. **No avanzar el juego al tocar para buscar**. Hacer clic en la pantalla del juego normalmente significa «siguiente línea», así que el «escudo de entrada» de Fushi tiene que absorber ese clic cuando estás buscando algo; en los juegos donde no puede interceptarlo todo, un simple clic izquierdo puede avanzar el diálogo o activar una elección a la vez, y el panel avisa del riesgo de clic.

La tarjeta en sí la renderiza Fushi: en algunos motores (como KiriKiri) el hook dibuja la tarjeta en la propia capa del juego; en los demás es una ventana de Fushi colocada sobre la ventana del juego que no le quita el primer plano. Los toques, pulsaciones largas y deslizamientos táctiles tampoco deben avanzar el juego ni robar el primer plano: es una parte obligatoria de las pruebas de adaptación.

**El estado real**: en todos los motores del manifiesto, la búsqueda dentro del juego (geometría, escudo de entrada, riesgo de clic) sigue siendo «implementado, sin verificar». Puedes probarla, pero ningún motor garantiza que no avance la historia al tocar una palabra. Lo más seguro sigue siendo buscar en la superposición de diálogo, o guardar la partida antes de experimentar.

## ¿Qué cuenta como una adaptación exitosa?

Fushi tiene una definición clara de cuándo un juego está «adaptado con éxito»: **se cumplen las cuatro condiciones a la vez** en la ruta de inicio real del usuario, y si falta cualquiera de ellas solo es una adaptación parcial:

1. **Texto**: se captura el texto de la línea actual y el hilo seleccionado es diálogo limpio.
2. **Audio**: se obtiene la voz correspondiente a esa línea (de recursos del motor o de PCM del motor; la mezcla del sistema por sí sola no cuenta).
3. **Búsqueda dentro del juego**: aparece una tarjeta de búsqueda de Fushi dentro de la pantalla del juego.
4. **Tocar para buscar no avanza el juego**: tocar una palabra con el ratón o con el táctil de Windows no hace avanzar el juego.

Además, la adaptación se hace **solo a nivel de motor**: cuando un juego tiene un problema, la corrección va a los criterios generales de su motor, nunca a un caso especial codificado para ese único juego. Así que, cuando tu juego no funciona, lo más útil es indicar **el nombre del motor, la versión del juego, si es de 32 o 64 bits y cómo lo inicias**; envíalo mediante los [comentarios dentro de la app](/faq/feedback.es).

Para los problemas habituales (inyección bloqueada por el antivirus, permisos, desajuste de arquitectura, texto ilegible), consulta la sección «Situaciones habituales» de [¿Cómo conecto un galgame a Fushi?](/faq/galgame.es); la versión de Windows está en la [página de descarga](/es/download).
