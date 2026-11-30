---
title: "Fushi est installé : comment créer des cartes en regardant des animés ? De l'assistant de démarrage à la première carte"
description: "Suivez l'assistant de démarrage pour installer les dictionnaires (le pack recommandé) et choisir votre mode de révision (la révision intégrée de Fushi par défaut, ou Anki si vous préférez). Importez ou téléchargez des animés dans la vidéothèque, touchez les mots des sous-titres pour les chercher, puis touchez le plus à côté de la définition pour créer une carte avec la phrase, une capture d'écran et l'audio original. Le parcours est le même sous Windows, macOS, Linux, Android et iOS."
category: "Révision et création de cartes"
order: 58
date: 2026-11-30
lang: fr
---

Beaucoup de gens butent au même endroit après avoir téléchargé Fushi : il est installé, mais comment les dictionnaires, la révision et les animés s'articulent-ils ? Voici le chemin de zéro à la première carte, avec le japonais comme exemple.

## Étape 0 : terminer l'assistant de démarrage

L'assistant s'ouvre automatiquement au premier lancement et règle plusieurs choses dans l'ordre :

1. **Que voulez-vous faire avec Fushi** — décochez les modules que vous n'utiliserez pas ; ils disparaissent de la barre de navigation. Vous apprenez avec des animés ? Vidéo et Révision suffisent ; vous pouvez changer à tout moment.
2. **Pack recommandé** — dictionnaires japonais de vocabulaire, d'accent de hauteur et de fréquence, plus des bibliothèques de prononciation locales japonais / anglais, environ 9,5 Go. Installez-le si vous apprenez le japonais et évitez de choisir les dictionnaires un par un.
3. **Comment vous révisez** — où vont les cartes une fois créées :
   - **Révision Fushi** (recommandée, la première option) : la répétition espacée intégrée. Pas d'Anki, pas de configuration ; les cartes vont directement dans l'onglet « Révision » et sont planifiées par défaut avec RWKV. Voir [Qu'est-ce que la révision Fushi ?](/faq/srs.fr).
   - **Si vous préférez continuer avec Anki** : touchez « Utiliser Anki à la place… », ce qui mène à l'étape « Configurer Anki ». Sur ordinateur, installez Anki avec le module [AnkiConnect](https://ankiweb.net/shared/info/2055492159) et gardez Anki ouvert ; Android utilise AnkiDroid, iOS utilise AnkiMobile. Une fois la connexion établie, « Créer un paquet Lapis » met en place le paquet en une touche ; voir [Comment connecter Fushi à Anki ?](/faq/anki.fr).

Vous pourrez modifier cela plus tard dans « Destination des cartes » sous **Paramètres → Création de cartes**. Vous avez fermé l'assistant en cours de route et voulez le refaire ? **Paramètres → Général → Guide de démarrage**.

## Étape 1 : mettre des animés dans Fushi

Trois façons :

- **Fichiers locaux** : vous avez déjà des fichiers vidéo et de sous-titres ? Importez-les simplement dans la vidéothèque (fonctionne sur les cinq plateformes).
- **Serveur multimédia** : si vous avez Jellyfin / Emby / Plex chez vous, connectez-vous et lisez depuis celui-ci ; voir [serveurs multimédias](/faq/media-servers.fr).
- **Téléchargement dans l'app** (Windows, macOS, Linux, Android) : ajoutez d'abord votre propre site BT ou indexeur Torznab sous **Paramètres → Services en ligne → Indexeurs de ressources** (Fushi n'inclut aucun site BT) ; trouvez ensuite l'œuvre dans **Parcourir → Découvrir**, touchez « Rechercher des ressources » et téléchargez une saison entière d'un coup ; elle est ajoutée automatiquement à la bibliothèque et se lit pendant le téléchargement ; abonnez-vous et les nouveaux épisodes arrivent tout seuls. libtorrent est intégré, aucun client de téléchargement séparé n'est nécessaire ; voir [Streaming ou téléchargement d'animés ?](/faq/anime-download.fr). Si l'IA est configurée, vous pouvez aussi simplement donner le titre au [téléchargement par IA](/faq/ai-download.fr).

## Étape 2 : regarder, et toucher chaque mot inconnu

Les sous-titres sont cliquables pendant la lecture. Touchez un mot et l'entrée du dictionnaire s'affiche ; un mot de la définition que vous ne connaissez pas non plus ? Continuez à toucher : les recherches s'imbriquent. Fermez la fenêtre et continuez à regarder — pas de notes à ce stade, et vous pouvez sauter ce que vous ne comprenez pas. L'immersion ne marche que si vous regardez quelque chose que vous aimez vraiment.

## Étape 3 : ça vaut le coup de s'en souvenir ? Touchez le plus

À côté de la définition se trouve un plus. Une touche et la carte est créée, avec l'endroit où elle est née :

- **la phrase** : la réplique d'où vient le mot ;
- **l'image** : une capture d'écran ou un extrait vidéo de la réplique ;
- **l'audio** : cette réplique, plus la prononciation du mot lui-même.

Avec la révision Fushi, les cartes vont dans le paquet par défaut (le type de note « Fushi Card ») ; si vous êtes passé à Anki, elles utilisent le type de note Lapis et vont dans l'Anki connecté à l'étape 0. Lors de la révision, vous ne voyez pas un mot isolé, mais la scène où vous l'avez rencontré.

## Quels mots méritent une carte ?

Une règle approximative mais utile : **un seul mot inconnu dans la phrase.** Une phrase que vous ne comprenez pas du tout ne restera pas non plus en carte : passez-la ; une phrase à un mot près est la meilleure carte, car le contexte explique déjà presque tout.

Moins, c'est mieux. Une dizaine de nouvelles cartes par jour tout en continuant à regarder vaut mieux que cent un jour puis plus envie de réviser le lendemain ; voir [Combien de nouvelles cartes par jour ?](/faq/cards-per-day.fr).

## Ensuite

- Pourquoi les cartes portent la phrase, l'image et l'audio : [Qu'est-ce que le sentence mining ?](/faq/sentence-mining.fr)
- Comment les révisions sont planifiées et quelle rétention cible utiliser : [Qu'est-ce que la révision Fushi ?](/faq/srs.fr), [Qu'est-ce qui rend la planification RWKV meilleure ?](/faq/rwkv.fr)
- Si vous utilisez Anki, ce qui va dans chaque champ de carte et comment changer l'apparence : [le modèle Lapis](/faq/lapis-template.fr)
- Le parcours d'immersion complet (pourquoi l'immersion, kana, Kaishi 1.5k) : [guide d'immersion](/fr/immersion)
