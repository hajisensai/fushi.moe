---
title: "¿Qué es un diccionario de frecuencia y cómo me dice si una palabra merece la pena aprenderla?"
description: "Un diccionario de frecuencia te dice lo común que es una palabra en novelas, anime y textos web. Instala uno y la ventana emergente de búsqueda de Fushi muestra un rango de frecuencia, las tarjetas creadas lo llevan en un campo y las tarjetas nuevas del repaso de Fushi (o de Anki) pueden salir por frecuencia, primero las palabras comunes: tanto si aprendes japonés con anime como con tarjetas, empiezas por las palabras más útiles."
category: "Búsqueda y diccionarios"
order: 122
date: 2026-11-30
lang: es
---

El recurso más escaso al aprender un idioma es el tiempo. Una serie de anime o una novela ligera contiene cientos o miles de palabras desconocidas: si conviertes cada una en tarjeta, te entierran los repasos; si no haces ninguna, no las recuerdas. Un **diccionario de frecuencia** responde a «¿cuál primero?»: te dice en qué puesto está una palabra dentro de un gran conjunto de texto real; cuanto más arriba esté, más común es y más merece la pena aprenderla antes.

## Qué es un diccionario de frecuencia

Un diccionario de frecuencia no es un diccionario de definiciones. No explica nada; solo da a cada palabra un **rango** (o un número de apariciones): se toma un corpus grande —novelas, subtítulos de anime, noticias, artículos web, Wikipedia, etc.—, se cuenta cuántas veces aparece cada palabra y se ordena de más a menos. する, ある y こと están en lo más alto; las palabras literarias poco conocidas están cientos de miles de puestos más abajo.

Para un estudiante, los rangos son en cierto modo más útiles que las definiciones:

- **Las palabras de arriba son las que seguirás encontrando.** Las primeras miles de palabras cubren la mayor parte del texto cotidiano; si las dominas, la densidad de palabras desconocidas baja rápido.
- **Las palabras de más abajo pueden esperar.** Una palabra por encima del puesto 100 000 puede no volver a aparecer en un año; hacer una tarjeta solo aumenta la carga de repaso.
- **Distintos corpus dan distintas frecuencias.** Los corpus de novelas, anime y noticias tienen cada uno su sesgo: si ves sobre todo anime, mira las frecuencias de anime / subtítulos; si lees novelas ligeras, las de novelas. Comparar dos diccionarios de frecuencia de corpus distintos es más preciso que fiarse de uno solo.

Fushi usa diccionarios de frecuencia en **formato Yomitan** (un zip con registros `freq` en `term_meta_bank`). La comunidad de Yomitan mantiene muchas listas de frecuencia gratuitas creadas a partir de novelas, anime, Wikipedia, texto web y otros corpus. Impórtalas como cualquier otro diccionario (consulta [¿Cómo importo diccionarios?](/faq/dictionaries.es)) y aparecerán en el grupo «Frecuencia» de **Ajustes → Búsqueda → Diccionarios**. El [paquete recomendado](/faq/pack.es) ya incluye diccionarios de frecuencia.

## Leer la frecuencia en la ventana emergente de búsqueda

Con un diccionario de frecuencia instalado, cada entrada de la ventana emergente muestra una fila de frecuencia:

- **Por defecto es una sola etiqueta «avg»** seguida de un número. Es «**Agregar frecuencias de palabras**»: Fushi combina los rangos de tus diccionarios de frecuencia en un único número mediante la **media armónica**. La media armónica se inclina hacia los números menores: si un diccionario dice que la palabra es muy común, un número grande de otro no aleja mucho el valor combinado.
- **Toca la etiqueta** para desplegarla en el valor de cada diccionario de frecuencia (cada uno con el nombre del diccionario delante); vuelve a tocar para contraerla.
- Si no quieres el valor combinado, desactiva «**Agregar frecuencias de palabras**» (activado por defecto) en **Ajustes → Búsqueda → Contenido de la entrada** y la ventana mostrará directamente el valor de cada diccionario.

Algunos diccionarios de frecuencia muestran algo más que un número: un sufijo o un formato especial, como marcas específicas de una lectura. Para el valor combinado, Fushi solo usa los dígitos iniciales.

### Cómo leer el número

El número es un **rango**: más pequeño significa más común. Una intuición aproximada (varía según el corpus y el diccionario):

| Rango | Significa aproximadamente |
|---|---|
| Top 1000–2000 | Palabras básicas de alta frecuencia que encuentras casi a diario; apréndelas al verlas |
| Top 5000–10 000 | El vocabulario de trabajo de novelas y anime; crea tarjetas de estas primero |
| 10 000–30 000 | Frecuencia media, a menudo ligada a géneros concretos; no pasa nada por esperar a haberlas visto dos o tres veces |
| Más allá de 30 000 | Baja frecuencia, términos técnicos, grafías raras; búscalas sin aprenderlas, salvo que de verdad quieras |

Son reglas prácticas, no normas. Una palabra del puesto 40 000 que aparece en cada episodio de la serie que ves es, para ti, una palabra de alta frecuencia: una lista de frecuencia describe el caso medio, y lo que tú consumes tiene la última palabra.

## Usar la frecuencia para decidir si crear una tarjeta

Una rutina práctica:

1. Busca palabras como siempre mientras ves o lees: **no toda palabra que buscas se convierte en tarjeta**.
2. Echa un vistazo al número avg de la ventana: si su rango es alto y no la conoces, toca el más y crea la tarjeta.
3. Deja pasar por ahora las de rango bajo. Si te las sigues encontrando, créala entonces: que se repita en lo que consumes ya es en sí prueba de que te importa.
4. Para controlar el número de tarjetas nuevas al día, consulta [¿Cuántas tarjetas al día debería crear?](/faq/cards-per-day.es)

Las tarjetas con frase se fijan mejor que las de palabra suelta porque recuerdas «lo vi en esta escena»; el más de Fushi trae por defecto la frase original y el audio: consulta [¿Cómo creo mi primera tarjeta?](/faq/first-card.es)

## Frecuencia en las tarjetas: dos marcadores

Cuando creas una tarjeta con el más, la frecuencia produce dos valores de campo:

| Marcador | Contenido |
|---|---|
| `{frequencies}` | El valor de cada diccionario de frecuencia (HTML, bueno para el reverso de la tarjeta) |
| `{frequency-harmonic-rank}` | El **rango único** tras la media armónica; 9999999 si no se encontró frecuencia |

Con el repaso de Fushi, el tipo de nota predeterminado «Fushi Card» ya está asignado: el campo `Frequency` recibe `{frequencies}` y `FrequencyRank` recibe `{frequency-harmonic-rank}`, sin nada que configurar.

Si usas Anki: en el **mazo Lapis** que Fushi crea con un toque, el campo `Frequency` está asignado a `{frequencies}` y `FreqSort` a `{frequency-harmonic-rank}`. `FreqSort` existe para ordenar: un número simple que la función «Reordenar tarjetas nuevas por frecuencia» de más abajo puede leer directamente, sin volver a buscar nada. En ambos casos, con tu propio tipo de nota, asigna los campos a estos marcadores en **Ajustes → Creación de tarjetas → Mapeo de campos**.

## Tarjetas nuevas por frecuencia: primero las palabras comunes

Tras una sesión de creación, las tarjetas nuevas salen en el orden en que se añadieron: una palabra rara que creaste hoy desde un anime puede salir antes que una común que crees mañana desde un libro. Fushi puede ponerlas en cola por frecuencia.

Con el **repaso de Fushi** es lo más sencillo: pon el «**Orden de las tarjetas nuevas**» del mazo de repaso en «**Por frecuencia**» y las tarjetas nuevas saldrán según el rango de frecuencia guardado en cada tarjeta al crearla (FreqSort), primero las palabras comunes, sin reordenar a mano; «Por posición» usa las posiciones escritas por «Reordenar tarjetas nuevas por frecuencia», descrito más abajo.

### Reordenar a mano: «Reordenar tarjetas nuevas por frecuencia» (lo que usan los usuarios de Anki)

Anki por sí solo solo muestra las tarjetas nuevas en el orden en que se añadieron, así que con Anki esta es la función que debes usar. Busca «**Reordenar tarjetas nuevas por frecuencia**» en **Ajustes → Creación de tarjetas**:

1. Elige un mazo (incluidos los submazos; las tarjetas de los mazos filtrados se omiten).
2. Elige la «**Fuente de frecuencia**»:
   - **Diccionarios de frecuencia**: busca la palabra de cada tarjeta en tus diccionarios de frecuencia. Puedes marcar cuáles usar; los diccionarios de frecuencia ocultos no se cargan, así que muéstralos antes en la gestión de diccionarios. Si no seleccionas ninguno, se usan todos los cargados.
   - **Campo de la nota**: lee directamente el campo asignado a `{frequency-harmonic-rank}` (FreqSort en Lapis), sin buscar en diccionarios; es la opción más rápida.
3. Con varios diccionarios, elige cómo «**Combinar varios diccionarios**»: «Media armónica» o «Rango más bajo» (el mejor rango entre ellos).
4. Para invertirlo y que las palabras raras salgan primero, marca «**Palabras raras primero**».
5. Pulsa primero «**Vista previa**»: te dice cuántas tarjetas nuevas hay, cuántas tienen frecuencia, cuántas no (esas se quedan al final) y cuántas posiciones cambiarán. Después pulsa «**Aplicar**».

Algunas reglas:

- **Solo se tocan las tarjetas nuevas; las de repaso, nunca.** Una tarjeta que deja de ser nueva mientras se reordena se omite.
- **Los errores se pueden deshacer**: «Deshacer última reordenación» restaura las posiciones guardadas antes de la última reordenación; las tarjetas que has estudiado desde entonces se quedan donde están.
- **El orden de las tarjetas nuevas del mazo debe ser secuencial**: si las opciones del mazo reúnen / ordenan las tarjetas nuevas al azar, las posiciones escritas se ignoran. Configura en las opciones del mazo de Anki el orden de reunión / ordenación de las tarjetas nuevas como secuencial.
- Activa «**Reposicionar automáticamente tras crear tarjetas**» y las tarjetas nuevas del mazo se reordenan por frecuencia unos 30 segundos después de crear la última tarjeta, así que no tienes que ejecutarlo a mano.
- **Backends compatibles**: AnkiConnect en un ordenador conectado a Anki de escritorio (la versión de AnkiConnect debe ofrecer la API nativa `scheduling.repositionNewCards`; las versiones antiguas muestran «Esta versión de AnkiConnect no puede reposicionar tarjetas nuevas»: actualiza AnkiConnect) y el [repaso de Fushi](/faq/srs.es) cuando es tu destino de creación. No está disponible al conectar con AnkiDroid / AnkiMobile; reordena en el ordenador después de que se sincronicen las tarjetas.

Los ajustes del propio repaso están en [¿Qué es el repaso de Fushi?](/faq/srs.es); para Anki, los ajustes recomendados (FSRS, cómo usar los botones) están en [¿Qué debo configurar en Anki tras conectarlo?](/faq/anki-basics.es)

## Problemas habituales

- **No hay frecuencia en la ventana emergente**: no hay ningún diccionario de frecuencia instalado, o está oculto; revisa el grupo «Frecuencia» en la gestión de diccionarios.
- **Algunas palabras no tienen frecuencia**: la lista no incluye la palabra, o recoge una grafía / lectura distinta de la que encontraste (habitual con grafías en kana y kanji variantes). Las tarjetas sin frecuencia van al final al reordenar.
- **El número avg está muy lejos del valor de un diccionario**: la media armónica se inclina hacia el rango menor (más común); toca la etiqueta para ver cada diccionario o desactiva «Agregar frecuencias de palabras».
- **El orden en Anki no cambió tras reordenar**: comprueba si las opciones del mazo usan un orden aleatorio de las tarjetas nuevas.
- **«Solo disponible con AnkiConnect.»**: estás conectado a AnkiDroid / AnkiMobile; hazlo en un ordenador conectado a Anki de escritorio o, con el repaso de Fushi, usa «Orden de las tarjetas nuevas → Por frecuencia».
