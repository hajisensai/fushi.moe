---
title: "¿Qué es el repaso de Fushi? ¿Puedo repasar sin Anki?"
description: "La repetición espaciada integrada de Fushi (la pestaña «Repaso») es la forma recomendada de repasar por defecto: mazos, programación con RWKV / FSRS-7 y sincronización entre dispositivos. Las tarjetas que creas pasan directamente al repaso sin instalar Anki, y puedes importar paquetes .apkg / .colpkg de Anki y archivos CSV / TSV / TXT. Incluido en las versiones estables desde la 3.4.0; Anki sigue disponible como alternativa."
category: "Repaso y creación de tarjetas"
order: 55.5
date: 2026-11-30
lang: es
---

Sí. Fushi tiene su propia repetición espaciada, la pestaña **Repaso** de la barra de navegación: las tarjetas que creas mientras buscas palabras van directamente a sus mazos y se programan con RWKV por defecto (puedes cambiar un mazo a FSRS-7 en sus ajustes). No hace falta instalar Anki ni configurar nada.

**El repaso de Fushi es la opción recomendada por defecto.** Anki sigue funcionando, para quienes ya lo usan o quieren repasar específicamente en AnkiDroid / AnkiMobile / Anki de escritorio; consulta «Si prefieres seguir usando Anki» al final.

## ¿Qué versiones lo incluyen?

**Las versiones estables lo incluyen desde la 3.4.0**, en las cinco plataformas (iOS incluido).

- **Instalación nueva**: la introducción tiene un paso «Cómo repasas», y **Repaso de Fushi** es la primera opción. Al elegirla se activa el módulo y se convierte en tu destino de creación de tarjetas; solo «Usar Anki en su lugar…» cambia a Anki, y el paso siguiente conecta Anki y elige un mazo y un tipo de nota (consulta [¿Cómo conecto Anki?](/faq/anki.es)).
- **Actualización desde una versión anterior**: el módulo de repaso empieza desactivado; activa «Repaso» en **Configuración → Navegación e inicio → Módulos de funciones**.

## ¿Qué cambia al pasar de la 3.3 a la 3.4?

- **Actualización de la biblioteca de repaso (protocolo 4)**: en el primer inicio tu biblioteca de repaso se convierte una sola vez al nuevo formato; se conservan tarjetas, historial y ajustes. En cuanto cualquier dispositivo con la 3.4 sincroniza con una ubicación de sincronización, las versiones anteriores dejan de sincronizar allí y no pueden abrir la biblioteca convertida: **actualiza todos los dispositivos y el servidor de Fushi a la vez**.
- **Cambian los gestos de repaso**: deslizar hacia abajo deshace; en el reverso, deslizar a la izquierda es Bien y a la derecha es Otra vez; tocar ya no da la vuelta a la tarjeta. Se conservan las asignaciones personalizadas.
- **Los límites diarios ahora cuentan repasos por defecto**: los mazos que contaban tarjetas reciben un aviso único, donde «Seguir contando tarjetas» mantiene el comportamiento anterior.
- **Cambio del modelo RWKV**: el modelo por defecto ahora es sm98; los mazos RWKV descargan los nuevos pesos y reproducen tu historial una vez.

## ¿Qué ofrece?

- **Funciona desde el primer momento**: hay un mazo predeterminado y el tipo de nota «Fushi Card» listos, y la frase, la captura y el audio de la creación de tarjetas van a la tarjeta como siempre.
- **Programación con RWKV (por defecto)**: una red neuronal estima, a partir de todo tu historial de repasos, cuánto recuerdas ahora cada tarjeta; se descarga un modelo pequeño la primera vez que se usa. El **Algoritmo de programación** de un mazo puede cambiarse a **FSRS-7**, que optimiza sus parámetros a partir de tu propio historial. Si no quieres cuatro botones, activa «Ocultar los botones ‘Difícil’ y ‘Fácil’».
- **Orden de presentación y límites diarios**: el **Orden de presentación** de un mazo es personalizable y puede mezclar repasos y tarjetas nuevas; la **Unidad del límite** de **Repasos por día** puede ser Repasos, Tarjetas o Minutos.
- **Tarjetas nuevas por frecuencia**: pon el **Orden de las tarjetas nuevas** de un mazo en «Por frecuencia» y las palabras comunes saldrán primero (usando el rango de frecuencia guardado en la tarjeta al crearla).
- **«Generar con TTS» en los campos de audio**: cuando una tarjeta no tiene audio, puedes sintetizarlo mientras editas la nota.
- **Busca palabras en la propia tarjeta de repaso**; la tarjeta sigue tu sistema de diseño actual.
- **Sincronización entre dispositivos**: los mazos y el progreso de repaso viajan con la sincronización, así que puedes repasar en el móvil y crear tarjetas en el ordenador; si ambos lados cambiaron la misma tarjeta, una página de conflictos te deja elegir. La pantalla de inicio del repaso también muestra los árboles de mazos de los dispositivos emparejados, y el [servidor de Fushi](/faq/server.es) también puede ejecutar el repaso de Fushi (repaso remoto, programación con RWKV).
- **Estadísticas**: el centro de estadísticas tiene una pestaña «Repaso», con calibración del modelo y gráficos UM+.
- **Copias de seguridad**: los datos de repaso se **respaldan automáticamente** tras los cambios, y puedes «Restaurar a este punto». Las copias se quedan en el dispositivo, así que guarda en otro lugar las importantes.

## ¿Adónde van las tarjetas creadas?

**Configuración → Creación de tarjetas → Destino de las tarjetas** es una cosa u otra: **Repaso de Fushi** (recomendado) o **Anki**. Una tarjeta va solo a uno de los dos; la barra superior de la ventana de búsqueda permite cambiarlo al momento.

## Ya tengo muchas tarjetas en Anki, o una lista de palabras

Usa **Importar** en la lista de mazos de la pestaña Repaso y elige un `.apkg` exportado de Anki, o una colección completa `.colpkg`:

- elige si importar la programación (historial de repasos, fechas de vencimiento) y la configuración de las preselecciones de mazo;
- Anki reemplazaría toda su colección con un `.colpkg`; **Fushi la fusiona en su lugar** y nunca borra ni reemplaza las tarjetas que ya tienes;
- también se conserva el historial de repasos de las tarjetas que ya borraste en Anki;
- tus propias listas de palabras pueden importarse desde **CSV / TSV / TXT**, asignando cada columna a un campo de la nota;
- a la inversa, **Exportar (.apkg)** devuelve tus tarjetas a Anki.

## Si prefieres seguir usando Anki

Puedes; Anki es ahora la alternativa. Deja (o pon) el destino de las tarjetas en **Anki**, o simplemente no actives el módulo de repaso, y todo funciona como antes. También puedes importar tus tarjetas al repaso de Fushi en cualquier momento, como en la sección anterior. Consulta [¿Cómo conecto Anki?](/faq/anki.es) y [¿Cómo uso Anki?](/faq/anki-basics.es).
