---
title: "Comment importer des mangas locaux (CBZ / ZIP / PDF / dossiers d'images) dans Fushi, chercher des mots et créer des cartes ?"
description: "Dans la page Importer de la bibliothèque de mangas, utilisez « Importer un manga » ou « Importer un dossier » : CBZ / ZIP / PDF / .mokuro / dossiers d'images sont pris en charge, CBR / RAR / CB7 nécessitent 7-Zip. Après l'import, l'OCR de manga sur l'appareil lit les bulles pour que vous puissiez toucher le texte, le chercher et créer des cartes contenant la phrase et l'image de la page (par défaut vers la révision Fushi, ou vers Anki)."
category: "Manga"
order: 71
date: 2026-11-30
lang: fr
---

Le manga est l'un des supports sur lesquels il est le plus facile de persévérer en apprenant le japonais : les images aident à deviner le sens, les dialogues sont courts et familiers, et le vocabulaire progresse sensiblement dès un seul tome. Le hic, c'est que les pages de manga sont des images : on ne peut pas en sélectionner le texte. La réponse de Fushi consiste à lancer d'abord l'**OCR de manga** : il reconnaît le texte des bulles et superpose une couche de texte invisible à la page, après quoi vous pouvez toucher des mots et créer des cartes comme dans un livre numérique. Cet article traite des fichiers de manga que vous possédez déjà : comment les importer, les faire reconnaître et en créer des cartes. Pour les mangas que vous suivez en ligne, voir [Comment lire un manga en ligne et passer le texte à l'OCR pour créer des cartes ?](/faq/manga-online.fr).

L'import et la lecture en local fonctionnent sur toutes les plateformes, iOS compris (selon les règles de l'App Store, la version iOS n'a seulement pas les sources de manga en ligne).

## Quels formats de manga Fushi prend-il en charge ?

Un « volume » de la bibliothèque de mangas peut être l'un des suivants ; Fushi se fie au contenu du fichier, pas seulement à son extension :

- **Dossier d'images** : un dossier contenant les pages d'un volume, en JPG / JPEG / PNG / WebP / GIF / BMP.
- **CBZ / ZIP** : des images de pages dans une archive. `.zip` est aussi l'extension des dictionnaires Yomitan ; Fushi ouvre donc l'archive pour vérifier qu'elle contient bien des images de pages avant de l'importer comme manga.
- **CBR / RAR / CB7** : ils nécessitent 7-Zip pour être décompressés. L'installateur Windows l'inclut ; sous macOS / Linux, `7z` ou `7za` doit être installé et présent dans le PATH. Si l'import échoue sur téléphone, convertissez-les d'abord en CBZ ou décompressez-les dans un dossier d'images sur un ordinateur.
- **PDF** : les mangas numérisés se présentent souvent sous forme d'un seul PDF ; la bibliothèque de mangas le rend page par page en images de pages. Notez que le même PDF importé depuis l'étagère devient un livre PDF dans le lecteur PDF ; pour le lire comme un manga, importez-le depuis la bibliothèque de mangas.
- **EPUB (numérisé)** : un EPUB qui ne contient que des images de pages peut aussi être importé comme manga ; un EPUB normal avec du vrai texte relève de l'étagère, voir [le lecteur de livres numériques](/faq/epub-reader.fr).
- **.mokuro** : le fichier de résultats d'OCR produit par l'outil mokuro. Importez-le avec ses images de pages et le texte est déjà là, sans reconnaissance à lancer ; voir [Qu'est-ce que mokuro ?](/faq/mokuro.fr).

Si vous importez par erreur une archive de manga depuis l'étagère, Fushi affiche « Cela ressemble à un manga » ; appuyez sur **Importer comme manga** pour passer au flux manga. Sur Android, vous pouvez aussi « Ouvrir avec » Fushi ou « Partager » un CBZ / CBR / CB7 vers Fushi depuis un gestionnaire de fichiers ou une autre application pour l'importer directement.

## Comment importer : un volume, un lot ou un dossier que Fushi continue de scanner

Allez dans **Manga** dans la barre du bas → l'onglet **Importer** en haut. Il y a trois boutons :

1. **Importer un manga** : ouvre la boîte de dialogue d'import, où vous pouvez « Choisir un fichier manga » ou « Choisir un dossier manga », ou simplement glisser des fichiers sur la boîte de dialogue (ordinateur). Pour un seul volume, vous pouvez saisir un titre ; laissé vide, le nom du fichier est utilisé.
2. **Importer un dossier** : après avoir choisi un dossier, on vous demande ce qu'il doit devenir : **Ajouter comme source de bibliothèque** (continuer à scanner ce dossier pour de nouveaux mangas, idéal pour un dossier auquel vous ajoutez régulièrement des volumes) ou **Importer une seule fois**.
3. **Réseau** : ajoute comme source une bibliothèque distante SFTP / FTP / WebDAV, pour des mangas stockés sur un NAS.

Règle de l'import par lot : si le dossier choisi ne contient pas lui-même d'images de pages mais contient directement un ensemble de fichiers de volumes entiers (CBZ / ZIP / EPUB / .mokuro, etc.), Fushi indique qu'il a trouvé N fichiers de volumes et les importe chacun comme un livre distinct, titré d'après son nom de fichier, puis signale combien ont réussi, ont été ignorés et ont échoué. Un dossier contenant à la fois des images de pages et des fichiers de volumes est traité comme un dossier d'images.

## Reconnaître pendant l'import : l'assistant d'import OCR

En bas de la boîte de dialogue d'import se trouve un bouton **Importer un manga avec OCR** qui ouvre l'assistant OCR : choisissez un dossier d'images, saisissez éventuellement un titre, puis choisissez :

- **Lancer l'OCR** : reconnaître d'abord tout le volume puis l'ajouter à la bibliothèque, avec la progression affichée sous la forme « Page x / y » ;
- **Importer sans OCR** : l'ajouter tout de suite et le reconnaître plus tard dans le lecteur.

L'assistant dispose d'un bouton **Réglages OCR** qui mène directement aux réglages du moteur, afin qu'un modèle que vous venez de télécharger soit sélectionnable à votre retour. Si le dossier contient déjà un fichier `.mokuro`, l'assistant vous invite à utiliser l'import normal ; lancer l'assistant sur un livre déjà dans la bibliothèque s'appelle « Reconnaître le texte du volume », et si toutes les pages ont déjà des données OCR, il vous dit qu'il n'est pas nécessaire de relancer (relancer écrase les données).

## Reconnaître le texte et toucher pour chercher

La reconnaissance locale nécessite un modèle la première fois : **Paramètres → Manga → OCR de manga** (la même page que **Paramètres → Modèles → OCR**), choisissez un « Modèle OCR local » et appuyez sur **Télécharger les modèles** ; si le téléchargement dans l'application ne passe pas, utilisez **Importer un modèle local** pour apporter des fichiers que vous avez téléchargés vous-même (ou un zip qui les contient). Le choix des modèles et des moteurs est traité dans [L'OCR de manga lit mal le texte : que faire ?](/faq/manga-ocr-tips.fr). Le « Moteur OCR par défaut » livré d'origine est le modèle local : entièrement hors ligne, rien n'est envoyé ; vous pouvez aussi passer à « OCR de l'appareil », ou à Google Lens, qui nécessite une connexion réseau et envoie les images de pages à Google (il demande votre accord avant de reconnaître). La reconnaissance de volumes entiers est mise en file d'attente en arrière-plan ; **Tâches d'OCR** dans la barre supérieure de l'étagère de mangas affiche la progression et permet de mettre en pause ou de reprendre.

Il y a deux façons de déclencher la reconnaissance, dans **Réglages du lecteur → OCR** du lecteur, sous « Déclenchement de l'OCR » :

- **À l'ouverture** : l'ouverture d'un volume lance en arrière-plan la reconnaissance de tout le volume à partir de la page courante, avec la progression en haut à droite ;
- **Manuel** : la barre d'outils reçoit un bouton **Reconnaître ce volume** pour quand vous le souhaitez.

Les résultats sont réécrits dans les données du manga (au même format que mokuro), de sorte qu'à la prochaine ouverture rien n'est à relancer. Une fois reconnu :

- **touchez le texte d'une bulle** pour afficher le dictionnaire, comme dans un livre numérique ;
- sur ordinateur, maintenez **Maj** (Shift) en déplaçant la souris pour chercher au survol ; avec « Rechercher le texte OCR au survol » activé, Maj n'est plus nécessaire ;
- activez « Afficher les zones de texte reconnues » pour voir le contour de chaque zone de texte, ce qui aide à distinguer « non reconnu » de « touche manquée ».

## Créer des cartes : que contient la carte ?

Appuyez sur le plus dans la fenêtre de recherche pour créer une carte. Elle utilise les mêmes réglages de création de cartes que tous les autres types de média : par défaut, les cartes vont dans la [révision Fushi](/faq/srs.fr) ; si vous préférez continuer avec Anki, réglez **Paramètres → Création de cartes → Destination des cartes** sur Anki (si Anki n'est pas encore connecté, lisez [Comment connecter Anki ?](/faq/anki.fr)). Pour un pas-à-pas depuis zéro, voir [votre première carte](/faq/first-card.fr) :

- **Phrase** : la phrase entière reconstituée à partir de la géométrie OCR : la bulle que vous avez touchée, pas seulement le mot isolé ;
- **Image** : la page où se trouve réellement le texte touché. Quand deux pages sont affichées côte à côte, elle prend la page qui porte le texte, pas simplement la première des deux ;
- le mot, la lecture, les définitions et les autres champs viennent du dictionnaire comme d'habitude.

Le manga n'a pas de piste vocale ; la carte n'a donc généralement pas d'audio de phrase (sauf pour les volumes transformés en [manga doublé](/faq/voiced-manga.fr), où les répliques ont une voix) ; la prononciation du mot lui-même peut toujours être ajoutée comme d'habitude, voir [audio des mots](/faq/word-audio.fr).

## Lire plus confortablement : case par case, zoom des bulles, upscaling, lecture à voix haute

Les volumes reconnus disposent de ces aides à la lecture dans le lecteur (depuis la 3.4.0) :

- **Lire case par case** : parcourez la page bulle par bulle avec le reste assombri (l'intensité de l'assombrissement est réglable) ; avec le **Bandeau de texte des répliques**, qui présente sous forme de texte les lignes reconnues de la page, les petits caractères ou l'écriture manuscrite deviennent faciles à lire et à toucher. Avec la **Navigation par cases IA** activée, les cases détectées sont mises au point une à une avant de tourner la page.
- **Agrandir les bulles sur place** : restez sur une bulle (sur ordinateur, maintenez Ctrl ou attendez, à votre choix) pour agrandir uniquement cette bulle, sans zoomer toute la page.
- **Upscaling IA pour les pages basse résolution** : les numérisations en basse résolution sont agrandies sur votre appareil, avec un mode léger rapide et un mode haute qualité qui nécessite un GPU Windows.
- **Lecture à voix haute** : « Lire à voix haute » dans la barre d'outils lit les lignes reconnues une à une par synthèse vocale, avec des commandes ligne précédente / suivante.

## Réglages du lecteur et problèmes courants

Les réglages du lecteur sont répartis sur les pages « Mode / Filtres / OCR ». Les plus utilisés : **Sens de lecture** (choisissez « Droite à gauche » pour les mangas japonais), **Mode de lecture** (Double page / Webtoon / Vertical, etc.), **Décalage des doubles pages** (si les paires de pages sont fausses, passez à « Couverture seule » ou « Apparier dès la page 1 »), **Pages larges seules**, **Rogner les marges**, **Diviser les pages larges**, ainsi que des filtres comme la luminosité, le contraste, Inverser les couleurs et Niveaux de gris. Les réglages peuvent être globaux ou propres au titre en cours.

- **Aucune page après l'import** : vérifiez que les images sont dans l'un des formats listés plus haut ; choisir le mauvais niveau (un dossier parent rempli de sous-dossiers) produit le même effet : choisissez le dossier du volume précis, ou utilisez l'import par lot.
- **CBR / RAR ne s'importe pas** : installez 7-Zip sur ordinateur (Windows l'a déjà), convertissez en CBZ sur téléphone.
- **Pas d'images de pages en choisissant un .mokuro sur iOS** : choisir un seul fichier .mokuro sur iOS ne permet pas d'emmener avec lui les images de pages qui l'accompagnent. Choisissez le dossier complet du volume (le .mokuro avec son dossier d'images de pages), ou regroupez le volume dans un .zip / .cbz et importez-le.
- **Toucher ne fait rien** : assurez-vous d'abord que la page a été reconnue (« Afficher les zones de texte reconnues » affiche des cadres). Pas de cadres signifie qu'elle n'a pas été reconnue ou que le moteur n'est pas configuré ; s'il est indiqué qu'aucun moteur OCR n'est disponible, téléchargez un modèle ou changez de moteur dans les réglages de l'OCR de manga.

Si vous n'avez pas encore Fushi, rendez-vous sur la [page de téléchargement](/fr/download) ; pour d'autres façons d'apprendre, voir [l'immersion](/fr/immersion).
