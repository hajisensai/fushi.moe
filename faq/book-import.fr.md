---
title: "Quels formats de livre Fushi peut-il importer ? Comment mettre des EPUB, PDF et TXT dans ma bibliothèque ?"
description: "Vous pouvez importer des EPUB, des PDF et du texte brut comme TXT, HTML et Markdown (converti automatiquement en EPUB). Vous pouvez aussi lire directement du texte collé, importer des archives 7z / zip / rar entières (y compris chiffrées et en plusieurs volumes), créer un livre audio à partir des seuls sous-titres + audio, analyser des dossiers entiers et migrer depuis une sauvegarde de Hoshi Reader. MOBI / AZW3 et les livres numériques protégés par DRM ne sont pas pris en charge."
category: "Livres"
order: 65
date: 2026-11-30
lang: fr
---

La première étape pour lire des light novels dans Fushi et consulter des mots d'un simple toucher est de mettre vos livres dans votre bibliothèque. Cet article explique **ce que vous pouvez importer, ce que vous ne pouvez pas, quels points d'entrée utiliser**, et jusqu'où chaque format vous mène une fois importé.

## Formats pris en charge

| Format | Ce qu'il devient | Toucher pour consulter | Remarques |
|---|---|---|---|
| **EPUB** | L'EPUB tel quel | Oui | Format à privilégier : conserve la mise en page d'origine, les furigana, la table des matières et les illustrations |
| **PDF** | Un livre PDF, affiché page par page | Oui, pour les PDF avec couche de texte | Progression par numéro de page, signets pris en charge ; les PDF numérisés n'ont pas de texte — voir plus bas |
| **TXT, HTML / HTM / XHTML, Markdown (.md)**, ainsi que RST, Org, CSV, TSV, LOG, JSON, XML | Converti automatiquement en EPUB | Oui | Texte seul, sans la mise en page d'origine |
| **Sous-titres (SRT / VTT / ASS / SSA / LRC) + audio** | Un livre audio reconstruit à partir du texte des sous-titres | Oui | Une alternative quand vous n'avez pas le livre — voir [Comment utiliser les livres audio ?](/faq/audiobook.fr) |

**Non pris en charge** : les formats Kindle comme MOBI, AZW3 et KFX, FB2, les documents Word (DOCX) et tout fichier avec **DRM** (protection contre la copie). Les formats Kindle doivent d'abord être convertis en EPUB avec un autre outil ; Fushi ne peut pas ouvrir les livres protégés par DRM et n'offre aucun moyen de retirer le DRM — à l'achat, privilégiez les boutiques qui vendent des EPUB sans DRM.

Quand un même livre existe en plusieurs formats, **choisissez l'EPUB** : c'est le seul format qui conserve la mise en page verticale d'origine, les furigana et la table des matières tout en vous laissant changer librement la taille et la police de caractères. Le PDF convient aux livres dont la mise en page est le contenu (manuels, livres pleins de graphiques) ; le TXT convient aux archives de romans web en texte brut — le plus sobre à lire, mais les recherches et la création de cartes fonctionnent exactement pareil.

Les mangas ne passent pas par ici : si vous choisissez un fichier de manga comme une archive d'images CBZ / ZIP ou un fichier `.mokuro` dans « Importer un livre », Fushi affiche « Cela ressemble à un manga » et, une fois que vous avez confirmé, le confie à l'importateur de manga.

## Point d'entrée 1 : Importer un livre (un à la fois)

Dans la barre du bas, allez dans **Livres → Importer** et touchez **Importer un livre** (avec une bibliothèque vide, « Aller à l'importation » mène aussi ici ; l'étape « Importer des livres et des livres audio » de l'accueil est la même boîte de dialogue) :

1. **Choisir un EPUB** : choisissez un fichier EPUB, PDF ou texte ; le titre est rempli à partir du nom du fichier ;
2. **Titre du livre** et **Auteur (optionnel)** peuvent être modifiés ;
3. Pour utiliser une autre couverture, **Choisir une image de couverture** ;
4. Si vous voulez juste lire, vous pouvez importer maintenant. Pour un livre audio, choisissez aussi **Choisir les fichiers de sous-titres** et **Choisir les fichiers audio**, et Fushi aligne les sous-titres sur le texte.

Si un livre du même nom est déjà dans votre bibliothèque, un message « Livre en double » apparaît : « Oui, ajouter un suffixe » importe une autre copie avec un suffixe numéroté, « Non, annuler » ignore ce livre. (Depuis la 3.4.2, si les fichiers du livre déjà présent dans votre bibliothèque ont disparu, réimporter le fichier d'origine le remplit sur place et conserve la progression de lecture, les statistiques et les collections.)

**Archives entières** : depuis la 3.4.0, vous pouvez choisir une archive 7z / zip / rar sous « Choisir un EPUB » ; Fushi la décompresse, importe en une seule fois tous les EPUB / PDF / TXT qu'elle contient et termine par un récapitulatif (combien ont été importés, étaient déjà dans la bibliothèque, ont échoué). Les archives chiffrées demandent le mot de passe (vous pouvez cocher « Mémoriser le mot de passe »), et pour les archives en plusieurs volumes, vous choisissez le premier (`.001`) avec les autres volumes dans le même dossier. Une archive qui ne contient en fait que des images de pages est confiée à l'importation de manga. zip et 7z se décompressent sur les cinq plateformes ; rar nécessite 7-Zip (fourni avec l'installateur Windows ; sous macOS / Linux, `7z` ou `7za` doit figurer dans votre PATH).

Sur ordinateur (Windows, macOS, Linux), vous pouvez aussi **glisser des fichiers directement dans la fenêtre de la bibliothèque**, ce qui ouvre la même boîte de dialogue d'importation avec le fichier déjà renseigné. Les téléphones ont eux aussi des raccourcis :

- **Android** : dans un gestionnaire de fichiers, un navigateur, une application de messagerie ou toute autre appli, utilisez « Ouvrir avec » Fushi ou « Partager » vers Fushi sur un EPUB / PDF / TXT (ou un manga CBZ / CBR / CB7), et il est importé et ouvert immédiatement ;
- **iOS** : placez les livres dans l'app Fichiers sous Sur mon iPhone (ou iPad) › Fushi › Books, puis touchez « Importer depuis l'app Fichiers » dans Fushi ; voir [Comment installer Fushi sur iOS ?](/faq/ios-limits.fr).

## Aucun fichier : lire du texte collé

Quand vous n'avez que du texte (un article web, une conversation, des paroles), allez dans **Livres → Importer → Coller du texte** : collez ou saisissez le texte, donnez-lui un titre et touchez « Lire ». Le texte est enregistré dans votre bibliothèque comme un livre dont la position de lecture est conservée, et les recherches et la création de cartes fonctionnent comme dans n'importe quel autre livre.

## Point d'entrée 2 : Importer un dossier (en masse)

Pour tout un répertoire de livres, utilisez **Livres → Importer → Importer un dossier**, choisissez le répertoire, puis l'une des deux options :

- **Ajouter comme source de bibliothèque** : Fushi mémorise le répertoire et continue de l'analyser, si bien que les nouveaux livres que vous y déposez sont ajoutés automatiquement ;
- **Importer une seule fois** : analyse et importe, sans conserver l'emplacement analysé.

L'analyse de dossier ne prend en compte que les **EPUB et PDF** (importez les TXT et autres fichiers texte un par un avec « Importer un livre »). Les fichiers de sous-titres et d'audio portant le même nom qu'un livre lui sont associés comme matériel de livre audio. Si vous supprimez un livre du répertoire d'une source de bibliothèque, Fushi le retire de la bibliothèque à l'analyse suivante (seule l'entrée de la bibliothèque est touchée — aucun de vos fichiers source n'est jamais supprimé) ; remettez le fichier et l'analyse suivante le réimporte.

Une source de bibliothèque peut aussi être un répertoire distant : sous **Ajouter une source**, choisissez **Réseau** (bibliothèque distante SFTP / FTP / WebDAV), et Fushi télécharge les livres distants sur l'appareil avant de les importer — pratique si vos livres sont sur un NAS.

## Point d'entrée 3 : migrer depuis un autre lecteur

Si vous utilisiez Hoshi Reader, vos livres, positions de lecture et statistiques de lecture peuvent migrer ensemble : dans Hoshi Reader, sauvegardez votre bibliothèque sous « Réglages › Sauvegarde » pour obtenir un fichier `Books_….hoshi` ; puis, dans Fushi, ouvrez **Paramètres → Sync et sauvegarde → Sauvegarde locale → Import tiers** et touchez **Choisir le fichier de sauvegarde**. Avant l'import, un aperçu indique combien de livres sont nouveaux et combien figurent déjà dans votre bibliothèque ; les livres déjà présents ne sont pas importés deux fois, et réimporter la même sauvegarde ne double rien dans les comptes.

Deux autres voies qui ne passent pas par l'import de fichiers :

- **Romans web en ligne** : lisez-les en ligne avec les plugins LNReader, ou téléchargez une plage de chapitres sous forme d'EPUB directement dans la bibliothèque — voir [Comment lire des romans web en ligne avec les plugins LNReader ?](/faq/novel-online.fr) (non disponible sur iOS) ;
- **Livres sur un autre appareil** : une fois l'[interconnexion Fushi](/faq/interconnect.fr) configurée, les livres de la bibliothèque d'un ordinateur ou d'un serveur peuvent être lus directement sur votre téléphone.

## En quoi les formats diffèrent une fois importés

**EPUB** offre l'expérience la plus complète : texte vertical, furigana, CSS du livre, illustrations et table des matières sont tous conservés, et les trois modes de lecture ainsi que tous les réglages typographiques sont disponibles — voir [Comment lire des light novels EPUB dans Fushi ?](/faq/epub-reader.fr).

**PDF** s'affiche page par page dans un lecteur PDF distinct, avec la même mise en page que l'édition imprimée, mais vous ne pouvez ni changer la taille de la police ni basculer entre texte vertical et horizontal. Si le PDF a une couche de texte (exporté directement depuis du texte), toucher le texte consulte les mots et crée des cartes ; un **PDF numérisé** (chaque page est une image) ne contient aucun texte, il n'y a donc rien à toucher — appuyez longuement sur le livre dans Livres et choisissez « Convertir en manga » pour le transformer en manga page par page, et une fois que l'OCR de manga l'a reconnu, le texte devient touchable ; pour revenir au PDF, choisissez « Reconvertir en livre ». Les EPUB à base d'images peuvent être convertis de la même façon.

**TXT et autre texte brut** est transformé en EPUB simple : les paragraphes sont séparés aux lignes vides et un nouveau chapitre commence environ tous les 30 000 caractères (les chapitres s'appellent « Chapter 1 », « Chapter 2 »… — les titres comme 「第一章」 de l'original ne sont pas détectés) ; les titres Markdown `#` deviennent des titres dans le texte. Une fois importé, la mise en page dépend entièrement de vos réglages de lecteur — voir [Réglages typographiques](/faq/reader-typography.fr).

Vous n'avez pas à choisir d'encodage : en plus de UTF-8 / UTF-16, **les anciens encodages comme Shift-JIS, EUC-JP, GBK, Big5 et EUC-KR sont détectés automatiquement sur les cinq plateformes** (Android et iOS essaient d'abord la détection de jeu de caractères du système et, si elle ne peut pas trancher, se rabattent sur la détection intégrée de Fushi, comme les versions de bureau). Le rare fichier qui reste non identifié est décodé en UTF-8 et ressort illisible ; réenregistrez-le en UTF-8 dans un éditeur de texte et importez-le de nouveau.

## Situations courantes

- **« Format de fichier non pris en charge »** : l'extension ne figure pas dans le tableau ci-dessus — MOBI, AZW3 ou DOCX, par exemple.
- **Un livre importé ne s'ouvre pas** : il est très probablement protégé par DRM, ou l'EPUB lui-même est corrompu.
- **Un TXT importé est illisible** : son encodage n'a pas été reconnu ; réenregistrez-le en UTF-8 dans un éditeur de texte et importez-le de nouveau.
- **Les fichiers TXT d'un dossier n'ont pas été pris en compte** : l'analyse de dossier ne reconnaît que EPUB et PDF ; utilisez « Importer un livre » pour les TXT.
- **Ajouter un livre audio à un livre déjà importé** : appuyez longuement sur le livre dans Livres et choisissez « Importer un livre audio » — voir [Comment utiliser les livres audio ?](/faq/audiobook.fr).
- **Où sont stockés les livres et les données** : à l'import, le contenu du livre est copié dans le dossier propre à Fushi, si bien qu'un livre importé seul continue de fonctionner même si vous supprimez le fichier d'origine ; détails dans [Où sont stockées mes données ?](/faq/data.fr).

Vous n'avez pas encore installé Fushi ? Choisissez votre plateforme sur la [page de téléchargement](/fr/download).
