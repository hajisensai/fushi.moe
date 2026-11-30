---
title: "Comment brancher un galgame sur Fushi pour chercher des mots et créer des cartes (Windows) ?"
description: "Sous Windows, glissez l'exe du jeu dans la bibliothèque de jeux et appuyez sur « Lancer et capturer » : Fushi capte les dialogues du jeu et les affiche dans une fenêtre flottante. Touchez les caractères pour les chercher, touchez le plus pour créer une carte, qui contient automatiquement la voix de cette réplique et une capture d'écran. Les jeux que le hook ne peut pas atteindre peuvent utiliser le mode OCR, qui lit les dialogues directement à l'écran. Fushi peut aussi changer automatiquement de locale et agrandir les fenêtres des vieux jeux avec Magpie ; vous pouvez également, à titre expérimental, diffuser des jeux vers votre téléphone ou d'autres appareils pour y jouer et chercher des mots."
category: "Jeux"
order: 86
date: 2026-11-30
lang: fr
---

Les galgames sont un support d'immersion presque parfait : son, image et texte, le texte étant livré réplique par réplique. Il fallait autrefois enchaîner Textractor + Yomitan + ShareX / GSM ; Fushi réunit toute cette chaîne en un seul module (**Windows uniquement**).

## Étape 1 : ajouter le jeu

Barre du bas **Jeu** → **Ajouter un jeu**, choisissez l'exe du jeu, ou glissez directement l'exe dans la bibliothèque de jeux. Les jeux ajoutés reçoivent automatiquement une jaquette (depuis le dossier du jeu ou l'icône du programme), et vous pouvez **Récupérer les métadonnées** pour importer le synopsis et la jaquette depuis VNDB, Bangumi ou DLsite, ou coller le lien d'une page d'œuvre de l'un de ces sites pour choisir l'entrée exacte (voir [récupération de métadonnées](/faq/scraping.fr)).

## Étape 2 : lancer et capturer

Appuyez sur **Lancer et capturer** : Fushi démarre le jeu, injecte son composant hook et commence à collecter les dialogues. Si le jeu est déjà lancé, utilisez **Attacher et capturer**.

Au lancement, Fushi gère deux choses en parallèle :

- **Locale japonaise** : il détermine si le jeu a besoin d'un changement de locale (indices de Shift-JIS dans le dossier / l'exécutable) et, si oui, le démarre en locale japonaise via le Locale Emulator intégré — jeux 32 bits uniquement. Texte illisible ou erreurs de script ? Dans les réglages du jeu, faites passer « Locale japonaise » de « Automatique » à « Toujours activé » ou « Désactivé » ; les versions patchées en chinois / anglais doivent utiliser « Désactivé », sinon le jeu plante au lancement.
- **Agrandissement de la fenêtre** : les vieux jeux ont une résolution native basse ; réglez « Mise à l'échelle de la fenêtre de jeu » sur **Automatique** dans les réglages du jeu et Fushi utilise son Magpie intégré pour agrandir la fenêtre en plein écran (si Magpie tourne déjà sur votre machine, le vôtre est utilisé ; pour n'utiliser que votre propre Magpie, choisissez « Installé uniquement »). Si cela ne se déclenche pas tout seul, appuyez sur **Win+Maj+A**. Cela utilise le GPU et se règle jeu par jeu.

## Étape 3 : choisir le fil de dialogue

La plupart des moteurs produisent plusieurs **fils de texte** dès le premier contact (dialogues, noms de personnages, messages système, artefacts répétant caractère par caractère…) ; choisissez le **fil de dialogue propre** dans le panneau de session et la capture démarre vraiment. Celui marqué « N lines with audio » est généralement le dialogue ; ignorez ceux marqués « artifact ».

Pour les jeux que le moteur ne reconnaît pas (injecté mais aucun texte avant le délai d'expiration), vous pouvez coller un **code spécial** (un code H de style Textractor comme `/HQN4@4CE90:game.exe`, que l'on trouve généralement dans la communauté ; il est lié à cet exe et réutilisé la fois suivante). Pas de code non plus ? Le moteur n'est pas encore pris en charge : attendez une mise à jour ou utilisez le mode OCR ci-dessous.

## Étape 4 : lire, chercher et créer des cartes dans la fenêtre flottante

Les dialogues apparaissent dans la **superposition de dialogue** qui flotte au-dessus de la fenêtre du jeu :

- **touchez un caractère pour le chercher**, avec la même fenêtre contextuelle que le lecteur ;
- **le plus pour créer une carte** : la carte contient la réplique, **sa voix** et une capture d'écran de ce moment, directement dans la révision de Fushi (ou dans Anki, si vous utilisez Anki) ;
- boutons de la superposition : suivre les nouvelles répliques / verrouiller la position / rester au premier plan / laisser passer les clics vers le jeu / basculer l'arrière-plan (transparent, style paroles sur le bureau) / rejouer la voix de cette réplique / réenregistrer la voix (raté ? rejouez la réplique dans le jeu) / ouvrir l'**atelier de capture** (revoir toutes les répliques de cette session et créer des cartes à partir de là) ;
- la police, la taille, la couleur, le contour et l'opacité de l'arrière-plan se trouvent dans les groupes « Superposition de sous-titres de galgame » sous **Réglages → Jeu** ;
- pour entendre la réplique actuelle lue par synthèse vocale (pratique pour les répliques sans voix), associez le raccourci global « Galgame : lire la réplique actuelle à voix haute », qui fonctionne quand le jeu est au premier plan (sous **Réglages → Raccourcis → Global (externe à l'app)**).

Un cran plus loin se trouve la **recherche en jeu** : on se passe de la superposition et on touche les caractères directement sur l'écran du jeu. C'est encore **expérimental et pas encore vérifié sur aucun moteur** : KiriKiri (krkr), SiglusEngine et d'autres ont une implémentation, CMVS permet de chercher en maintenant Maj, et l'état réel par moteur est indiqué dans [Quels moteurs le hook de texte de galgames de Fushi prend-il en charge ?](/faq/galgame-engines.fr). Certains jeux nécessitent un calibrage unique de la zone de texte (toucher trois glyphes de test dans le jeu), et un simple clic gauche peut aussi faire avancer le dialogue ou déclencher un choix : soyez conscient de ce risque avant de l'utiliser. La section « Recherche en jeu » du panneau de session indique l'état pour le moteur actuel.

## Jeux que le hook ne peut pas atteindre : mode OCR

Les jeux en ligne, les jeux tournant dans un émulateur et ceux dont le moteur n'est pas pris en charge et sans code spécial peuvent utiliser le **mode OCR** (depuis la 3.4.0) : au lieu de s'injecter dans le jeu, Fushi reconnaît en continu une zone de dialogue fixe à l'écran. Dans l'atelier de capture, choisissez **Lire les répliques par OCR** et tracez un cadre sur la fenêtre de dialogue (vous pourrez l'ajuster ensuite) ; les répliques arrivent toujours dans la superposition, où vous pouvez toucher pour chercher et créer des cartes. Si un texte avec contour ou peu contrasté est mal lu, activez « Binariser le texte », réglage mémorisé par jeu.

## D'où vient la voix

L'audio de la phrase sur les cartes provient d'abord de la voix propre du jeu (ses fichiers de ressources ou le tampon de lecture du moteur : propre, sans musique de fond) ; ce n'est que si ni l'un ni l'autre ne fonctionne que Fushi se rabat sur l'enregistrement du mixage système. Les répliques sans doublage se transforment en cartes comme d'habitude, simplement sans audio.

## Jouer à des jeux PC sur votre téléphone

**Diffusion de jeux** (expérimental) : le jeu et le hook restent sur le PC Windows ; l'image et le son sont diffusés vers un autre appareil (Android, iOS / iPadOS, macOS, Linux ou un autre PC Windows) avec le dialogue, que vous pouvez toucher pour chercher (avec les dictionnaires du PC) et pour créer des cartes (le PC fabrique la carte et la place dans sa révision Fushi ou dans Anki), tandis que les entrées tactiles et manette repartent vers le jeu.

1. Appairez d'abord les deux avec [l'interconnexion Fushi](/faq/interconnect.fr), sur le même réseau local ;
2. sur le PC, faites « Lancer et capturer » comme d'habitude et appuyez sur **Démarrer la diffusion** dans l'espace de travail de capture ;
3. sur l'appareil récepteur, ouvrez **Jeu** (sur toutes les plateformes sauf Windows, c'est le client de diffusion ; sous Windows, c'est la section diffusion de la page du jeu) : il liste la bibliothèque de jeux de chaque hôte et les diffusions en cours — touchez **Rejoindre**. Si le PC a activé « Autoriser le lancement à distance », vous pouvez aussi lancer un jeu depuis la vue de la bibliothèque sur le téléphone et le diffuser immédiatement.

La résolution, la fréquence d'images, le débit, le codec et les touches de la manette se règlent dans les réglages de diffusion, et le tactile, la souris et la manette fonctionnent tous. Pour les étapes complètes d'appairage et le réglage de la qualité et des entrées, voir [Puis-je jouer aux galgames de mon PC depuis un téléphone ou un iPad ?](/faq/game-streaming.fr).

## État de santé

La section **État de santé** du panneau de session montre d'un coup d'œil quel maillon manque : processus du jeu / fenêtre du jeu / source de texte / source audio / assistant du hook / agrandissement de la fenêtre / sortie Anki. Ce qui est en rouge, ouvrez-le pour en connaître la raison.

## Situations courantes

- **Injection bloquée / composant qui ne répond pas** : ajoutez Fushi et le jeu à la liste blanche de votre antivirus et vérifiez la quarantaine.
- **Le jeu s'exécute avec des privilèges plus élevés** : lancez Fushi en tant qu'administrateur, puis lancez le jeu.
- **Architecture ou version incompatible** : fermez complètement le jeu et relancez-le ; si cela n'aide pas, relancez l'installateur de Fushi (le jeu était ouvert lors de la dernière mise à jour, le fichier du composant n'a donc pas pu être remplacé).
- **Injecté mais aucun texte** : moteur pas encore pris en charge — essayez un code spécial (étape 3), sinon passez en mode OCR ou attendez la prise en charge.
- **Texte illisible** : réglez la locale japonaise sur « Toujours activé » ; les jeux 64 bits ne peuvent pas être basculés — installez une locale japonaise à l'échelle du système.
- **Une session de capture précédente traîne encore** : redémarrez le jeu une fois.
- **« Fenêtre pas encore trouvée, capture d'écran impossible »** : normal ; le lien se fait dès que la fenêtre apparaît.
