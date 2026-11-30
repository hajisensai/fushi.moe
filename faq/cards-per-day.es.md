---
title: "¿Cuántas tarjetas nuevas al día? ¿Cuánto debo repasar? ¿Qué hago con una acumulación?"
description: "Si creas tarjetas mientras ves anime, bastan de 5 a 20 tarjetas nuevas al día y de 15 a 30 minutos de repaso, y una retención objetivo del 70–80 % reduce notablemente la carga de repaso. Las tarjetas nuevas determinan tu carga de repaso dos o tres semanas después, y tener demasiadas es la razón principal por la que la gente abandona el repaso; con una acumulación, pausa las tarjetas nuevas y redúcela un poco cada día. Vale para el repaso integrado de Fushi y para Anki."
category: "Método de aprendizaje"
order: 403
date: 2026-11-30
lang: es
---

Casi todos los que empiezan con la repetición espaciada ([repaso de Fushi](/faq/srs.es) o Anki) cometen el mismo error: en un día motivado añaden decenas o cien tarjetas nuevas, dos o tres semanas después cada sesión empieza con cientos de repasos pendientes, y un día simplemente dejan de abrir sus repasos. Esta página explica cuántas tarjetas añadir, cuánto tiempo repasar y cómo recuperarte cuando se ha acumulado un atraso. Los ajustes de programación están en [¿Qué es el repaso de Fushi?](/faq/srs.es) y [¿Qué hace mejor la programación RWKV?](/faq/rwkv.es) (para Anki, consulta [¿Cómo uso Anki?](/faq/anki-basics.es)); esta página trata solo del volumen.

## ¿Cuántas tarjetas nuevas al día?

**Se recomiendan de 5 a 20 tarjetas nuevas al día**, el mismo rango que da la [guía de inmersión](/es/immersion). Dónde caes depende del tiempo de repaso que puedas dedicar de forma fiable cada día:

- Poco tiempo o recién empezando: de 5 a 10.
- Cerca de media hora de repaso al día: de 10 a 20.
- Si quieres más: mantente estable uno o dos meses, mira dónde se estabiliza tu carga de repaso y sube poco a poco.

En los ajustes del mazo del repaso de Fushi esto es «Tarjetas nuevas por día» (en las opciones del mazo de Anki es Tarjetas nuevas/día, por defecto 20). Es un tope, no una cuota que debas cumplir: estudiar solo 5 hoy está perfectamente bien.

¿Por qué tanta moderación? Porque **el número de tarjetas nuevas no fija el trabajo de hoy, sino tu trabajo diario de las semanas siguientes.** Después de aprender una tarjeta, esta vuelve varias veces durante las próximas semanas, con intervalos crecientes. Cada tarjeta extra que añades hoy se convierte en una serie de repasos repartidos durante las próximas semanas. Por eso la carga de repaso siempre va dos o tres semanas por detrás de las tarjetas nuevas; cuando notas que «son muchos repasos», las tarjetas extra llegaron hace tiempo, y por eso demasiadas tarjetas nuevas son la razón por la que la mayoría abandona el repaso.

## ¿Cuánto debo repasar cada día?

**De 15 a 30 minutos al día, bien hechos.** Es mejor que una sesión ocasional de dos horas, porque la repetición espaciada depende de repasar el día en que toca; saltarse unos días perjudica mucho más que hacer un poco menos cada día.

Algunos hábitos prácticos:

- **Primero los repasos, después las tarjetas nuevas.** Despacha lo que toca y añade tarjetas nuevas solo si te quedan fuerzas.
- **En un mal día, solo cinco minutos.** Cinco minutos cuentan. Ir despacio no importa mientras no te caigas: cuando se rompe el hábito, retomarlo cuesta mucho más de lo que parece.
- **No te atasques al repasar.** «Otra vez» y «Bien» son los únicos botones que necesitas; si una tarjeta no te viene, pulsa Otra vez en lugar de mirarla fijamente durante medio minuto.
- **Vigila el tiempo por tarjeta.** Si una tarjeta tarda mucho de forma habitual, normalmente el problema es la propia tarjeta (frase demasiado difícil, definición demasiado larga), no tu memoria.

## Controla la carga con la retención objetivo

Los programadores tienen un ajuste de retención: el porcentaje de tarjetas que quieres recordar cuando aparecen. Cuanto más alto lo pongas, más a menudo vuelven las tarjetas y mayor es la carga; si lo bajas un poco, los intervalos se alargan y hay menos repasos, a costa de más tarjetas que no recuerdas cuando salen.

La guía de inmersión sugiere **fijarla entre el 70 y el 80 %**. El razonamiento: si aprendes mientras ves contenido, recibes muchísimo input fuera de tus repasos y te encontrarás muchas de estas palabras una y otra vez en series y libros, así que los repasos no tienen que mantener cada tarjeta con una tasa de recuerdo altísima por sí solos. Deja esa parte del trabajo al input y repasar será mucho más ligero. Cuando el programador se encarga, deja de editar el calendario a mano y confía en los intervalos que calcula.

**Repaso de Fushi** ([¿Qué es el repaso de Fushi?](/faq/srs.es)): «Retención objetivo» en los ajustes del mazo es este parámetro, y tanto RWKV (por defecto) como FSRS-7 (opcional) programan según él; «Tarjetas nuevas por día» está en la misma página. En los mazos FSRS-7 puedes activar «Ajustar las tarjetas nuevas a la carga de repaso» para que salgan menos tarjetas nuevas cuando hay mucho pendiente; los mazos RWKV no se ajustan a la carga y siempre muestran el límite completo de tarjetas nuevas, y una retención objetivo por encima de tu tasa real de aciertos hace que los repasos se disparen; consulta [¿Qué hace mejor la programación RWKV?](/faq/rwkv.es).

**Si prefieres seguir con Anki**: si aún usas el antiguo algoritmo predeterminado de Anki, lo primero es cambiar a **FSRS** (pasos en [¿Cómo uso Anki?](/faq/anki-basics.es)). FSRS predice cuándo olvidarás algo a partir de tu propio historial de repasos y logra la misma retención con menos repasos; en Anki el ajuste anterior se llama «retención deseada» (desired retention).

## Funciones de Fushi que ayudan a controlar el volumen

- **Las palabras comunes primero**: con el repaso de Fushi, pon el «Orden de las tarjetas nuevas» del mazo en «Por frecuencia» y las tarjetas nuevas saldrán según el rango de frecuencia guardado en cada tarjeta al crearla, con las palabras comunes primero. Así, la docena de tarjetas que aprendes cada día son siempre las palabras más comunes, y las raras pasan al final: aprenderlas después, o nunca, cuesta poco. Con Anki, «Reordenar tarjetas nuevas por frecuencia» en **Ajustes → Creación de tarjetas** reescribe el orden de aprendizaje de las tarjetas nuevas de un mazo para que las palabras comunes vayan primero; las tarjetas de repaso nunca se tocan. La fuente de frecuencia puede ser tus diccionarios de frecuencia instalados o el campo FreqSort de Lapis; puedes previsualizar antes y «Deshacer última reordenación» si hace falta, y con «Reposicionar automáticamente tras crear tarjetas» activado, Fushi reordena el mazo unos 30 segundos después de tu última tarjeta creada. Del lado de Anki ambas funciones solo funcionan con AnkiConnect (Anki de escritorio); además, si las opciones del mazo de Anki usan orden aleatorio de tarjetas nuevas, reordenar no tiene efecto: configura el orden de recopilación/clasificación de tarjetas nuevas como secuencial.
- **Creación de tarjetas por lotes** (Anki): al activarla, las tarjetas se guardan primero en el dispositivo y se envían juntas a Anki más tarde. Útil para crear tarjetas desde el móvil mientras ves algo y ocuparte de ellas luego en el ordenador, y para borrar tarjetas creadas por impulso antes de enviarlas.
- **Varias líneas en una tarjeta**: cuando una frase abarca varios subtítulos, selecciónalos a la vez en la lista de subtítulos y crea una sola tarjeta en lugar de varias.
- **Crea menos**: el control de volumen más eficaz ocurre en el momento de crear la tarjeta. Crea solo frases con exactamente una palabra desconocida y omite las que no entiendes en absoluto; consulta [¿Qué es el sentence mining?](/faq/sentence-mining.es)

## ¿Qué hago con una acumulación?

¿Se han acumulado cientos o miles de repasos? No entres en pánico ni borres el mazo para empezar de cero. Resuélvelo en este orden:

1. **Detén primero las tarjetas nuevas.** Pon por ahora el límite de tarjetas nuevas por día del mazo en 0, o deja de crear tarjetas en Fushi durante un tiempo. Mientras sigan llegando tarjetas nuevas, la acumulación solo crece.
2. **Fija una cantidad diaria de repaso** y despáchala a lo largo de varios días o una o dos semanas. Liquidar cientos de tarjetas en un día agota y invita a responder sin cuidado; basta con tu tiempo de repaso habitual.
3. **Haz primero las tarjetas vencidas más recientemente.** Las que llevan mucho vencidas probablemente ya están olvidadas y un día o dos más importan poco; las que acaban de vencer son las que más se benefician de un repaso a tiempo. Los mazos RWKV del repaso de Fushi ignoran las fechas de vencimiento y ya muestran primero las tarjetas que más probablemente olvidarás, así que ahí puedes saltarte este paso.
4. **Pulsa Otra vez cuando no lo recordaste.** Tras una acumulación, muchas tarjetas no se recordarán: es normal. No pulses Bien solo para dejar de verlas. El programador (RWKV, FSRS) reprograma según tus respuestas reales.
5. **Ocúpate de las tarjetas inútiles.** Si una tarjeta ya no parece valer la pena (demasiado rara, frase demasiado difícil, creada por error), suspéndela o elimínala en el repaso de Fushi (o en Anki) en lugar de gastar tiempo de repaso en ella.
6. **Recupera las tarjetas nuevas cuando se acabe la acumulación**, empezando más bajo que antes: si estabas en 20, empieza en 10 y súbelo cuando todo esté estable.

Una acumulación casi siempre viene de demasiadas tarjetas nuevas o de una pausa de unos días. Una vez resuelta, apunta a un poco cada día en lugar de volver a llenar el límite.

## Preguntas frecuentes

- **¿Los mazos prefabricados y mis propias tarjetas se cuentan por separado?** Cuéntalos juntos. Tanto si las tarjetas vienen de un mazo para principiantes como Kaishi como del mining de anime, mantén el total de tarjetas nuevas al día entre 5 y 20. Al principio el mazo prefabricado puede ocupar casi todas las plazas; cuando tengas el vocabulario básico, ve cediéndolas a tus propias tarjetas.
- **¿Puedo estudiar más los fines de semana?** Mira más y consigue más input, por supuesto, pero evita duplicar de golpe las tarjetas nuevas: volverán todas juntas en unos pocos días dos o tres semanas después.
- **¿Es normal que el tiempo de repaso siga creciendo?** Durante un tiempo al principio la carga de repaso sube junto con las tarjetas nuevas y luego se estabiliza poco a poco. Si sigue subiendo más de lo que puedes soportar, baja el límite de tarjetas nuevas.
