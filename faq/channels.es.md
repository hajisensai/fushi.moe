---
title: "Fushi estable vs. beta vs. debug: ¿cuál recibe antes las funciones nuevas?"
description: "Las versiones estables están probadas y salen cada pocas semanas: son la opción recomendada para el uso diario. Las compilaciones debug se generan automáticamente tras cada fusión de código, así que las funciones nuevas y las correcciones llegan primero ahí, pero no están completamente probadas. Beta es una versión previa publicada a mano antes de una estable. La página de descargas ofrece Estable y Debug; una vez instalada, puedes cambiar entre las tres en Configuración → Sistema e información → Actualizaciones de la app → «Canal de actualización»."
category: "Instalación y configuración"
order: 42
date: 2026-11-30
lang: es
---

Para el uso diario, instala **Estable**. Si quieres las funciones nuevas en cuanto existen y no te importa informar de algún error, instala **Debug**. En la parte superior de la [página de descargas](/es/download) puedes alternar entre estos dos canales.

| | Estable | Beta | Debug |
|---|---|---|---|
| Origen | Un conjunto de cambios probado, publicado a mano cada pocas semanas | Una versión previa publicada a mano antes de la siguiente estable | Compilada automáticamente tras cada fusión, casi a diario |
| Funciones nuevas | Esperan a la siguiente estable | Un paso por delante de la estable | **Llegan aquí primero** |
| Estabilidad | Pasó una ronda de pruebas | Casi definitiva, en periodo de prueba | No está completamente probada; puedes toparte con un error introducido ayer |
| Dónde conseguirla | Página de descargas, «Estable» | Cambia a «Beta» dentro de la app | Página de descargas, «Debug», o cambia a «Debug» dentro de la app |
| Para quién | Quien solo quiere ver y leer tranquilo | Quien quiere la próxima versión antes sin actualizar a diario | Quien quiere lo nuevo ya y avisará de los errores |

Los números de versión debug contienen `debug` (por ejemplo `3.4.2-debug.33327`); los de beta contienen `beta`.

## Cómo cambiar

- **Antes de instalar**: elige «Estable» o «Debug» en la parte superior de la [página de descargas](/es/download) y descarga el paquete de tu plataforma. Debug tiene un único paquete arm64 en Android, consulta [¿Cómo instalo Fushi en Android?](/faq/android-install.es); en iOS ambos canales pasan por TestFlight.
- **Después de instalar**: ve a **Configuración → Sistema e información → Actualizaciones de la app** y elige «Estable», «Beta» o «Debug» en «Canal de actualización»; después, «Buscar actualizaciones» busca versiones nuevas en ese canal. El Flatpak de Linux sigue la rama que instalaste: para cambiar de canal, instala la otra rama, consulta [¿Funciona Fushi en Linux?](/faq/linux.es).

Antes de cambiar, exporta una copia de seguridad en **Configuración → Sincronización y copia de seguridad**. Normalmente tus datos se conservan, pero una compilación debug puede haber actualizado ya el formato de la base de datos; las compilaciones estables anteriores no pueden abrir una base de datos actualizada, y las actualizaciones dentro de la app nunca te devuelven a una versión así. Por eso, al pasar de Debug a Estable, a menudo no recibirás ninguna actualización hasta la siguiente versión estable; en Android tampoco puedes instalar una versión antigua sobre una más nueva: para volver atrás hay que hacer una copia, desinstalar, instalar la versión antigua e importar la copia.

## Consejos para usuarios de debug

- Cuando las preguntas frecuentes dicen que una función es «solo debug», aún no ha llegado a estable; la siguiente versión estable la incorporará automáticamente.
- ¿Has tenido un problema? Comprueba primero que tienes la última compilación: los errores de debug suelen corregirse al día siguiente, así que actualiza y vuelve a intentarlo.
- Al informar, incluye la versión (Configuración → Sistema e información → Acerca de) y los pasos para reproducirlo; lo más fácil es usar «Comentarios» dentro de la app, consulta [¿Dónde informo de un error?](/faq/feedback.es).
- Una copia de seguridad nunca está de más: exporta una en Configuración → Sincronización y copia de seguridad, o activa la sincronización en la nube / [Fushi Interconnect](/faq/interconnect.es).
