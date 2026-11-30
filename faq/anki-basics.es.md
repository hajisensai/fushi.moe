---
title: "¿Cómo uso Anki? FSRS, los cuatro botones y el audio en el anverso"
description: "Para quienes repasan en Anki (el modo predeterminado de Fushi es su repaso integrado, con la planificación ya configurada). Tres cosas que hacer una vez conectado Anki: cambiar el planificador a FSRS (viene desactivado; el asistente de inicio tiene los pasos), usar solo «Again» y «Good» al repasar, y dejar en el anverso de la tarjeta únicamente la palabra y su frase, nunca audio. Fushi también puede reordenar las tarjetas nuevas de Anki por frecuencia (AnkiConnect) y fusionar varias líneas de subtítulos en una sola tarjeta."
category: "Repaso y creación de tarjetas"
order: 59
date: 2026-11-30
lang: es
---

De forma predeterminada, Fushi usa su [repaso de Fushi](/faq/srs.es) integrado, cuya planificación usa RWKV por defecto, con FSRS-7 como opción, y no necesita configuración adicional; este artículo es para quienes han elegido Anki. Después de [conectar Anki](/faq/anki.es) y de [crear tu primera tarjeta](/faq/first-card.es), conviene ajustar bien unas cuantas cosas en el propio Anki desde el principio. Son ajustes de Anki, no de Fushi.

## 1. Cambia el algoritmo a FSRS

Anki incluye **FSRS**, uno de los mejores algoritmos de repetición espaciada que existen, pero viene **desactivado por defecto**; hasta que lo actives, te planifica SM-2, un algoritmo de hace más de treinta años. FSRS predice cuándo vas a olvidar a partir de tu historial real de repasos y consigue la misma retención con menos repasos.

El asistente de inicio de Fushi tiene un paso justo para esto (**Configuración → General → Guía de primeros pasos**, el paso «Configurar Anki» que aparece al elegir Anki en «Cómo repasas»):

1. En Anki de escritorio, pulsa el engranaje junto al mazo → **Opciones** (AnkiDroid 2.17+ / AnkiMobile: mantén pulsado el mazo → Opciones);
2. desplázate hasta el bloque **FSRS** al final del todo y actívalo; se aplica a toda la colección, con hacerlo una vez basta;
3. pulsa **Optimizar** y guarda. Con menos de unos mil repasos, los parámetros predeterminados ya superan a SM-2; vuelve a optimizar cuando tengas más.

Con FSRS activado, **no te metas con el calendario**: una tarjeta que se retrasa varias semanas es lo que ha calculado el algoritmo; si no confías en él, no lo uses. Si los tiempos de «próximo repaso» que muestran los botones influyen en tus respuestas, ocúltalos en los ajustes de Anki.

## 2. Usa solo dos de los cuatro botones

Recuerda el reverso mientras miras el anverso, dale la vuelta para comprobarlo y luego pulsa:

| Recuerdo | Pulsa |
|---|---|
| No lo recordé, o lo recordé mal | **Again** (botón 1) |
| Acerté, pero con verdadero esfuerzo | Hard (botón 2); nunca lo pulses si fallaste |
| Acerté con bastante facilidad | **Good** (botón 3), el que más usarás |
| Lo sabía de sobra | Easy (botón 4), rara vez |

¿Dudas? Usa solo **1 y 3**. Pulsar «Hard» o «Easy» por error cuesta más que no usarlos. El repaso de Fushi tiene los mismos cuatro botones, y en los ajustes de su mazo se puede activar «Ocultar los botones ‘Difícil’ y ‘Fácil’».

## 3. Sin audio en el anverso

El anverso lleva **la palabra** y **la frase** de la que salió, y nada de audio. Es el valor predeterminado del mazo Lapis que crea Fushi: la palabra arriba y debajo la frase como pista (los tipos de tarjeta se explican en [la plantilla Lapis](/faq/lapis-template.es)). Con audio en el anverso practicarías «¿puedo recordar el significado a partir del sonido?», y no «¿puedo recordar la lectura y el significado al ver la palabra?», que es lo que ocurre en los subtítulos y en los libros. El audio va en el reverso: escúchalo después de darle la vuelta.

## 4. Lo que Fushi puede hacer por ti

- **Reordenar las tarjetas nuevas por frecuencia**: en **Configuración → Creación de tarjetas** hay «Reordenar tarjetas nuevas por frecuencia», que ordena las tarjetas nuevas según lo común que sea la palabra, usando tus diccionarios de frecuencia (o el campo FreqSort de Lapis): primero las palabras comunes y después las raras. Ejecútalo tras una sesión de minado y usa «Deshacer última reordenación» si algo salió mal; con «Reposicionar automáticamente tras crear tarjetas» activado, se ejecuta solo unos 30 segundos después de tu última tarjeta. En el lado de Anki, ambas funciones necesitan AnkiConnect (Anki de escritorio); con el repaso de Fushi, basta con poner el «Orden de las tarjetas nuevas» del mazo en «Por frecuencia».
- **Varias líneas, una tarjeta**: cuando una línea de diálogo abarca dos o tres subtítulos, haz **selección múltiple** en la lista de subtítulos antes de minar; la frase y el audio cubren todo el tramo. Las búsquedas también fusionan los subtítulos contiguos.
- **Cuántas al día**: cuantas menos, mejor. Una decena de tarjetas nuevas al día mientras sigues viendo contenido vale más que cien un día y no abrir los repasos al siguiente. Qué palabras merecen una tarjeta: [la primera tarjeta](/faq/first-card.es).
- **La plantilla**: el mazo que crea Fushi usa Lapis; la asignación de campos está en **Configuración → Creación de tarjetas**, y también puedes asignar tu propio tipo de nota.

## Situaciones habituales

- **Error al importar el mazo**: lo más probable es que tengas un Anki desactualizado de una web de terceros; instala la versión oficial desde [apps.ankiweb.net](https://apps.ankiweb.net/).
- **Las tarjetas acaban en el mazo equivocado / los campos están vacíos**: revisa la asignación de mazo y campos en **Configuración → Creación de tarjetas**; si cambias de tipo de nota, hay que volver a asignar.
- **Las tarjetas creadas en el móvil deben ir al Anki del ordenador**: usa «Enviar al dispositivo emparejado» de [Fushi Interconnect](/faq/interconnect.es); para otras opciones (tarjetas pendientes, sincronizar sin tener Anki instalado) consulta [¿Cómo conecto Anki?](/faq/anki.es).
