---
title: "¿Qué hace mejor la programación de RWKV? ¿Por qué las tarjetas siguen volviendo y los repasos se acumulan?"
description: "RWKV es el programador predeterminado del repaso de Fushi. Predice el recuerdo claramente mejor que FSRS y SM-2 y no necesita entrenar parámetros. Tarjetas que se repiten todo el día, sin espacio para tarjetas nuevas, miles de repasos justo después de cambiar: casi siempre la retención objetivo está demasiado alta (por ejemplo, copiando el 90 % predeterminado de Anki). Este artículo explica por qué y qué cambiar."
category: "Repaso y creación de tarjetas"
order: 55.6
date: 2026-11-30
lang: es
---

Los mazos del [repaso de Fushi](/faq/srs.es) se programan por defecto con **RWKV**. Este artículo explica primero por qué lo recomendamos a todo el mundo y luego responde a las preguntas que más se repiten después de cambiar.

## ¿Por qué RWKV en lugar de FSRS o SM-2?

**RWKV sigue a tu cerebro**: aprende de todo tu historial de repasos cómo recuerdas y cómo olvidas, mientras que FSRS y SM-2 calculan los intervalos con una fórmula escrita de antemano.

Un programador tiene una sola tarea: **adivinar correctamente si todavía recuerdas una tarjeta ahora mismo**. Si acierta, nunca se te escapan las tarjetas que necesitas y las que ya sabes no se vuelven a machacar en balde. El benchmark público [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark) compara algoritmos con los historiales de repaso de diez mil usuarios reales de Anki. En la tabla que incluye los repasos del mismo día (519 millones de repasos en total):

| Algoritmo | Log Loss (menor es mejor) | AUC (mayor es mejor) |
|---|---|---|
| **RWKV** | **0.2660** | **0.8450** |
| FSRS-7 (optimizado con tus datos) | 0.3206 | 0.7475 |
| FSRS-7 (parámetros predeterminados) | 0.3399 | 0.7283 |
| FSRS-6 (optimizado con tus datos; el FSRS de Anki, desactivado por defecto y que se activa en lo más hondo de las opciones del mazo) | 0.3842 | 0.6830 |
| SM-2 (lo que Anki usa por defecto)¹ | 0.8144 | 0.5605 |

<p class="table-note">¹ Las tablas del README de srs-benchmark no incluyen SM-2. Esta fila se calcula a partir de los resultados por usuario de su repositorio (<code>result/SM2-short-secs.jsonl</code>), ponderados por número de repasos. El método difiere ligeramente del de las filas anteriores, pero la diferencia es demasiado grande para cambiar la conclusión.</p>

> Si no activas FSRS tú mismo, Anki sigue programando con SM-2: una fórmula fija de hace más de 30 años que no aprende nada de tu historial.

**No hay comparación.** Al pasar de su 6.ª a su 7.ª generación, FSRS ganó 0.065 de AUC; RWKV supera a FSRS-7 por 0.098, una vez y media lo que ganó toda una generación de FSRS, y su ventaja en Log Loss también se acerca a una generación entera. FSRS sigue ajustando los parámetros de una fórmula generación tras generación; RWKV toma un camino totalmente distinto: en lugar de ajustar una curva de olvido por tarjeta, una red neuronal lee directamente todo tu historial de repasos.

De dónde viene la diferencia:

- **Lee todo tu historial, no solo esta tarjeta.** FSRS guarda dos o tres números por tarjeta (estabilidad, dificultad) y solo mira los repasos de esa tarjeta. RWKV es una red neuronal que lee en orden todos los repasos que has hecho y sigue la pista de la tarjeta, de sus tarjetas hermanas de la misma nota, del mazo y de cómo te ha ido últimamente en conjunto. Un bajón reciente, un mazo difícil en general, una tarjeta hermana de la misma palabra que acabas de fallar: todo cuenta.
- **Sin entrenamiento, preciso desde el primer día.** FSRS necesita suficientes repasos tuyos antes de poder optimizar sus parámetros y, hasta entonces, funciona con los valores predeterminados. Los pesos de RWKV se entrenaron con miles de otros usuarios; en el benchmark anterior **nunca vio a los usuarios con los que se evaluó**, y aun así es más preciso que FSRS optimizado con los datos de esos mismos usuarios.
- **También predice bien los repasos del mismo día.** La ventaja de RWKV es mayor en la tabla con repasos del mismo día: cuándo vuelve una tarjeta fallada se calcula a partir de su estimación de recuerdo, no de pasos de aprendizaje fijos.
- **Se adapta a cómo vas hoy.** Cada respuesta lo actualiza, y cómo respondes a otras tarjetas cambia cuándo vuelve una tarjeta; las fechas de vencimiento no quedan fijadas en el momento en que respondes.
- **También mira cuánto tardaste.** Un «Bien» lento y dubitativo y un «Bien» instantáneo no son lo mismo para él.

El modelo predeterminado de Fushi es uno más pequeño de la misma línea, dimensionado para ahorrar memoria en los teléfonos (sus autores midieron un Log Loss de unos 0.277 con usuarios no vistos, el mismo nivel que la tabla; los conjuntos de prueba son distintos, así que las cifras no son directamente comparables). Calcula resultados idénticos bit a bit en las cinco plataformas, de modo que los dispositivos que sincronizan el mismo historial de repasos construyen la misma cola.

Los inconvenientes, dichos con claridad:

- Las tarjetas de repaso **no tienen una fecha de vencimiento fija**; cuándo aparecen cambia con tu estado general, así que «cuántas tengo mañana» es menos evidente que con FSRS.
- **La retención objetivo significa algo distinto que en FSRS, y copiar tu ajuste de FSRS puede hacer que los repasos exploten en muy poco tiempo**; la mayoría de las preguntas siguientes vienen de aquí.
- **Predicciones precisas no significan menos repasos.** El benchmark solo mide lo bien que cada algoritmo adivina, así que RWKV no puede subir su puntuación programando repasos extra. Tampoco promete menos repasos que FSRS, y no existe una conversión del tipo «RWKV al 80 % equivale a FSRS al 80 %».

## ¿Cómo decide RWKV qué tarjetas mostrar?

Entiende esto y el resto de la página se sigue solo:

1. Cada vez que construye la cola, RWKV calcula para cada tarjeta de repaso **la probabilidad de que la respondas bien ahora mismo** (su recuerdo).
2. Se muestran las tarjetas cuyo recuerdo está **en la retención objetivo o por debajo**, empezando por la más baja; las demás no. **Ignora las fechas de vencimiento.**
3. Una tarjeta que ya respondiste hoy vuelve solo tras **5 respuestas a otras tarjetas del mismo grupo de mazos y 30 segundos** (los valores predeterminados de «Repeticiones el mismo día»).
4. Por defecto va **primero los repasos y luego las tarjetas nuevas**: las nuevas solo llegan cuando se acaban los repasos.
5. «Repasos por día» es el punto de parada de hoy, contado por defecto en respuestas.

La clave es el punto 1: la estimación de recuerdo de RWKV **no empieza en el 100 % y decae.** Incluso justo después de acertar, estima el recuerdo cerca de tu tasa real de acierto en tarjetas como esta.

## Las mismas doce tarjetas vuelven todo el día y nunca llego a las nuevas. ¿Por qué?

Casi siempre porque **tu retención objetivo es mayor que tu tasa real de acierto en esas tarjetas**.

Qué hacer:

1. **Pon la retención objetivo entre el 60 y el 80 %.** El beneficio del 90 % es sobre todo psicológico: rara vez te encuentras una tarjeta que no recuerdas, así que te preguntas menos si le pasa algo a tu memoria o a la app. Pero no recordar de dos a cuatro tarjetas de cada diez al repasar es normal y debe ocurrir: es justo el momento adecuado para repasar. Si recuerdas absolutamente todas las tarjetas, estás repasando demasiado pronto y gastando más tiempo del necesario.
2. **Pon «Tarjetas nuevas y repasos» en «Mixta» o «Nuevas primero»** (ajustes del mazo) para que sigan saliendo tarjetas nuevas en los días de muchos repasos. Los mazos RWKV no recortan las tarjetas nuevas por la carga de repasos; siempre muestran el total de «Tarjetas nuevas por día».
3. **Trata «Repasos por día» como el punto de parada de hoy**: para cuando lo alcances y deja el resto para mañana.
4. Para esa tarjeta que simplemente no consigues recordar, **Suspéndela** o **Elimínala**. Todos los mazos tienen unas pocas tarjetas que nunca se quedan; es normal y le pasa a todo el mundo.

## ¿Es porque solo pulso «Bien» y nunca «Fácil»?

**Básicamente no.** RWKV aprende de tus propios hábitos con los botones: si solo usas «Otra vez» y «Bien», te lee a través de esos dos botones. Por eso Fushi ofrece «Ocultar los botones ‘Difícil’ y ‘Fácil’»: usar solo dos botones está perfectamente bien. La regla es **pulsa «Bien» si lo recordaste y «Otra vez» si no**. No pulses «Fácil» solo para que una tarjeta desaparezca; hace que te sobrestime. Del mismo modo, **no uses «Difícil» en lugar de «Otra vez»**: «Difícil» significa que lo recordaste con esfuerzo. Si pulsas «Difícil» cuando en realidad fallaste la tarjeta, el modelo pensará que la recordaste.

El verdadero motivo por el que las tarjetas siguen volviendo está en la sección anterior.

## Pulso mucho «Otra vez». ¿RWKV piensa que soy malo y me ahoga en repasos?

A medias. Además de cada tarjeta, RWKV también sigue el mazo entero y tu rendimiento global reciente. Muchos «Otra vez» en un mazo le dicen que el mazo es difícil en general, así que **el recuerdo de las demás tarjetas de ese mazo también se estima más bajo**, más tarjetas caen por debajo del objetivo y los repasos aumentan.

No te está castigando; está estimando con honestidad que ahora mismo tu probabilidad de acertar estas tarjetas es baja. Pulsa «Otra vez» cuando falles. Pulsar «Bien» para reducir la carga hace que sus estimaciones sean erróneas y se te escaparán tarjetas justo cuando necesitan repaso. Sobre la carga de trabajo en sí, mira la sección anterior.

## Con FSRS dos «Bien» terminan una tarjeta por hoy. ¿Por qué RWKV la sigue mostrando tras cuatro o cinco?

Con FSRS una tarjeta termina por hoy por los **pasos de aprendizaje**: unos cuantos «Bien» la llevan por los pasos, se gradúa y se programa para dentro de días. Es una regla fija, sin relación con si de verdad la sabes.

En el momento de graduarse, la curva de olvido de FSRS empieza en el 100 %: no tiene en cuenta si la tarjeta es difícil ni si de verdad la has aprendido. Unos días después bien puedes fallarla igualmente; simplemente hoy no lo ves.

RWKV no usa pasos. Estima con honestidad cuán probable es que sigas acertando la tarjeta un poco más tarde. Mientras esa estimación esté por debajo del objetivo, la tarjeta puede volver el mismo día (cada vez con al menos 5 respuestas a otras tarjetas y 30 segundos de separación). Si todavía la ves tras cuatro o cinco «Bien», significa que, hasta donde puede saber, de verdad aún no la tienes.

Así que la raíz del problema no es el algoritmo, sino esas pocas tarjetas: demasiado difíciles, demasiado parecidas a otras o con una frase de ejemplo floja. En vez de bajar la retención objetivo una y otra vez, ocúpate de las tarjetas: **Suspéndelas**, **Elimínalas** o rehazlas con un ejemplo mejor. Mantén la retención objetivo entre el 60 y el 80 %.

Además, para los mazos RWKV se recomienda dejar vacíos los **Pasos de aprendizaje** y los **Pasos de reaprendizaje** y dejar que RWKV decida cuándo vuelve una tarjeta fallada; los mazos que trajeron pasos de un preajuste de Anki muestran una advertencia en los ajustes.

## Acabo de cambiar a RWKV (o he abierto la app hoy por primera vez) y aparecieron cientos o miles de repasos. ¿Qué pasó?

RWKV **ignora las fechas de vencimiento antiguas**. En el momento en que cambias, todas las tarjetas de repaso con recuerdo por debajo del objetivo pasan a ser elegibles a la vez, incluidas las que FSRS había programado para dentro de días o semanas. Cuanto mayor es la retención objetivo, más aparecen de golpe. Por eso quienes cambiaron con el 80 % se sorprendieron con la cantidad de repasos.

Qué hacer:

- Primero baja la retención objetivo al 60–80 %; la cifra baja de inmediato.
- Mantén el límite diario de repasos (200 respuestas por defecto) y para cada día cuando lo alcances. El atraso se despeja en unos días y las tarjetas del principio son siempre las que más probablemente olvidarás.
- «Repasos mínimos al día» (40 por defecto en mazos nuevos) completa los repasos cuando RWKV cree que lo recuerdas todo; no tiene relación con una avalancha repentina.

## El número de pendientes cambia tras cada respuesta y a veces sube. ¿Por qué?

Es lo esperado. El número de pendientes es **una instantánea del momento actual**: tras cada respuesta, RWKV vuelve a estimar el recuerdo de tus demás tarjetas a partir de cómo fue esa respuesta («Actualizar la cola de RWKV cada N respuestas» en los ajustes del mazo vale 1 por defecto, así que se recalcula en segundo plano tras cada respuesta y las nuevas estimaciones se aplican desde la siguiente tarjeta). Si respondes mejor de lo esperado, algunas tarjetas suben por encima del objetivo y salen solas de la cola; si respondes peor, más tarjetas caen por debajo y entran.

Por eso 3000 pendientes no significan que tengas que responder 3000 veces para vaciarlas: pueden bajar mucho más rápido que una por respuesta, o subir en su lugar. Un salto de 1000 a 3000 tampoco quiere decir que tu carga real se haya triplicado.

Toma el número de pendientes como una guía, no como una cifra que debas dejar en cero hoy: para al llegar a «Repasos por día» y deja el resto para mañana. Repasar menos puede significar recordar una proporción menor de tus tarjetas; cómo equilibrar el tiempo de repaso y la retención lo decides tú.

## Lo recuerdo todo, ¿por qué siguen saliendo tarjetas?

Revisa **Repasos mínimos al día** en los ajustes del mazo: hasta que hayas repasado esa cantidad hoy, completa con las tarjetas de menor recuerdo aunque todas estén por encima del objetivo. Los mazos nuevos usan 40 por defecto (una quinta parte del límite diario de repasos); ponlo en 0 si no lo quieres.

## La probabilidad de recuerdo de una tarjeta está por debajo de la retención objetivo, pero no sale. ¿Es normal?

Normalmente, sí. Revisa primero estos casos:

- **No estás mirando la probabilidad de recuerdo de RWKV.** La «Retención» de «Explorar» se calcula con la curva de olvido de FSRS (el estado de memoria FSRS-7 que se mantiene actualizado en segundo plano), no con RWKV. Los mazos RWKV solo ordenan según la estimación del propio RWKV, y las dos pueden ser muy distintas: FSRS puede decir 60 % mientras RWKV estima 85 %. Los números de RWKV están en el panel RWKV de la página de inicio, en «Recuerdo ahora mismo» y «Por debajo del objetivo».
- **Ya la respondiste hoy.** «Repeticiones el mismo día» retiene la tarjeta hasta que haya 5 respuestas a otras tarjetas en los mazos con la misma configuración y pasen 30 segundos. Si solo falta tiempo, saldrá sola; si aún faltan respuestas, responde primero otras tarjetas.
- **Ya agotaste los «Repasos por día» de hoy** (el límite de un mazo superior también cuenta). Las tarjetas que cumplen salen de menor a mayor recuerdo, y las que quedan fuera del límite esperan a mañana.
- **La tarjeta está suspendida o enterrada** («Suspender» / «Enterrar hasta mañana»): no sale por muy bajo que sea su recuerdo.
- **Estás repasando otro mazo.** Un repaso iniciado desde un submazo solo muestra tarjetas de ese submazo.

## «Por debajo del objetivo» en la página de inicio no coincide con el número de pendientes del mazo, y dos dispositivos difieren en una o dos tarjetas, ¿por qué?

«Por debajo del objetivo» en el panel RWKV de la página de inicio es **cuántas tarjetas están por debajo del objetivo ahora mismo**: una medición. El número de pendientes del mazo es **lo que realmente está en cola hoy**: suma las tarjetas añadidas por «Repasos mínimos al día» y resta las tarjetas que acabas de responder y están esperando y las que recorta el límite diario. Los dos números están pensados para diferir.

Cuando dos dispositivos difieren en una o dos tarjetas, suele ser una tarjeta justo sobre la línea del objetivo que una diferencia mínima de tiempo hace cruzar. Comprueba también que ambos dispositivos usan el mismo **Tamaño del modelo** en los ajustes del mazo.

## ¿RWKV lee lo que hay en mis tarjetas?

No. Solo lee tus registros de repaso: qué botón pulsaste, cuánto tiempo pasó desde el repaso anterior, cuánto tardaste en responder, si la tarjeta estaba en aprendizaje o en repaso, y a qué tarjeta, nota, mazo y preajuste pertenece cada respuesta. El texto, las imágenes y el audio de tus tarjetas nunca se le entregan.

Tampoco «entrena» en tu dispositivo. Los pesos del modelo se entrenaron de antemano; Fushi solo lee tu historial de repasos para actualizar su idea de tu memoria. Así que no hay que esperar a que reúna datos suficientes ni a que te «aprenda» primero.

## ¿Los repasos de un mazo afectan a otros mazos?

Sí. RWKV lee todos los repasos de todos los mazos del mismo perfil y sabe de qué mazo y de qué preajuste viene cada uno. Eso le permite usar tu estado general (por ejemplo, una mala racha reciente en todo) y aun así distinguir un mazo difícil de uno fácil. También es la razón por la que pulsar mucho «Otra vez» baja el recuerdo de otras tarjetas del mismo mazo, como se describe arriba.

Es parte de por qué es preciso y, normalmente, no necesitas separar nada. Si de verdad quieres que dos conjuntos de tarjetas no se afecten en absoluto, ponlos en perfiles distintos: cada perfil tiene sus propias tarjetas, su propio historial de repasos y su propio estado de RWKV.

## Si vuelvo a FSRS-7 por ahora, ¿pierdo algo?

No. Los mazos RWKV mantienen al día en segundo plano el estado de memoria FSRS-7 y la fecha de vencimiento de cada tarjeta, así que al cambiar el **Algoritmo de programación** del mazo a FSRS-7 se programa a partir de esas fechas. Tu historial de repasos se conserva por completo y, si vuelves a RWKV, lo recalcula todo a partir de él.

## Ajustes recomendados de un vistazo

| Ajuste (ajustes del mazo) | Recomendación | Por qué |
|---|---|---|
| Retención objetivo | 60–80 %; no uses el 90 % predeterminado de Anki | El recuerdo de RWKV no empieza en 100 % y decae; incluso justo después de una respuesta correcta se sitúa cerca de tu tasa real de aciertos. Si pones el objetivo por encima, las tarjetas que acabas de responder siguen por debajo, el mismo grupo vuelve una y otra vez y los repasos se disparan. Olvidar de dos a cuatro de cada diez al repasar es el ritmo normal |
| Repasos por día | 200 respuestas por defecto, 10 veces las tarjetas nuevas por día predeterminadas (20); si cambias el límite de tarjetas nuevas, escala este con la misma proporción | El número de pendientes de RWKV cambia al responder y siempre hay tarjetas que caen por debajo del objetivo, así que sin tope podrías seguir sin parar. El límite es el punto de parada de hoy: las tarjetas salen de menor a mayor recuerdo; para al alcanzarlo y deja el resto para mañana |
| Pasos de aprendizaje / Pasos de reaprendizaje | Déjalos vacíos | Los pasos son una regla fija: responde suficientes veces y la tarjeta se gradúa. Por lo general solo los usan los planificadores por fecha de vencimiento como FSRS. RWKV estima por su cuenta cuándo debe volver una tarjeta fallada; dejar los pasos vacíos le entrega ese momento por completo |
| Repasos mínimos al día | 40 por defecto, una quinta parte del límite diario de repasos. Hasta que hayas hecho esa cantidad de repasos hoy, se completa con las tarjetas de menor recuerdo aunque todas estén por encima del objetivo; pon `0` si no lo quieres | RWKV solo actualiza sus estimaciones con respuestas nuevas. Justo después de despejar un atraso, por ejemplo, puede mostrar apenas una docena o dos de tarjetas al día; si respondes muy pocas, no recibe información nueva y las tarjetas siguientes tampoco aparecen. Responder cada día al menos 25–50 tarjetas de menor recuerdo le da una muestra fresca, y las tarjetas que necesitan repaso empiezan a salir |
