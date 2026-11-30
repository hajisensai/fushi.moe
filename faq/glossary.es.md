---
title: "Glosario: ¿qué significan SRS, minado, raw, furigana, acento tonal y hook?"
description: "Inmersión, SRS, minado, raw, furigana, acento tonal, frecuencia, diccionario monolingüe, OCR, transcripción, hook, scraping, seeding, extensión / fuente / repositorio, interconexión, compilación de depuración… agrupados por tema, una línea cada uno. Vuelve aquí siempre que otro artículo use una palabra que no conozcas."
category: "Acerca de Fushi"
order: 35
date: 2026-11-30
lang: es
---

Agrupados por tema, una o dos frases cada uno. Los términos enlazados tienen un artículo completo.

## Método de aprendizaje

- **Inmersión**: adquirir un idioma viendo, escuchando y leyendo grandes cantidades de contenido que te gusta en ese idioma, en lugar de memorizar reglas y hacer ejercicios. Toda la aplicación está pensada para esto; la teoría está en la [guía de inmersión](/es/immersion).
- **Input comprensible / i+1**: el contenido que está un poco por encima de tu nivel actual (en su mayor parte lo entiendes, con algunas incógnitas) es el input más eficaz. Es el criterio para elegir material.
- **Estudio activo / inmersión pasiva**: activo = buscar palabras, minar, repasar; pasivo = anime puesto de fondo. Necesitas ambos: el primero en pequeño y con precisión, el segundo en volumen.
- **SRS (repetición espaciada)**: repasar algo justo antes de olvidarlo; el [repaso de Fushi](/faq/srs.es) integrado y Anki son ambos este tipo de software.
- **Anki**: software SRS gratuito y la alternativa al repaso de Fushi: las tarjetas que crea Fushi van por defecto al repaso de Fushi, o pueden enviarse a Anki para repasarlas allí. [Qué es y cuál instalar](/faq/anki-intro.es).
- **FSRS**: el algoritmo de programación más reciente de Anki, desactivado por defecto; [actívalo a mano](/faq/anki-basics.es). El repaso de Fushi también puede usar FSRS-7.
- **RWKV**: el planificador por defecto del repaso de Fushi; una red neuronal que estima, a partir de todo tu historial de repasos, cuánto recuerdas ahora cada tarjeta.
- **Minado (mining)**: convertir las palabras desconocidas de lo que estás viendo en tarjetas para el repaso de Fushi o Anki. En Fushi es el botón de más de la ventana de búsqueda. [Qué es el minado de frases](/faq/sentence-mining.es).
- **Mazo**: un grupo de tarjetas, tanto en el repaso de Fushi como en Anki; **tipo de nota / plantilla**: qué campos tiene una tarjeta y cómo se muestran sus dos caras. El repaso de Fushi usa «Fushi card» por defecto; las tarjetas enviadas a Anki usan por defecto la plantilla **Lapis**.
- **Kaishi 1.5k**: un mazo inicial de 1500 palabras para principiantes absolutos; cuando puedas leer frases sencillas, empieza con la inmersión.

## Japonés

- **Kana / gojūon**: hiragana y katakana, 46 sonidos básicos cada uno, la base de la escritura japonesa y lo único que debes memorizar primero.
- **Furigana**: pequeñas lecturas en kana impresas sobre los kanji. El lector y los diccionarios de Fushi pueden mostrarlas.
- **Acento tonal (pitch accent)**: la subida y bajada del tono dentro de una palabra: はし con distinto tono es 箸 o 橋. Las marcas de acento de la ventana de búsqueda y el diccionario de acento tonal se refieren a esto.
- **Frecuencia**: con qué frecuencia aparece una palabra en un corpus; número más bajo = más común. Sirve para juzgar si una palabra merece una tarjeta y para [ordenar las tarjetas nuevas](/faq/anki-basics.es).
- **Monolingüe / bilingüe**: diccionarios clasificados según el idioma de sus definiciones. El monolingüe (J–J) explica el japonés en japonés; el bilingüe añade una traducción. A partir del nivel intermedio, el monolingüe debería ser tu diccionario principal.
- **Diccionario kokugo**: un diccionario de japonés hecho para hablantes de japonés (Meikyō, Daijisen, Shinmeikai y similares).
- **Rōmaji**: el japonés escrito con letras latinas, `Sousou no Frieren`. [Úsalo al buscar lanzamientos](/faq/search-tips.es).
- **Raw / subbed**: el original sin subtítulos traducidos / una versión con ellos; para japonés quieres raws. [Más términos de nombres de lanzamientos](/faq/release-names.es).

## Búsquedas y diccionarios

- **Ventana de búsqueda (popup)**: la ventana de diccionario que se abre al tocar una palabra: definiciones, acento tonal, frecuencia, audio y el botón de más están todos ahí.
- **Yomitan**: la extensión de búsqueda para el navegador (antes Yomichan); su formato de diccionario se convirtió en el estándar de facto y Fushi lo lee directamente. [Qué es la búsqueda con Shift](/faq/browser-lookup.es).
- **Diccionarios Yomitan / MDX / DSL / StarDict**: los formatos de diccionario que acepta Fushi, [cómo importarlos](/faq/dictionaries.es).
- **Paquete recomendado**: la descarga de 9,5 GB con un solo toque en la configuración inicial: diccionarios, acento tonal, frecuencia, biblioteca de pronunciación. [Puedo omitirlo](/faq/pack.es).
- **Biblioteca de pronunciación / fuentes de audio**: de dónde viene el audio de las palabras tras el botón del altavoz; se pueden configurar tanto bibliotecas locales como fuentes en línea.
- **Búsqueda global**: seleccionar texto en otra aplicación y llamar a la búsqueda de Fushi con un atajo (Windows / macOS / Linux) o con el menú de texto del sistema / la bola flotante (Android). [Cómo usarla](/faq/global-lookup.es).
- **Desflexión**: convertir 食べなかった de nuevo en 食べる antes de buscar. Los diccionarios listan formas base; por eso cualquier forma flexionada encuentra la entrada.

## Subtítulos y vídeo

- **Externos / incrustados / quemados**: un archivo de subtítulos junto al vídeo / una pista empaquetada dentro del mkv / texto pintado en la imagen. [Cuáles se pueden consultar](/faq/subtitle-types.es).
- **SRT / ASS / VTT**: tres formatos de subtítulos de texto. [Las diferencias](/faq/subtitle-formats.es).
- **Subtítulo principal / secundario**: las dos pistas de subtítulos que Fushi muestra a la vez: la principal para las búsquedas, la secundaria como referencia de traducción. [Usar un subtítulo secundario para hacer la transición](/faq/secondary-subtitle.es).
- **Sincronización / desfase**: adelantar o retrasar todo el subtítulo para que coincida con el sonido. [Cuando no coincide](/faq/subtitle-sync.es).
- **Jimaku**: un sitio de subtítulos japoneses mantenido por la comunidad; las descargas de anime de Fushi pueden buscar coincidencias allí automáticamente.
- **mkv / mp4, H.264 / HEVC, 1080p, tasa de bits**: contenedor, códec, resolución, nitidez. [Los términos de vídeo](/faq/video-basics.es).
- **BDRip / WEB-DL / TVRip, grupo de lanzamiento, batch**: de dónde procede un lanzamiento y cómo se publicó. [Leer los nombres de lanzamientos](/faq/release-names.es).
- **Scraping**: reconocer una serie por el nombre de archivo y obtener de la web el póster, la sinopsis y la lista de episodios. [Qué es y cómo usarlo](/faq/scraping.es).
- **Metadatos**: los datos que trae el scraping. **NFO**: el formato de archivo que los guarda junto al vídeo; Jellyfin / Kodi también lo leen.
- **Jellyfin / Emby / Plex**: servidores multimedia que viven en un NAS y transmiten vídeo a tus dispositivos; Fushi se conecta directamente a los tres. [Qué son](/faq/media-servers.es), [cómo conectarse](/faq/jellyfin-setup.es).
- **Streaming / transcodificación**: reproducir mientras se transfiere / el servidor convierte el vídeo en tiempo real a algo que el cliente pueda reproducir.

## Manga y libros

- **OCR**: reconocer texto en imágenes. El manga necesita pasar por OCR antes de poder tocar palabras; el modelo integrado de Fushi se ejecuta en el dispositivo. [Leer manga en línea](/faq/manga-online.es).
- **mokuro / .mokuro**: un formato de manga que incluye los resultados del OCR (posición y contenido de cada línea de cada página) en el que se apoya el toque sobre palabras del manga de Fushi; el catálogo Mokuro integrado incluye títulos que ya lo tienen hecho.
- **EPUB / TXT**: los formatos de libro electrónico que lee Fushi; convierte los demás (mobi, azw3) con Calibre.
- **Audiolibro / archivo de alineación**: el audio de la narración más un subtítulo que alinea el audio con el texto. [Cómo encajan los tres](/faq/audiobook.es).
- **Transcripción (ASR)**: hacer que una máquina escuche audio y escriba el texto. Fushi la usa para generar archivos de alineación de audiolibros sin subtítulos, íntegramente en el dispositivo.
- **Tasa de coincidencia**: la proporción de las señales (cues) de un audiolibro que encontraron su lugar en el texto; si es baja, ajusta la ventana de búsqueda.

## Fuentes en línea y descargas

- **Extensión / fuente / repositorio**: una extensión es un APK que contiene una o más fuentes en línea (adaptadores para un sitio web); un repositorio es la dirección que lista las extensiones instalables. Fushi es compatible con las extensiones de **Mihon** (manga) y **Aniyomi** (vídeo), y usa complementos de **LNReader** para novelas. [Instalarlas](/faq/mihon.es).
- **Stream (hoster)**: los distintos orígenes de reproducción del mismo episodio en una fuente de vídeo, que varían en calidad y disponibilidad.
- **BT / torrent / enlace magnet / seeding / tracker / DHT**: todo explicado en [el artículo sobre BT](/faq/bittorrent.es).
- **Sitio BT**: un sitio web índice que lista torrents. Fushi no incluye sitios BT; añades los tuyos en Configuración → Servicios en línea → Indexadores de recursos. **Torznab**: una API unificada de sitios índice que ofrecen Jackett / Prowlarr, que se añade en el mismo sitio.
- **Explorar**: un módulo de la barra inferior que contiene Descubrir, fuentes en línea, extensiones y tareas de descarga (no existe en iOS).
- **Descarga con IA**: le dices a una IA el título y ella encuentra la obra, elige un lanzamiento y lo descarga o te suscribe, usando un proveedor de IA que tú configuras. [Cómo funciona](/faq/ai-download.es).
- **qBittorrent**: un cliente BT común que Fushi puede controlar externamente.
- **Suscripción**: hacer que Fushi compruebe periódicamente si hay episodios nuevos y los descargue automáticamente.
- **AniList / MAL / AniDB / VNDB / Bangumi**: bases de datos de obras que Fushi usa para identificar series, obtener detalles y registrar el progreso.

## Galgames

- **Galgame / novela visual (VN)**: juegos que avanzan con texto, ilustraciones de personajes y voces; el material de inmersión más rico que existe. [Conectar uno a Fushi con hook](/faq/galgame.es).
- **Hook / texthooker**: extraer del proceso del juego el diálogo que se muestra en ese momento. **Código especial (H-code)**: una regla de captura escrita a mano para un juego concreto, que se usa cuando no se reconoce el motor.
- **Hilo de texto**: los varios flujos de texto que captura un hook; eliges el del diálogo limpio.
- **Cambio de configuración regional / Locale Emulator**: iniciar juegos antiguos con la configuración regional japonesa sin cambiar el idioma del sistema, para evitar texto ilegible.
- **Escalado / Magpie**: una herramienta que amplía a pantalla completa una ventana de juego de baja resolución.

## Lo propio de Fushi

- **Interconexión**: conexión directa entre dispositivos Fushi, uno como **anfitrión** que comparte su biblioteca y los demás como **clientes**; por LAN en casa y, desde fuera, elige automáticamente una ruta que funcione o pasa por un túnel P2P. [Configurarla](/faq/interconnect.es).
- **fushi_server / servidor Fushi**: un anfitrión Fushi sin interfaz gráfica, que se ejecuta en un NAS o servidor y descarga, transcribe, hace OCR y ejecuta el repaso de Fushi para tus dispositivos. [Desplegarlo](/faq/server.es).
- **Estable / depuración**: los dos canales de descarga; depuración recibe primero las funciones nuevas. [La diferencia](/faq/channels.es).
- **Configuración inicial (onboarding)**: el asistente de configuración del primer arranque; vuelve a ejecutarlo desde Configuración → General → Guía de primeros pasos. [Los pasos](/faq/onboarding.es).
- **Manga con voz**: convertir un tomo de manga en una versión de audio con varias voces que puedes escuchar mientras lees. [Cómo crear uno](/faq/voiced-manga.es).
- **Seguimiento de medios**: un módulo opcional que sincroniza lo que ves y lees en Fushi con AniList, MangaBaka y Bangumi. [Activarlo](/faq/media-tracking.es).
- **Extensión del navegador**: la extensión propia de Fushi para buscar palabras en cualquier página web. [Búsqueda con Shift](/faq/browser-lookup.es).
- **Copia de seguridad en la nube / Sincronización y copia de seguridad**: copiar los datos a Google Drive / WebDAV o a un archivo local, [dónde viven tus datos](/faq/data.es).
