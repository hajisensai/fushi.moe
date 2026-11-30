---
title: "¿Puede Fushi sincronizar lo que veo y leo con AniList, MangaBaka y Bangumi? ¿Cómo activo el seguimiento de medios y qué se sube?"
description: "Sí. El «Seguimiento de medios» es un módulo opcional añadido en Fushi 3.4 y está desactivado por defecto. Actívalo en Ajustes → Navegación e inicio → Módulos de funciones y luego inicia sesión en Bangumi, AniList o MangaBaka en Ajustes → Seguimiento de medios. A partir de ahí, los episodios que veas y los capítulos o tomos de manga y novelas que leas en Fushi se envían automáticamente a tus listas en esos sitios. Tu dispositivo habla directamente con los sitios, los inicios de sesión se guardan cifrados en el dispositivo y las obras marcadas como privadas nunca se suben. Los tres sitios funcionan en Windows, macOS, Linux y Android; en iOS solo está disponible Bangumi."
category: "Instalación y configuración"
order: 57.95
date: 2026-11-30
lang: es
---

Sí. Si llevas el registro de los anime que ves y los libros que lees en Bangumi, AniList o MangaBaka, el módulo **Seguimiento de medios** añadido en la 3.4 puede actualizar esas listas por ti. Termina un episodio, un capítulo o un tomo en Fushi y el progreso se envía automáticamente a tu lista en esos sitios, así que no tienes que actualizarla a mano.

Es un **módulo opcional y está desactivado por defecto**. Mientras esté desactivado, no se envía nada a ninguno de estos sitios.

## Qué sitios y qué se registra

| Sitio | Qué puede registrar | Tipos activados por defecto | Inicio de sesión |
|---|---|---|---|
| **Bangumi** (bgm.tv) | Anime, manga, novelas, juegos | Todos | Token de acceso personal |
| **AniList** | Anime, manga, novelas ligeras | Anime | Registra una sola vez tu propio cliente de la API de AniList y pega el token de la página de autorización |
| **MangaBaka** | Manga, novelas | Manga, novelas | Token de acceso personal |

En «Sitios por tipo de contenido» eliges, para cada tipo de medio, qué sitios con sesión iniciada reciben tu progreso. Por ejemplo, el anime podría ir solo a AniList mientras que el manga va tanto a Bangumi como a MangaBaka.

Lo que se envía es **hasta dónde has llegado**: episodios en el anime, capítulos o tomos en el manga y las novelas, además del estado de la lista (viendo, completado, etc.). Fushi sigue siempre unas cuantas reglas:

- **El progreso nunca retrocede**: si un sitio ya muestra más progreso que Fushi, no se reduce.
- **Cuidado con «completado»**: una entrada solo se marca como completada cuando la has terminado en Fushi y se ha alcanzado el total de episodios o tomos del sitio. Las entradas que ya estén marcadas como completadas o en repetición en el sitio conservan su estado.

## Cómo activarlo

1. Ve a **Ajustes → Navegación e inicio → Módulos de funciones** y activa «Seguimiento de medios».
2. En **Ajustes → Seguimiento de medios** (en el grupo «Conexiones»), inicia sesión:
   - **Bangumi**: sigue el enlace a bgm.tv, crea un token de acceso personal con permiso de escritura y pégalo.
   - **AniList**: AniList solo emite tokens a clientes de API registrados, y Fushi no incluye uno propio. La primera vez, registra un cliente en AniList (cualquier nombre, con la URL de redirección `https://anilist.co/api/v2/oauth/pin`) e introduce su ID de cliente en Fushi. Fushi abrirá entonces la página de autorización de AniList; apruébala y pega de vuelta el token que muestra la página. El ID de cliente se recuerda, así que para volver a iniciar sesión más adelante solo necesitarás un token nuevo.
   - **MangaBaka**: inicia sesión en mangabaka.org, abre Settings › API and apps, crea un token de acceso personal (empieza por `mb-` y solo se muestra una vez) y pégalo.
3. Después, simplemente mira y lee como de costumbre.

Bangumi es «Integrado en Fushi: puedes desactivarlo, pero no quitarlo». AniList y MangaBaka son «Incluido con Fushi: puedes desactivarlo o quitarlo», así que puedes «Quitar» los que no quieras y «Volver a añadir» más tarde si cambias de opinión. Una vez instalados pero antes de iniciar sesión, muestran «Sin usar hasta que inicies sesión» y mientras tanto no se envía nada.

## Cómo se vinculan tus obras con las entradas de los sitios

Fushi tiene que saber qué entrada del sitio corresponde al anime que estás viendo o al libro que estás leyendo antes de poder enviar nada.

- **Vínculos automáticos**: cuando una obra ha sido [obtenida](/faq/scraping.es) y tiene un ID de base de datos de anime, o su título es lo bastante claro, Fushi la vincula mientras ves o lees y muestra un aviso que puedes «Revisar» o deshacer. No se envía nada hasta que ese aviso se cierra. Cuando vinculas a mano, al hacer clic en un resultado de búsqueda se vincula y, de nuevo, no se envía nada mientras aún puedas deshacerlo.
- **Las obras sin coincidencia** aparecen en «Necesita atención» en **Ajustes → Seguimiento de medios → «Página de seguimiento»**, cada una con su motivo («No hay información obtenida con la que buscar coincidencias», «Varias coincidencias posibles», «El último envío falló», etc.). Ábrela para buscar por título, ID o enlace y vincularla a mano.
- **Libros y manga**: el menú de la tarjeta del libro tiene «Seguir», que muestra o cambia la entrada a la que está vinculado un tomo y qué número de tomo cuenta como. La página de una serie de manga guarda el vínculo de toda la serie, así que los tomos que añadas más tarde también se cuentan.
- **Colecciones con varias temporadas**: los sitios de seguimiento listan cada temporada como una entrada distinta, así que primero divide la colección por temporadas en su página y vincula cada temporada.

Para dejar una obra fuera, usa «No seguir» (o «No seguir la serie»). Pasa a «Ignorados» y nunca más se enviará ni se vinculará automáticamente.

La página de seguimiento tiene cuatro pestañas: **Necesita atención**, **Vinculados**, **Actividad** (las últimas 500 actualizaciones enviadas, de la más reciente a la más antigua) e **Ignorados**. Las actualizaciones fallidas se quedan en cola y se vuelven a enviar cuando se recupera la conexión o cuando inicias sesión de nuevo. También puedes pulsar «Sincronizar ahora».

## Privacidad: adónde van los datos

- **Solo a los sitios en los que inicias sesión**: tu dispositivo envía las peticiones directamente a las API de Bangumi / AniList / MangaBaka y nada pasa por un servidor de Fushi (Fushi no tiene servidor propio). Los plugins de AniList y MangaBaka se ejecutan en un entorno aislado en tu dispositivo y solo pueden acceder a los dominios de los sitios que declaran, que se muestran al instalarlos.
- **Los inicios de sesión se quedan en tu dispositivo**, guardados cifrados, y se borran al quitar el plugin o cerrar sesión.
- **Solo se envían el progreso y el estado**: qué entrada, hasta qué episodio / capítulo / tomo has llegado y el estado de la lista. Tus notas, búsquedas y tarjetas nunca se envían.
- **Las obras privadas nunca se suben**: el progreso de las obras que marques como **Privado** en «Privacidad» de la obra o de la colección no se envía a estos sitios, y esas obras tampoco se usan para buscar coincidencias.
- **Puedes parar cuando quieras**: con el módulo «Seguimiento de medios» desactivado, no se registra ni se envía nada. Tus vínculos, actualizaciones en cola e inicios de sesión se conservan, así que al volver a activarlo retomas donde lo dejaste. Cuando desvinculas una obra o quitas un plugin, **el progreso ya enviado se queda en el sitio**; bórralo tú mismo allí si quieres que desaparezca.

Para saber qué más guarda Fushi en tu dispositivo y si se sube algo, consulta [¿dónde se guardan mis datos?](/faq/data.es).

## Diferencias entre plataformas

- **Windows, macOS, Linux, Android**: los tres sitios funcionan, y «Instalar desde archivo» añade plugins de seguimiento de terceros para otros sitios (instala solo plugins de personas de confianza).
- **iOS**: las normas de la App Store no permiten ejecutar plugins, así que allí solo está disponible el Bangumi integrado (introduce el token de acceso y pulsa «Conectar y verificar»). En iOS no hay AniList, ni MangaBaka, ni instalación de plugins; consulta [las limitaciones de iOS](/faq/ios-limits.es) para saber por qué.
