---
title: "¿Qué es la descarga con IA en Fushi? ¿Cómo hago que la IA descargue anime por mí y necesito mi propia IA?"
description: "Dile un título a la IA: encuentra la obra, elige un lanzamiento y lo descarga o se suscribe, con los subtítulos asociados automáticamente. Primero configuras tu propio proveedor de IA en «Configuración → IA» (se factura según los precios de ese proveedor; un modelo local también sirve). Sin proveedor, todo lo demás sigue funcionando. No disponible en iOS."
category: "Descargas"
order: 92
date: 2026-11-30
lang: es
---

La **descarga con IA** le encarga a una IA «encontrar la obra → elegir un lanzamiento → descargar / suscribirse → asociar subtítulos»: di «Spy x Family temporada 2» y la IA encuentra la obra, elige un lanzamiento adecuado y, cuando lo confirmes, lo descarga o se suscribe, con los subtítulos asociados automáticamente. También funciona con series completas: lista todas las temporadas y películas, «Toda la serie» las descarga juntas y se suscribe a lo que aún se emite.

Fushi no ofrece un servicio de IA; usa **un proveedor de IA que configuras tú mismo**, así que debes configurar uno una vez. La versión de iOS no tiene funciones de descarga por las normas de la App Store, así que tampoco tiene descarga con IA.

## Paso 1: configurar un proveedor de IA

**Configuración → IA** (si falta esa fila, activa primero «IA» en **Configuración → Navegación e inicio → Módulos de funciones**; al desactivarla se ocultan todas las entradas de IA y se detienen todas las solicitudes de IA):

1. **Configuración de proveedores** → **Añadir proveedor**: hay varios ajustes preestablecidos incluidos, o puedes introducir cualquier punto de conexión de API compatible con Chat Completions. Rellena la clave de API, pulsa «Obtener modelos», elige un modelo y ejecuta «Probar conexión». Para un servidor de modelos en tu propio equipo (`http://localhost`), activa «Permitir HTTP sin cifrar».
2. **Proveedores por función** → configúralo como **Proveedor predeterminado**. Todas las funciones de IA lo usan salvo que se asigne otro; para usar un proveedor distinto en una función, o ninguna IA, cambia solo esa función.

El proveedor que elijas te factura según sus propios precios; Fushi no interviene. Si no hay ningún proveedor configurado, al pulsar una entrada de IA se te lleva primero aquí.

## Paso 2: dile a la IA lo que quieres

La IA elige lanzamientos de las fuentes de recursos que configuraste tú mismo: Fushi no incluye sitios BT, así que antes de descargar vídeo añade un sitio BT o un indexador Torznab en **Configuración → Servicios en línea → Indexadores de recursos** (consulta [el artículo sobre BitTorrent](/faq/bittorrent.es)); de lo contrario, la IA puede encontrar la obra pero no tiene lanzamientos entre los que elegir.


- **Vídeo**: el botón ✨ junto al cuadro de búsqueda en **Explorar → Descubrir** (la pestaña «Descubrir» de la biblioteca de vídeo funciona igual), o **Pedir a la IA que descargue una obra** en el menú «⋯» de la página de detalles de una obra.
- **Novelas, manga, juegos**: el botón ✨ **Descarga con IA** al final de la fila de búsqueda en sus páginas Descubrir. Recomienda hasta tres resultados y confirmas cada uno con «Descargar».

Una conversación de vídeo transcurre más o menos así:

1. Di el título. Si hay una sola coincidencia, se elige directamente; si hay varias, la IA elige una cuando está segura y te lo indica; si no, enumera los candidatos para que pulses uno.
2. Solo pregunta lo que falta: para una serie aún en emisión, «Descargar ahora» o «Suscribirse»; las series terminadas simplemente se descargan. La calidad y el idioma de los subtítulos se preguntan la primera vez: marca «Usar como predeterminado a partir de ahora» y no se volverá a preguntar.
3. Muestra un resumen del lanzamiento elegido; «Usar esta» lo inicia y «Otra versión» muestra el siguiente lanzamiento.

Para identificar las obras, el propio Fushi obtiene artículos de fuentes de «conocimiento web» como Wikipedia, Moegirlpedia y Anime News Network y se los entrega a la IA (el proveedor no necesita acceso a la web), y cada obra listada se comprueba con las fuentes de metadatos.

## Calidad, fuente y subtítulos predeterminados

Todo en **Configuración → IA → Descarga de vídeo con IA**: calidad predeterminada («la más alta disponible» o «preguntar siempre» también son opciones), fuente preferida (p. ej., Blu-ray primero), bitrate, idioma de los subtítulos (por defecto, el idioma original de la obra) y omitir extras (no se descargan PV, CM, NCOP/NCED y similares).

## Deja que tu ordenador haga la descarga

Cuando tu teléfono esté emparejado mediante la [interconexión de Fushi](/faq/interconnect.es), elige un ordenador emparejado o un servidor Fushi en «Ejecutar en un ordenador emparejado» de **Configuración → IA** (es el mismo ajuste que «Descargar en el dispositivo» en los ajustes de descarga) y la descarga con IA se ejecutará allí: usa la asignación de IA y las descargas de ese dispositivo, los archivos se guardan allí y el teléfono solo mantiene la conversación.

## Otras funciones de IA

El mismo proveedor también puede: elegir la entrada de diccionario adecuada para la frase durante una búsqueda (el ✨ de la barra superior del cuadro emergente), releer con un modelo de visión los textos de los globos de manga, ayudar a elegir la obra cuando el scraping no está seguro, reordenar los resultados de búsqueda de subtítulos para el relleno de subtítulos en segundo plano, generar estilos del cuadro emergente del diccionario / estilos de tarjeta Lapis / temas personalizados a partir de una descripción, y escribir reglas de limpieza para el texto del hook de galgames. Cada una se puede desactivar por separado en «Proveedores por función».
