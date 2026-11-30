---
title: "¿Cómo hago una copia de seguridad de Fushi? ¿Cómo paso a un móvil o un ordenador nuevo?"
description: "Fushi guarda en tu dispositivo tus libros, diccionarios, progreso de lectura, historial de repaso y estadísticas de estudio. Hay tres formas de hacer copia de seguridad: exportar un archivo .fushi.zip, sincronizar con Google Drive / OneDrive / Dropbox / WebDAV / FTP / SFTP, o usar Fushi Interconnect para mantener los datos en tu propio ordenador o servidor. Esta página explica paso a paso cómo pasar a un dispositivo nuevo."
category: "Solución de problemas"
order: 305
date: 2026-11-30
lang: es
---

Fushi no necesita cuenta y, por defecto, todos tus datos viven en tus propios dispositivos (consulta [¿Dónde se guardan mis datos?](/faq/data.es)). Eso es bueno para la privacidad, pero también significa que, si pierdes el móvil o reinstalas el ordenador sin haber configurado nada, tu estantería, tu progreso de lectura y tus estadísticas de estudio se van con él. Dedicar cinco minutos a montar un canal de copia de seguridad vale la pena.

Todo lo relativo a las copias de seguridad está en **Ajustes → Sincronización y copia de seguridad** (subtítulo «Nube, P2P por red local y copia de seguridad local»), además de **Ajustes → Fushi Interconnect**, que va aparte. Las secciones siguientes las recorren según su finalidad.

## Tres formas de hacer copia de seguridad: cuál usar

| Método | Ideal para | Qué es |
|---|---|---|
| **Archivo de copia local** (Exportar copia de seguridad) | Mudanzas puntuales, una copia de seguridad ocasional | Empaqueta todo en un único `fushi-backup-<fecha>.fushi.zip` que guardas tú; sin red |
| **Sincronización en la nube** (elige un backend de almacenamiento en «Sincronización en la nube») | Copia automática y continua | Elige Google Drive, OneDrive, Dropbox, WebDAV, FTP o SFTP; las credenciales se quedan en el dispositivo |
| **Fushi Interconnect** | Tienes un ordenador o NAS siempre encendido en casa | Los datos van directamente a tu propio ordenador o a un [servidor de Fushi](/faq/server.es), sin pasar nunca por un disco en la nube |

No se excluyen entre sí: puedes tener la sincronización en la nube activada a diario y, aun así, exportar un archivo de copia antes de cambiar de dispositivo, por si acaso.

## Método 1: exportar / importar un archivo de copia de seguridad

### Exportar

**Ajustes → Sincronización y copia de seguridad → Copia de seguridad local → Exportar copia de seguridad**.

Primero aparece «Elige qué exportar», donde puedes marcar o desmarcar cada elemento:

- **Diccionarios** (diccionarios importados y sus archivos)
- **Libros** (EPUB y contenido extraído): con «Elegir libros» puedes empaquetar solo algunos
- **Audio de audiolibros** (audio de audiolibros y alineación)
- **Fuentes personalizadas**
- **Vídeos** (archivos de vídeo locales): igualmente con «Elegir vídeos»
- **Bases de datos de audio local** (bases de datos locales de audio de pronunciación)
- **Juegos** (biblioteca de juegos, fuentes de metadatos y portadas)
- **Música** (listas de reproducción, fuentes de letras elegidas a mano, enlaces de MV e historial de reproducción)
- **Repaso** (notas del [repaso de Fushi](/faq/srs.es), historial de repaso e imágenes y audio de las tarjetas)
- **Progreso de lectura**, **Estadísticas**, **Ajustes**, **Perfiles**

Los vídeos, los audiolibros y las bases de datos de pronunciación locales suelen ser lo que más ocupa. Si solo quieres llevarte tus registros de lectura, desmárcalos y la copia será mucho más pequeña; puedes copiar los archivos grandes tú mismo y volver a importarlos después.

Fíjate en el aviso del cuadro de diálogo: **al desmarcar Libros se eliminan esos libros por completo: su contenido y sus registros se van con ellos**. Es decir, la copia tampoco llevará el progreso de ese libro. Para conservar el progreso, empaqueta también el libro.

Cuando termina la exportación:

- **Android / iOS**: se abre la hoja de compartir del sistema; guarda el archivo en Archivos o en un disco en la nube, o envíatelo a ti mismo;
- **Windows / macOS**: se abre un cuadro para guardar; elige dónde almacenar el `.zip`.

Si ya no se encuentran en este dispositivo los archivos de origen de algunos diccionarios, verás «Exportado, pero se omitieron N diccionario(s)»; todo lo demás se exporta con normalidad.

### Importar

Instala Fushi en el dispositivo nuevo ([página de descarga](/es/download)), luego **Ajustes → Sincronización y copia de seguridad → Copia de seguridad local → Importar copia de seguridad** y elige el `.zip`. Fushi comprueba la copia y muestra una vista previa, y después pregunta:

- **Modo de importación**:
  - **Fusionar con la biblioteca actual**: úsalo cuando el dispositivo nuevo ya tenga libros; te avisa de que «La fusión añadirá N libros y actualizará N posiciones de lectura»;
  - **Sobrescribir toda la biblioteca**: sustituye todos los datos actuales por los de la copia; pensado para una instalación limpia. La biblioteca, el progreso de lectura y las estadísticas anteriores a la sobrescritura se conservan como una instantánea durante 30 días y luego se eliminan automáticamente; si sobrescribiste por error, usa «Restaurar desde la instantánea» en «Recuperar biblioteca», dentro de **Ajustes → Almacenamiento**, para recuperar los libros y el progreso que tiene la instantánea y no tiene la biblioteca actual.
- **Esta copia de seguridad contiene**: enumera cada elemento de la copia; desmarca uno para omitirlo.
- **Importar ajustes y perfiles**: activado significa restauración completa (las fuentes, la apariencia y los perfiles proceden de la copia); desactivado conserva las fuentes, la apariencia y los perfiles de este dispositivo y restaura solo los libros y los datos de lectura.

Tras confirmar, la app se reinicia sola. Los ajustes de sincronización de este dispositivo (cuenta y credenciales) se conservan: la copia no los sobrescribe.

Mensajes que puedes ver:

- **«Archivo de copia de seguridad no válido»**: archivo equivocado o descarga incompleta. Las copias antiguas `*.hibiki.zip` de la época de Hibiki se siguen importando sin problema.
- **«Esta copia de seguridad requiere una versión más reciente de la app»**: la copia la exportó una versión más nueva de Fushi. Actualiza primero Fushi en este dispositivo a la misma versión o a una posterior.
- Durante la importación, la pantalla dice «Restaurando sus datos. No cierre la aplicación.». Una copia grande puede tardar varios minutos; no salgas a mitad.

## Método 2: sincronización en la nube (copia automática)

**Ajustes → Sincronización y copia de seguridad → Sincronización en la nube**, activa «Activar sincronización en la nube» y elige uno en «Backend de almacenamiento»:

- **Google Drive / OneDrive / Dropbox**: pulsa «Iniciar sesión» y autoriza en el navegador. En el escritorio se abre tu navegador predeterminado; si no se abre, o la página muestra un error, usa «Copiar enlace de inicio de sesión» y ábrelo en otro navegador.
- **WebDAV / FTP / SFTP**: abre «Ajustes del servidor», rellena la dirección del servidor, el nombre de usuario y la contraseña (SFTP también pide una clave privada) y pulsa «Probar conexión». Sirve cualquier disco en la nube compatible con WebDAV, un NAS como Synology o tu propio servidor.

Después, mira los grupos de debajo:

**Qué sincronizar**

- **Sincronizar estadísticas**: el tiempo de estudio, el recuento de caracteres y otras estadísticas también se sincronizan.
- **Sincronizar ajustes**: las preferencias portables también se sincronizan entre dispositivos (las rutas locales, la disposición de las ventanas y similares no se tocan).
- **Subir archivos de libros**, **Subir archivos de manga**, **Subir archivos de vídeo**, **Subir archivos de audiolibros**: suben los archivos en sí. Con estas opciones desactivadas, la nube solo guarda el progreso y los registros, y vuelves a importar tú los libros en el dispositivo nuevo; actívalas para conservar también los propios libros en la nube (consume almacenamiento y ancho de banda en la nube).

**Cuándo sincronizar**

- **Sincronización automática**: cuando está activada, Fushi sube los datos automáticamente al abrir la app, al pasar a segundo plano o al cerrar un libro;
- **Sincronizar ahora**: ejecuta a mano una sincronización completa en ambos sentidos;
- **Comparar datos**: muestra «Local vs. remoto» lado a lado; para cada libro puedes usar el local, usar el remoto u omitirlo, útil cuando dos dispositivos no coinciden en el progreso.

**Transferencia de diccionarios, audio y fuentes**

Los diccionarios, las bases de datos de pronunciación locales y las fuentes son grandes, así que **no se sincronizan automáticamente**. En este grupo pulsa «Transferir» y elige «Subir» (envía lo que tiene este dispositivo y no tiene el remoto) o «Descargar» (trae lo que tiene el remoto y no tiene este dispositivo). En un dispositivo nuevo, descargar aquí tus diccionarios es lo primero que conviene hacer: es mejor que volver a descargar el paquete recomendado.

Algunas notas:

- Las credenciales de la nube viven solo en el dispositivo, y restaurar una copia nunca las sobrescribe.
- Las compilaciones que haces tú desde el código fuente pueden carecer de las credenciales de inicio de sesión de Google integradas y mostrar «Las credenciales de sincronización de Google no están configuradas en esta compilación»; usa WebDAV u otro backend.
- Si el disco en la nube está lleno verás «El almacenamiento en la nube está lleno»; desactiva la subida de archivos de manga, vídeo o audiolibros, o limpia el disco.

## Método 3: guardarlo en tu propio ordenador con Fushi Interconnect

Si ya has emparejado el móvil y el ordenador siguiendo la [guía de Interconnect](/faq/interconnect.es), puedes prescindir por completo de los discos en la nube:

- **Sincronización automática**: al abrir la app, al pasar a segundo plano y periódicamente mientras se ejecuta, el progreso de lectura / visionado, las estadísticas, los favoritos y las colecciones se fusionan en ambos sentidos; «Compartir estadísticas» y «Compartir favoritos», en «Compartir con dispositivos emparejados», vienen activados por defecto. Si un dispositivo se estropea, el otro conserva el registro completo.
- **Subir al par de Interconnect**: cuatro interruptores (subir archivos de libros / manga / audiolibros / vídeo), todos desactivados por defecto; marca los que quieras copiar del móvil al ordenador. Las filas «Diccionarios», «Bases de datos de audio local» y «Fuentes tipográficas y su configuración» del mismo grupo se transfieren a mano: abre una y sube o descarga.
- **Usar Interconnect como backend de copia**: pulsa «Establecer como backend de respaldo» en los ajustes de Interconnect y la copia y la sincronización que antes iban a un disco en la nube pasan al ordenador o servidor emparejado.
- **Archivos de configuración**: «Subir configuración al anfitrión» / «Descargar configuración del anfitrión» mueve un perfil completo (ajustes del lector, de la búsqueda y de la creación de tarjetas) a otro dispositivo, donde aparece como un perfil nuevo sin sobrescribir los existentes.

¿No tienes un ordenador siempre encendido? Ejecuta un [servidor de Fushi](/faq/server.es) en un NAS como esa «máquina de casa».

## Pasar a un móvil u ordenador nuevo: pasos recomendados

1. **En el dispositivo antiguo**: si usas la sincronización en la nube o Interconnect, ejecuta una vez «Sincronizar ahora» y luego «Exportar copia de seguridad» para guardar también un archivo.
2. **En el dispositivo nuevo**: instala Fushi. Si piensas llevarte tus diccionarios del dispositivo antiguo, espera con el [paquete recomendado](/faq/pack.es) hasta terminar la restauración y mira qué falta.
3. Restaura con el método que uses:
   - Archivo de copia: **Importar copia de seguridad → Sobrescribir toda la biblioteca** (cuando el dispositivo nuevo aún no tiene datos);
   - Sincronización en la nube: elige el mismo backend de almacenamiento, inicia sesión con la misma cuenta, pulsa «Sincronizar ahora» y después «Descargar» tus diccionarios y bases de datos de pronunciación en «Transferencia de diccionarios, audio y fuentes»;
   - Interconnect: tras emparejar, la fuente Fushi Interconnect de tu estantería / videoteca muestra lo que hay en el ordenador, y el progreso se fusiona automáticamente.
4. Comprueba el repaso y la creación de tarjetas: con el [repaso de Fushi](/faq/srs.es) integrado, la biblioteca de repaso es el elemento «Repaso» de la copia y también se sincroniza entre dispositivos mediante una ubicación de sincronización o Interconnect; si elegiste Anki, tus tarjetas están en Anki y no en la copia de Fushi: en el dispositivo nuevo vuelve a conectar Anki en **Ajustes → Creación de tarjetas** (consulta [¿Cómo conecto Anki?](/faq/anki.es)) y traslada los mazos de Anki con la sincronización propia de Anki (AnkiWeb o un servidor de sincronización autoalojado).
5. Los ajustes de los proveedores de IA son locales de cada dispositivo y no se incluyen en las copias ni en la sincronización; vuelve a introducirlos en **Ajustes → IA** en el dispositivo nuevo.

### Si vienes de otro lector

- **Hoshi Reader**: **Ajustes → Sincronización y copia de seguridad → Copia de seguridad local → Importación de terceros** y elige la copia de biblioteca `.hoshi` exportada por Hoshi Reader; se importan libros, posiciones de lectura y estadísticas, e importar dos veces la misma copia no cuenta doble.
- **La antigua app Hibiki (Android)**: en Android este grupo tiene «Importar desde Hibiki», que importa los datos exportados por la antigua app Hibiki.

## Preguntas frecuentes

- **¿Dónde se guarda el archivo de copia?** Donde lo elegiste al exportar; Fushi no conserva ninguna copia por ti. Si queda un paquete temporal de una exportación, aparece como «Archivos de copia de seguridad sobrantes» en **Ajustes → Almacenamiento**, donde puedes borrarlo.
- **¿Puede la carpeta de datos estar en otra unidad?** Sí: **Ajustes → Almacenamiento** (ubicación de los datos y uso del disco). Si la unidad que contiene la ubicación de datos deja de estar accesible temporalmente, Fushi dice «La ubicación de datos no responde»; puedes reintentar o elegir «Iniciar con ubicación predeterminada»; tus datos originales no se modifican.
- **Dos dispositivos muestran un progreso distinto**: resuélvelo con «Comparar datos» o pulsa «Sincronizar ahora» en ambos.
- **¿Funcionan las copias entre plataformas?** Sí. Una copia exportada en Android se importa en Windows / macOS / iOS, y al revés.
- **¿Sospechas de un problema en la base de datos (estadísticas ilegibles, cada vez más lento)?** **Comprobar la base de datos**, en el grupo «Mantenimiento de la base de datos» de **Ajustes → Almacenamiento**, verifica la integridad, repara los datos erróneos conocidos y compacta la base de datos; antes escribe una copia completa junto a la base de datos y deshace todo si algún paso falla. Un disco lleno ahora se notifica como falta de espacio en lugar de confundirse con una base de datos dañada.
- **Te quedas sin espacio en disco**: **Borrar todas las cachés**, en la misma página, elimina con un toque las cachés que se pueden regenerar o volver a descargar; no toca libros, diccionarios, vídeos, portadas, copias de seguridad, ajustes ni datos de aprendizaje.
- **Los libros de la biblioteca muestran «falta el archivo»**: desde la versión 3.4.2, volver a importar los archivos originales (análisis de la fuente de la biblioteca, importación manual o por lotes) los rellena en el sitio, conservando el progreso de lectura, las estadísticas y las colecciones.
