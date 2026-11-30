---
title: "Comment importer des dictionnaires (Yomitan / MDX) ? Lesquels me faut-il pour le japonais ?"
description: "Fushi lit les zips de dictionnaires Yomitan, MDict .mdx / .mdd, Lingvo .dsl et StarDict ; le pack recommandé installe déjà des dictionnaires de vocabulaire, d'accent tonal et de fréquence, ainsi qu'une bibliothèque de prononciation. Pour ajouter les vôtres : un ou deux monolingues, un bilingue, un d'accent tonal, un de fréquence, un de grammaire ; trop de dictionnaires ne fait que ralentir les recherches. La bibliothèque de prononciation utilise la même base de données que le serveur audio local de Yomitan."
category: "Installation et configuration"
order: 52
date: 2026-11-30
lang: fr
---

Fushi accepte ces formats de dictionnaire, tous importés tels quels, sans conversion :

- **Zips de dictionnaires Yomitan (Yomichan)** : le format courant de l'écosystème de consultation dans le navigateur ; toute collection de dictionnaires préparée pour Yomitan fonctionne dans Fushi ;
- **MDict `.mdx`** : le format de l'immense bibliothèque de dictionnaires GoldenDict / Eudic / DictTango ; ceux qui contiennent des images ou de l'audio sont accompagnés d'un `.mdd` du même nom, sélectionnez-le aussi ;
- **Lingvo `.dsl`** ;
- **StarDict**.

Les dictionnaires Yomitan ont les champs structurés les plus riches (accent tonal, fréquence, flexions) ; MDX l'emporte par le volume : beaucoup de dictionnaires monolingues et bilingues n'existent qu'en MDX.

## Ce que le pack recommandé vous apporte déjà

Après avoir installé le [pack recommandé](/faq/pack.fr) (environ 9,5 Go) depuis l'accueil, vous disposez de :

- **dictionnaires de vocabulaire japonais** (japonais–japonais / japonais–chinois) ;
- **un dictionnaire d'accent tonal** (les marques d'accent dans la fenêtre de recherche) ;
- **dictionnaires de fréquence** (le badge de fréquence à côté des entrées ; le [réordonnancement des nouvelles cartes par fréquence](/faq/anki-basics.fr) en dépend) ;
- **bibliothèques de prononciation locales** (japonais + anglais) : le bouton haut-parleur dans les recherches et l'audio du mot sur les cartes.

Si vous ne faites que regarder des animes et lire en japonais, le pack vous suffit longtemps ; rien ne presse pour en ajouter.

## Ajouter les vôtres

**Paramètres → Recherche → Dictionnaires**, importez depuis un fichier (la sélection multiple est possible, l'import s'exécute en arrière-plan), ou glissez des fichiers `.zip` / `.mdx` / `.dsl` directement sur la page des dictionnaires (depuis la 3.4.0, les packs de dictionnaires `.7z` / `.rar` peuvent aussi être déposés ; les archives chiffrées demandent le mot de passe, et rar nécessite 7-Zip, fourni avec l'installateur Windows) ; le CSS livré avec un dictionnaire MDX doit être importé en même temps que le paquet du dictionnaire. Les dictionnaires importés sont regroupés par catégorie (monolingue / japonais–anglais / bilingue / grammaire / fréquence / kanji / noms / complémentaire) et chacun peut être :

- **réordonné** : les définitions apparaissent dans la fenêtre dans cet ordre, placez donc en premier celles que vous lisez le plus ;
- **masqué** : ceux dont vous n'avez pas besoin pour l'instant ne sont pas chargés et ne coûtent pas de temps de recherche ;
- **replié** : replié par défaut, il s'ouvre d'un toucher.

Pas envie de chercher des fichiers ? **Télécharger des dictionnaires** dans la gestion des dictionnaires vous permet de choisir des dictionnaires prêts à l'emploi selon la « Langue d'apprentissage » et « Votre langue » et de les télécharger d'un coup. Les dictionnaires qui déclarent une URL de mise à jour en ligne (la plupart de ceux de Yomitan) peuvent tous être rafraîchis avec **Mettre à jour tous les dictionnaires**.

Combien suffisent ? Les utilisateurs avancés de Yomitan en font tourner soixante-dix ou quatre-vingts, mais chaque dictionnaire supplémentaire ralentit un peu les recherches et allonge un peu la fenêtre. Un ensemble qui mène loin :

| Catégorie | Combien | À quoi ça sert |
|---|---|---|
| Monolingue (J–J) | 1–2 | Le cheval de bataille. Les petits dictionnaires pour apprenants ont des définitions simples et des furigana ; les moyens couvrent plus de mots |
| Bilingue | 1 | Solution de repli quand l'entrée monolingue vous perd ; vous l'utiliserez de moins en moins |
| Accent tonal | 1 | Marques haut/bas dans la fenêtre, nécessaires pour le shadowing |
| Fréquence | 1–2 | Décider si un mot mérite une carte, réordonner les nouvelles cartes |
| Grammaire | 1 | Chercher des structures comme 〜てならない sans ouvrir un livre de grammaire |
| Kanji | 0–1 | À ajouter si vous voulez l'ordre des traits et les lectures on/kun |

Les dictionnaires bilingues et commerciaux (物書堂 et consorts) sont protégés par le droit d'auteur, je n'indique donc pas où les trouver ; les dictionnaires de la communauté Yomitan, maintenus librement (la famille JMdict, listes de fréquence, dictionnaires de grammaire, résumés Wikipédia, etc.), suffisent pour bâtir ce squelette. Vous avez déjà des dictionnaires MDX de l'époque GoldenDict ou Eudic ? Glissez-les : inutile de chercher des versions Yomitan.

## D'où vient la prononciation

**Paramètres → Recherche → Gérer les sources audio** : plusieurs sources peuvent être configurées et sont essayées dans l'ordre :

- **Base de données audio locale** : la bibliothèque de prononciation du pack recommandé en est une ; elle a le **même format de base de données** que le « serveur audio local » de Yomitan (l'ensemble NHK / Shinmeikai / JPod / Forvo). Si vous avez déjà téléchargé ces données pour Yomitan, « Ajouter une base de données audio locale » pointée vers son `entries.db` fonctionne directement, avec la possibilité de référencer le fichier d'origine sans le copier.
- **URL personnalisée** : toute adresse http(s) qui renvoie de l'audio, avec les marqueurs `{term}` / `{reading}`.
- **Interconnexion Fushi** : utilisez la bibliothèque de prononciation du bureau depuis votre téléphone sans installer les 9,5 Go, voir [interconnexion](/faq/interconnect.fr).

Avec « Lecture automatique de l'audio lors de la recherche » activée, la fenêtre joue la prononciation de la première source dès son ouverture.

## Situations courantes

- **Format de dictionnaire non reconnu** : les dictionnaires Yomitan doivent être un zip (contenant `index.json` ; les anciens dictionnaires Yomichan sont aussi acceptés) ; pour MDX, sélectionnez uniquement le `.mdx` (plus le `.mdd` à côté) et ne décompressez rien au préalable.
- **Le dictionnaire MDX n'a ni images ni audio** : le `.mdd` du même nom a été oublié ; importez-le à nouveau.
- **« Mettre à niveau le format des dictionnaires ? » après une mise à jour** : depuis la 3.4.0, les dictionnaires utilisent un index plus rapide, et les dictionnaires existants sont mis à niveau sur place après confirmation (index bien plus petit, correspondance exacte par clé). Les versions de Fushi plus anciennes ne peuvent pas lire les dictionnaires mis à niveau, donc revenir en arrière suppose de les réimporter ; si vous choisissez « Plus tard », un avis reste sur la page des dictionnaires.
- **Les expressions longues ne sont pas reconnues / les recherches semblent lentes** : « Longueur de la fenêtre d'analyse » sous **Paramètres → Recherche** définit combien de caractères à partir du curseur sont essayés comme candidat le plus long (8–32, 16 par défaut). Des valeurs plus grandes trouvent des expressions plus longues mais ralentissent chaque recherche.
- **Les recherches sont devenues lentes / la fenêtre est trop longue** : masquez les dictionnaires que vous n'utilisez pas, ou repliez-les.
- **Le même mot répété dans plusieurs dictionnaires** : placez les bilingues à la fin et repliez-les ; lisez d'abord l'entrée monolingue.
- **Polices, couleurs, mise en page dans la fenêtre** : « Style du dictionnaire » sous Paramètres → Recherche, réglable par dictionnaire ; « Unifier les styles des dictionnaires » (activé par défaut) recolore avec la couleur d'accent du thème actuel les étiquettes, mises en valeur et bordures qu'apportent les dictionnaires importés ; désactivez-le pour conserver l'apparence propre à chaque dictionnaire.
