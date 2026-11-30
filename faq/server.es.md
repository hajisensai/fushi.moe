---
title: "¿Qué es el servidor de Fushi (fushi_server) y cómo lo despliego en un NAS o en un servidor Linux?"
description: "fushi_server es un host de Fushi sin interfaz gráfica y con una interfaz web de administración (WebUI), pensado para un NAS, un servidor doméstico o un VPS. Cuando tu móvil y tu ordenador se emparejan con él mediante Fushi Interconnect, pueden reproducir en streaming su anime, libros y manga, buscar palabras en sus diccionarios y encargarle el OCR de manga, el reconocimiento de subtítulos (ASR), las descargas de anime y el repaso de Fushi. Hay una imagen oficial de Docker; se incluyen los pasos para Linux y systemd."
category: "Instalación y configuración"
order: 56
date: 2026-11-30
lang: es
---

La forma habitual de usar [Fushi Interconnect](/faq/interconnect.es) es «el ordenador como host y el móvil como cliente». El inconveniente es que el ordenador tiene que estar siempre encendido: estás fuera, quieres ver el anime de tu ordenador de casa y se ha puesto en suspensión. **fushi_server** está pensado justo para eso: un proceso host de Fushi sin interfaz gráfica que se ejecuta en un NAS, un servidor doméstico o un VPS y permanece en línea las 24 horas.

Ejecuta el **mismo** código de host de interconexión que usa Fushi de escritorio cuando actúa como host, así que Fushi en tu móvil o en tu ordenador no necesita ninguna configuración adicional: lo emparejas una vez y en tus listas de fuentes aparece igual que un ordenador con el servicio de host activado.

## Qué puede hacer

| Función | Descripción |
|---|---|
| **Host de biblioteca multimedia** | Analiza las carpetas de vídeo, libros, manga y audiolibros del servidor; los clientes exploran, reproducen en streaming y sincronizan el progreso. También puede guardar paquetes de diccionarios |
| **OCR de volúmenes de manga completos** | Un cliente le entrega un volumen de manga; el servidor ejecuta la detección y el reconocimiento y devuelve resultados en formato mokuro, de modo que el móvil nunca descarga un modelo |
| **Reconocimiento de subtítulos (ASR)** | Transcribe una pista de audio, o un vídeo del servidor, a subtítulos SRT (con tiempos por palabra); consulta [de voz a subtítulos](/faq/asr-subtitles.es) |
| **Descargas en el servidor** | Motor BitTorrent integrado (o un qBittorrent externo); el anime, las novelas, el manga y los audiolibros se guardan en el servidor y se añaden a la biblioteca automáticamente |
| **Suscripciones de contenido** | Las suscripciones a series en emisión viven en el servidor y este las comprueba (contra los sitios BT / Torznab que añadas tú; Fushi no incluye sitios BT), de modo que los episodios nuevos siguen llegando con el móvil apagado |
| **OCR de pantalla** | Un cliente le envía una captura de pantalla y recibe el texto reconocido línea por línea |
| **Búsqueda remota** | Con el motor de diccionarios incluido, las palabras que un cliente no encuentra en local se pueden buscar en el servidor |
| **Repaso de Fushi** | Guarda la colección de repaso de Fushi de tus dispositivos emparejados: los móviles pueden usar el «repaso remoto», y los mazos RWKV también se programan con RWKV en el servidor. Un endpoint opcional compatible con AnkiConnect permite que Yomitan y otras herramientas añadan tarjetas a la biblioteca de repaso (desactivado por defecto). Elige qué perfiles se sirven en la página de repaso de la WebUI |
| **Entrega a Anki** | Las tarjetas creadas en un móvil sin Anki pueden ser escritas en Anki por el servidor y sincronizadas con un servidor de sincronización de Anki (requiere el componente de sincronización de Anki incluido) |
| **WebUI** | Reconstruida en M3E desde la 3.4.0. En el navegador: estado, PIN de emparejamiento, carpetas de la biblioteca, subidas, tareas y descargas, modelos, ajustes, registros |

Lo que **no** hace: no hay biblioteca de juegos ni streaming de juegos; no hay reproducción de la pronunciación de palabras (las bases de datos de audio locales solo se guardan allí para que otros dispositivos las obtengan); no hay interfaz de descubrimiento (las suscripciones se crean desde la página de descubrimiento de un cliente, o en la WebUI mediante un término de búsqueda); y todavía no hay biblioteca de música (no existe un `kind` llamado `music`).

## Descargas y requisitos

Los paquetes de cada versión están en el repositorio de GitHub independiente [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases):

- `fushi_server-<version>-<seq>-linux-x64.tar.gz`
- `fushi_server-<version>-<seq>-windows-x64.zip`

El número de versión coincide con el de la app Fushi, y los tres canales se publican automáticamente junto con la app: las versiones formales se marcan como Latest, las betas son prelanzamientos y las compilaciones de depuración son la publicación continua `debug-rolling`. **Al pasar a la 3.4, actualiza el servidor junto con la app**: la biblioteca de repaso pasó al protocolo 4 y un servidor anterior ya no puede sincronizarse con ella.

Requisitos de la máquina de destino:

- **Linux x86-64 con glibc ≥ 2.35** (Debian 12 / Ubuntu 22.04 o posterior). El motor BitTorrent integrado y onnxruntime (versión CPU) usado para OCR / ASR vienen en el paquete, así que no hay que instalar libtorrent ni libssl.
- **ffmpeg / ffprobe**: se usan para los fotogramas de portada de los vídeos, la decodificación de audio para ASR y el remuxeo tras las descargas. Si no están en el PATH, indica las rutas `ffmpeg:` / `ffprobe:` en el archivo de configuración.
- **Opcional** `avahi-utils`: con `avahi-publish` disponible, el servidor se anuncia en la red local y los móviles lo encuentran automáticamente; sin él, aún puedes emparejar escribiendo la dirección.

¿Funcionará en mi NAS? Un NAS x86-64 sirve siempre que pueda ofrecer un entorno Linux con glibc ≥ 2.35: el propio sistema, o una máquina virtual o un contenedor con Debian 12 / Ubuntu 22.04+ que prepares en el NAS y en el que descomprimas el paquete. También puedes usar la imagen oficial de Docker (consulta la sección siguiente). **Los NAS ARM y las Raspberry Pi no tienen paquete precompilado, y la imagen de Docker es solo amd64**; compílalo tú mismo con el SDK de Dart (≥ 3.8) ejecutando `dart pub get` y `dart build cli` en `packages/fushi_server` del árbol de código fuente (no `dart compile exe`, que no puede incluir sqlite3).

## Despliegue con Docker

Cada versión publica la imagen oficial `ghcr.io/hajisensai/fushi-server` (solo linux/amd64, basada en Debian, con ffmpeg / ffprobe / 7z incluidos). Las etiquetas siguen los canales: versiones formales `latest` (más `x.y.z` / `x.y` / `x`), betas `beta`, compilaciones de depuración `debug`.

`packages/fushi_server/docker/` en el árbol de código fuente contiene una configuración de Compose: copia `.env.example` a `.env`, rellena `PUID` / `PGID`, los puertos y las carpetas de configuración y de contenido multimedia, establece `FUSHI_IMAGE` en `ghcr.io/hajisensai/fushi-server:latest` y ejecuta `docker compose up -d`. Puntos clave:

- Todos los datos viven en el volumen `/config` (el archivo de configuración y `data/`), así que esa única carpeta es lo que tienes que respaldar; monta tu contenido multimedia en `/media` y añade las bibliotecas en la WebUI con sus rutas dentro del contenedor (como `/media/anime`).
- El `admin_token` del primer arranque y el PIN de emparejamiento se imprimen en `docker compose logs fushi-server`.
- El contenedor no se anuncia en la red local; empareja introduciendo `<dirección del host>:38765` en Fushi.
- Para actualizar, descarga la nueva imagen y recrea el contenedor; las actualizaciones remotas desde la app se rechazan dentro del contenedor. Una vez que una versión más reciente haya actualizado la base de datos, no se puede volver a una imagen anterior, así que haz una copia de seguridad de `/config` antes de cambiar de versión.

Para Unraid, Synology y TrueNAS SCALE, consulta `docker/README.md` en el árbol de código fuente.

## Despliegue en Linux

### 1. Descomprimir e inicializar

```bash
tar -xzf fushi_server-*-linux-x64.tar.gz -C /opt
cd /opt/fushi_server
bin/fushi_server init                # writes fushi_server.yaml (with a random admin_token)
```

### 2. Editar el archivo de configuración

Abre `fushi_server.yaml`. La parte clave es `libraries`, donde están tu anime, tus libros y tu manga:

```yaml
data_dir: "data"              # database, interconnect identity, jobs, logs, downloads
port: 38765                   # interconnect port that clients connect to
tls: true                     # self-signed certificate + fingerprint check; leave it on
device_name: "nas"
lan_requires_pin: true        # pairing PIN; leave it on
admin_port: 38780             # WebUI port; 0 = off
metadata_locale: "en"         # language for scraped metadata
libraries:
  - id: "anime"
    path: "/srv/media/anime"
    kind: "video"
    enabled: true
  - id: "manga"
    path: "/srv/media/manga"
    kind: "manga"
    enabled: true
```

`kind` es `video`, `book`, `manga` o `audiobook`. Las carpetas de manga reconocen volúmenes `.mokuro`, volúmenes de un solo archivo (cbz / zip / cbr / rar / cb7; la familia rar necesita 7-Zip) y carpetas de imágenes sueltas; el PDF todavía no es compatible. Una biblioteca de audiolibros trata cada carpeta que contiene audio como un libro, opcionalmente con un EPUB / subtítulos.

El scraping de anime (portadas, sinopsis, información de episodios) usa las mismas fuentes de metadatos que la app (AniDB como fuente principal por defecto, TMDB como complemento), pero el servidor **no tiene la clave de TMDB integrada de la app**: para usar TMDB, pon tu propia `tmdb_api_key` en la configuración. Para saber qué es el scraping, consulta [scraping de anime](/faq/scraping.es).

### 3. Iniciarlo y hacer el primer análisis

```bash
bin/fushi_server serve --scan
```

El terminal muestra el puerto de interconexión, la huella TLS y la dirección de la WebUI. Abre `https://<dirección del servidor>:38780/` en un navegador (el certificado es autofirmado, así que el navegador avisa una vez) e inicia sesión en la WebUI con el `admin_token` del archivo de configuración. ¿Olvidaste el token? Ejecuta `fushi_server admin reset-token`.

### 4. Iniciar con el sistema (systemd)

Crea `/etc/systemd/system/fushi_server.service`:

```ini
[Unit]
Description=Fushi headless server
After=network-online.target

[Service]
User=fushi
WorkingDirectory=/opt/fushi_server
ExecStart=/opt/fushi_server/bin/fushi_server serve --config /opt/fushi_server/fushi_server.yaml
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Luego ejecuta `systemctl enable --now fushi_server`.

## Conectar el móvil y el ordenador

En Fushi, en tu móvil o en tu ordenador: **Configuración → Fushi Interconnect → Activar Interconnect → Emparejamiento y dispositivos**. Si el servidor aparece en la red local, tócalo; si no, añade a mano la dirección `https://<dirección del servidor>:38765`. El servidor no tiene ninguna ventana emergente en la que pulsar «Permitir», así que el emparejamiento usa un PIN: el PIN de 6 dígitos aparece en el terminal del servidor y en la página «Emparejamiento» de la WebUI; introdúcelo en Fushi y quedan emparejados.

A partir de ahí, el cliente funciona exactamente igual que con un ordenador como host: las fuentes de vídeo / libros / manga ganan una fuente Fushi Interconnect; si en los ajustes de descarga pones «Descargar en el dispositivo» apuntando al servidor, las descargas de anime se guardan en el NAS; si eliges la opción «Servidor Interconnect» como motor de OCR de manga, el servidor emparejado hace el trabajo y no se descarga nada en el móvil.

Para acceder a tu casa cuando estás fuera: en la tarjeta «Acceso remoto» de la página de ajustes de la WebUI, introduce una dirección pública / de proxy inverso / DDNS (`public_urls`) o activa el túnel P2P (`p2p`). Los dispositivos emparejados conocen estas direcciones automáticamente; al guardar surte efecto de inmediato, sin reiniciar.

## Gestión del día a día

- **WebUI**: aquí están el estado, el emparejamiento, las raíces de la biblioteca, las subidas (por fragmentos y reanudables, con una cuota acumulada por defecto de 50 GB para que no se use como almacenamiento en la nube), las tareas, las descargas, las suscripciones, los modelos, los ajustes y los registros. Los cambios en el puerto, TLS, la dirección de enlace o los ajustes de torrent requieren reiniciar `serve`.
- **Línea de comandos**: `fushi_server status` resume bibliotecas y emparejamientos, `fushi_server pair ls` / `pair revoke <peerId>` gestionan los dispositivos emparejados y `fushi_server models pull <language|ocr>` descarga con antelación los modelos de ASR / OCR. Para operar un servidor en marcha, usa `fushi_server ctl …` (por ejemplo `ctl scan` para volver a analizar, `ctl dl` para la cola de descargas, `ctl logs -f` para seguir los registros); los comandos sin conexión que abren la base de datos directamente se rechazan mientras `serve` está en marcha, para que las escrituras simultáneas no la corrompan.
- **Copia de seguridad y restauración**: con el servicio detenido, `fushi_server backup create -o <file>` escribe un zip de copia de seguridad de todo el servidor (base de datos, biblioteca de repaso, configuración, emparejamientos e identidad TLS; por defecto también los libros y las descargas, y `--no-documents` conserva solo los ajustes y el estado); con el servicio en marcha, usa `fushi_server ctl backup create`. Para restaurar, detén el servicio y ejecuta `fushi_server backup restore <file> --yes`; los datos actuales se apartan, no se borran. La copia contiene credenciales como el `admin_token`, así que guárdala tan a salvo como una llave.
- **Aceleración por GPU**: el paquete incluye la versión CPU de onnxruntime. Con una tarjeta NVIDIA puedes cambiar a la versión GPU (≥ 1.22, con CUDA 12.x + cuDNN 9), apuntar `onnxruntime_library` hacia ella en la configuración y, tras reiniciar, `fushi_server models status` muestra `cuda`; si la detección falla, vuelve automáticamente a la CPU.

## Preguntas frecuentes

- **Mi móvil no encuentra el servidor**: normalmente no está instalado avahi, o el router tiene aislamiento de AP / una red de invitados. Introduce a mano `https://<IP>:38765`.
- **TMDB siempre aparece como no disponible**: el servidor no tiene clave integrada; pon `tmdb_api_key` en la configuración y reinicia.
- **¿Funciona en Windows?** Sí, hay un paquete `windows-x64`; pero un servidor doméstico siempre encendido suele ser Linux / un NAS, por lo que esta página usa Linux.
- **¿En qué se diferencia de Fushi de escritorio como host?** Las capacidades de host (biblioteca multimedia, interconexión, descargas) son el mismo código; el servidor añade una WebUI y una línea de comandos y está pensado para permanecer encendido, pero no tiene interfaz gráfica, biblioteca de juegos ni streaming de juegos.
- Para la lista completa de opciones de configuración y comandos, consulta el [README de fushi_server](https://github.com/hajisensai/Fushi/blob/develop/packages/fushi_server/README.md) en el árbol de código fuente. Para mover y respaldar tus datos, consulta [¿Cómo hago una copia de seguridad de mis datos y los migro?](/faq/backup.es)
