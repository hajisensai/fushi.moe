---
title: "Regarder un anime en streaming ou le télécharger dans Fushi ? Que choisir, et comment obtenir des sous-titres japonais ?"
description: "Streaming : installez une extension de source vidéo et lancez la lecture. Téléchargement : ajoutez d'abord votre propre site BT ou indexeur Torznab, puis trouvez l'œuvre dans Parcourir → Découvrir, appuyez sur « Rechercher des ressources » et choisissez une sortie (ou demandez simplement à l'IA de la télécharger) ; lecture pendant le téléchargement, association automatique des sous-titres japonais Jimaku, abonnement aux nouveaux épisodes. Pour les recherches de mots et la création de cartes, le téléchargement est préférable. Disponible sur Windows, macOS, Linux et Android, pas sur iOS."
category: "Téléchargements"
order: 90
date: 2026-11-30
lang: fr
---

Il existe deux façons de regarder des animes dans Fushi, chacune avec son usage :

| | Streaming (extensions de source vidéo) | Téléchargement |
|---|---|---|
| Comment | Installer une extension de source vidéo Aniyomi, lancer la lecture | Trouver l'œuvre → choisir une sortie (BitTorrent) → télécharger → ajout à la bibliothèque |
| Sous-titres | Ceux du flux, pas forcément en japonais | Sous-titres japonais [Jimaku](https://jimaku.cc) associés automatiquement, épisode par épisode |
| Bibliothèque / hors ligne | Peut être ajouté à la bibliothèque ou téléchargé | Dans la bibliothèque, regroupé par série, métadonnées récupérées automatiquement |
| Nouveaux épisodes | À vérifier à la main | Abonnez-vous : les nouveaux épisodes se téléchargent et se rangent tout seuls |
| Idéal pour | Jeter un œil rapidement | Immersion sérieuse + création de cartes |

Si vous apprenez le japonais et voulez toucher les mots et créer des cartes, **téléchargez d'abord** : la vidéo brute avec les sous-titres Jimaku est la combinaison la plus fluide pour les recherches et les cartes. Le streaming est détaillé dans [Comment regarder un anime en streaming via une source vidéo ?](/faq/anime-online.fr) ; la suite porte sur le téléchargement.

**Windows, macOS, Linux et Android ; la version iOS n'a ni recherche ni téléchargement, en raison des règles de l'App Store.**

## D'abord, ajouter une source de ressources

Fushi **n'intègre aucun site BT** : avant de télécharger, vous lui indiquez où chercher. Allez dans **Paramètres → Services en ligne → Indexeurs de ressources**, puis, sous « Sites BT », appuyez sur « Ajouter un site BT » avec l'adresse d'un site que vous utilisez (Fushi détermine comment le rechercher lors de l'ajout ; pour les sites qu'il ne reconnaît pas, vous pouvez coller une règle d'analyse), ou connectez Jackett / Prowlarr sous « Indexeurs Torznab ». Si vous avez mis à jour depuis une ancienne version, les anciennes sources intégrées ont été converties automatiquement en vos propres sites BT. Les détails sont dans [l'article sur BitTorrent](/faq/bittorrent.fr).

## Trouver l'œuvre

Barre du bas **Parcourir → Découvrir** (l'onglet « Découvrir » de la bibliothèque vidéo fonctionne de la même façon) : recherchez des films, séries et animes, ou choisissez parmi les sélections populaires, les animes de la saison ou le calendrier de diffusion. Sur la page d'une œuvre :

- **Rechercher des ressources** : Fushi interroge les sites BT et indexeurs Torznab que vous avez ajoutés avec le titre original / les alias de l'œuvre (chaque site BT peut être réglé pour couvrir animes, films, séries, etc.). Les résultats sont regroupés en « versions » par groupe de sortie et résolution ; passez à « Toutes les sorties » pour la liste brute.
- **S'abonner** : pour une série en cours de diffusion, suivez les nouveaux épisodes du groupe de sortie et de la résolution de votre choix.
- **Rechercher des sous-titres** : cherchez les sous-titres de cette œuvre séparément.
- **⋯ → Demander à l'IA de télécharger une œuvre** : une phrase suffit pour que l'IA trouve l'œuvre et choisisse une sortie — voir [Qu'est-ce que le téléchargement par IA ?](/faq/ai-download.fr).

Quand vous complétez les épisodes manquants d'une collection déjà dans votre bibliothèque, ou que vous téléchargez depuis les « œuvres liées », la boîte de dialogue **Téléchargement d'anime** s'ouvre : choisissez l'œuvre sur AniList et les « Termes de recherche BT » sont remplis avec son titre original ; les résultats peuvent être filtrés par **Brut / Traduit en anglais / Non anglais** (choisissez brut pour le japonais), limités à **Fiables uniquement** et triés par **Sources / Date de publication / Taille** ; les packs de saison sont marqués « Lot ».

Si rien ne ressort, ce sont généralement les termes de recherche — voir [Impossible de trouver un anime ?](/faq/search-tips.fr).

## Télécharger

Choisissez une sortie et lancez le téléchargement ; la tâche rejoint la file d'attente, avec la progression dans **Parcourir → Téléchargements**. libtorrent est intégré, aucun client séparé n'est nécessaire ; vous pouvez aussi connecter qBittorrent et utiliser « Envoyer le téléchargement » pour lui confier les tâches.

- **Lecture pendant le téléchargement** : dès qu'une tâche démarre, elle peut être rangée et lue depuis la bibliothèque vidéo.
- Les téléchargements terminés sont ajoutés automatiquement, regroupés par série / dossier, avec les métadonnées associées.
- L'envoi (seeding) est désactivé par défaut ; pour redonner à l'essaim, activez « Activer l'envoi / seeding » dans les paramètres de téléchargement.
- Vous avez un lien magnet ou un fichier torrent ? Appuyez sur **Ajouter une tâche** en haut à droite de **Parcourir → Téléchargements** : collez le lien magnet ou « Choisir un fichier torrent » ; sur ordinateur, vous pouvez aussi glisser un fichier `.torrent` dans la fenêtre.
- Avec l'[interconnexion Fushi](/faq/interconnect.fr) configurée, « Télécharger sur » peut pointer vers l'hôte de l'interconnexion : votre ordinateur ou serveur Fushi télécharge alors à la place du téléphone.

## Sous-titres

Choisissez **Inclure les sous-titres** (ou « Sous-titres requis ») et Fushi associe les sous-titres japonais de la série sur Jimaku, en appariant les fichiers aux épisodes une fois le téléchargement terminé ; si la vidéo contient déjà une piste de sous-titres intégrée, le décalage est aussi corrigé automatiquement à partir d'elle. Il vous faut d'abord une clé d'API Jimaku dans **Paramètres → Services en ligne → Sources de sous-titres** (gratuite sur le site de Jimaku). Les épisodes non associés peuvent être complétés à la main.

Une fois les sous-titres en place, touchez les mots pendant la lecture pour les rechercher et le plus pour créer une carte ; la carte contient l'image et l'audio de cette réplique.

## Abonnements

**Abonnez-vous** depuis la page de l'œuvre ou les résultats de recherche : « En cours » vérifie périodiquement les nouveaux épisodes et, en cas de résultat, les met en file, les télécharge et les range ; « Unique » ne récupère que le lot actuel. L'état de chaque épisode se trouve dans **Parcourir → Téléchargements → Abonnements**.

Vous avez déjà des fichiers vidéo ? Inutile de chercher : importez-les dans la bibliothèque vidéo depuis un dossier local ou une source distante comme WebDAV.
