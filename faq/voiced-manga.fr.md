---
title: "Qu'est-ce que le manga doublé ? Comment transformer un tome de manga en version audio multivoix dans Fushi et l'écouter en lisant ?"
description: "Le manga doublé est une nouveauté de Fushi 3.4 : appuyez longuement sur un tome de manga local dans la bibliothèque et ouvrez l'« Atelier de manga audio ». Il lance l'OCR sur les dialogues, fait lire les pages par l'IA pour indiquer qui dit chaque réplique, vous laisse attribuer une voix TTS à chaque personnage et génère tout le tome, que vous pouvez ensuite vérifier et refaire réplique par réplique. Les répliques peuvent aussi réutiliser un livre audio de la même œuvre ou être découpées dans un drama CD ou une piste audio d'anime. Appuyez ensuite sur « Lire à voix haute » dans le lecteur de manga pour écouter en lisant ; les cartes que vous créez contiennent la réplique doublée. Cela fonctionne sur les cinq plateformes ; l'étiquetage par IA nécessite votre propre fournisseur d'IA avec un modèle capable de traiter les images."
category: "Manga"
order: 74
date: 2026-11-30
lang: fr
---

Le manga doublé transforme un tome de manga en **version audio**. La lecture avance page par page et met en surbrillance chaque bulle au fur et à mesure. Les personnages ont des voix différentes, et les pages sans dialogue restent un instant à l'écran pour que vous puissiez regarder le dessin. Une fois le tome créé, vous pouvez l'écouter en lisant. Les mots des répliques se recherchent toujours d'un toucher et peuvent être transformés en cartes, et la carte contient l'audio de la voix de cette réplique.

C'est nouveau dans la 3.4. Pour l'ouvrir, allez dans la bibliothèque et **appuyez longuement (ou faites un clic droit) sur un tome de manga → « Atelier de manga audio »**. Sur ordinateur, l'aperçu rapide de la barre latérale du manga affiche aussi un bouton « Ajouter de l'audio » pour les tomes qui n'en ont pas encore, et il ouvre le même atelier.

## Ce qu'il vous faut d'abord

| Quoi | Remarques |
|---|---|
| **Un tome de manga local** | Seuls les **tomes locaux** fonctionnent (voir [importer des mangas locaux](/faq/manga-local.fr)). Les chapitres en ligne non téléchargés ne peuvent pas être doublés. |
| **Le texte des dialogues (OCR)** | La première étape de l'atelier lance l'OCR sur tout le tome et ignore les pages déjà traitées. Si la reconnaissance est mauvaise, voir [quand l'OCR de manga se trompe](/faq/manga-ocr-tips.fr). |
| **Un fournisseur d'IA** (uniquement pour la voie « Étiquetage par IA + synthèse ») | Configurez un fournisseur dans **Paramètres → IA** et attribuez-le à la fonction « Direction audio des mangas ». Le modèle doit accepter les images. Quand il étiquette un tome, Fushi envoie à ce fournisseur chaque page contenant du texte sous forme de JPEG réduit, avec le texte de l'OCR, et le fournisseur vous facture à ses propres tarifs. Fushi demande votre consentement la première fois et affiche un nombre approximatif de requêtes avant chaque exécution. Si vous refusez, rien n'est envoyé. |
| **Des voix TTS** (uniquement pour la synthèse) | Ce sont les mêmes voix que celles de la lecture à voix haute des livres audio : la voix du système, des services en ligne comme Microsoft Edge, et des services exécutés sur votre machine ou sur votre réseau local comme VOICEVOX, GPT-SoVITS ou Irodori-TTS. Sur ordinateur, Fushi peut aussi installer Irodori-TTS pour vous en une seule étape (Windows 64 bits, Mac Apple Silicon ou Linux 64 bits). Les différences entre les moteurs et la façon de les installer : [voix de lecture à voix haute et moteurs TTS locaux](/faq/tts-voices.fr). |

L'atelier lui-même fonctionne sur Windows, macOS, Linux, Android et iOS. Les voix disponibles dépendent de la plateforme. Irodori-TTS en local n'existe que sur ordinateur ; les téléphones s'appuient donc généralement sur la voix du système, sur des voix en ligne ou sur un service exécuté sur une autre machine du réseau local.

## Trois façons de donner une voix à un tome

Vous pouvez choisir une voie différente pour chaque œuvre :

1. **Étiquetage par IA + synthèse** : la voie générale, détaillée dans la section suivante.
2. **Réutiliser un livre audio** : si le livre audio du roman d'origine est dans votre bibliothèque et aligné, ajoutez-le dans « Source livre audio » → « Ajouter un livre audio ». Fushi cherche chaque réplique du manga dans le roman et utilise l'extrait correspondant de l'enregistrement pour chaque réplique trouvée. La « Stratégie de source audio » propose trois réglages : **Livre audio d'abord** (utiliser l'enregistrement quand il est trouvé et synthétiser le reste), **Livre audio uniquement** (les répliques introuvables restent muettes) et **Synthèse uniquement**. Avec le moteur Irodori local installé, les répliques synthétisées utilisent la voix du narrateur du livre audio. Cette voie nécessite aussi un script de mise en scène : étiquetez donc d'abord le tome.
3. **Piste audio de drama ou d'anime** : dans « Piste audio de drama / anime », ajoutez des pistes de drama CD ou des vidéos d'anime dans l'ordre de lecture, puis appuyez sur « Transcrire et faire correspondre ». Fushi transcrit la parole sur votre appareil et la fait correspondre au tome page par page, de sorte que les pages se tournent toutes seules pendant la lecture. Les passages sans correspondance sont quand même lus, simplement sans surbrillance. Cette voie nécessite le modèle de reconnaissance vocale sur l'appareil (téléchargé dans les Paramètres la première fois) et FFmpeg, mais **aucun fournisseur d'IA**.

« Importer l'audio de manga », dans l'atelier et dans le menu de la carte du livre, enregistre un manifeste audio terminé que vous possédez déjà.

## Étiquetage par IA + synthèse, étape par étape

L'atelier affiche quatre étapes, dans un panneau latéral sur les grands écrans ou en haut sur les petits, chacune avec sa progression actuelle :

1. **Reconnaître les répliques** : OCR de tout le tome. Il continue en arrière-plan si vous quittez la page.
2. **Script de mise en scène** : appuyez sur « Annoter ce volume ». L'IA examine les images des pages et indique pour chaque réplique le **locuteur**, le **type** (narration, pensée, parole, cri, murmure, ignorer…), le **ton** et l'**ordre de lecture**. L'OCR renvoie souvent les blocs de texte dans le désordre, et cette étape les remet dans l'ordre. Les effets sonores et les annotations manuscrites sont marqués comme à ignorer. Pour une série de plusieurs tomes, « Annoter toute la série » reporte les personnages d'un tome à l'autre. Utilisez ensuite « Vérifier les répliques sur la page », qui liste en premier les locuteurs « inconnus » et les répliques que l'IA a marquées « Confiance faible » ; corrigez les locuteurs en vous appuyant sur la page d'origine. **Les répliques que vous modifiez sont conservées quand le tome est annoté à nouveau.**
3. **Personnages et voix** : appuyez sur « Attribuer les voix » et choisissez une voix pour chaque personnage, narration comprise. Par défaut, les choix sont enregistrés pour **toute la série**, et les tomes suivants les reprennent donc automatiquement. Activez « Ce volume uniquement » pour ne modifier que le tome actuel.
4. **Écoute et export** : appuyez sur « Générer ce volume » pour tout synthétiser, ou sur « Traiter toute la série ». Ensuite, écoutez les répliques une à une dans le studio.

### Vérifier et refaire des répliques isolées

- **Une réplique sonne mal** : ouvrez « Modifier la voix de cette réplique » pour changer le locuteur, le type, le ton et l'intensité. Vous pouvez aussi écrire une « Indication de jeu » (par exemple 「おずおずと」), que les voix acceptant des instructions interpréteront, ou utiliser « Saisir le texte à lire » pour corriger une faute d'OCR. Seule cette réplique est régénérée, pas tout le tome.
- **Vous voulez une autre prise** : « Nouvelle graine » génère une nouvelle version, que vous pouvez ensuite « Conserver » ou « Rétablir ».
- **Les répliques dont la synthèse a échoué** sont listées sous « Répliques non doublées » et sont muettes dans l'audio terminé pour l'instant. Utilisez « Réessayer avec une autre voix » (qui parcourt vos « Voix de secours » dans l'ordre), « Choisir une voix » ou « Saisir le texte ».

L'émotion est également prise en compte lors de la synthèse. Les voix dotées d'un contrôle d'émotion l'utilisent directement, et les autres l'expriment en modifiant la vitesse, la hauteur et le volume.

## Écouter et créer des cartes

- Quand l'audio est prêt, ouvrez le tome et appuyez sur « **Lire à voix haute** » dans la barre d'outils du lecteur. Il lit l'audio terminé à partir de la page où vous êtes. La barre de lecture comporte un curseur de défilement et un interrupteur « Suivre les pages » : désactivez-le pour tourner les pages vous-même sans que l'audio saute.
- L'audio terminé utilise le même canal de lecture que les livres audio ; il continue donc à jouer en arrière-plan.
- Recherchez et créez des cartes comme d'habitude pendant la lecture. L'audio de la phrase de la carte provient de cette réplique doublée lorsqu'elle est disponible.

Sans audio terminé, « Lire à voix haute » fonctionne comme avant : synthèse à une seule voix à la volée, sans passer par l'atelier.

## Passer sur un autre appareil : les paquets audio de manga

« Exporter un paquet audio de manga » dans l'atelier regroupe en un seul fichier les images des pages, l'OCR, le script de mise en scène, l'audio terminé et la distribution de la série. Lancez « Importer un paquet audio de manga » sur un autre appareil (depuis l'atelier ou la boîte de dialogue d'import de manga) et il se lit immédiatement, sans rien à régénérer. Ces paquets sont uniquement destinés à transférer l'audio entre **vos propres appareils**.

## Situations courantes

- **« Attribuez d'abord un fournisseur d'IA à la direction audio des mangas dans Paramètres › IA »** : aucune IA n'est encore attribuée à la fonction. Voir le tableau ci-dessus.
- **« L'OCR a été relancé ; le script doit être annoté à nouveau »** : le script est ancré sur les blocs de texte de l'OCR. Après une nouvelle reconnaissance, les numéros de blocs changent ; annotez donc à nouveau, puis régénérez (vos répliques modifiées à la main sont conservées).
- **La génération est lente** : la vitesse dépend entièrement du moteur TTS. Les voix en ligne et celles du système sont rapides. Le grand modèle d'Irodori en local est celui qui sonne le mieux, mais il demande un GPU dédié avec beaucoup de VRAM, et un tome entier peut prendre des heures. La génération s'exécute dans une file d'attente en arrière-plan : vous pouvez faire autre chose entre-temps.
- **Fushi ne fournit aucune voix de personnage** : toutes les voix proviennent de moteurs TTS ou de packs de voix que vous configurez vous-même.
