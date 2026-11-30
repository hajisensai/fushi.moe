---
title: "¿Cómo conecto el móvil y el PC con Fushi Interconnect y uso la biblioteca del PC en el móvil?"
description: "Activa el «Servicio anfitrión» en el PC, toca el PC detectado en «Emparejamiento y dispositivos» en el móvil (o escanea el código QR de emparejamiento del PC) y pulsa Permitir en el PC: emparejado, y sigue funcionando cuando estás fuera de casa. Entonces el móvil puede reproducir en streaming el anime, los libros y el manga del PC, buscar palabras con los diccionarios y la biblioteca de pronunciación del PC, enviar tarjetas al repaso de Fushi del PC (o a Anki), y el progreso se sincroniza en ambos sentidos."
category: "Instalación y configuración"
order: 55
date: 2026-11-30
lang: es
---

Fushi Interconnect es **una conexión directa entre tus propios dispositivos** (por la red local en casa, y puede alcanzarlos cuando estás fuera): un dispositivo actúa como **anfitrión** (comparte su biblioteca) y los demás se conectan a él como **clientes**. La configuración más habitual es el PC como anfitrión —el anime, los libros, el manga, el paquete de diccionarios de 9,5 GB y la biblioteca de repaso viven allí— y el móvil como cliente: ver vídeo en la cama, buscar palabras sobre la marcha, las tarjetas van al repaso de Fushi del PC (o al Anki del PC si usas Anki), y el progreso y las estadísticas se mueven juntos.

Un dispositivo puede ser anfitrión o cliente en un momento dado, no ambos. Interconnect y la copia de seguridad en la nube (Google Drive / WebDAV…) son canales independientes y pueden funcionar a la vez.

## Antes de empezar

- Para el primer emparejamiento, lo ideal es que móvil y PC estén en la **misma red Wi-Fi / local** (también se puede emparejar entre redes distintas; consulta «No estás en la misma red local» más abajo).
- Ambos deben ejecutar Fushi con la misma versión mayor; una versión antigua recibe «El otro dispositivo es demasiado antiguo».
- El anfitrión suele ser un ordenador que se queda encendido (Windows / macOS / Linux) o un [servidor de Fushi](/faq/server.es); los móviles y tabletas (Android / iOS) se conectan como clientes.

## Paso 1: activa el servicio anfitrión en el PC

En el PC: **Ajustes → Fushi Interconnect**

1. Activa **Activar Interconnect**.
2. Abre **Servicio anfitrión** y activa **Activar servidor de sincronización**. El puerto predeterminado es **38765**, y un dispositivo que actúa como anfitrión por primera vez activa por defecto **Cifrado de Interconnect (HTTPS/TLS)**; déjalo activado, porque funciones como «enviar tarjetas al anfitrión» y «sincronizar la configuración del servicio anfitrión» lo necesitan.
3. Cuando el estado diga «En ejecución · puerto 38765», has terminado. Windows muestra un aviso del firewall la primera vez: permítelo en redes privadas.

El anfitrión es la parte pasiva: nunca tiene que pulsar «sincronizar»; los clientes lo dirigen todo.

## Paso 2: empareja el móvil

En el móvil: **Ajustes → Fushi Interconnect → Activar Interconnect → Emparejamiento y dispositivos**

- La lista **Dispositivos en la red local**, abajo, detecta los PC de la misma red que están actuando como anfitrión: **tócalo**;
- en el PC aparece una «Solicitud de emparejamiento»: pulsa **Permitir**;
- el móvil muestra «Emparejado, token rellenado automáticamente». Listo.

Ahora el PC aparece en «Pares añadidos» en el móvil, y el móvil en «Dispositivos emparejados» en el PC. El emparejamiento se hace una sola vez; a partir de entonces se conectan automáticamente.

**Emparejamiento por código QR / enlace / NFC**: en el servicio anfitrión del PC pulsa **Mostrar código QR de emparejamiento** y luego **Escanear código QR** en el móvil: emparejado, sin pulsar Permitir en el PC y sin escribir ninguna dirección (el código es válido 5 minutos y empareja un dispositivo). Los dispositivos que no pueden escanear usan «Copiar enlace de emparejamiento» + «Pegar enlace de emparejamiento». Un móvil Android ya emparejado también puede **Escribir etiqueta NFC**; otros móviles tocan la etiqueta para iniciar el emparejamiento (el anfitrión sigue teniendo que confirmar).

**¿El PC no aparece en la lista?** Normalmente el router tiene activado el aislamiento de AP, o el firewall del PC bloquea mDNS. Añade en su lugar la dirección del par manualmente: consulta la IP local del PC (Windows: `ipconfig`; macOS: Ajustes del Sistema → Wi-Fi → Detalles) e introduce en el móvil

```
https://192.168.1.23:38765
```

Usa `https://` si el anfitrión tiene TLS activado y `http://` si no (una simple `IP:puerto` se trata como http); si te equivocas, Fushi te dice cuál usar.

### No estás en la misma red local (fuera de casa, Tailscale, redes públicas…)

Una vez emparejado, el móvil aprende automáticamente todas las direcciones del PC (red local, IPv6, adaptadores virtuales como Tailscale y cualquier dirección pública que introduzcas), las prueba todas a la vez en cada conexión y usa la que funcione, sin cambiar nada a mano:

- si el PC tiene una dirección pública o un dominio de proxy inverso, introdúcelo en **Direcciones públicas / de proxy inverso** del servicio anfitrión y los dispositivos emparejados lo recogerán;
- si ninguno de los dos tiene IP pública, activa **Permitir conexiones remotas mediante un túnel P2P**: cuando no hay ruta directa, el tráfico pasa por un túnel P2P (usando los servidores de relé y descubrimiento de iroh; el vídeo puede ir más lento a través de un relé; también puedes introducir relés propios).

Para un primer emparejamiento entre redes lo más fácil es el código QR de emparejamiento; también puedes introducir una dirección que el móvil pueda alcanzar (por ejemplo, si ambos usan [Tailscale](https://tailscale.com/)), lo que añade un paso: un **PIN**. Después de que el PC pulse «Permitir», un PIN de 6 dígitos queda en su pantalla; escríbelo en el móvil. El PIN nunca viaja por la red; existe para evitar que alguien suplante tu dispositivo.

En la primera conexión el móvil recuerda la huella del certificado del PC; si el certificado cambia más tarde (reinstalaste Fushi en el PC), aparece «Certificado cambiado»: si fue una reinstalación tuya, elige «Borrar la huella guardada y volver a confiar» y vuelve a emparejar.

## Paso 3: qué puede hacer ahora el móvil

No hay nada más que configurar en el móvil; las cosas simplemente aparecen en los lugares adecuados:

**Usar lo que hay en el PC**

- Vídeo, libros y manga ganan cada uno una fuente **Fushi Interconnect** en sus listas de fuentes: es la biblioteca del PC. Los vídeos se reproducen en streaming, los libros se abren y el manga (incluido el mokuro que el PC ya procesó con OCR) se lee.
- ¿Lo quieres sin conexión? **Descargar en este dispositivo**.
- Con una conexión débil, activa **Transcodificar vídeo para los pares** en los ajustes de interconexión del PC: el PC recodifica a una tasa de bits menor en tiempo real mientras el móvil reproduce sus vídeos (necesita ffmpeg y usa la CPU del PC).
- **Mostrar entradas remotas** en los ajustes de Sincronización (activado por defecto) muestra los libros y vídeos que tiene el PC y el móvil no como tarjetas de marcador con una insignia de nube, directamente en la estantería: toca para reproducir en streaming o descargar.

**Usar los diccionarios y el audio del PC**

- **Búsqueda → Servidores de diccionario**: elige el PC emparejado y las palabras que el móvil no encuentre localmente se buscan en el PC. Sin el paquete de 9,5 GB en el móvil, pero con todos los diccionarios instalados en el PC disponibles.
- **Gestionar fuentes de audio → Fushi Interconnect**: las pronunciaciones de las palabras salen de la biblioteca de pronunciación local del PC.

**Las tarjetas van al PC**

- Activa **Enviar al dispositivo emparejado** en el móvil, en **Fushi Interconnect → Delegar al dispositivo emparejado** (el mismo interruptor está también en los ajustes de creación de tarjetas), y configura «Guardar en» con el [repaso de Fushi](/faq/srs.es) del PC (o el Anki del PC si usas Anki): las tarjetas que creas en el móvil pasan por el PC y usan los ajustes de mazo y campos del PC. No hace falta AnkiDroid / AnkiMobile en el móvil; si el PC está sin conexión, las tarjetas quedan en cola en el móvil.
- El motor de OCR de manga también puede delegarse en el **host emparejado**, de modo que el móvil no descarga ningún modelo.

**Que el PC haga el trabajo**

- Apunta «Descargar en» / «Descargar en el dispositivo» de una descarga al PC y el anime, los libros, etc. se descargan allí; la [descarga con IA](/faq/ai-download.es) también puede delegarse en el PC.
- Los galgames del PC pueden [transmitirse a un móvil Android](/faq/galgame.es) para jugar y buscar palabras.

**El progreso y las estadísticas se sincronizan automáticamente**

- La posición de lectura / visionado, el tiempo de lectura y visionado, los recuentos de búsquedas y de tarjetas creadas, y las palabras y frases favoritas se **fusionan en ambos sentidos** («Sincronización automática» en la página de Fushi Interconnect hace la fusión; «Compartir estadísticas» y «Compartir favoritos» en «Compartir con dispositivos emparejados» están activados por defecto).
- Desde la 3.4.0, el manga dividido en capítulos (el que se descarga de fuentes en línea) sincroniza el progreso por capítulo, y los libros PDF se sincronizan junto con su progreso de lectura; los elementos de fuentes en línea y los libros en streaming también se sincronizan entre dispositivos.
- Si usas el repaso de Fushi, la pantalla de inicio del repaso muestra los árboles de mazos de tus dispositivos emparejados; la biblioteca de repaso viaja con la sincronización, y tras la actualización al protocolo 4 todos los dispositivos y el servidor deben estar en la 3.4 para seguir sincronizando; consulta [¿Puedo repasar sin Anki?](/faq/srs.es).
- Tu **biblioteca de música** también puede compartirse con tus otros dispositivos mediante interconexión, de modo que otro dispositivo pueda reproducir las canciones del anfitrión.

**Del móvil al PC**

- **Subir al par de Interconnect** tiene cuatro interruptores (subir archivos de libros / manga / audiolibros / vídeo), **todos desactivados por defecto**: marca los que quieras enviar del móvil al PC; las filas de diccionarios, bases de datos de audio locales y fuentes del mismo grupo se suben o descargan a mano.
- **Usar Interconnect como backend de copia de seguridad**: dirige el canal de copia de seguridad al PC en lugar de a una unidad en la nube.

## El PC también puede ser cliente

Los roles no son fijos: el sobremesa como anfitrión, el portátil como cliente, y el portátil reproduce en streaming el anime del sobremesa y usa sus diccionarios igual. La única regla es que un dispositivo no puede ser anfitrión y conectarse a otro anfitrión a la vez: desactiva el servicio anfitrión antes de cambiar de rol.

## ¿No tienes un PC siempre encendido? Usa el servidor sin interfaz

En un NAS / servidor doméstico / VPS puedes ejecutar [fushi_server](/faq/server.es): un anfitrión de Fushi sin interfaz gráfica, con WebUI; los móviles y PC se conectan a él como clientes. El emparejamiento es igual (Ajustes → Fushi Interconnect → Emparejamiento y dispositivos → añade `<anfitrión>:38765` manualmente; el PIN aparece en su terminal y en la página «Emparejamiento» de la WebUI), y puede encargarse del OCR de manga por tomos completos, la transcripción de subtítulos, las descargas y suscripciones de anime, las descargas de novelas / manga / audiolibros y la descarga con IA, además de alojar una biblioteca de audiolibros.

## Situaciones habituales

- **«Dispositivos en la red local» dice siempre «No se encontraron dispositivos»**: confirma que es la misma Wi-Fi y que el servicio anfitrión del PC dice realmente «En ejecución»; el aislamiento de AP y las redes de invitados bloquean la detección: introduce la dirección manualmente.
- **La dirección manual no conecta**: ¿el firewall del PC bloquea el puerto 38765? ¿`https://` / `http://` coinciden con el interruptor de TLS del anfitrión?
- **Cambiaste el interruptor de TLS del anfitrión**: los dispositivos emparejados tienen que volver a emparejarse (la página del anfitrión lo indica).
- **El vídeo remoto no carga**: ¿el par está en línea? Un PC suspendido significa un anfitrión detenido. ¿No conecta cuando estás fuera? Comprueba que el anfitrión tenga introducida una dirección pública o el túnel P2P activado.
- **Quitar un dispositivo**: en el anfitrión, **Servicio anfitrión → Dispositivos emparejados → Quitar**; en el cliente, elimínalo en «Pares añadidos».
- **«Volver a emparejar»**: todos los dispositivos de la lista de pares tienen este botón; si el token llega a estropearse, un toque vuelve a ejecutar el emparejamiento.
