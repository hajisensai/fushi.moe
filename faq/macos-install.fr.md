---
title: "Comment installer Fushi sur macOS ? Fonctionne-t-il sur les Mac Intel ?"
description: "Fushi pour macOS ne prend en charge que Apple Silicon (série M) et exige macOS 13.4 ou version ultérieure ; les Mac Intel ne sont plus pris en charge. Décompressez le téléchargement, glissez-le dans Applications et, si Gatekeeper bloque le premier lancement, cliquez sur « Ouvrir quand même » dans Confidentialité et sécurité. Ensuite l'app se met à jour toute seule, et regarder des animes, lire, chercher des mots, créer des cartes et les réviser fonctionnent comme sur les autres plateformes."
category: "Installation et configuration"
order: 41.3
date: 2026-11-30
lang: fr
---

Vérifiez d'abord votre puce : Fushi pour macOS **ne prend en charge que Apple Silicon** (M1 / M2 / M3 / M4 et autres puces de la série M) — **les Mac Intel ne sont plus pris en charge**. Il faut **macOS 13.4 ou version ultérieure**.

Vous ne savez pas quel Mac vous avez ? Ouvrez le menu Pomme en haut à gauche → « À propos de ce Mac ». Si la ligne « Puce » indique Apple M…, c'est Apple Silicon ; si elle indique « Processeur Intel … », c'est un Mac Intel.

## Puis-je encore l'installer sur un Mac Intel ?

Depuis octobre 2026, l'app macOS elle-même et tous les composants natifs qui l'accompagnent (P2P d'interconnexion, moteur BitTorrent intégré, synchronisation Anki, ffmpeg allégé, environnement d'exécution des extensions Mihon, etc.) sont compilés uniquement pour arm64, et la chaîne de publication comporte une vérification qui s'assure qu'aucune autre architecture ne se glisse dans l'app. Les versions précédentes étaient des paquets universels contenant du code Intel et Apple Silicon ; cette branche est arrêtée. Les nouvelles versions ne s'ouvrent pas sur un Mac Intel, et les scripts de compilation se terminent par une erreur sur un hôte Intel, donc la compiler soi-même ne fonctionne pas non plus.

L'alternative pour les utilisateurs de Mac Intel est de faire d'un autre appareil leur appareil principal : les téléphones et les tablettes ([Android](/faq/android-install.fr) ou [iOS](/faq/ios-limits.fr)) fonctionnent tous les deux. Pour une grande bibliothèque, gardez-la sur un PC Windows ou dans le [serveur Fushi](/faq/server.fr) d'un NAS, et utilisez [Fushi Interconnect](/faq/interconnect.fr) pour la parcourir, la diffuser en streaming et synchroniser la progression depuis votre téléphone ou votre tablette. Notez que l'extension de navigateur de Fushi fonctionne avec l'app Fushi de bureau exécutée sur la même machine (les recherches utilisent les dictionnaires de l'app) ; elle n'aide donc pas non plus sur un Mac Intel ; voir [Comment chercher des mots dans le navigateur ?](/faq/browser-lookup.fr)

## Étapes d'installation

1. Sur la [page de téléchargement](/fr/download), choisissez « Stable » ou « Débogage » (voir [Versions stable, bêta et de débogage](/faq/channels.fr)) et cliquez sur « Télécharger » sur la ligne macOS. Cette ligne indique « Apple Silicon (série M) uniquement » ; vous obtenez un `.zip` dont le SHA-256 est vérifié à la fin du téléchargement.
2. Double-cliquez sur le zip pour extraire `fushi.app`. **Glissez-le dans le dossier Applications** avant de l'ouvrir, plutôt que de le lancer depuis Téléchargements : les mises à jour intégrées remplacent l'app où qu'elle soit, et Applications est l'endroit le plus simple pour cela.
3. Le premier lancement ouvre l'assistant d'accueil : choisissez la langue et le thème, sélectionnez les fonctionnalités, installez le pack recommandé et choisissez « Mode de révision ». Le choix par défaut est **Révision Fushi** : rien d'autre à installer, et les cartes que vous créez entrent directement en révision ; voir [Puis-je réviser sans Anki ?](/faq/srs.fr)
   - **Si vous préférez continuer avec Anki** : cliquez sur « Utiliser Anki à la place… » à cette étape, et l'étape suivante connecte Anki et choisit un paquet et un type de note (sur Mac, cela signifie Anki de bureau + le module AnkiConnect ; voir [Comment connecter Anki ?](/faq/anki.fr)).

Les versions récentes sur GitHub Releases proposent aussi, à côté du zip, un `.dmg` du même nom : ouvrez-le et glissez fushi.app sur l'icône Applications à côté. Il installe la même app.

## « Apple n'a pas pu vérifier… » au premier lancement : que faire ?

La version macOS n'est pas encore notariée par Apple (elle est signée ad hoc), donc Gatekeeper bloque le premier lancement avec « Apple n'a pas pu vérifier que « fushi.app » ne contient pas de logiciel malveillant susceptible d'endommager votre Mac ou de compromettre votre confidentialité ». Le paquet n'est pas endommagé ; il suffit de l'autoriser une fois, de l'une de ces deux façons :

1. Glissez fushi.app dans Applications et double-cliquez dessus une fois (il est bloqué). Ouvrez ensuite **Réglages Système → Confidentialité et sécurité**, faites défiler vers le bas, trouvez fushi, cliquez sur « Ouvrir quand même » et confirmez.
2. Ou exécutez ceci dans le Terminal :

   ```bash
   xattr -dr com.apple.quarantine /Applications/fushi.app
   ```

   Ensuite, double-cliquez comme d'habitude.

Il suffit de le faire une fois ; les mises à jour intégrées suivantes n'en ont plus besoin. Le dmg contient un fichier « 打开说明 How to open.txt » avec les mêmes étapes.

## Quelles autorisations système sont nécessaires ?

Fushi ne les demande que lorsque vous utilisez la fonctionnalité qui en a besoin ; si vous ne l'utilisez pas, vous n'avez rien à accorder :

- **Accessibilité** : la recherche hors de l'app (sélectionner du texte dans une autre app et appuyer sur le raccourci pour le chercher) doit lire le texte sélectionné dans les autres apps ; activez donc Fushi dans « Confidentialité et sécurité → Accessibilité ». Sans cela, le raccourci ne cherche que le texte du presse-papiers. Voir la [recherche globale](/faq/global-lookup.fr) pour l'utilisation.
- **Enregistrement de l'écran** : l'OCR d'écran de la bulle flottante nécessite que Fushi soit autorisé dans « Réglages Système → Confidentialité et sécurité → Enregistrement de l'écran ».

Ces autorisations sont conservées lors des mises à jour intégrées ; inutile de les cocher à nouveau après chaque mise à jour.

## Mises à jour et autres remarques

- **Mises à jour intégrées** : **Réglages → Système et à propos → Mises à jour de l'application** permet de changer de « Canal de mise à jour », de choisir une « Source de téléchargement préférée » et de « Vérifier les mises à jour ». Avec « Installer automatiquement les mises à jour » activé, une nouvelle version est téléchargée, remplace fushi.app dans `/Applications` et se rouvre ; si le remplacement échoue, elle revient à l'ancienne version, si bien que vous ne vous retrouvez jamais avec une app à moitié installée qui ne s'ouvre pas.
- **Passer d'une ancienne version demande une étape manuelle** : quand les versions sont devenues réservées à Apple Silicon, le nom du paquet est passé de `-macos.zip` à `-macos-arm64.zip`. Le programme de mise à jour des anciennes versions ne reconnaît que l'ancien nom et peut donc afficher « Vous avez la dernière version ». Dans ce cas, téléchargez une fois la nouvelle version depuis la page de téléchargement et placez-la dans Applications par-dessus l'ancienne ; ensuite les mises à jour automatiques fonctionnent normalement.
- **Emplacement de stockage des données** : sur ordinateur, **Réglages → Stockage → Emplacement de stockage des données** déplace les livres, les mangas, les dictionnaires et la base de données vers un disque externe ou un autre dossier, et Fushi migre en même temps les chemins enregistrés dans la base de données. Le pack recommandé pèse environ 9,5 Go, ce qui mérite réflexion si le disque interne de votre Mac est petit.
- **La capture de galgames n'existe que sous Windows** : sur Mac, la page « Jeux » est un client de streaming — elle peut lancer des jeux sur un PC Windows appairé et les diffuser ; voir [streaming de jeux](/faq/game-streaming.fr).

Pour les autres plateformes, voir [Comment installer Fushi sur Windows ?](/faq/windows-install.fr) et [Comment installer la version iOS, et pourquoi certaines fonctions manquent-elles ?](/faq/ios-limits.fr) ; pour toutes les différences entre plateformes, voir [Quelles plateformes sont prises en charge ?](/faq/platforms.fr)
