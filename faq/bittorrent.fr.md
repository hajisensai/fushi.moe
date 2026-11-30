---
title: "Qu'est-ce que BitTorrent, et comment Fushi l'utilise-t-il pour télécharger des animes ? Faut-il un client séparé ?"
description: "BT, c'est le téléchargement sans serveur central : tous ceux qui téléchargent un fichier le partagent avec tous les autres ; le torrent / lien magnet est la carte d'identité du fichier, et plus il y a de seeders, plus le téléchargement est rapide. Fushi intègre un moteur libtorrent sous Windows, macOS, Linux et Android, donc aucun client séparé n'est nécessaire, et il peut aussi piloter un qBittorrent externe ; les recherches passent par les sites BT et indexeurs Torznab que vous ajoutez vous-même (Fushi ne fournit aucun site BT), et les téléchargements terminés reçoivent automatiquement sous-titres, scraping et rangement en bibliothèque."
category: "Téléchargements"
order: 95
date: 2026-11-30
lang: fr
---

## Ce qu'est le BT

Un téléchargement classique, c'est « un serveur envoie, vous recevez ». Le **BT** (BitTorrent) inverse la logique : **il n'y a pas de serveur, tous ceux qui téléchargent le fichier en ce moment envoient aux autres.** Chaque morceau reçu peut être retransmis immédiatement ; vous prenez un petit peu à des dizaines de personnes et vous assemblez le fichier entier.

Quelques termes :

- **Torrent (.torrent) / lien magnet (magnet:)** : ce n'est pas le fichier lui-même mais sa « carte d'identité » : nom, taille et somme de contrôle de chaque morceau. Avec elle, vous retrouvez les personnes qui possèdent le fichier. Un lien magnet condense ces informations en une seule ligne de texte, plus facile à partager qu'un fichier .torrent.
- **Seeding (partage)** : rester en ligne après avoir terminé et continuer à envoyer. Plus de **seeders** = plus rapide ; une ancienne version avec 0 seeder ne bouge pas.
- **Leeching / ratio de partage** : télécharger sans envoyer, c'est du leeching ; ratio de partage = envoyé ÷ téléchargé. Le BT ne vit que de l'envoi mutuel.
- **Tracker** : le serveur « annuaire » qui aide à trouver des pairs ; le **DHT** est la méthode sans tracker où les pairs s'interrogent entre eux ; avec les deux activés, vous trouvez le plus de monde.
- **Site d'index / site BT** : un site web qui liste les torrents existants sans stocker les fichiers. **Torznab** est une API d'index unifiée dans laquelle des outils comme Jackett / Prowlarr traduisent des centaines de sites d'index.
- **Redirection de ports (UPnP / NAT-PMP)** : permet au routeur de rediriger les connexions entrantes vers vous afin que les autres puissent se connecter directement ; le téléchargement fonctionne sans, mais plus lentement.
- **IPv6** : le système d'adressage plus récent. En IPv4, la plupart des gens sont derrière un routeur et ne peuvent pas se joindre sans redirection de ports ; en IPv6, chaque appareil a une adresse publique et les seeders se connectent directement : activer l'IPv6 fait généralement apparaître toute une foule de seeders supplémentaires.

Le BT n'est qu'un protocole de transport ; ce qui est transporté est une autre affaire : c'est pareil que vous récupériez une image Linux ou un épisode d'anime.

## Ce que Fushi intègre

Vous n'avez pas besoin d'un client de téléchargement séparé ; toute la chaîne est dans l'application :

| Maillon | Dans Fushi |
|---|---|
| Moteur de téléchargement | **libtorrent intégré** (Windows / macOS / Linux / Android) ; ou un **qBittorrent externe** (via sa WebUI) |
| Sources de recherche | Les **sites BT** et **indexeurs Torznab** (Jackett / Prowlarr) que vous ajoutez vous-même ; Fushi ne fournit aucun site BT |
| Identification de la série | AniList pour trouver la série, AniDB pour confirmer son identité ; termes de recherche préremplis à partir des titres originaux / alias |
| Sous-titres | Choisissez « Inclure les sous-titres » pour associer des sous-titres japonais sur **Jimaku** ; OpenSubtitles et SubDL sont aussi branchés |
| Rangement | Téléchargement terminé → organisation et renommage → sous-titres → [scraping](/faq/scraping.fr) → vidéothèque, le tout automatiquement |
| Nouveaux épisodes | **Abonnements** : vérifiés toutes les 15 minutes, les nouveaux épisodes se téléchargent tout seuls |
| Livres audio | Les téléchargements du catalogue de livres audio utilisent le même moteur, puis sont associés à des fichiers d'alignement de la bibliothèque de matériaux |
| Interconnexion | Les abonnements et téléchargements peuvent « s'exécuter sur l'hôte », c'est-à-dire être confiés au PC ou NAS qui exécute fushi_server |

## Comment l'utiliser

### Moteur intégré : ajoutez une source et c'est parti

Le moteur lui-même ne demande aucune configuration ; il suffit d'ajouter d'abord une source de recherche, comme décrit dans « Indexeurs Torznab et sites BT ». Ensuite, dans la barre du bas, **Parcourir → Découvrir**, trouvez l'œuvre, appuyez sur **Rechercher des ressources** sur sa page et téléchargez une version : elle est mise en file d'attente (progression dans **Parcourir → Téléchargements**). La première fois, on vous demande si vous voulez **activer l'envoi / seeding** : désactivé par défaut ; activé, il consomme votre bande passante montante mais ménage mieux l'essaim.

- **Lecture pendant le téléchargement** : dès qu'une tâche démarre, elle peut être rangée en bibliothèque et ouverte depuis la vidéothèque.
- Vous avez un lien magnet ou un fichier .torrent ? **Ajouter une tâche** en haut à droite de **Parcourir → Téléchargements** : collez le lien magnet ou « Choisir un fichier torrent » ; sur ordinateur, vous pouvez aussi glisser un `.torrent` dans la fenêtre.
- Les détails de la tâche affichent les pairs, l'état du tracker et la durée de seeding.

Détails d'utilisation (filtre brut, Fiables uniquement, lots, abonnements) : [Regarder un anime en streaming ou le télécharger ?](/faq/anime-download.fr)

### qBittorrent externe

Si vous avez déjà une machine toujours allumée qui fait tourner qBittorrent (typiquement un NAS) et voulez qu'elle se charge du téléchargement :

Dans **Paramètres → Téléchargements → Moteur et partage**, réglez le moteur de téléchargement sur **qBittorrent externe**, saisissez l'**URL WebUI qBittorrent** (par ex. `http://192.168.1.10:8080`), le nom d'utilisateur et le mot de passe, et éventuellement une **catégorie qBittorrent** (les tâches de Fushi en sont marquées pour les distinguer dans qB).

Quand qBittorrent tourne sur une autre machine, les chemins qu'il voit diffèrent de ceux de cet appareil ; configurez donc les **mappages de chemins qBittorrent** : faites correspondre la racine de téléchargement de qB (disons `/downloads`) à un emplacement accessible depuis cet appareil (`\\nas\downloads` ou un lecteur monté) pour que Fushi retrouve les fichiers et les range une fois terminés.

Les résultats de recherche proposent aussi **Envoyer le téléchargement** pour confier une tâche directement à qB ; le reste du processus est identique.

### Réglages du moteur et du partage

Tout se trouve dans **Paramètres → Téléchargements → Moteur et partage** :

- **Envoi / seeding** : interrupteur, limite d'envoi, limite de ratio de partage, limite de durée de seeding : activez-le pour rendre la pareille ; il s'arrête tout seul à la limite.
- **Limites de débit** : téléchargement / envoi en Ko/s ; par défaut, elles **ne s'appliquent pas sur le réseau local** (les pairs de l'interconnexion vont à pleine vitesse).
- **Port d'écoute** (6881 par défaut), redirection de ports **UPnP / NAT-PMP**, **DHT**, **Découverte locale de pairs (LSD)** : les valeurs par défaut sont raisonnables ; si vous voyez peu de connexions, vérifiez si le routeur bloque le port.
- **Anti-leech** : bannit les clients qui ne font que télécharger ou qui falsifient leur progression.
- **Abonnement aux trackers** : indiquez l'URL d'une liste de trackers et les nouvelles tâches reçoivent ces trackers ; utile pour les anciennes versions avec peu de seeders.
- **Limite mémoire**, **max. de téléchargements / seeds actifs** : réduisez-les sur téléphone.

### Indexeurs Torznab et sites BT

Fushi ne fournit aucun site BT ; vous ajoutez vous-même chaque source de recherche dans **Paramètres → Services en ligne → Indexeurs de ressources** :

- **Sites BT** : appuyez sur « Ajouter un site BT » et saisissez l'adresse du site ; Fushi détermine à l'ajout comment l'interroger. Sous « Utiliser pour », cochez ce que couvre le site (animes, films, séries, mangas, romans, livres audio, jeux) et essayez « Tester la recherche ». Les sites qui exigent une connexion acceptent un cookie de connexion ; pour les sites que Fushi ne reconnaît pas, collez une « Règle d'analyse » (« Comment écrire une règle » propose un modèle).
- **Indexeurs Torznab** : « Ajouter un indexeur », puis saisissez l'endpoint et la clé d'API de Jackett / Prowlarr, éventuellement des identifiants de catégories et une priorité. Les clés ne sont jamais exportées avec les sauvegardes et sont synchronisées vers les appareils associés via l'interconnexion (désactivable).

Si vous avez mis à jour depuis une ancienne version, les anciennes sources intégrées ont été converties une fois en sites BT à vous (en conservant leur état activé / désactivé), et les abonnements continuent. Sans aucune source, la page d'une œuvre indique « Aucune source BT pour ce titre pour l'instant. Ajoutez une source BT pour rechercher des ressources. »

## Situations courantes

- **Ne télécharge pas / vitesse 0** : vérifiez d'abord les seeders : à 0, cherchez une autre version ; ensuite, si le routeur bloque le port d'écoute et si l'UPnP est activé ; essayez aussi d'activer un abonnement aux trackers. Un point facile à oublier : **l'IPv6 est désactivé**. Beaucoup de seeders ne sont aujourd'hui joignables qu'en IPv6 ; une fois l'IPv6 activé sur le routeur et sur le système (la plupart des fournisseurs le proposent), le nombre de seeders auxquels vous pouvez vous connecter est souvent multiplié, et les pairs IPv6 peuvent vous joindre sans aucune redirection de ports.
- **Rien trouvé** : vérifiez d'abord que vous avez ajouté un site BT / indexeur Torznab et que « Utiliser pour » du site inclut la bonne catégorie (un site coché uniquement pour les animes ne participe pas aux recherches de films) ; pour savoir comment formuler la requête, voir [Impossible de trouver un anime ?](/faq/search-tips.fr).
- **Échec de l'envoi vers qBittorrent** : adresse WebUI, identifiants, et si qB a l'« Interface utilisateur Web » activée ; sans mappages de chemins entre machines, les fichiers terminés restent introuvables.
- **Le seeding s'est arrêté après un renommage** : renommer / déplacer dans Fushi passe par le moteur et conserve le seeding ; renommer dans un gestionnaire de fichiers le casse.
- **iOS** : ni recherche ni téléchargement, d'après les règles de l'App Store (tout le module Parcourir est absent).
- **« Cette installation ne contient pas le runtime du moteur intégré »** : paquet incomplet ; réinstallez avec l'installateur complet ou passez à un qB externe.
