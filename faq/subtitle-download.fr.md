---
title: "Où trouver des sous-titres japonais pour les animes ? Fushi peut-il chercher et télécharger des sous-titres ?"
description: "Oui. Touchez « Rechercher des sous-titres en ligne » dans le menu des sous-titres du lecteur et Fushi interroge en même temps Jimaku, OpenSubtitles, SubDL et la bibliothèque de sous-titres AJATT, associe les fichiers aux épisodes et peut télécharger toute une saison d'un coup ; les sous-titres téléchargés sont alignés automatiquement sur la piste de sous-titres intégrée de la vidéo, prêts pour la recherche de mots et la création de cartes pour la révision Fushi ou Anki."
category: "Vidéo"
order: 84
date: 2026-11-30
lang: fr
---

Quand on apprend le japonais avec des animes, les sous-titres passent en premier : seuls des sous-titres japonais permettent de toucher les mots pour les chercher et de créer des cartes ligne par ligne. Les vidéos brutes n'incluent le plus souvent pas de sous-titres japonais, il faut donc un sous-titre externe à part. Fushi intègre toute la chaîne — trouver → télécharger → associer aux épisodes → aligner le timing — dans le lecteur, pour que vous n'ayez pas à fouiller des sites, télécharger, décompresser et renommer des fichiers vous-même.

Cet article explique comment l'utiliser, quelles sources existent et ce que chacune exige, et quoi faire quand le timing d'un téléchargement est décalé. S'il n'existe de sous-titres japonais nulle part, en dernier recours vous pouvez [en générer un par reconnaissance vocale](/faq/asr-subtitles.fr).

## Configurez d'abord les sources de sous-titres

Les sources de sous-titres se configurent à un seul endroit : **Paramètres → Services en ligne → Sources de sous-titres**. Il y en a quatre :

| Source | Idéale pour | Ce qu'il faut |
|---|---|---|
| **Jimaku** | Sous-titres japonais pour les animes et le cinéma live japonais — le premier choix pour les apprenants | Une clé d'API gratuite : inscrivez-vous ou connectez-vous à Jimaku, générez-en une sur la page du compte (jimaku.cc/account) et collez-la |
| **OpenSubtitles** | Sous-titres multilingues pour les films et séries | Une clé d'API est intégrée à l'application, donc ça fonctionne tout de suite ; vous pouvez en option vous connecter avec votre propre compte pour votre quota de téléchargements personnel, ou saisir votre propre clé ; vous pouvez indiquer les langues souhaitées sous forme de codes séparés par des virgules, p. ex. `ja,en` |
| **SubDL** | Sous-titres anglais et multilingues pour les films et séries, associés par identifiant IMDb / TMDB | Une clé d'API gratuite (subdl.com/panel/api) ; les téléchargements utilisent un quota quotidien anonyme par IP |
| **AJATT** | Une bibliothèque gratuite de sous-titres japonais (un miroir de kitsunekko) | Rien — activée par défaut ; les fichiers de sous-titres sont téléchargés depuis GitHub |

Chacune a son propre interrupteur ; désactivée, elle n'est pas interrogée même si une clé est renseignée. Par ailleurs, **Paramètres → Vidéo → Sous-titres → Récupération et alignement** propose « **Langue de recherche des sous-titres** » : par défaut, elle suit la langue de la vidéo elle-même (piste audio / métadonnées récupérées) ; choisissez une langue pour toujours la privilégier — réglez-la sur le japonais si c'est ce que vous apprenez, et les résultats en japonais seront classés en premier.

Les identifiants d'API ne sont jamais exportés avec les sauvegardes ; si vous utilisez l'[interconnexion Fushi](/faq/interconnect.fr), ils peuvent être synchronisés vers les appareils associés, ce qui évite de les ressaisir sur l'autre appareil.

## Rechercher les sous-titres d'un épisode dans le lecteur

1. Ouvrez l'épisode, allez dans le menu **sous-titres** du lecteur, touchez **Rechercher des sous-titres en ligne** pour ouvrir la page de recherche de sous-titres en plein écran, puis choisissez la portée **Cet épisode**.
2. Le nom de la série et l'épisode sont préremplis à partir du titre et des métadonnées récupérées ; corrigez-les si besoin : mettez le nom de l'œuvre dans **Nom de la série** (essayez en japonais, en anglais ou en rōmaji) et laissez **Épisode (optionnel)** vide pour lister tous les épisodes.
3. Jimaku confirme d'abord la **Série** sur AniList pour que des saisons différentes portant le même nom ne soient pas mélangées ; quand il n'y parvient pas, il avertit que les résultats ont été cherchés directement par titre et peuvent inclure d'autres saisons de la série.
4. Touchez **Trouver des sous-titres**, choisissez une entrée de source plus bas, puis un fichier parmi les résultats à télécharger. Les résultats peuvent être filtrés par **Langue** et par type, et vous pouvez saisir un mot-clé dans **Filtrer les résultats (ex. WEBRip, BD)** pour filtrer par version.
5. Une fois le téléchargement terminé, le sous-titre est attaché à l'épisode et sélectionné ; le sous-titre externe apparaît dans la liste des pistes de sous-titres, et vous pouvez toucher les mots pour les chercher.

Astuce : les sites de sous-titres proposent souvent à la fois un timing **BD** et un timing **WEB** pour la même série ; choisir celui qui correspond à la version de votre vidéo vous épargne l'essentiel du travail d'alignement ([comment lire les noms de release](/faq/release-names.fr)). Les **packs de saison** publiés par les groupes de fansub fonctionnent aussi : Fushi en extrait cet épisode grâce au numéro d'épisode. Les packs ZIP sont décompressés directement ; les packs RAR / 7z ne peuvent pas encore l'être — téléchargez-les depuis le site, extrayez-les manuellement et attachez le fichier avec **Importer un fichier de sous-titres…**.

## Télécharger toute une saison d'un coup

Inutile de chercher épisode par épisode quand vous regardez une série entière. Sur la page de recherche de sous-titres, passez la portée sur **Toute la collection** (le menu contextuel d'une collection dans la bibliothèque et la page de détail de la collection ont aussi une entrée **Récupérer les sous-titres pour la collection**) :

- Associez la série et choisissez une source de sous-titres ; Fushi apparie chaque épisode à un fichier de sous-titres d'après le numéro d'épisode dans le nom du fichier, et découpe automatiquement les sous-titres des packs de saison ;
- Touchez **Tout télécharger** pour télécharger et attacher chaque épisode ; à la fin, il indique combien ont été récupérés ;
- Les **Réglages de sous-titres de la collection** permettent de définir, pour cette seule œuvre, une **Langue de sous-titres par défaut** (vide = suivre la langue de la vidéo elle-même) et une **version préférée** — les téléchargements groupés choisissent d'abord cette version afin que toute la saison partage un même timing, au lieu d'un épisode en BD et du suivant en WEB.

## Pas envie de chercher à la main : sous-titres automatiques

Deux voies automatiques, toutes deux actives seulement quand une source de sous-titres est configurée :

- **Sous-titres avec les téléchargements d'animes** : quand vous [téléchargez des animes](/faq/anime-download.fr) avec Fushi et choisissez d'inclure les sous-titres, les sous-titres japonais sont recherchés sur Jimaku après le téléchargement et associés épisode par épisode.
- **Récupération automatique des sous-titres après la récupération des métadonnées** : avec « Récupérer automatiquement les sous-titres après la récupération » activé dans **Paramètres → Vidéo → Sous-titres → Récupération et alignement**, les vidéos qui n'ont toujours pas de sous-titre après la [récupération des métadonnées](/faq/scraping.fr) en reçoivent automatiquement un depuis vos sources de sous-titres en ligne configurées. Il **n'écrase jamais un sous-titre existant**.

## Sous-titre téléchargé désynchronisé : l'aligner sur la piste intégrée

Un sous-titre externe n'a pas été fait pour votre fichier vidéo exact ; il est donc courant qu'il soit en avance ou en retard de quelques secondes. Beaucoup de vidéos portent leur propre piste de sous-titres texte (même en anglais ou en chinois) dont le début de chaque ligne est parfaitement aligné sur cette vidéo, et Fushi s'en sert comme référence :

- **Automatique** : **Aligner automatiquement les sous-titres téléchargés**, sous **Récupération et alignement** (activé par défaut), aligne les sous-titres téléchargés sur la piste de sous-titres de la vidéo — il ne modifie quelque chose que si les indices sont solides, sinon il laisse le sous-titre tel quel ;
- **Manuel** : pendant la lecture, ouvrez l'**Atelier de sous-titres** depuis le menu des sous-titres et touchez **Aligner sur les sous-titres intégrés** dans ses outils. En cas de correspondance, un nouveau sous-titre aligné est enregistré (l'original n'est pas touché) ; quand le résultat est incertain, une boîte de dialogue affiche le décalage suggéré et vous laisse décider ; en l'absence de correspondance (mauvais épisode, autre montage), il vous le dit et laisse tout en l'état ;
- Si ce sous-titre a été aligné automatiquement au téléchargement, le même bouton propose **Restaurer l'original**, qui rétablit le timing d'origine sous forme de nouveau sous-titre.

Si la vidéo n'a pas de piste de sous-titres texte à utiliser comme référence, utilisez le curseur de synchronisation, **Aligner les sous-titres**, **Alignement de forme d'onde** ou **Resynchroniser avec le modèle vocal** pour corriger ligne par ligne — voir [les sous-titres ne collent pas à l'image](/faq/subtitle-sync.fr).

## Situations courantes

- **La recherche indique qu'aucune source de sous-titres n'est configurée, ou que toutes les sources de sous-titres en ligne sont désactivées** : allez dans **Paramètres → Services en ligne → Sources de sous-titres** et activez-en au moins une. Pour simplement essayer, AJATT et OpenSubtitles n'ont besoin de rien.
- **Une source « a rejeté la clé d'API »** : la clé est incorrecte ou expirée ; générez-en une nouvelle sur ce service et collez-la de nouveau.
- **« Aucun sous-titre trouvé pour l'épisode N »** : videz le champ de l'épisode pour voir tous les résultats — certains fichiers de sous-titres n'ont pas de numéro d'épisode et Fushi vous indique alors qu'il existe des fichiers non étiquetés que vous pouvez essayer ; ou essayez une autre graphie du titre (original japonais / anglais) ou une autre source.
- **Les résultats concernent une autre saison** : choisissez la bonne saison dans le champ de la série, ou ajoutez la saison au nom de la série.
- **Vous voulez du chinois / de l'anglais à côté comme référence** : téléchargez-en un comme sous-titre secondaire — voir [utiliser les sous-titres secondaires (bilingues) comme passerelle](/faq/secondary-subtitle.fr).
- **Vous avez déjà un fichier de sous-titres en local** : un sous-titre externe placé dans le même dossier avec le même nom est détecté automatiquement ; pour les fichiers nommés autrement, utilisez **Importer un fichier de sous-titres…** dans le menu des sous-titres. Pour les différences entre formats de sous-titres, voir [formats de sous-titres](/faq/subtitle-formats.fr).
- **Des sous-titres chinois incrustés gênent les sous-titres japonais** : activez « Masque de sous-titres » dans le groupe « Sous-titres incrustés » de **Paramètres → Vidéo → Sous-titres** et réglez son positionnement sur **Intelligent** ; il utilise l'OCR sur l'appareil pour masquer le texte incrusté uniquement tant qu'il y a du texte à l'écran.

Si vous n'avez pas encore Fushi, récupérez-le sur la [page de téléchargement](/fr/download).
