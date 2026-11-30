---
title: "Peut-on apprendre le japonais avec YouTube dans Fushi ? Peut-on chercher des mots dans des vidéos en ligne ?"
description: "Oui. Collez un lien YouTube dans « Importer une vidéo » de Fushi et la vidéo se lit dans le lecteur intégré, jusqu'en 4K ; les sous-titres japonais de la vidéo (y compris générés automatiquement) peuvent être touchés pour chercher des mots et transformés en cartes (révision Fushi par défaut, ou Anki) avec l'audio d'origine de la réplique et son clip. Netflix, Bilibili et les autres vidéos web se lisent par défaut dans le lecteur propre de Fushi et peuvent générer des sous-titres ; pour les rediffusions de directs YouTube, la rediffusion du chat peut s'afficher."
category: "Vidéo"
order: 89
date: 2026-11-30
lang: fr
---

YouTube est un trésor pour apprendre le japonais : vlogs quotidiens de YouTubeurs japonais, commentaires de parties, actualités, interviews, chaînes d'enseignement du japonais — une gamme bien plus large que l'anime, et beaucoup de vidéos ont des sous-titres japonais, soit mis en ligne par le créateur, soit générés automatiquement par YouTube. Fushi peut lire directement les vidéos YouTube et transformer ces sous-titres en sous-titres sur lesquels vous pouvez toucher pour chercher des mots et que vous pouvez convertir en cartes.

D'abord, les limites : Fushi **n'est pas un client YouTube** — pas de recherche dans l'appli, d'abonnements, de recommandations, de commentaires ni de connexion. Vous trouvez la vidéo sur YouTube et vous **l'importez lien par lien**. Une fois importée, elle fonctionne à peu près comme une vidéo locale.

## Importer une vidéo YouTube dans Fushi

1. Trouvez la vidéo sur YouTube (web ou appli mobile) et copiez le lien. `youtube.com/watch?v=…`, `youtu.be/…`, `shorts/…` et `m.youtube.com/…` sont tous reconnus.
2. Dans la vidéothèque de Fushi, touchez **Importer une vidéo**, collez le lien dans **URL du flux vidéo**, puis touchez **Importer**.
3. Sur ordinateur, vous pouvez aussi **glisser** le lien depuis la barre d'adresse du navigateur directement dans la fenêtre de la vidéothèque de Fushi ; l'import s'ouvre et se termine automatiquement.
4. La vidéo est ajoutée à la bibliothèque comme une entrée en streaming : Fushi récupère une seule fois son vrai titre et sa miniature pour la couverture. Quelle que soit la façon dont le lien est écrit, la même vidéo est reconnue comme une seule entrée, donc pas de doublons. L'ouvrir plus tard depuis la bibliothèque reprend là où vous vous étiez arrêté.

Fushi résout de nouveau le flux vidéo à chaque ouverture, il faut donc un réseau qui accède normalement à YouTube ; les vidéos supprimées, privées ou bloquées dans votre région ne s'ouvriront pas.

## Qualité

Fushi lit les flux vidéo et audio séparés de YouTube, **jusqu'en 4K**. La qualité par défaut se règle dans **Paramètres → Vidéo → Lecture → « Qualité YouTube »** : « Automatique » privilégie la fluidité (jusqu'à 1080p) ; choisissez 2160p pour la 4K. Pendant la lecture, vous pouvez aussi changer temporairement dans le menu de qualité du lecteur. Les rares vidéos sans flux séparés ne peuvent se lire qu'en 360p — c'est une limitation côté YouTube.

## Sous-titres : choisir la piste japonaise et toucher les mots

Après avoir ouvert la vidéo, allez dans le menu **Sous-titres** du lecteur ; chaque piste de sous-titres que la vidéo possède sur YouTube a sa propre ligne :

- Les **sous-titres manuels** (mis en ligne par le créateur) viennent en premier et n'affichent que le nom de la langue ;
- Les **sous-titres générés automatiquement** sont marqués « (généré automatiquement) » après le nom de la langue — YouTube les a créés par reconnaissance vocale ;
- Les **sous-titres traduits** sont marqués « (traduit) » après le nom de la langue — c'est la traduction automatique de YouTube.

À l'ouverture de la vidéo, Fushi attache automatiquement d'abord la piste la plus adaptée (les sous-titres manuels sont prioritaires sur ceux générés automatiquement) ; si ce n'est pas la langue voulue, changez dans le menu.

Choisissez une piste japonaise et le sous-titre apparaît à l'image : **touchez les mots pour les chercher, touchez le plus pour créer une carte**, exactement comme avec l'anime. Une piste n'est téléchargée que lorsque vous la choisissez, donc ouvrir une vidéo ne télécharge pas toutes les langues d'un coup. Si une piste indique qu'elle n'a pas de texte, essayez-en une autre.

Quelques conseils :

- **Préférez les sous-titres japonais manuels** — ce sont les plus précis. Beaucoup de YouTubeurs japonais sous-titrent eux-mêmes leurs vidéos, surtout les chaînes d'enseignement ;
- Les **sous-titres générés automatiquement** sont utilisables mais contiennent des caractères erronés et leurs retours à la ligne ne sont pas toujours justes — suffisant si vous voulez juste chercher quelques mots ; vérifiez avec l'audio avant de créer une carte et corrigez les erreurs dans l'éditeur de cartes ;
- Les sous-titres traduits ne servent qu'à jeter un coup d'œil rapide de référence — n'apprenez pas dessus ;
- Si une vidéo n'a aucun sous-titre japonais, vous pouvez quand même joindre votre propre fichier de sous-titres avec **Importer un fichier de sous-titres…** dans le menu des sous-titres.

Quand vous créez une carte, l'audio de la phrase et l'image animée / le clip de la carte sont découpés directement dans les vrais flux vidéo et audio de YouTube selon le minutage de la réplique — pas d'enregistrement d'écran, donc le son et l'image sont à la qualité d'origine. Plus de détails sur la création de cartes : [créer votre première carte](/faq/first-card.fr) ; sur la fenêtre de recherche : [utiliser la fenêtre de recherche](/faq/lookup-popup.fr).

## Pas de sous-titres japonais ? Générez-les

Depuis la 3.4.0, les flux en ligne comme YouTube peuvent aussi **Générer des sous-titres** dans l'**Atelier de sous-titres** : Fushi récupère l'audio de l'épisode sur votre appareil, le transcrit avec le modèle vocal embarqué, puis supprime l'audio temporaire une fois le sous-titre enregistré ; voir [pas de sous-titres japonais — que faire ?](/faq/asr-subtitles.fr). **Aligner sur les sous-titres intégrés** dans l'atelier doit extraire une piste de référence d'un fichier vidéo local, donc cela ne fonctionne pas avec YouTube ; chaque fois qu'un outil ne peut pas obtenir l'audio ou le fichier dont il a besoin, l'atelier en indique la raison en dessous.

Pour les **rediffusions de directs** qui ont un chat rejouable, le lecteur peut ouvrir un panneau **Rediffusion du chat** dont les messages suivent la position de lecture, avec « Revenir au présent » pour retourner au moment actuel ; dans **Paramètres → Vidéo**, vous pouvez choisir d'ouvrir automatiquement le panneau du chat quand une rediffusion en a un, et d'afficher ou non les noms d'utilisateur.

Tout le reste dans le lecteur — saut réplique par réplique, relecture de la réplique en cours, pause automatique, liste des sous-titres, vitesse — fonctionne comme d'habitude ; voir [commandes efficaces pour apprendre avec la vidéo](/faq/video-shortcuts.fr).

## Et Netflix, Bilibili et les autres sites vidéo ?

Les sites vidéo autres que YouTube (Netflix, Bilibili, niconico, Prime Video, TVer, etc.) servent une page de lecteur web plutôt qu'un fichier vidéo. Depuis la 3.4.0, ces vidéos web **se lisent par défaut dans le lecteur propre de Fushi** : ouvrez le site dans le **Navigateur** de Fushi (l'onglet « Navigateur », sur les cinq plateformes) et la page de visionnage est confiée au lecteur de Fushi, avec les sous-titres Fushi, la recherche de mots et la progression de visionnage ; Fushi gère le plein écran et la rotation. Si vous ne le souhaitez pas pour un site, choisissez « Ne plus lire les vidéos de ce site dans Fushi » dans le menu du site. Sous Windows, coller une telle adresse dans « Importer une vidéo » l'ouvre aussi dans le lecteur web intégré (sur les autres plateformes, ouvrez-la depuis le Navigateur). Les vidéos web peuvent aussi générer des sous-titres dans l'atelier de sous-titres, et la file de création de cartes indique pourquoi une carte a échoué et permet de la relancer individuellement.

Vous pouvez toujours utiliser l'**extension de navigateur Fushi** : lisez la vidéo dans le navigateur de votre ordinateur comme d'habitude, et l'extension superpose les sous-titres sur la vidéo pour que vous touchiez un mot ou le survoliez avec Maj pour le chercher, avec une barre latérale de sous-titres de tout l'épisode ; la création de cartes est gérée par l'appli de bureau Fushi. Vous pouvez aussi regarder YouTube dans le navigateur de cette façon, ce qui convient aux vidéos que vous préférez regarder sur le web plutôt qu'importer. Voir [chercher des mots avec l'extension de navigateur](/faq/browser-lookup.fr).

Pour les sites où vous pouvez obtenir directement l'adresse du fichier vidéo (liens directs mp4, HLS / m3u8), collez-la dans **URL du flux vidéo** comme un lien YouTube, en renseignant Referer / User-Agent sous « Avancé (en-têtes anti-leech) » si nécessaire.

## Situations courantes

- **Ça charge sans fin ou ça affiche une erreur après l'import** : vérifiez d'abord dans un navigateur que la vidéo elle-même se lit encore (ni supprimée, ni privée, sans restriction de région ou d'âge), puis que votre réseau actuel ouvre YouTube normalement ;
- **Le menu des sous-titres n'a aucune piste YouTube** : la vidéo n'a tout simplement pas de sous-titres sur YouTube (pas même générés automatiquement) ; la seule option est d'importer un fichier de sous-titres manuellement ;
- **Lecture saccadée** : dans **Paramètres → Vidéo → Lecture → « Qualité YouTube »**, repassez de 2160p à « Automatique », ou descendez temporairement d'un cran dans le menu de qualité du lecteur — la 4K sollicite beaucoup le réseau et le décodage ;
- **La bibliothèque affiche une couverture de remplacement** : le téléchargement de la miniature a échoué à l'import (il est retenté une fois, puis une image de remplacement est utilisée) ; la lecture n'est pas affectée.

## Conseils pour apprendre le japonais avec YouTube

- **Commencez par des contenus que vous aimez déjà** : parties de jeu, cuisine, vlogs de voyage, chaînes de doubleurs ou de VTubers que vous appréciez — pouvoir continuer à regarder compte plus que tout ;
- **Commencez par des vidéos avec des sous-titres japonais manuels**, puis passez à celles qui n'ont que des sous-titres automatiques quand votre compréhension orale progresse ;
- Pour les locuteurs rapides, appuyez sur **[** pour ralentir d'un cran et combinez avec **Ctrl+Maj+P** « Pause après chaque réplique » pour écouter réplique par réplique ;
- Créer des cartes pour quelques-unes des répliques les plus utiles par vidéo suffit amplement — ne faites pas une carte pour chaque mot nouveau.

Si vous n'avez pas encore Fushi, téléchargez-le depuis la [page de téléchargement](/fr/download) ; pour en savoir plus sur l'apprentissage par immersion, voir [immersion](/fr/immersion).
