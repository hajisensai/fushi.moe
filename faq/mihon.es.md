---
title: "¿Qué son las extensiones de Mihon / Aniyomi? ¿Cómo añado repositorios e instalo fuentes?"
description: "El manga, el vídeo y las novelas comparten un mismo sistema de extensiones de fuentes en línea: extensiones de Mihon para manga, extensiones de Aniyomi para vídeo (ambas son APK) y complementos de LNReader para novelas. Todas se instalan en «Explorar → Fuentes → Extensiones»: Fushi no incluye ningún repositorio, así que primero añade tú mismo la URL de un repositorio (o importa un APK local) y luego instala desde la lista. Disponible en Windows, macOS, Linux y Android, no en iOS."
category: "Extensiones (Mihon / Aniyomi)"
order: 100
date: 2026-11-30
lang: es
---

Fushi tiene un sistema de extensiones integrado compatible con [Mihon](https://mihon.app/), que usan tanto el manga como el vídeo, además de otro independiente para novelas:

- **Manga**: instala APK de extensiones de fuentes de manga de Mihon (la familia Tachiyomi).
- **Vídeo**: instala APK de extensiones de fuentes de vídeo de Aniyomi (extensions-lib 14–17); los episodios se reproducen en el reproductor integrado.
- **Novelas**: instala complementos de [LNReader](https://github.com/LNReader/lnreader-plugins) para leer en línea o descargar capítulos como un EPUB a tu estantería.

Una **extensión** es un APK que contiene una o varias **fuentes** (adaptadores para un sitio web concreto). Al instalar una extensión, sus fuentes aparecen en la lista de fuentes en línea; la búsqueda y la obtención de las listas de capítulos / episodios las hace la fuente directamente en el sitio. Las extensiones no las mantiene Fushi: proceden de **repositorios de extensiones** de la comunidad.

**Se admiten Windows, macOS, Linux y Android; la versión de iOS no tiene funciones de fuentes en línea por las normas de la App Store.**

## Paso 1: abre la lista de extensiones

En la barra inferior, **Explorar → Fuentes**, cambia a **Extensiones** a la derecha y luego elige novelas / manga / vídeo arriba. La pestaña «Fuentes» de la parte superior de la biblioteca de manga, la biblioteca de vídeo y la estantería es la misma página.

Ninguna de las tres **incluye un repositorio de extensiones integrado** (en una instalación nueva la lista de repositorios está vacía; los repositorios que usabas antes de actualizar se conservan como entradas normales que puedes borrar). Para instalar una fuente, pulsa **Repositorios** en la cabecera y elige una de dos vías:

- **Añadir tienda de extensiones**: pega la URL de un repositorio compatible con Mihon / Aniyomi (normalmente un enlace que termina en `index.min.json`). «This repository returned 0 extensions» suele significar que la URL apunta a un índice de formato antiguo; usa la URL nueva que ofrece el repositorio.
- **Importar APK local**: ¿ya tienes el APK de la extensión de una fuente? Importa el archivo directamente.

## Paso 2: instala una fuente

La lista de extensiones se puede filtrar por **idioma** (si aprendes japonés, filtra por japonés, normalmente `ja`) y ordenar por popularidad (número de descargas), y cada extensión se despliega para mostrar las fuentes que contiene.

- Pulsa **Instalar**. La primera extensión de un firmante muestra «¿Confiar en el firmante de la extensión?» con el SHA-256 del firmante: las extensiones ejecutan código con los permisos de Fushi, así que instala solo fuentes en las que confíes.
- ¿No estás seguro? Usa primero la **Vista previa**: ejecuta la fuente antes de instalarla y muestra sus resultados de búsqueda y las listas de capítulos / episodios; la vista previa es de solo lectura y no escribe nada en tu biblioteca hasta que decidas instalar.
- ¿Varias a la vez? Usa **Instalación masiva**; cuando el repositorio tenga versiones más recientes, **Actualizar todo**.

Las fuentes instaladas aparecen en **Explorar → Fuentes → Fuentes**; desactiva o desinstala las extensiones que no uses. Los ajustes como la calidad y el idioma están en las «Preferencias de fuente» de cada extensión.

## Una vez instalada

- Manga: buscar → leer en línea o añadir a la estantería → reconocer el texto; consulta [¿Cómo leo manga en línea y hago OCR del texto para crear tarjetas?](/faq/manga-online.es)
- Vídeo: buscar → pulsar un episodio → reproducir; consulta [¿Cómo veo anime en streaming con una fuente de vídeo?](/faq/anime-online.es)
- Novelas: «Leer en línea» en la página de la obra, o «Descargar» un rango de capítulos como un único EPUB a tu estantería.

## Situaciones habituales

- **Verificación del sitio**: algunos sitios están tras Cloudflare y muestran una página de comprobación; supérala una vez dentro y la carga continúa automáticamente.
- **Sitios que requieren inicio de sesión**: la fuente tiene «Iniciar sesión»: inicia sesión en el sitio y pulsa «Listo» para conservar la sesión; en el escritorio también puedes «Importar desde el navegador» una sesión en la que ya hayas iniciado sesión.
- **No se encuentra nada / falló la carga**: comprueba primero si el propio sitio abre. «Borrar datos de fuente» borra las preferencias y las cookies de una fuente sin desinstalar la extensión.
- **Actualizaciones de extensiones**: cuando el repositorio tiene una versión más reciente, la lista de extensiones la marca; pulsa actualizar (con el aviso de actualización de extensiones de manga activado, el centro de actualizaciones también te lo indica); cambiar la URL del repositorio no afecta a las extensiones instaladas.
