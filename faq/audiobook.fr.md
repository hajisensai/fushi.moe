---
title: "Comment utiliser les livres audio dans Fushi ? Comment synchroniser un livre audio japonais avec le texte de l'EPUB et lire en écoutant ?"
description: "Dans Fushi, un livre audio = le texte du livre (EPUB / TXT / PDF) + l'audio de la narration + un fichier de sous-titres (SRT / VTT / ASS / LRC, etc.) qui aligne les deux. Avec les trois, vous pouvez lire en écoutant : la phrase en cours est surlignée, toucher une phrase déplace l'audio à cet endroit, et les cartes créées contiennent la narration de cette phrase. Pas de sous-titres ? Générez-en avec la transcription sur l'appareil. Pas de livre ? Sous-titres + audio suffisent."
category: "Livres"
order: 60
date: 2026-11-30
lang: fr
---

## À quoi sert chaque élément

Un « livre audio » dans Fushi, ce sont trois éléments réunis :

| | Ce que c'est | Ce que ça fait |
|---|---|---|
| **Livre** | EPUB (ou TXT et autres formats convertibles en texte ; depuis la 3.4.0, aussi les PDF avec couche texte) | Le texte : mise en page, furigana, chapitres ; la recherche de mots en dépend |
| **Audio** | Narration MP3 / M4B / M4A, un fichier par chapitre ou un pour tout le livre | Le son |
| **Sous-titres** (fichier d'alignement) | SRT / VTT / ASS / SSA / LRC — le même type de fichier que les sous-titres vidéo et les paroles | **Relie le son au texte** : de la seconde X à la seconde Y, cette phrase est lue |

Le livre et l'audio ne se connaissent pas : le livre n'est que du texte, l'audio que du son. Les sous-titres font le pont : chaque réplique a un horodatage et une phrase ; Fushi retrouve cette phrase dans l'EPUB et sait alors **à quelle seconde de l'audio se trouve cette phrase**.

D'où viennent les sous-titres ? Contrairement à la vidéo, les livres audio en ont rarement. Soit le lot que vous avez obtenu contient déjà, à côté de l'audio, un SRT aligné (les communautés les partagent souvent ensemble), soit vous en générez un avec la transcription de Fushi.

## Mode livre audio : lire et écouter en même temps

Une fois les trois éléments réunis, ouvrez le panneau livre audio dans le lecteur (raccourci / barre du bas) et vous « écoutez en lisant » :

- la **phrase en cours est surlignée** pendant la lecture et les pages se tournent toutes seules ;
- **touchez n'importe quelle phrase** et l'audio y saute ; les boutons phrase précédente / suivante, les raccourcis et les touches de volume du téléphone avancent phrase par phrase ;
- les mots de la phrase restent **consultables d'un toucher et ajoutables avec le plus** ; la carte contient **l'audio de cette phrase** ;
- sélectionnez un passage pour **exporter une vidéo extrait** (l'audio + le texte de ce passage, jusqu'à 5 minutes) ;
- si la voix et le surlignage sont constamment décalés (toujours un peu en avance ou en retard), **Synchro A/V** règle le décalage global de ce livre (pas de ±50 ms / ±1 s), appliqué aussitôt au surlignage, au saut par toucher et aux extraits de création de cartes ;
- **Mode paroles** (un mode à part depuis la 3.4.0) : le texte est disposé phrase par phrase et défile avec la narration, la position de lecture et les statistiques étant comptées par phrase — pratique pour jeter un œil à la ligne en cours tout en écoutant surtout ; voir [l'article sur les modes de lecture](/faq/reader-modes.fr) ;
- les **livres PDF** peuvent aussi avoir un livre audio : pendant la lecture, la phrase en cours est surlignée sur la page du PDF, les phrases à cheval sur deux pages sont dessinées sur les deux et les pages se tournent automatiquement ;
- avec **Continuer après la sortie** activé, la lecture se poursuit en arrière-plan quand vous quittez le lecteur ; avec le **sous-titre flottant** (la phrase en cours qui flotte au-dessus des autres applications, touchable pour les recherches, activé dans les réglages « Écoute ») et la notification multimédia, cela fait un pur support d'écoute.

### Importer

La boîte de dialogue **Importer un livre** de la bibliothèque (l'étape « Importer un livre avec audio » de l'accueil est la même) accepte les trois d'un coup : **Choisir un EPUB**, **Choisir les fichiers de sous-titres**, **Choisir les fichiers audio** / **Choisir le répertoire audio** (sélection multiple, associés aux chapitres dans l'ordre des noms de fichiers). Pour ajouter de l'audio à un livre déjà dans la bibliothèque, **appuyez longuement sur le livre dans l'étagère → Importer un livre audio** et choisissez l'audio et le fichier d'alignement.

- Par défaut, l'audio est copié dans le dossier propre de Fushi ; cochez **Référencer les fichiers originaux** pour lire depuis le chemin d'origine sans copier — cela économise de la place, mais si les fichiers sont déplacés, le livre ne fonctionne plus (réparable avec « Déplacer le fichier »).
- Juste après l'import, Fushi lance la **correspondance** : il cherche où chaque réplique tombe dans le texte et affiche un taux de correspondance dans le panneau. Au-dessus de 80 %, tout va bien ; en dessous, voir ci-dessous.

### Taux de correspondance faible

L'onglet **Ressources** du panneau livre audio propose « Relancer la correspondance » :

- **Fenêtre de recherche** : combien de caractères en avant dans le texte chaque réplique peut regarder. Les valeurs par défaut conviennent quand sous-titres et texte suivent le même ordre ; si la narration saute un prologue ou s'il manque un morceau aux sous-titres, élargissez-la ; trop large, les courtes répliques parasites (« はい », « ええ ») écartent le curseur de sa route.
- **Seuil de similarité** : la similarité minimale pour les correspondances approximatives. Abaissez-le quand la narration s'écarte du texte (nombres, variantes de kanji, retouches familières) ; trop bas, il y a de fausses correspondances.
- **Correspondance automatique** : essaie plusieurs fenêtres et garde celle au meilleur taux de réussite.

« Toutes les fenêtres ont obtenu 0 » signifie généralement que **les sous-titres et le livre ne vont pas ensemble** — une autre édition, ou un EPUB sans texte de chapitre (images numérisées).

## Pas de sous-titres : en transcrire

Seulement un livre et de l'audio, sans fichier d'alignement ? Laissez Fushi **écouter l'audio et écrire les sous-titres**. Choisissez **Généré par la transcription sur l'appareil** comme source de sous-titres à l'import, ou appuyez sur **Générer les sous-titres sur l'appareil** dans le panneau :

1. Choisissez la **langue parlée** (ja pour le japonais) ; la première fois, **téléchargez un modèle** : le modèle léger fonctionne aussi bien sur téléphone que sur ordinateur ; le grand modèle est plus précis — ordinateur recommandé, un GPU dédié c'est encore mieux. Un GPU est utilisé automatiquement, le CPU peut être forcé ; sur Mac / iOS, vous pouvez aussi choisir **Reconnaissance vocale du système (Apple)** et vous passer du modèle de Fushi.
2. **Démarrer la transcription**. Un livre entier prend du temps — plusieurs fois le temps réel sur un GPU de bureau, peut-être plus lent que le temps réel sur un téléphone. Vous pouvez **mettre en pause** ; la progression est conservée, et si vous choisissez plus tard les mêmes fichiers audio, elle reprend.
3. Une fois terminé, **Utiliser les sous-titres** les fait correspondre aussitôt au texte ; **Exporter le fichier de sous-titres** en garde une copie ou la partage. Pour un livre audio déjà configuré, vous pouvez aussi exporter plus tard les sous-titres qu'il utilise actuellement sous forme de fichier.

La transcription s'exécute entièrement sur l'appareil ; rien n'est envoyé. Avec un hôte [Interconnexion Fushi](/faq/interconnect.fr) configuré, **Exécuter sur** peut être l'hôte, ce qui laisse le PC (ou fushi_server sur un NAS) travailler à la place du téléphone.

Le texte transcrit en lui-même importe peu — il ne sert qu'à **repérer** les phrases ; ce que vous lisez reste l'original de l'EPUB. Quelques erreurs de reconnaissance ne nuisent pas au taux de correspondance.

Les livres audio téléchargés viennent souvent sans texte, juste l'audio. Activez « Transcrire automatiquement les livres audio téléchargés » dans **Paramètres → Écoute** et ces téléchargements sont mis en file pour la transcription sur l'appareil, puis ajoutés automatiquement à la bibliothèque (alignés s'il y a un texte du livre, sinon construits comme livre de sous-titres ; un modèle vocal manquant est téléchargé automatiquement), avec la progression dans les tâches sous **Parcourir → Téléchargements**.

## Pas de livre : sous-titres + audio seulement

Dans l'autre sens — de l'audio et des sous-titres mais pas d'EPUB — la lecture est aussi possible : dans « Importer un livre », sélectionnez uniquement les sous-titres et l'audio et donnez un titre, et Fushi **reconstruit un livre à partir du texte des sous-titres** (rangé dans « Livres audio à sous-titres »). La pagination, le surlignage, les recherches et la création de cartes fonctionnent ; vous perdez seulement la mise en page d'origine et les furigana, et les fautes de frappe des sous-titres s'affichent telles quelles. Si vous obtenez l'EPUB plus tard, vous pouvez le substituer depuis le menu du livre et relancer la correspondance ; de nouveaux sous-titres s'appliquent avec « Réimporter », qui reconstruit le texte.

## Pas de livre audio : simplement lire

Le livre seul est parfaitement utilisable : importez l'EPUB et lisez normalement — recherches, création de cartes et synchronisation de la progression fonctionnent, il manque seulement le son et le suivi des phrases. Ajoutez de l'audio et des sous-titres plus tard, ou ajoutez de l'audio et transcrivez — votre progression et les cartes déjà créées restent en place.

## En passant : appariement par lots

Si vous avez un dossier de fichiers de sous-titres / de texte, ajoutez-le sous **Paramètres → Écoute → Bibliothèque de ressources de livres audio** avec des fichiers nommés d'après l'identifiant de l'œuvre ; dès lors, chaque fois qu'un téléchargement de livre audio se termine, Fushi y cherche les sous-titres et le texte correspondants et les apparie, sans import manuel livre par livre.

## Où trouver du matériel

Fushi lit les EPUB / TXT **sans DRM** et les fichiers audio ordinaires. Les sources légales se répartissent en trois groupes :

- **Acheter** : les fichiers des grandes boutiques de livres numériques et de livres audio (BookWalker, Kindle, honto, Audible…) portent presque tous un DRM que Fushi ne peut pas ouvrir ; avant d'acheter, assurez-vous de pouvoir télécharger des fichiers EPUB et audio **sans DRM** — par exemple des œuvres sur BOOTH ou dans les boutiques propres de certains éditeurs.
- **Domaine public** : [Aozora Bunko](https://www.aozora.gr.jp/) pour le texte plus [LibriVox](https://librivox.org/) / [Aozora Roudoku](https://aozoraroudoku.jp/) pour la narration — la plupart des classiques s'y trouvent, idéal pour s'exercer à la transcription et à l'alignement.
- **Faire soi-même** : n'importe quel livre avec n'importe quelle narration (même un ami qui lit) peut être aligné par transcription.

## Situations courantes

- **« Audio seulement — un fichier d'alignement (sous-titres) est encore nécessaire pour l'ouvrir comme livre »** : le téléchargement n'a apporté que de l'audio ; appuyez sur « Ajouter un fichier d'alignement » et choisissez des sous-titres, ou transcrivez-en.
- **Fichier audio manquant** : en mode référence, les fichiers d'origine ont été déplacés ; utilisez « Déplacer le fichier » pour les désigner de nouveau.
- **Le surlignage saute vers un autre paragraphe pendant la lecture** : taux de correspondance trop bas — relancez la correspondance depuis l'onglet Ressources, ou bien les sous-titres et le livre sont d'éditions différentes.
- **Supprimer le livre audio** ne retire que l'audio et les sous-titres d'alignement copiés par Fushi ; le livre lui-même, sa progression de lecture et les fichiers originaux choisis à l'import restent.

Le manga peut aussi recevoir une version doublée — voir [Qu'est-ce que le manga doublé ?](/faq/voiced-manga.fr).
