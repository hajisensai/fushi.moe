---
title: "Comment installer Fushi sur Android ? Quelle architecture d'APK choisir ?"
description: "Sur Android, téléchargez l'APK Android (arm64), celui de presque tous les téléphones, sous Android 8.0 ou version ultérieure. Les anciens appareils 32 bits prennent l'arm32, les émulateurs et tablettes x86 prennent le x86_64, et le canal de débogage n'a qu'un seul paquet arm64. Ensuite l'application vérifie elle-même les mises à jour et choisit le bon paquet pour votre appareil : vous pouvez regarder des animes, lire des light novels, chercher des mots, créer des cartes et les réviser tout de suite."
category: "Installation et configuration"
order: 41.2
date: 2026-11-30
lang: fr
---

Fushi pour Android n'est sur aucune boutique d'applications ; vous téléchargez l'APK depuis la [page de téléchargement](/fr/download) et vous l'installez. Le minimum est **Android 8.0 (API 26)** : les systèmes plus anciens ne peuvent pas l'installer (la version 3.4.1 a relevé ce seuil depuis Android 7.0 ; les appareils sous Android 7.x restent sur des versions antérieures).

## Quel APK télécharger ?

Sous « Stable », la page de téléchargement propose trois lignes Android. Elles ne diffèrent que par l'architecture du processeur :

| Ligne sur la page de téléchargement | Le nom du fichier se termine par | Pour qui |
|---|---|---|
| Android (arm64) | `-arm64-v8a.apk` | La plupart des téléphones |
| Android (arm32) | `-armeabi-v7a.apk` | Anciens appareils 32 bits |
| Android (x86_64) | `-x86_64.apk` | Émulateurs / tablettes x86 |

En cas de doute, choisissez **arm64** : les téléphones, tablettes et la plupart des liseuses à encre électronique de ces dernières années sont en ARM 64 bits. Ce n'est que s'il ne s'installe pas (le système indique qu'il est incompatible avec votre appareil, échoue à analyser le paquet, etc.) qu'il faut essayer l'arm32. Si vous exécutez Fushi dans un émulateur Android sur PC, choisissez x86_64.

Passez sur « Débogage » et Android n'a plus qu'**un seul paquet arm64** (nom de fichier se terminant par `-debug.apk`), donc il n'y a rien à choisir ; les anciens appareils 32 bits et les émulateurs x86 ne peuvent pas installer la version de débogage et doivent utiliser le paquet stable correspondant. Pour la différence entre les canaux, voir [Versions stable, bêta et de débogage](/faq/channels.fr).

## Étapes d'installation

1. Ouvrez la [page de téléchargement](/fr/download) dans le navigateur de votre téléphone et cliquez sur « Télécharger » sur la bonne ligne. La page télécharge par morceaux en parallèle et vérifie le SHA-256 ; « SHA-256 vérifié » signifie que le fichier est complet. Si la connexion est lente, utilisez plutôt le « lien direct GitHub » à côté ; voir [Le téléchargement est lent ou ne s'ouvre pas](/faq/download.fr). Vous pouvez aussi le télécharger sur un ordinateur et le copier sur le téléphone.
2. Ouvrez l'APK téléchargé. La première fois que vous installez une application depuis un navigateur ou un gestionnaire de fichiers, le système vous demande d'autoriser l'« installation d'applications inconnues » ; suivez l'invite pour l'activer, revenez et appuyez sur Installer. Les libellés varient selon les fabricants, et certains lancent une analyse de sécurité supplémentaire : choisissez de poursuivre l'installation.
3. Ouvrez Fushi. Le premier lancement démarre l'assistant d'accueil : choisissez la langue de l'interface et le thème, sélectionnez les fonctions voulues, téléchargez le pack recommandé et choisissez « Mode de révision » (par défaut, c'est la **Révision Fushi** : rien d'autre à installer, et les cartes que vous créez vont directement en révision ; pour continuer à utiliser Anki, appuyez sur « Utiliser Anki à la place… » et connectez AnkiDroid). Voir [J'ai fermé l'assistant d'accueil en cours de route. Comment le rouvrir ?](/faq/onboarding.fr)

Le pack recommandé (dictionnaires de japonais + bibliothèque audio de prononciation japonais / anglais) pèse environ 9,5 Go. Avant de le télécharger sur un téléphone, assurez-vous d'avoir la place nécessaire et, de préférence, d'être en Wi-Fi. Si vous apprenez une autre langue, vous pouvez l'ignorer et importer vos propres dictionnaires ; voir [Est-ce uniquement pour le japonais ?](/faq/languages.fr)

## Comment fonctionnent les mises à jour sous Android ?

Inutile de retourner à chaque fois sur la page de téléchargement. Fushi vérifie lui-même les nouvelles versions ; **Paramètres → Système et à propos → Mises à jour de l'application** propose :

- **Canal de mise à jour** : Stable / Bêta / Débogage.
- **Source de téléchargement préférée** : Automatique (recommandé) / Miroir Cloudflare / GitHub direct ; si celle que vous avez choisie est indisponible, l'application bascule automatiquement.
- **Vérifier les mises à jour** : vérifier tout de suite ; « Voir le journal des modifications » montre ce qui a changé dans chaque version.
- **Installer automatiquement les mises à jour** : si l'option est activée, une nouvelle version est téléchargée et l'installateur est lancé automatiquement.

Les mises à jour dans l'application **choisissent le paquet correspondant à l'architecture de votre appareil** : si vous avez installé l'arm64, vous continuez à recevoir de l'arm64, jamais le mauvais. La première fois que vous mettez à jour depuis l'application, le système affiche « Autoriser l'installation des mises à jour » : Android exige que chaque application qui installe des APK soit autorisée séparément. Autorisez Fushi à installer des applications dans les paramètres système, revenez et appuyez sur « Réessayer l'installation ».

## Est-ce que ça fonctionne sur les tablettes et les liseuses à encre électronique ?

Oui. Les tablettes Android utilisent le même APK ; la mise en page s'adapte à la largeur de l'écran, donc l'anime en paysage et la lecture sur deux colonnes fonctionnent. Avec un clavier ou une manette branchés, vous pouvez naviguer dans la plupart des pages avec les flèches et valider.

Sur les liseuses à encre électronique basées sur Android (Boox, iReader et similaires), pour les light novels et les mangas, allez dans **Paramètres → Apparence → Interface** et activez le « Mode e-ink » : un thème purement noir et blanc, sans animations et avec des surlignages en trait, qui réduit les rémanences lors du rafraîchissement de l'écran. Les paramètres de recherche proposent aussi « Défilement instantané de la fenêtre » ; ensemble, ils réduisent fortement les rafraîchissements. Ces appareils sont eux aussi le plus souvent en ARM 64 bits : prenez donc le paquet arm64 ; quelques modèles plus anciens sont en 32 bits : passez à l'arm32 si l'installation échoue.

## Questions fréquentes et pièges

- **Vous ne pouvez pas avoir la version stable et la version de débogage côte à côte.** C'est la même application (même nom de paquet) : installer la version de débogage remplace la stable en conservant vos données, et inversement.
- **Revenir à une version plus ancienne ne s'installe pas.** Android n'autorise pas l'installation d'un paquet dont le code de version est inférieur à celui déjà installé ; repasser d'une version de débogage récente à une version stable plus ancienne est donc refusé. La seule solution est d'exporter une sauvegarde dans **Paramètres → Sync et sauvegarde**, de désinstaller, d'installer la version plus ancienne et d'importer la sauvegarde. C'est précisément pourquoi il faut exporter une sauvegarde avant de changer de canal.
- **Désinstaller supprime vos données.** Sous Android, la base de données de Fushi (progression de lecture, historique d'étude, paramètres) ainsi que les dictionnaires et livres importés se trouvent dans le stockage propre à l'application et sont effacés à la désinstallation ; seuls les fichiers d'origine que vous avez référencés directement depuis le stockage du téléphone, comme les vidéos, restent où ils sont. Faites toujours une sauvegarde avant de désinstaller, ou configurez la sauvegarde cloud / la sauvegarde par [interconnexion](/faq/interconnect.fr).
- **Où se trouve la bibliothèque** : par défaut dans le stockage interne de l'application, hors de portée des gestionnaires de fichiers et des applications de nettoyage (la base de données a toujours été interne). La version 3.4.0 plaçait la bibliothèque des nouvelles installations dans le stockage externe `Android/data/…/files/data`, un dossier que les gestionnaires de fichiers, les ordinateurs et les applications de nettoyage peuvent supprimer par erreur ; depuis la 3.4.1, elle est de nouveau interne, et les installations dont la bibliothèque est encore externe reçoivent une seule fois, sur la page d'accueil, une invitation à la remettre dans le stockage interne, ou vous pouvez la déplacer plus tard dans **Paramètres → Stockage**. Pour les livres dont les fichiers ont déjà été perdus, réimporter les fichiers d'origine les restaure sur place depuis la 3.4.2, avec la progression et les statistiques intactes.
- **Ouvrir depuis d'autres applications** : dans un gestionnaire de fichiers, un navigateur ou une application de messagerie, « Ouvrir avec » Fushi ou « Partager » un EPUB / PDF / TXT / CBZ vers Fushi, et il est importé et ouvert immédiatement.
- **Quelle révision utiliser** : par défaut, c'est la révision intégrée de Fushi ; voir [Puis-je réviser sans Anki ?](/faq/srs.fr) **Si vous préférez continuer avec Anki** : sur Android, cela signifie AnkiDroid. Installez d'abord AnkiDroid depuis votre boutique d'applications, puis appuyez sur « Utiliser Anki à la place… » dans l'assistant d'accueil, ou passez « Destination des cartes » sur Anki dans **Paramètres → Création de cartes**, et connectez-le ; voir [Comment connecter Anki ?](/faq/anki.fr)
- **Fonctions réservées au bureau** : la capture de texte / de voix de galgames est réservée à Windows ; sur un téléphone, vous pouvez jouer aux jeux de votre PC grâce au [streaming de jeux](/faq/game-streaming.fr). Si votre bibliothèque est volumineuse et que vous ne voulez pas la réimporter sur le téléphone, faites de l'ordinateur un hôte d'[interconnexion Fushi](/faq/interconnect.fr) et parcourez-la et lisez-la en streaming depuis le téléphone.

Pour les autres plateformes, voir [Comment installer Fushi sur Windows ?](/faq/windows-install.fr) et [Comment installer la version iOS, et pourquoi certaines fonctions manquent-elles ?](/faq/ios-limits.fr) ; pour une comparaison de toutes les plateformes, voir [Quelles plateformes sont prises en charge ?](/faq/platforms.fr)
