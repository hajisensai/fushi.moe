---
title: "Fushi ne trouve pas une version d'anime ou de manga ? Cherchez en romaji ou avec le titre japonais"
description: "Sur les sites BT et les indexeurs, les titres de releases sont presque toujours en romaji (Sousou no Frieren), puis en japonais d'origine ; les titres traduits correspondent rarement. Dans Fushi, vous trouvez d'abord l'œuvre, et la recherche de ressources utilise automatiquement son titre original / ses alias. Si vous modifiez vous-même les \"Termes de recherche BT\", essayez romaji > kana / kanji > anglais, jamais un titre localisé."
category: "Téléchargements"
order: 97
date: 2026-11-30
lang: fr
---

Chercher un titre traduit sans rien obtenir ne veut pas dire qu'il n'existe aucune release : **les sites d'index n'indexent pas les traductions**.

## À quoi ressemblent les titres de releases

Les sites BT et indexeurs Torznab que vous ajoutez à Fushi (voir [l'article sur BitTorrent](/faq/bittorrent.fr)) sont en majorité alimentés par des uploaders du monde entier, et le nom de la série dans le titre est d'abord en **romaji**, ensuite en japonais :

```
[SubsPlease] Sousou no Frieren - 01 (1080p) [ABCD1234].mkv
[VCB-Studio] 葬送のフリーレン [01][Ma10p_1080p][x265_flac].mkv
Frieren - Beyond Journey's End S01E01 ...
```

La même série peut apparaître sous les trois graphies, mais **le romaji est de loin le plus courant**, et les releases de fansubs l'utilisent surtout. Un titre localisé n'apparaît que sur les releases de quelques groupes locaux ; le chercher fait manquer neuf releases sur dix.

## Chercher dans Fushi

Télécharger un anime dans Fushi se fait toujours en deux étapes : trouver d'abord l'**œuvre**, puis les **releases**.

1. La première étape interroge des bases de métadonnées (la zone de recherche de **Parcourir → Découvrir**, adossée à AniList / TMDB et d'autres), qui trouvent des entrées par titre anglais, japonais, romaji ou chinois ;
2. sur la page de l'œuvre, « Rechercher des ressources » interroge les sites BT et indexeurs que vous avez ajoutés avec le **titre original / les alias** de l'œuvre (romaji et japonais) — aucune requête à écrire. La boîte de dialogue « Téléchargement d'anime » qui s'ouvre quand vous remplissez les épisodes d'une collection fonctionne de la même façon : une fois la série sélectionnée, les **Termes de recherche BT** sont remplis avec son titre original — il suffit de lancer la recherche.

Si les résultats sont trop peu nombreux ou trop bruités (dans la boîte « Téléchargement d'anime »), modifiez la requête vous-même. Quelques règles pratiques :

- **Romaji d'abord** : `Sousou no Frieren`, `Kimetsu no Yaiba`. Le titre « Romaji » sur AniList est la graphie la plus utilisée par les sites d'index.
- **Original japonais ensuite** : `葬送のフリーレン` — utilisé par les groupes BD japonais et certains fansubbers.
- **Titre anglais officiel en troisième** : `Frieren: Beyond Journey's End`, courant pour les rips WEB des services de streaming.
- **Les formes courtes trouvent davantage** : `Frieren` donne plus de résultats que le titre complet ; trop court, des résultats sans rapport s'y glissent.
- **Omettez la notation saison / épisode** : `Season 2`, `S2`, `第二季` sont écrits différemment par chaque groupe ; cherchez le titre et filtrez dans les résultats.
- **Titres traduits en dernier** : seulement si vous visez la release sous-titrée d'un groupe local précis.

Les releases de manga utilisent de la même façon des titres en romaji / japonais ; les catalogues de livres et de livres audio se cherchent dans la langue de leur source (l'appariement des sous-titres de Jimaku passe aussi par AniList, donc une fois la série correcte, les sous-titres se trompent rarement).

## Écrire le romaji

Inutile d'apprendre les règles — deux raccourcis :

- copier le titre depuis la page AniList / MAL ;
- saisir les kana dans un IME japonais et lire le romaji Hepburn : し = shi, ち = chi, つ = tsu, ふ = fu, ん = n ; les voyelles longues sont en général omises (東京 = Tokyo), の s'écrit no, la particule は s'écrit wa. Certains titres utilisent plutôt le style Kunrei si / ti / tu — essayez l'autre graphie si rien ne sort.

## Situations courantes

- **Série trouvée, zéro release** : essayez une requête plus courte ; les séries très anciennes ou obscures peuvent avoir 0 seeder — voir [l'article sur BT](/faq/bittorrent.fr).
- **Les résultats sont tous sous-titrés** : choisissez le filtre « Brut » dans la boîte « Téléchargement d'anime », ou ajoutez `raw` à la requête.
- **Le manga n'affiche que des chapitres en prépublication, pas de tomes** : les tomes sont en général écrits `第01巻` / `v01` ; essayez le titre japonais plus `巻`.
- **Rien n'apparaît du tout** : vérifiez que vous avez ajouté un site BT ou un indexeur Torznab et que son champ « Utiliser pour » inclut la bonne catégorie (Fushi n'est livré avec aucun site BT) ; voir [l'article sur BitTorrent](/faq/bittorrent.fr).
