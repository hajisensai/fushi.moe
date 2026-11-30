---
title: "¿Cómo importo diccionarios (Yomitan / MDX)? ¿Cuáles necesito para japonés?"
description: "Fushi lee zips de diccionarios Yomitan, MDict .mdx / .mdd, Lingvo .dsl y StarDict; el paquete recomendado ya incluye diccionarios de vocabulario, de acento tonal y de frecuencia, además de una biblioteca de pronunciación. Para añadir los tuyos: uno o dos monolingües, uno bilingüe, uno de acento tonal, uno de frecuencia y uno de gramática; demasiados solo ralentizan las búsquedas. La biblioteca de pronunciación usa la misma base de datos que el servidor de audio local de Yomitan."
category: "Instalación y configuración"
order: 52
date: 2026-11-30
lang: es
---

Fushi acepta estos formatos de diccionario, todos importados tal cual, sin conversión:

- **Zips de diccionarios Yomitan (Yomichan)**: el formato habitual del ecosistema de consulta en el navegador; cualquier colección de diccionarios preparada para Yomitan funciona en Fushi;
- **MDict `.mdx`**: el formato de la enorme biblioteca de diccionarios de GoldenDict / Eudic / DictTango; los que traen imágenes o audio incluyen un `.mdd` con el mismo nombre, selecciónalo también;
- **Lingvo `.dsl`**;
- **StarDict**.

Los diccionarios Yomitan tienen los campos estructurados más ricos (acento tonal, frecuencia, flexiones); MDX gana por volumen: muchos diccionarios monolingües y bilingües solo existen en MDX.

## Lo que ya te da el paquete recomendado

Tras instalar el [paquete recomendado](/faq/pack.es) (unos 9,5 GB) desde la configuración inicial tienes:

- **Diccionarios de vocabulario de japonés** (japonés–japonés / japonés–chino);
- **un diccionario de acento tonal** (las marcas de acento en la ventana de búsqueda);
- **diccionarios de frecuencia** (la insignia de frecuencia junto a las entradas; la [reordenación de tarjetas nuevas por frecuencia](/faq/anki-basics.es) depende de ellos);
- **bibliotecas de pronunciación locales** (japonés + inglés): el botón del altavoz en las búsquedas y el audio de la palabra en las tarjetas.

Si solo ves anime y lees en japonés, el paquete te dura mucho tiempo; no hay prisa por añadir más.

## Añadir los tuyos

**Configuración → Búsqueda → Diccionarios**, importa desde archivo (la selección múltiple funciona y la importación se ejecuta en segundo plano), o arrastra archivos `.zip` / `.mdx` / `.dsl` directamente a la página de diccionarios (desde la 3.4.0 también se pueden soltar paquetes `.7z` / `.rar`; los cifrados piden la contraseña, y rar necesita 7-Zip, que incluye el instalador de Windows); el CSS que acompaña a un diccionario MDX debe importarse junto con el paquete del diccionario. Los diccionarios importados se agrupan por categoría (monolingüe / japonés–inglés / bilingüe / gramática / frecuencia / kanji / nombres / complementario) y cada uno puede:

- **reordenarse**: las definiciones aparecen en la ventana en este orden, así que pon primero los que más lees;
- **ocultarse**: los que no necesitas por ahora no se cargan y no consumen tiempo de búsqueda;
- **plegarse**: plegados por defecto, se abren al tocar.

¿No quieres buscar archivos? **Descargar diccionarios** en la gestión de diccionarios te permite elegir diccionarios ya preparados según el «Idioma de aprendizaje» y «Tu idioma» y descargarlos de una vez. Los diccionarios que declaran una URL de actualización en línea (la mayoría de los de Yomitan) se pueden refrescar todos con **Actualizar todos los diccionarios**.

¿Cuántos son suficientes? Los usuarios avanzados de Yomitan llegan a setenta u ochenta, pero cada diccionario extra hace las búsquedas algo más lentas y la ventana algo más larga. Un conjunto que te lleva lejos:

| Categoría | Cuántos | Para qué |
|---|---|---|
| Monolingüe (J–J) | 1–2 | El caballo de batalla. Los diccionarios pequeños para estudiantes tienen definiciones simples y furigana; los medianos cubren más palabras |
| Bilingüe | 1 | Recurso cuando la entrada monolingüe te pierde; lo usarás menos con el tiempo |
| Acento tonal | 1 | Marcas de alto/bajo en la ventana, necesarias para el shadowing |
| Frecuencia | 1–2 | Decidir si una palabra merece una tarjeta, reordenar tarjetas nuevas |
| Gramática | 1 | Consulta patrones como 〜てならない sin abrir un libro de gramática |
| Kanji | 0–1 | Añádelo cuando quieras el orden de trazos y las lecturas on/kun |

Los diccionarios bilingües y los comerciales (物書堂 y similares) tienen derechos de autor, así que no indico dónde conseguirlos; los diccionarios de la comunidad Yomitan, mantenidos libremente (la familia JMdict, listas de frecuencia, diccionarios de gramática, resúmenes de Wikipedia, etc.), bastan para armar este esqueleto. ¿Ya tienes diccionarios MDX de tus tiempos con GoldenDict o Eudic? Arrástralos: no hace falta buscar versiones para Yomitan.

## De dónde sale la pronunciación

**Configuración → Búsqueda → Gestionar fuentes de audio**: se pueden configurar varias fuentes, que se prueban en orden:

- **Base de datos de audio local**: la biblioteca de pronunciación del paquete recomendado es una de ellas; tiene el **mismo formato de base de datos** que el «servidor de audio local» de Yomitan (el conjunto NHK / Shinmeikai / JPod / Forvo). Si ya descargaste esos datos para Yomitan, «Agregar base de datos de audio local» apuntando a su `entries.db` funciona directamente, y puedes referenciar el archivo original sin copiarlo.
- **URL personalizada**: cualquier dirección http(s) que devuelva audio, con los marcadores `{term}` / `{reading}`.
- **Interconexión de Fushi**: usa la biblioteca de pronunciación del escritorio desde el móvil sin instalar los 9,5 GB, consulta [interconexión](/faq/interconnect.es).

Con «Reproducir audio automáticamente al buscar» activado, la ventana reproduce la pronunciación de la primera fuente en cuanto se abre.

## Situaciones habituales

- **Formato de diccionario no reconocido**: los diccionarios Yomitan deben ser un zip (que contenga `index.json`; también se aceptan los antiguos de Yomichan); para MDX selecciona solo el `.mdx` (más el `.mdd` que lo acompaña) y no descomprimas nada antes.
- **El diccionario MDX no tiene imágenes / audio**: se omitió el `.mdd` con el mismo nombre; impórtalo de nuevo.
- **«¿Actualizar el formato de los diccionarios?» tras actualizar**: desde la 3.4.0 los diccionarios usan un índice más rápido, y los existentes se actualizan en el sitio tras preguntar (índice mucho más pequeño, coincidencia exacta por clave). Las versiones de Fushi anteriores no pueden leer los diccionarios actualizados, así que volver atrás implica importarlos de nuevo; si eliges «Más tarde», queda un aviso en la página de diccionarios.
- **No se encuentran frases largas / las búsquedas van lentas**: «Longitud de la ventana de escaneo» en **Configuración → Búsqueda** define cuántos caracteres desde el cursor se prueban como candidato más largo (8–32, por defecto 16). Valores mayores encuentran frases más largas, pero ralentizan cada búsqueda.
- **Las búsquedas se volvieron lentas / ventana demasiado larga**: oculta los diccionarios que no uses o pliégalos.
- **La misma palabra repetida en varios diccionarios**: mueve los bilingües al final y pliégalos; lee primero la entrada monolingüe.
- **Fuentes, colores y diseño en la ventana**: «Estilo del diccionario» en Configuración → Búsqueda, configurable por diccionario; «Unificar estilos de diccionario» (activado por defecto) vuelve a colorear con el color de acento del tema actual las etiquetas, énfasis y bordes que traen los diccionarios importados; desactívalo para conservar el aspecto propio de cada diccionario.
