---
title: "Fushi stable, bêta ou debug : quelle version reçoit les nouveautés en premier ?"
description: "Les versions stables sont testées et sortent toutes les quelques semaines : c'est le choix recommandé pour un usage quotidien. Les builds debug sont produits automatiquement après chaque fusion de code ; les nouvelles fonctions et corrections y arrivent donc en premier, mais elles ne sont pas entièrement testées. La bêta est une préversion publiée à la main avant une version stable. La page de téléchargement propose Stable et Debug ; une fois installé, vous pouvez passer de l'une à l'autre dans Paramètres → Système et à propos → Mises à jour de l'application → « Canal de mise à jour »."
category: "Installation et configuration"
order: 42
date: 2026-11-30
lang: fr
---

Pour un usage quotidien, installez **Stable**. Si vous voulez les nouveautés dès qu'elles existent et que signaler un bug ne vous dérange pas, installez **Debug**. Le haut de la [page de téléchargement](/fr/download) permet de basculer entre ces deux canaux.

| | Stable | Bêta | Debug |
|---|---|---|---|
| Provenance | Un lot de changements testé, publié à la main toutes les quelques semaines | Une préversion publiée à la main avant la prochaine stable | Construit automatiquement après chaque fusion, presque tous les jours |
| Nouvelles fonctions | Attendent la prochaine stable | Une étape devant la stable | **Arrivent ici en premier** |
| Stabilité | A passé une série de tests | Presque finale, en période d'essai | Pas entièrement testé ; vous pouvez tomber sur un bug introduit hier |
| Où l'obtenir | Page de téléchargement, « Stable » | Passer à « Bêta » dans l'application | Page de téléchargement, « Debug », ou passer à « Debug » dans l'application |
| Pour qui | Ceux qui veulent regarder et lire tranquillement | Ceux qui veulent la prochaine version tôt sans mettre à jour chaque jour | Ceux qui veulent les nouveautés tout de suite et signaleront les bugs |

Les numéros de version debug contiennent `debug` (par exemple `3.4.2-debug.33327`) ; ceux des bêtas contiennent `beta`.

## Changer de canal

- **Avant l'installation** : choisissez « Stable » ou « Debug » en haut de la [page de téléchargement](/fr/download), puis téléchargez le paquet pour votre plateforme. Debug n'a qu'un seul paquet arm64 sur Android, voir [Comment installer Fushi sur Android ?](/faq/android-install.fr) ; sur iOS, les deux canaux passent par TestFlight.
- **Après l'installation** : allez dans **Paramètres → Système et à propos → Mises à jour de l'application** et choisissez « Stable », « Bêta » ou « Debug » sous « Canal de mise à jour » ; « Vérifier les mises à jour » cherche ensuite de nouvelles versions sur ce canal. Le Flatpak Linux suit la branche que vous avez installée : pour changer de canal, installez l'autre branche, voir [Fushi fonctionne-t-il sous Linux ?](/faq/linux.fr).

Exportez une sauvegarde dans **Paramètres → Sync et sauvegarde** avant de changer. Normalement vos données sont conservées, mais un build debug a peut-être déjà mis à niveau le format de la base de données ; les anciens builds stables ne peuvent pas ouvrir une base mise à niveau, et les mises à jour dans l'application ne vous ramènent jamais vers une telle version. Après un retour de Debug vers Stable, vous n'aurez donc souvent aucune mise à jour avant la prochaine version stable ; sur Android, vous ne pouvez pas non plus installer une version plus ancienne par-dessus une plus récente : pour revenir en arrière, il faut sauvegarder, désinstaller, installer l'ancienne version, puis importer la sauvegarde.

## Conseils pour les utilisateurs de debug

- Quand la FAQ indique qu'une fonction est « réservée à debug », elle n'est pas encore arrivée en stable ; la prochaine version stable l'intégrera automatiquement.
- Un problème ? Vérifiez d'abord que vous avez le dernier build : les bugs de debug sont souvent corrigés le lendemain, donc mettez à jour et réessayez.
- Lors d'un signalement, indiquez la version (Paramètres → Système et à propos → À propos) et les étapes pour reproduire le problème ; le plus simple est d'utiliser « Commentaires » dans l'application, voir [Où signaler un bug ?](/faq/feedback.fr).
- Une sauvegarde ne fait jamais de mal : exportez-en une dans Paramètres → Sync et sauvegarde, ou activez la synchronisation cloud / [Fushi Interconnect](/faq/interconnect.fr).
