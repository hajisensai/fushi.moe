---
title: "¿Qué es BitTorrent y cómo lo usa Fushi para descargar anime? ¿Necesito un cliente aparte?"
description: "BT es descargar sin un servidor central: todos los que bajan un archivo lo comparten con todos los demás; el torrent / enlace magnet es el documento de identidad del archivo, y cuantos más seeders haya, más rápida es la descarga. Fushi lleva un motor libtorrent integrado en Windows, macOS, Linux y Android, así que no hace falta un cliente aparte, y también puede controlar un qBittorrent externo; las búsquedas pasan por los sitios BT e indexadores Torznab que añades tú (Fushi no incluye sitios BT), y las descargas terminadas reciben subtítulos, scraping y estantería automáticamente."
category: "Descargas"
order: 95
date: 2026-11-30
lang: es
---

## Qué es BT

Una descarga normal es «un servidor envía, tú recibes». **BT** (BitTorrent) le da la vuelta: **no hay servidor: todos los que están descargando el archivo en ese momento se lo envían a todos los demás.** Cada pieza que recibes puedes pasarla enseguida; tomas un poquito de decenas de personas y montas el archivo entero.

Algunos términos:

- **Torrent (.torrent) / enlace magnet (magnet:)**: no es el archivo en sí, sino su «documento de identidad»: nombre, tamaño y una suma de comprobación de cada pieza. Con él puedes encontrar a quienes tienen el archivo. Un enlace magnet condensa esa información en una sola línea de texto, más fácil de compartir que un archivo .torrent.
- **Seeding (sembrar)**: seguir conectado tras terminar y seguir enviando. Más **seeders** = más rápido; una versión antigua con 0 seeders no se mueve.
- **Leeching / ratio de compartición**: descargar sin subir es leeching; ratio = subido ÷ descargado. BT solo vive de la subida mutua.
- **Tracker**: el servidor «guía telefónica» que te ayuda a encontrar pares; **DHT** es la forma sin tracker en la que los pares se preguntan entre sí; con ambos activados encuentras a más gente.
- **Sitio de índice / sitio BT**: una web que lista qué torrents existen sin almacenar los archivos. **Torznab** es una API de índice unificada a la que herramientas como Jackett / Prowlarr traducen cientos de sitios de índice.
- **Mapeo de puertos (UPnP / NAT-PMP)**: permite que el router reenvíe las conexiones entrantes hacia ti para que otros se conecten directamente; descargar funciona sin él, solo que más lento.
- **IPv6**: el sistema de direccionamiento más nuevo. En IPv4 la mayoría está detrás de un router y no puede conectarse entre sí sin mapeo de puertos; en IPv6 cada dispositivo tiene una dirección pública y los seeders se conectan directamente: activar IPv6 suele descubrir toda una multitud extra de seeders.

BT es solo un protocolo de transporte; lo que se transporta es otro asunto: da igual si descargas una imagen de Linux o un episodio de anime.

## Qué integra Fushi

No necesitas un cliente de descargas aparte; toda la cadena está en la app:

| Eslabón | En Fushi |
|---|---|
| Motor de descarga | **libtorrent integrado** (Windows / macOS / Linux / Android) o un **qBittorrent externo** (mediante su WebUI) |
| Fuentes de búsqueda | Los **sitios BT** e **indexadores Torznab** (Jackett / Prowlarr) que añades tú; Fushi no incluye sitios BT |
| Identificación de la serie | AniList para encontrar la serie, AniDB para confirmar su identidad; los términos de búsqueda se rellenan con títulos originales / alias |
| Subtítulos | Elige «Incluir subtítulos» para buscar subtítulos japoneses en **Jimaku**; OpenSubtitles y SubDL también están integrados |
| Estantería | Descarga terminada → organizar y renombrar → subtítulos → [scraping](/faq/scraping.es) → biblioteca de vídeo, todo automático |
| Episodios nuevos | **Suscripciones**: se comprueban cada 15 minutos y los episodios nuevos se descargan solos |
| Audiolibros | Las descargas del catálogo de audiolibros usan el mismo motor y después se emparejan con archivos de alineación de la biblioteca de materiales |
| Interconexión | Las suscripciones y descargas pueden «ejecutarse en el host», es decir, delegarse al PC o NAS que ejecuta fushi_server |

## Cómo usarlo

### Motor integrado: añade una fuente y listo

El motor en sí no necesita configuración; solo tienes que añadir antes una fuente de búsqueda, como se describe en «Indexadores Torznab y sitios BT». Después, en la barra inferior **Explorar → Descubrir**, busca la obra, pulsa **Buscar recursos** en su página y descarga una versión: pasa a la cola (el progreso está en **Explorar → Descargas**). La primera vez se te pregunta si quieres **activar subida / seeding**: viene desactivado por defecto; activado, usa tu ancho de banda de subida pero es más amable con el enjambre.

- **Reproducir mientras se descarga**: en cuanto una tarea empieza, se puede poner en la estantería y abrir desde la biblioteca de vídeo.
- ¿Tienes un enlace magnet o un archivo .torrent? **Añadir tarea** arriba a la derecha en **Explorar → Descargas**: pega el enlace magnet o «Elegir archivo torrent»; en escritorio también puedes arrastrar un `.torrent` a la ventana.
- Los detalles de la tarea muestran pares, estado del tracker y tiempo de seeding.

Detalles de uso (filtro sin procesar, Solo de confianza, lotes, suscripciones): [¿Ver anime en streaming o descargarlo?](/faq/anime-download.es)

### qBittorrent externo

Si ya tienes una máquina siempre encendida con qBittorrent (típico en un NAS) y quieres que sea ella quien descargue:

En **Configuración → Descargas → Motor y distribución**, establece el motor de descarga en **qBittorrent externo**, introduce la **URL de WebUI de qBittorrent** (p. ej. `http://192.168.1.10:8080`), usuario y contraseña, y opcionalmente una **categoría de qBittorrent** (las tareas de Fushi se etiquetan con ella para distinguirlas en qB).

Cuando qBittorrent se ejecuta en otra máquina, las rutas que ve difieren de las de este dispositivo, así que configura los **mapeos de rutas de qBittorrent**: asigna la raíz de descargas de qB (por ejemplo `/downloads`) a una ubicación accesible desde este dispositivo (`\\nas\downloads` o una unidad montada) para que Fushi encuentre los archivos y los coloque en la estantería al terminar.

Los resultados de búsqueda también ofrecen **Enviar descarga** para pasar una tarea directamente a qB; el resto del flujo es idéntico.

### Ajustes de motor y seeding

Todo en **Configuración → Descargas → Motor y distribución**:

- **Subida / seeding**: interruptor, límite de subida, límite de ratio, límite de tiempo de seeding: actívalo para devolver algo; se detiene solo al llegar al límite.
- **Límites de velocidad**: descarga / subida en KB/s; por defecto **no se aplican en la LAN** (los pares de la interconexión van a toda velocidad).
- **Puerto de escucha** (6881 por defecto), mapeo de puertos **UPnP / NAT-PMP**, **DHT**, **Descubrimiento local de pares (LSD)**: los valores por defecto son razonables; si ves pocas conexiones, comprueba si el router bloquea el puerto.
- **Anti-leech**: bloquea a los clientes que solo descargan o falsean su progreso.
- **Suscripción de trackers**: indica la URL de una lista de trackers y las tareas nuevas reciben esos trackers; ayuda con versiones antiguas con pocos seeders.
- **Límite de memoria**, **máx. de descargas / seeds activos**: redúcelos en el móvil.

### Indexadores Torznab y sitios BT

Fushi no incluye sitios BT; añades cada fuente de búsqueda tú mismo en **Configuración → Servicios en línea → Indexadores de recursos**:

- **Sitios BT**: pulsa «Añadir sitio BT» e introduce la dirección del sitio; Fushi averigua cómo buscar en él al añadirlo. En «Usar para», marca lo que cubre el sitio (anime, películas, series, manga, novelas, audiolibros, juegos) y prueba «Probar búsqueda». Los sitios que exigen inicio de sesión admiten una cookie de sesión; para sitios que Fushi no reconoce, pega una «Regla de análisis» («Cómo escribir una regla» incluye una plantilla).
- **Indexadores Torznab**: «Añadir indexador», luego introduce el endpoint y la clave de API de Jackett / Prowlarr, y opcionalmente ID de categoría y una prioridad. Las claves nunca se exportan con las copias de seguridad y se sincronizan con los dispositivos emparejados mediante la interconexión (se puede desactivar).

Si actualizaste desde una versión anterior, las antiguas fuentes integradas se convirtieron una sola vez en tus propios sitios BT (conservando su estado de activación) y las suscripciones continúan. Sin ninguna fuente, la página de una obra dice «Aún no hay fuentes BT para este título. Añade una fuente BT para buscar recursos.»

## Situaciones habituales

- **No descarga / velocidad 0**: mira primero los seeders: si hay 0, busca otra versión; luego si el router bloquea el puerto de escucha y si UPnP está activado; prueba a activar una suscripción de trackers. Algo fácil de pasar por alto: **IPv6 está desactivado**. Hoy muchos seeders solo son accesibles por IPv6; cuando IPv6 está activado en el router y en el sistema (la mayoría de los operadores lo ofrecen), el número de seeders a los que puedes conectarte suele multiplicarse, y los pares IPv6 pueden llegar a ti sin ningún mapeo de puertos.
- **No se encuentra nada**: comprueba primero que has añadido un sitio BT / indexador Torznab y que «Usar para» del sitio incluye la categoría correcta (un sitio marcado solo para anime no participa en búsquedas de películas); para saber cómo formular la búsqueda, consulta [¿No encuentras un anime?](/faq/search-tips.es).
- **Falló el envío a qBittorrent**: dirección de WebUI, credenciales y si qB tiene activada la «Interfaz de usuario web»; sin mapeos de rutas entre máquinas no se pueden encontrar los archivos terminados.
- **Dejó de sembrar tras renombrar**: renombrar / mover dentro de Fushi pasa por el motor y mantiene el seeding; renombrar en un administrador de archivos lo rompe.
- **iOS**: sin búsqueda ni descarga según las normas de la App Store (falta todo el módulo Explorar).
- **«Esta instalación no incluye el runtime del motor integrado»**: paquete incompleto; reinstala con el instalador completo o cambia a un qB externo.
