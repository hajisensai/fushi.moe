---
title: "Qu'est-ce que mokuro, et comment Fushi lit-il les mangas au format .mokuro ?"
description: "mokuro est un outil d'OCR open source pour les mangas japonais, qui produit des fichiers .mokuro contenant les zones de texte et leur contenu. Fushi importe directement les .mokuro avec les images des pages pour la consultation d'un simple toucher et la création de cartes Anki, et enregistre dans le même format les résultats de son propre OCR de manga ; sur ordinateur, il peut appeler le mokuro que vous avez installé, et hors iOS, un catalogue Mokuro intégré propose des volumes déjà fournis avec l'OCR."
category: "Manga"
order: 72
date: 2026-10-12
lang: fr
---

Si vous avez déjà cherché dans une communauté d'apprentissage du japonais « comment chercher des mots dans un manga », vous avez sans doute entendu parler de mokuro. Cet article explique ce que c'est, ce que contient un fichier `.mokuro`, et les trois choses liées à mokuro dans Fushi : importer des fichiers `.mokuro` existants, appeler votre propre outil en ligne de commande mokuro, et parcourir le catalogue Mokuro intégré.

## Qu'est-ce que mokuro ?

[mokuro](https://github.com/kha-white/mokuro) est un outil en ligne de commande open source : vous lui donnez un dossier d'images de pages de manga, et il détecte les bulles page par page sur votre ordinateur, reconnaît le japonais qu'elles contiennent et écrit les résultats. Ouvrez-les dans son lecteur compagnon dans un navigateur, et vous pouvez sélectionner le texte sur les pages du manga et le chercher avec un dictionnaire de navigateur comme Yomitan.

Il lève la barrière « un manga n'est qu'une image, on ne peut pas sélectionner le texte ». Le prix à payer : installer un environnement Python et des modèles sur un ordinateur, lancer la reconnaissance sur chaque volume entier, et voir la reconnaissance, la consultation et la création de cartes réparties entre des outils distincts.

Les versions récentes de mokuro (à partir de la v0.2) écrivent les résultats d'un volume dans un seul fichier `.mokuro`, qui est en substance du JSON : la taille de chaque page, la position de chaque zone de texte, si elle est verticale, et le texte de chaque ligne de la zone. Les images des pages ne sont pas dedans : elles se trouvent généralement dans un dossier du même nom que le fichier `.mokuro`, et seuls les deux ensemble forment un volume complet.

## Comment Fushi lit-il les .mokuro ?

Le lecteur de manga de Fushi utilise en interne le format de données de mokuro : que le texte ait été reconnu par mokuro ou par l'OCR de manga propre à Fushi, les résultats se retrouvent dans la même structure, et le lecteur s'en sert pour poser une couche de texte invisible sur la page : **touchez le texte pour le chercher**, touchez le plus pour créer une carte (la carte contient toute la phrase de cette bulle et l'image de la page ; voir [Importer des mangas locaux](/faq/manga-local.fr)).

Pour importer un volume mokuro existant : barre du bas **Mangas** → **Importer** → **Importer un manga**, puis l'une de ces options :

- **Choisir le fichier `.mokuro`** : Fushi cherche les images des pages à côté, grâce aux chemins enregistrés dans le `.mokuro`.
- **Choisir le dossier qui contient le `.mokuro` et son dossier d'images de pages** : quand le dossier contient exactement un `.mokuro`, il est importé comme ce volume avec son OCR ; il ne sera pas pris pour un simple dossier d'images, et le texte ne sera pas perdu.
- **Choisir un dossier contenant plusieurs volumes** : quand il contient directement plusieurs fichiers `.mokuro`, il est importé par lot, un livre par volume, chacun avec son propre OCR.
- **CBZ / ZIP plus un `.mokuro` du même nom** : un `book.cbz` avec un `book.mokuro` à côté est lui aussi reconnu.

**Une remarque pour iOS** : sur iOS, choisir un seul fichier `.mokuro` ne permet pas d'emporter les images de pages qui se trouvent à côté (le système n'accorde l'accès qu'à ce seul fichier). Choisissez le dossier complet du volume (le .mokuro et son dossier d'images de pages), ou compressez le volume dans un .zip / .cbz et importez-le.

Quand les images des pages ne correspondent pas, Fushi n'importe pas en silence un volume sans texte ou avec des pages manquantes ; il indique exactement quelle page n'a pas d'image, pour que vous puissiez vérifier la structure du dossier. Si vous lancez la reconnaissance sur un tel volume après l'import, l'assistant OCR vous rappelle que chaque page a déjà des données OCR et qu'il est inutile de la relancer (la relancer écrase les données existantes).

## Pas besoin de mokuro pour obtenir le texte : l'OCR de manga intégré de Fushi

Beaucoup de gens pensent qu'un manga doit être traité avec mokuro avant que Fushi puisse le lire. Ce n'est pas le cas. Fushi a son propre **OCR de manga** : téléchargez un modèle local dans **Paramètres → OCR de manga**, et tout CBZ / ZIP / PDF / dossier d'images que vous importez peut être reconnu directement dans le lecteur, avec des résultats stockés au format mokuro pour ne rien relancer la fois suivante. La reconnaissance s'exécute sur l'appareil, le modèle local par défaut fonctionne sur les cinq plateformes et, si un téléphone est trop lent, vous pouvez confier la reconnaissance à un serveur Fushi Interconnect associé (voir [Fushi Interconnect](/faq/interconnect.fr)). Les différences entre moteurs et la façon de les régler se trouvent dans [L'OCR de manga se trompe dans le texte : que faire ?](/faq/manga-ocr-tips.fr).

Dans Fushi, mokuro est donc plutôt un « moteur externe optionnel » et une « source de données toutes prêtes » : une bibliothèque de manga que vous avez traitée avec mokuro par le passé peut être déplacée telle quelle et continuer de fonctionner.

Comment choisir entre les deux :

- **Vous ne lisez que sur téléphone ou tablette** : la reconnaissance intégrée de Fushi suffit, sans ordinateur et sans avoir à terminer un volume entier au préalable : « À l'ouverture » lance la reconnaissance à partir de la page que vous regardez, de sorte que le texte apparaît au fil de la lecture.
- **Vous avez déjà toute une bibliothèque traitée avec mokuro** : importez directement les fichiers `.mokuro` ; des centaines de volumes n'ont pas besoin d'être reconnus à nouveau.
- **Vous préférez un moteur de reconnaissance en particulier** : sur ordinateur, vous pouvez alterner entre les modèles intégrés et mokuro externe pour comparer ; re-reconnaître un volume remplace ses résultats par ceux du nouveau moteur.
- **Vous ne voulez pas relancer la reconnaissance sans cesse** : quel que soit le moteur utilisé, les résultats sont stockés dans les données propres à ce manga (au format mokuro), qui s'ouvre donc désormais avec son texte et ne se relance que si vous choisissez « Relancer l’OCR de ce volume… ».

## Appeler votre mokuro installé depuis Fushi (ordinateur uniquement)

Si vous avez déjà mokuro installé sur votre ordinateur et que ses résultats vous plaisent, Fushi peut l'appeler directement :

1. Dans **Paramètres → OCR de manga**, dans le groupe « Outils externes », renseignez **Chemin CLI mokuro externe** ; laissez-le vide pour une détection automatique (d'abord la variable d'environnement `FUSHI_MOKURO`, puis `mokuro` dans votre PATH).
2. Appuyez sur **Détecter** : si « Détecté : `<version>` » s'affiche, il a été trouvé.
3. Réglez **Moteur OCR par défaut** sur **mokuro externe** (« Appelle un programme mokuro que vous avez installé vous-même. Ordinateur uniquement. »).

Dès lors, quand vous utilisez l'assistant d'import OCR ou « Reconnaître ce volume » dans le lecteur, Fushi lance mokuro sur le dossier d'images et importe le `.mokuro` obtenu. Les échecs courants ont chacun un message clair : exécutable mokuro introuvable, mokuro n'a rien produit pendant longtemps et a été arrêté, mokuro s'est terminé avec un code non nul, mokuro a terminé mais aucune sortie .mokuro n'a été trouvée ; vérifiez alors le chemin et si mokuro fonctionne bien en ligne de commande.

## Le catalogue Mokuro intégré : télécharger des volumes qui ont déjà l'OCR

Parmi les sources de manga se trouve un **Catalogue Mokuro intégré** (par défaut, le catalogue de mokuro.moe), avec des mangas préparés par la communauté qui sont déjà livrés avec les données OCR `.mokuro` :

1. **Parcourir → Sources** (l'onglet « Sources » de la bibliothèque de manga fonctionne de la même façon), choisissez « Manga » et ouvrez le **Catalogue Mokuro intégré**.
2. Trouvez un titre avec « Rechercher une série », cochez les volumes voulus et appuyez sur **Télécharger la sélection**.
3. Chaque volume passe par trois étapes (téléchargement des données OCR, téléchargement de l'archive du volume, décompression) ; les grosses archives reprennent après une interruption, et les pannes temporaires du serveur sont réessayées automatiquement. La progression se trouve sous « Téléchargements du catalogue manga » dans la file de téléchargement, et les volumes terminés apparaissent comme « Importé ».

Une fois téléchargé, lisez et touchez tout de suite : aucune étape de reconnaissance. Cette entrée figure dans la même liste que les sources de manga fournies par les extensions ; désactivez l'interrupteur à sa gauche et elle disparaît de Parcourir. L'adresse du site du catalogue peut être changée dans **Paramètres → Manga**, dans le groupe « Catalogue en ligne » (« URL du catalogue en ligne » ; vide signifie le site par défaut).

**Limites selon la plateforme** : le catalogue Mokuro intégré compte comme une source de manga en ligne, donc **la version iOS ne l'a pas, à cause des règles de l'App Store** (comme les sources d'extensions Mihon) ; il est disponible sur Android, Windows, macOS et Linux. Les utilisateurs iOS peuvent toujours préparer des fichiers `.mokuro` avec les images des pages sur un ordinateur, les compresser en CBZ / ZIP et les importer sur un iPhone / iPad ; voir [Que manque-t-il à la version iOS ?](/faq/ios-limits.fr).

Pour d'autres sources de manga en ligne, voir [Que sont les extensions Mihon / Aniyomi ?](/faq/mihon.fr) et [lire des mangas en ligne](/faq/manga-online.fr).
