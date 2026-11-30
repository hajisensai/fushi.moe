---
title: "¿Qué es el pack recomendado de Fushi? ¿Tengo que instalarlo?"
description: "El pack recomendado ocupa unos 9,5 GB de recursos de japonés: diccionarios de vocabulario, de acento tonal y de frecuencia, además de bibliotecas locales de audio de pronunciación en japonés / inglés. Se recomienda a quien estudia japonés: toca \"Descargar e importar\" en el paso \"Pack recomendado\" del asistente de bienvenida (se descarga en segundo plano y se puede reanudar). Para otros idiomas, sáltalo e importa tus propios diccionarios."
category: "Instalación y configuración"
order: 40
date: 2026-11-30
lang: es
---

El pack recomendado ocupa unos 9,5 GB e incluye **diccionarios japoneses de vocabulario, acento tonal y frecuencia**, además de **bibliotecas locales de audio de pronunciación en japonés / inglés**. Si estudias japonés, instálalo: las definiciones, las marcas de acento tonal, las insignias de frecuencia y el audio de las palabras funcionan de inmediato en la ventana de búsqueda, y no tienes que elegir los diccionarios uno por uno. Qué contiene y qué puedes añadir tú mismo se explica en [¿Cómo importo diccionarios?](/faq/dictionaries.es).

Si no estudias japonés, puedes saltártelo: los idiomas que puedes consultar dependen de los diccionarios que importes, consulta [¿Es solo para japonés?](/faq/languages.es).

## Cómo instalarlo

Lo más fácil: en el paso "Pack recomendado" del asistente de bienvenida, toca **Descargar e importar**. Descarga desde varias fuentes a la vez en segundo plano y lo importa automáticamente al terminar; puedes cancelar en cualquier momento y reanudar más tarde. Como se ejecuta en segundo plano, puedes seguir adelante o cerrar el asistente, y luego ver el progreso, cancelar o importar desde la fila "Pack recomendado" en **Configuración → General → Rendimiento y primeros pasos**.

¿Ya tienes el archivo del pack (por ejemplo, descargado en un ordenador y copiado al móvil)? Toca **Elegir un archivo de pack** en el mismo paso. El pack pasa por el flujo de importación de copias de seguridad, así que aparece un cuadro de confirmación con **"Fusionar con la biblioteca actual"** ya seleccionado: solo añade los diccionarios y las bibliotecas de pronunciación y no toca tus libros, tu progreso ni tus ajustes. No lo cambies a "Sobrescribir toda la biblioteca", porque reemplaza toda tu biblioteca por la del pack.

¿Poco espacio en el móvil? Puedes instalar el pack solo en un ordenador y hacer que el móvil use los diccionarios y el audio de ese ordenador mediante la [interconexión de Fushi](/faq/interconnect.es).

## Descarga lenta o fallida

La sección del pack recomendado en la [página de descargas](/es/download) ofrece tres opciones:

- **Descargar el pack completo desde el navegador** (Chrome / Edge de escritorio): te pregunta dónde guardarlo, descarga las 39 partes en orden y comprueba el SHA-256 de cada una. Mantén la página abierta: la descarga web no se puede reanudar.
- **Archivos por partes en GitHub**: pásalos a IDM / aria2 o similar y luego únelos en orden en un solo archivo (`copy /b` en Windows, `cat` en macOS / Linux; la página de descargas muestra el comando completo).
- **Pack completo en Google Drive**.

Después vuelve a la app, importa con "Elegir un archivo de pack" y deja marcada la opción "Fusionar con la biblioteca actual" en el cuadro.
