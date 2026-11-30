---
title: "Qu'est-ce que le scraping, et comment fonctionne celui de Fushi ?"
description: "Scraping = déterminer de quelle série provient un fichier d'après son nom, puis récupérer l'affiche, le synopsis, la note et la liste des épisodes depuis une base de données en ligne. Les sources vidéo réglées sur « Par œuvre » sont récupérées automatiquement — avec AniDB comme source principale par défaut (dans l'esprit de Shoko) et TMDB en complément, ou MAL / TMDB en principal si vous préférez — et tout ce qui est incertain attend sous « En attente de confirmation » que vous choisissiez. Les livres, mangas et jeux peuvent aussi récupérer couvertures et détails depuis Bangumi, MangaBaka, VNDB, DLsite et d'autres."
category: "Vidéo"
order: 85
date: 2026-11-30
lang: fr
---

## Ce qu'est le scraping

Vous avez sur votre disque un fichier nommé

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Pour un ordinateur, ce n'est qu'une chaîne de caractères. Le **scraping**, c'est : reconnaître d'abord, d'après le nom du fichier, qu'il s'agit de *Frieren : Au-delà de la fin du voyage*, épisode 1, puis récupérer depuis une base de données en ligne l'**affiche, le synopsis, la note, les listes de saisons et d'épisodes et les dates de diffusion** de la série, et les stocker en local. Ensuite, votre vidéothèque passe d'un tas de noms de fichiers à un mur de couvertures, et ouvrir une série vous donne le titre et la vignette de chaque épisode.

Le terme vient des logiciels de médiathèque comme Jellyfin / Plex / Kodi (un « scraper » gratte des informations sur des pages web) ; les bases de données sont des sites comme [TMDB](https://www.themoviedb.org/), [MAL](https://myanimelist.net/), [AniDB](https://anidb.net/), [Bangumi](https://bgm.tv/) et [VNDB](https://vndb.org/).

## Ce que Fushi récupère

| Type | Source de données | Ce que vous obtenez |
|---|---|---|
| **Vidéo** (anime, séries, films) | AniDB en premier par défaut (titres, plus reconnaissance optionnelle par empreinte de fichier), TMDB ajoute affiches et synopsis ; MAL ou TMDB peuvent être la source principale à la place | affiche, synopsis, note, listes de saisons / d'épisodes, infos de diffusion |
| **Livres, mangas** | Bangumi, MangaBaka, AniList, DLsite, openBD, NDL, Rakuten Books (nécessite votre propre ID d'application) | couverture (couvertures par tome pour les mangas) |
| **Jeux** (galgame) | VNDB, Bangumi, DLsite | couverture, synopsis, date de sortie et plus |

C'est pour la vidéo que le scraping compte le plus ; la suite de cet article parle surtout d'elle.

## Vidéo : automatique par défaut

Quand vous importez un dossier local, il y a deux façons de l'organiser :

- **Par œuvre** (par défaut) : reconnaît séries et épisodes d'après les noms de fichiers, puis associe les données de la série — **c'est ce mode qui fait du scraping**.
- **Par dossier** : une collection par sous-dossier de premier niveau, simple organisation. Pour les dossiers classés par difficulté, par cours ou par thème.

Avec « Par œuvre », Fushi lance le scraping dès la fin de l'analyse (« Récupérer après le scan » de la source et le réglage global « Récupérer automatiquement les infos de série » sont tous deux activés par défaut) ; les vidéos issues de téléchargements d'anime sont elles aussi récupérées avant d'entrer dans la vidéothèque (`téléchargement → rangement → sous-titres → scraping → vidéothèque`). Une étape de plus suit : **Récupérer automatiquement les sous-titres après la récupération** va chercher un sous-titre dans vos sources en ligne configurées pour les vidéos qui n'en ont toujours pas.

Le scraping fonctionne par **confiance** : seule une **correspondance exacte unique** pour le titre analysé est appliquée automatiquement ; s'il y a plusieurs candidats de même nom, ou aucun résultat des deux côtés, Fushi ne devine pas — l'élément passe sous **En attente de confirmation** pour que vous décidiez. La vidéothèque affiche une bannière « N œuvres nécessitent encore une confirmation d'identité » avec un bouton « Confirmer ».

## En attente de confirmation : choisir la série vous-même

Le panneau **Tâches en arrière-plan** de la page de la source vidéo comporte trois onglets : **Tâche actuelle / En attente de confirmation / Tâches récentes**. Sous « En attente de confirmation », ouvrez une série :

- **Par titre** : les résultats s'affichent avec couvertures et années ; en sélectionner un l'associe ;
- **Par ID** : choisissez MAL, film TMDB ou série TMDB, saisissez l'ID, ou collez simplement l'URL de la page officielle de l'œuvre.

Une série mal reconnue peut aussi être corrigée : menu de la collection → **Relancer le scraping des métadonnées et de la couverture** → choisissez la bonne entrée. Une association manuelle est protégée — les exécutions automatiques suivantes ne la modifieront pas ; les couvertures que vous avez définies vous-même (une image locale choisie, une affiche fournie avec le dossier) ne sont jamais écrasées non plus.

Si un épisode isolé tombe dans la mauvaise saison / le mauvais épisode, utilisez **Épingler à une saison/un épisode…** dans le menu de cet épisode ; l'épinglage est conservé à chaque scraping ultérieur. Plusieurs saisons mélangées dans une même collection ? Le menu de la collection propose **Diviser par saison**.

## Nommer les fichiers pour qu'ils soient reconnus

L'analyseur de noms de fichiers de Fushi suit la ligne de Jellyfin / anitomy : il retire les balises de fansub, la qualité et le codec, et comprend `S01E01`, `第2季`, `2nd Season`, `Season 2`. Une organisation fiable :

```
Anime/
  Sousou no Frieren/
    [VCB-Studio] Sousou no Frieren [01][Ma10p_1080p].mkv
    [VCB-Studio] Sousou no Frieren [02][Ma10p_1080p].mkv
  Hibike! Euphonium/
    Season 2/
      Hibike! Euphonium - 01.mkv
```

Quelques règles pratiques :

- **un dossier par série** ; le numéro de saison peut figurer seulement dans le sous-dossier (`Season 2` / `S02` / `第2季`) ;
- **complétez les numéros d'épisode avec des zéros** (`01`, pas `1`) — savoir si `Show 2.mkv` est la saison 2 ou l'épisode 2 relève du pile ou face, même si pour un lot comme `Show 1 … Show 12` dans un même dossier, Fushi déduit les numéros d'épisode en comparant les fichiers voisins ;
- **utilisez le titre original ou le titre anglais officiel** plutôt qu'un surnom que vous avez inventé ;
- si un nom de fichier n'est pas reconnu et que vous ne voulez pas le renommer, utilisez les **Règles d'identification** (ci-dessous) ou activez la reconnaissance de fichiers d'AniDB.

## Réglages avancés

La source principale, les mots d'identification et la langue des métadonnées se trouvent dans **Paramètres → Vidéo → Vidéothèque** ; le compte AniDB et la clé d'API TMDB dans **Paramètres → Services en ligne → Récupération des métadonnées** ; et chaque source a ses propres **Paramètres de récupération de source** :

- **Source principale des métadonnées** : AniDB par défaut (identification par empreinte + XML anime), avec saisons et épisodes organisés à la façon d'AniDB et TMDB en complément permanent ; on peut choisir MAL (via Jikan) ou TMDB à la place. Quand la source principale n'a pas de correspondance exacte unique ou est indisponible, une autre source prend automatiquement le relais. Changer de source principale ne ré-identifie pas les œuvres déjà reconnues. La langue des métadonnées (synopsis, langue des affiches TMDB) se règle par source.
- **Règles d'identification** : réécrivent les noms de fichiers avant la reconnaissance, une règle par ligne — le blocage est une simple expression régulière ; le remplacement s'écrit `A => B` ; le décalage d'épisodes `avant <> après >> EP+1` (par exemple pour ramener à 1 une deuxième saison numérotée à partir de 13).
- **Identifier les fichiers avec AniDB ED2K** : identifie la série et l'épisode d'après l'empreinte du fichier sur AniDB — fonctionne quel que soit l'état du nom de fichier. L'interrupteur est activé par défaut, mais ne s'exécute qu'une fois renseignés votre nom d'utilisateur AniDB, votre mot de passe et la **clé d'API UDP AniDB** (à définir vous-même dans votre profil AniDB → Paramètres → Compte). Seuls la taille et l'empreinte du fichier sont envoyées, la connexion UDP est chiffrée de bout en bout et la clé elle-même ne quitte jamais votre appareil. « Tester la connexion AniDB » vérifie la configuration.
- **Clé d'API TMDB** : une clé est intégrée ; saisissez la vôtre uniquement si le scraping tombe en panne ou si vous voulez votre propre quota.
- **Politique d'écriture NFO et images** : les données récupérées peuvent être écrites sous forme de fichiers `.nfo` et `poster.jpg` à côté des vidéos — Jellyfin / Kodi lisent le même format. Par défaut « Uniquement si manquant » ; les fichiers tiers et ceux que vous avez modifiés sont protégés et jamais écrasés.
- **Champs verrouillés** : verrouillez le titre, la couverture et d'autres champs dans les détails de l'œuvre pour qu'un nouveau scraping conserve vos valeurs.
- **Effacer tous les enregistrements de récupération** : supprime les détails, les associations et les NFO / couvertures générés par Fushi ; les fichiers vidéo, la progression de lecture et les sous-titres restent.

## Livres, mangas, jeux

- **Livres / mangas** : **Rechercher la couverture en ligne** dans la boîte de dialogue de modification : choisissez une source et cherchez par titre / auteur (openBD exige un ISBN), puis « Utiliser » le bon résultat ; pour les mangas, MangaBaka propose aussi des couvertures par tome.
- **Jeux** : **Récupérer les métadonnées** dans le menu de la carte interroge VNDB / Bangumi / DLsite avec le nom actuel dès l'ouverture ; le champ de recherche accepte aussi l'ID d'une source (par exemple un numéro RJ de DLsite) pour cibler l'entrée exacte, et les jeux dont le nom de dossier contient un numéro RJ sont récupérés directement avec ce numéro. Les candidats s'affichent avec leur couverture, et « Utiliser » écrit couverture et synopsis ensemble.
- **Conservateur de bibliothèque** (depuis la 3.4.0) : « Ranger toute la bibliothèque maintenant » complète les métadonnées et couvertures manquantes, range les collections et relie une même œuvre à travers les médias, en rassemblant les correspondances incertaines dans une liste d'attente unique. Certaines étapes utilisent le fournisseur que vous avez attribué sous « Paramètres › IA » et lui envoient titres, auteurs, années et données similaires ; sans IA, seules les étapes sans IA s'exécutent.
- **Tout récupérer** dans le menu de la bibliothèque s'exécute en lot : les vidéos sont notées d'après le titre, l'année et plus ; les livres et jeux exigent une correspondance de titre unique et exacte pour être appliqués automatiquement ; le reste passe en attente de confirmation.

## Avec l'interconnexion

Quand un téléphone lit des vidéos distantes depuis un hôte PC, les données récupérées par l'hôte font foi et se synchronisent automatiquement avec le téléphone ; pour une série pas encore récupérée, le téléphone peut choisir **Scraper sur l'hôte** ou **Scraper en local et réécrire sur l'hôte**. Voir [Fushi Interconnect](/faq/interconnect.fr).

## Situations courantes

- **Mauvaise série reconnue** : choisissez-la manuellement sous « En attente de confirmation » / relancez le scraping ; pour un nom de fichier qui échoue sans cesse, ajoutez une règle d'identification.
- **Une série éclatée en plusieurs** : généralement une notation de saison / d'épisode incohérente dans les noms de fichiers (`S02E01` ici, `- 13` là) — uniformisez-la ou utilisez la règle de décalage d'épisodes ; épinglez les épisodes isolés avec « Épingler à une saison/un épisode… ».
- **Affiche dans la mauvaise langue** : changez la « Langue des métadonnées » de la source.
- **La recherche échoue / limitation de débit** : AniDB et MAL (via Jikan) limitent tous deux le débit, et AniDB bannit temporairement les clients qui interrogent trop souvent ; un scraping en masse un peu lent est donc normal ; s'il n'arrive pas à se connecter pour le moment, réessayez un peu plus tard.
- **Scraping ou « synchronisation Bangumi »** : le scraping fait entrer des données ; la synchronisation Bangumi envoie votre progression de visionnage / de lecture vers votre compte Bangumi.
