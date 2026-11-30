---
title: "La descarga de Fushi es lenta, falla una y otra vez o la página de descargas no abre: ¿qué hago?"
description: "La página de descargas de Fushi elige automáticamente una fuente que funcione entre el espejo de Cloudflare y GitHub, y \"Descargar\" obtiene el archivo en fragmentos paralelos y comprueba su SHA-256. ¿Sigue lenta? Usa el enlace \"GitHub directo\" con IDM / aria2, o descarga directamente desde GitHub Releases. Tras instalar, las actualizaciones dentro de la app te permiten elegir una \"Fuente de descarga preferida\"."
category: "Solución de problemas"
order: 310
date: 2026-11-30
lang: es
---

Prueba primero lo que ya ofrece la [página de descargas](/es/download) y, si no basta, cambia de fuente:

1. **La página elige una fuente por ti**: al cargar prueba el espejo de Cloudflare y GitHub y usa el que responda (también puedes elegir tú mismo «Espejo de Cloudflare» o «GitHub directo»).
2. **«Descargar» obtiene el archivo en fragmentos paralelos**: el navegador divide el archivo en partes, las descarga a la vez, las une y comprueba el SHA-256 del manifiesto de la versión; «SHA-256 verificado» significa que el archivo está completo. Los navegadores que no pueden hacerlo recurren a una descarga normal.
3. **Sigue lenta o se corta**: usa el enlace «GitHub directo» junto al botón y pásalo a un gestor de descargas multihilo como IDM o aria2.
4. **La página de descargas no abre en absoluto**: ve directamente a [GitHub Releases](https://github.com/hajisensai/Fushi/releases) y elige el archivo de tu plataforma (los nombres de archivo están en los artículos de [Android](/faq/android-install.es), [Windows](/faq/windows-install.es), [macOS](/faq/macos-install.es) y [Linux](/faq/linux.es)). iOS no tiene ningún archivo que descargar: se instala mediante TestFlight, consulta [¿Cómo instalo la versión de iOS?](/faq/ios-limits.es).

Una vez instalado Fushi, ya no necesitas la página de descargas: Fushi busca actualizaciones por sí mismo, y en **Ajustes → Sistema e información → Actualizaciones de la app** la «Fuente de descarga preferida» puede ser «Automático (recomendado)», «Espejo de Cloudflare» o «GitHub directo»; si esa fuente no está disponible, recurre automáticamente a las demás.

El paquete recomendado de 9,5 GB tiene sus propios enlaces de partes y descargas del paquete completo, consulta [¿Qué es el paquete recomendado?](/faq/pack.es).
