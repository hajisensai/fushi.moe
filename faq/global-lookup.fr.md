---
title: "Puis-je rechercher des mots dans n'importe quelle application de mon ordinateur ? La recherche globale de Fushi, la bulle flottante et la recherche dans le presse-papiers"
description: "Oui. Sous Windows, macOS et Linux, sélectionnez un mot dans n'importe quel programme et appuyez sur Ctrl+Alt+D (⌘⌥D sous macOS) : la carte de recherche de Fushi s'ouvre à côté du pointeur, avec recherches imbriquées, audio du mot et création de carte en un appui pour la révision Fushi (ou Anki). Elle peut aussi emporter la phrase entière et la dernière réplique vocale précédant la recherche. La bulle flottante ajoute la recherche dans le presse-papiers et l'OCR d'écran en dehors de l'appli. Android utilise le menu de texte du système, et les pages web ont l'extension de navigateur."
category: "Recherche et dictionnaires"
order: 124
date: 2026-11-30
lang: fr
---

Oui. Les dictionnaires de Fushi ne se limitent pas à son propre lecteur et à son propre player : tant que Fushi est lancé, vous pouvez rechercher des mots dans votre navigateur, votre lecteur PDF, vos applis de messagerie, vos jeux, dans tout programme où l'on peut sélectionner du texte. Ce qui s'affiche est exactement la même carte de recherche que dans l'appli : mêmes dictionnaires, même accent de hauteur et même fréquence, même bouton plus pour créer des cartes.

D'abord, les plateformes :

| Plateforme | Ce que vous obtenez |
|---|---|
| **Windows** | Raccourci de recherche globale, bulle flottante en dehors de l'appli (recherche dans le presse-papiers / OCR d'écran), extension de navigateur |
| **macOS** | Comme Windows (accordez « Accessibilité » la première fois) |
| **Linux** | Comme Windows (depuis la 3.4.0 ; nécessite une session X11 — le Flatpak passe automatiquement par XWayland sur les bureaux Wayland) ; l'OCR d'écran fonctionne aussi dans le mode Jeu du Steam Deck |
| **Android** | Menu de texte du système / recherche via Partager, bulle flottante en dehors de l'appli, extension de navigateur (Vivaldi) |
| **iOS** | Le système n'autorise pas les applis à s'afficher par-dessus d'autres applis, il n'y a donc pas de recherche hors appli ; collez le texte dans la page de recherche de Fushi |

## Windows / macOS / Linux : sélectionner du texte, appuyer sur le raccourci

1. **Surlignez un mot** dans n'importe quel programme et gardez-le sélectionné.
2. Appuyez sur **Ctrl+Alt+D** (**⌘⌥D** sous macOS).
3. Fushi récupère la sélection et ouvre une carte de recherche **à côté du pointeur**.

Les points importants :

- **La carte ne vole pas le focus** : elle flotte au-dessus du programme actuel, mais celui-ci reste au premier plan, donc la saisie et les commandes de jeu ne sont pas affectées. Appuyez sur Échap ou cliquez en dehors de la carte pour la fermer.
- **Appuyer de nouveau recherche la nouvelle sélection** : sélectionnez un autre mot et appuyez sur le raccourci ; la carte passe au nouveau mot sans se fermer d'abord.
- **Vous pouvez continuer à chercher dans la carte** : touchez un mot dans une définition et la carte suivante s'ouvre à côté ; vous pouvez creuser niveau par niveau (recherche imbriquée), exactement comme dans la fenêtre contextuelle de l'appli — voir [Comment fonctionne la fenêtre de recherche ?](/faq/lookup-popup.fr)
- **L'audio et la création de cartes fonctionnent** : le haut-parleur joue l'audio du mot, et le plus crée une carte envoyée à la [révision Fushi](/faq/srs.fr) (par défaut) ou à Anki selon la **Destination des cartes** dans **Paramètres → Création de cartes** ; si le mot est déjà créé, la coche ✓ permet d'écraser une carte, de la consulter / l'ouvrir dans la révision Fushi (l'ouvrir dans Anki si vous utilisez Anki) ou d'ajouter un doublon.
- **Fushi doit être lancé** : la recherche utilise les dictionnaires du processus principal de Fushi ; si vous quittez Fushi, le raccourci disparaît. Réduit ou en arrière-plan, pas de problème.

### Changer le raccourci, utiliser les boutons latéraux de la souris ou une manette

**Paramètres → Général → Clavier et manette → Raccourcis → Global (externe à l'app)** contient trois entrées :

- **Raccourci de recherche hors appli** : l'action décrite ci-dessus, Ctrl+Alt+D par défaut. Changez-le pour une autre combinaison, ou assignez un **bouton latéral de la souris** (précédent / suivant) — pour la souris, seuls les boutons latéraux sont acceptés, car les autres boutons gardent leur rôle habituel dans les autres applis et sont refusés. Les boutons de manette peuvent aussi être assignés (aucun par défaut, car l'assignation prend le pas sur les commandes de manette dans la page).
- **Mettre au premier plan et ouvrir la page de recherche** : Ctrl+Alt+F par défaut. Il ne récupère aucune sélection ; il met simplement la fenêtre principale de Fushi au premier plan sur la page de recherche pour que vous puissiez saisir ou coller.
- **OCR de l'écran (partout)** : Ctrl+Alt+O par défaut — la même chose que « OCR de l'écran » sur la bulle flottante (voir ci-dessous), sans cliquer d'abord sur la bulle.

Sous macOS, Ctrl devient ⌘ pour les trois.

L'assistant d'accueil comporte une étape « Rechercher en dehors de Fushi » qui le démontre et affiche la touche que vous avez actuellement assignée.

### Emporter la phrase entière : Capturer le contexte de sélection

Par défaut, le raccourci ne récupère que les caractères sélectionnés (Fushi simule une copie pour lire la sélection). Activez « **Capturer le contexte de sélection** » dans **Paramètres → Recherche → Déclencheur de recherche** et Fushi lit aussi le texte entourant la sélection depuis l'appli au premier plan, affiche la phrase en cours dans la carte de recherche et l'utilise comme phrase d'exemple lors de la création de la carte (Windows / macOS / Linux).

C'est désactivé par défaut : cela lit du texte dans les fenêtres d'autres programmes, ce qui touche à la vie privée, donc n'activez-le que si vous le souhaitez. Les programmes qui n'exposent pas leur texte via les interfaces d'accessibilité reviennent automatiquement à la recherche de la seule sélection.

### Emporter la voix : Capturer l'audio des autres applications

Quand vous cherchez un mot en regardant un stream, en jouant à un jeu mobile ou en écoutant la radio, vous voulez souvent aussi l'audio de cette réplique. Activez « **Capturer l'audio des autres applications** » dans le groupe « Voix du jeu » de **Paramètres → Bulle flottante** (Windows, et Android 10+) : Fushi garde en mémoire les 60 dernières secondes de son, et les cartes créées à partir de recherches hors appli (raccourci, bulle flottante, OCR d'écran) reçoivent la réplique juste avant la recherche comme audio de phrase ; avant la création, vous pouvez ajuster l'audio de la phrase en faisant glisser les deux extrémités autour de la réplique voulue. Windows enregistre le mixage du système ; Android vous demande d'approuver le partage d'écran à chaque activation. Certains jeux bloquent la capture et enregistrent du silence.

### macOS : accordez d'abord « Accessibilité »

macOS exige l'accès Accessibilité pour lire le texte sélectionné dans d'autres applis ; sans lui, le raccourci recherche le texte actuel du presse-papiers. Fushi le demande la première fois que vous appuyez sur le raccourci, ou vous pouvez utiliser « **Accorder l'autorisation d'accessibilité pour la recherche hors application** » dans **Paramètres → Recherche → Déclencheur de recherche**. Activez Fushi dans Réglages Système > Confidentialité et sécurité > Accessibilité, puis appuyez de nouveau sur le raccourci.

### Garder la carte hors des captures d'écran, enregistrements et streams

« **Bloquer la capture d'écran** » dans **Paramètres → Recherche → Fenêtre pop-up** exclut la fenêtre pop-up de recherche des captures d'écran, de l'enregistrement d'écran et du streaming en direct (Windows / macOS). C'est désactivé par défaut, donc les captures d'écran saisissent la carte ; activez-le quand vous streamez ou enregistrez des tutoriels et que vous ne voulez pas que les spectateurs voient vos recherches.

## La bulle flottante en dehors de l'appli : recherche dans le presse-papiers, OCR d'écran

Certains textes ne peuvent pas être sélectionnés, ou vous préférez toucher un bouton. Activez « **Afficher par-dessus d'autres applications** » dans **Paramètres → Bulle flottante** et la bulle continue de flotter au-dessus des autres programmes après que vous avez quitté Fushi. Une fois déployée, elle peut contenir ces boutons :

- **Recherche hors application** : recherche le texte actuellement sélectionné dans le programme au premier plan — la même chose que le raccourci.
- **Rechercher le presse-papiers** : lit le texte du presse-papiers et ouvre une carte de recherche à côté de la bulle. Pratique pour « copier d'abord, chercher ensuite » — par exemple quand un outil comme Textractor copie les lignes du jeu dans le presse-papiers, un appui sur la bulle les recherche.
- **OCR de l'écran** : capture l'écran sur lequel se trouve la bulle, repère le texte avec la reconnaissance de texte intégrée au système et superpose une copie figée de l'écran pour que vous puissiez **toucher des caractères pour les rechercher**. Le texte dans les images, les écrans de jeu, les images de vidéo et le texte d'interface non sélectionnable fonctionnent tous ainsi.
- **Rechercher** : met Fushi au premier plan et ouvre la page de recherche.
- **Ouvrir Fushi**, synchroniser maintenant, etc.

Les trois premiers boutons de recherche nécessitent que le module « Recherche » soit activé (**Paramètres → Navigation et accueil → Modules de fonctionnalités**). Les boutons de la bulle se choisissent séparément selon le contexte (lecteur de livres, lecteur de manga, lecteur vidéo, autres pages, hors de l'appli).

Notez que Fushi **ne surveille pas le presse-papiers en arrière-plan** : il le lit une seule fois, uniquement quand vous touchez « Rechercher le presse-papiers ». Pour une configuration de jeu où chaque ligne copiée apparaît automatiquement, utilisez le hook de texte décrit plus bas.

## Android : le menu de texte et la bulle flottante

Android transmet le texte sélectionné à Fushi via le menu de texte ou la feuille Partager :

1. **Appuyez longuement sur un mot** dans une autre appli et ajustez les poignées pour le couvrir.
2. Touchez **Fushi** dans le menu de texte, ou touchez Partager et choisissez Fushi.
3. La recherche s'ouvre par-dessus l'autre appli ; fermez-la pour revenir. Les recherches imbriquées, l'audio et la création de cartes y fonctionnent aussi.

Android a aussi une bulle flottante en dehors de l'appli : activez « Afficher par-dessus d'autres applications » dans **Paramètres → Bulle flottante** ; elle nécessite l'autorisation d'affichage par-dessus les autres applis pour rester à l'écran. Sous Android, la bulle propose « Recherche hors application » (ouvre une fenêtre de recherche avec barre de recherche sans entrer dans l'appli principale), « Rechercher le presse-papiers », « OCR d'écran » et « Recherche par photo » (photographiez un livre papier, un panneau ou l'écran d'un autre appareil, puis touchez le texte).

## Navigateurs, jeux et autres outils

- **Pages web** : maintenez Maj et survolez un mot sur n'importe quelle page avec l'extension de navigateur de Fushi (Chrome, Edge et autres navigateurs Chromium sur ordinateur, Vivaldi sur Android) — ou ouvrez la page dans le module Navigateur intégré de Fushi et touchez simplement les mots ; les étapes d'installation sont dans [Comment rechercher des mots dans le navigateur ?](/faq/browser-lookup.fr) Elle partage ses dictionnaires avec la recherche globale et, sur les pages web, elle est plus fluide que le raccourci.
- **Galgames** : sous Windows, Fushi peut intercepter directement les dialogues du jeu et vous laisser toucher des mots et créer des cartes dans une surcouche ; voir [Comment brancher un galgame sur Fushi ?](/faq/galgame.fr)
- **Outils de capture de texte comme Textractor / LunaTranslator / mpv** : « Texthooker (réception de texte) » dans le groupe « Intégrations externes » de **Paramètres → Recherche** se connecte à leur WebSocket ; les lignes sont envoyées dans Fushi, où vous touchez les mots pour les rechercher.
- **Outils qui parlent le protocole yomitan-api, comme GameSentenceMiner** : activez le « Serveur Fushi API » dans **Paramètres → Services locaux** pour qu'ils interrogent les dictionnaires de Fushi.
- **Renvois de dictionnaire sur les cartes Anki** : lors de la création, Fushi réécrit les liens internes au dictionnaire dans les définitions en liens `fushi://lookup` ; sous Windows et Android, cliquer sur l'un d'eux ouvre Fushi et recherche ce mot.

## Problèmes courants

- **Le raccourci ne fait rien** : vérifiez que Fushi est lancé et que le module « Recherche » n'est pas désactivé ; le raccourci peut entrer en conflit avec un autre programme — choisissez une autre combinaison dans Paramètres → Général → Clavier et manette → Raccourcis → Global (externe à l'app).
- **Il recherche un autre mot / ce que j'ai copié en dernier** : certains programmes ne réagissent pas à la copie simulée, la sélection n'a donc pas été capturée. Essayez un autre programme, ou copiez manuellement et utilisez « Rechercher le presse-papiers » de la bulle flottante.
- **Sous macOS, il ne recherche que le presse-papiers** : l'accessibilité n'est pas accordée ; voir plus haut.
- **Pas de phrase d'exemple dans la carte** : « Capturer le contexte de sélection » est désactivé par défaut ; s'il est activé et qu'il n'y a toujours rien, ce programme n'expose pas le texte environnant.
- **L'OCR d'écran ne reconnaît pas le texte** : la reconnaissance de texte du système peine avec le texte minuscule, les polices stylisées et le faible contraste ; quand le texte est sélectionnable, privilégiez le raccourci.
- **La recherche par raccourci ou la bulle flottante n'apparaît pas sous Linux** : elles nécessitent une session X11. Pour votre propre build ou le tar.gz, lancez Fushi avec `GDK_BACKEND=x11` sur un bureau Wayland (le Flatpak le fait déjà) ; les différences entre plateformes sont dans [Quelles plateformes sont prises en charge ?](/faq/platforms.fr)
