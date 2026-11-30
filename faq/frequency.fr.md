---
title: "Qu'est-ce qu'un dictionnaire de fréquence, et comment m'aide-t-il à savoir si un mot vaut la peine d'être appris ?"
description: "Un dictionnaire de fréquence indique à quel point un mot est courant dans les romans, les animés et les textes du web. Installez-en un : la fenêtre de recherche de Fushi affiche un rang de fréquence, les cartes créées l'enregistrent dans un champ, et les nouvelles cartes de la révision Fushi (ou d'Anki) peuvent sortir par fréquence, les mots courants d'abord. Que vous appreniez le japonais avec des animés ou avec des cartes, vous commencez par les mots les plus utiles."
category: "Recherche et dictionnaires"
order: 122
date: 2026-11-30
lang: fr
---

La ressource la plus rare quand on apprend une langue, c'est le temps. Une série d'animation ou un light novel contient des centaines, voire des milliers de mots inconnus : en faire une carte de chacun vous noie sous les révisions, et n'en faire aucune, c'est ne rien retenir. Un **dictionnaire de fréquence** répond à la question « lequel d'abord ? » : il indique le rang d'un mot dans un vaste ensemble de textes réels — plus il est haut, plus le mot est courant et plus il vaut la peine d'être appris en premier.

## Ce qu'est un dictionnaire de fréquence

Un dictionnaire de fréquence n'est pas un dictionnaire de définitions. Il n'explique rien ; il attribue simplement à chaque mot un **rang** (ou un nombre d'occurrences) : on prend un grand corpus — romans, sous-titres d'animés, actualités, articles web, Wikipédia, etc. —, on compte combien de fois chaque mot apparaît et on trie du plus fréquent au moins fréquent. する, ある et こと sont tout en haut ; les mots littéraires obscurs se trouvent des centaines de milliers de rangs plus bas.

Pour un apprenant, les rangs sont à certains égards plus utiles que les définitions :

- **Les mots du haut sont ceux que vous rencontrerez sans cesse.** Les premiers milliers de mots couvrent l'essentiel des textes courants ; une fois qu'ils sont solides, la densité de mots inconnus chute vite.
- **Les mots très bas peuvent attendre.** Un mot classé au-delà de 100 000 peut ne pas revenir pendant un an ; en faire une carte ne fait qu'alourdir la charge de révision.
- **Des corpus différents donnent des fréquences différentes.** Les corpus de romans, d'animés et d'actualités ont chacun leur penchant : si vous regardez surtout des animés, consultez les fréquences d'animés / de sous-titres ; si vous lisez des light novels, celles des romans. Comparer deux dictionnaires de fréquence issus de corpus différents est plus précis que de se fier à un seul.

Fushi utilise des dictionnaires de fréquence au **format Yomitan** (un zip contenant des enregistrements `freq` dans `term_meta_bank`). La communauté Yomitan maintient de nombreuses listes de fréquence gratuites, construites à partir de romans, d'animés, de Wikipédia, de textes web et d'autres corpus. Importez-les comme n'importe quel autre dictionnaire — voir [Comment importer des dictionnaires ?](/faq/dictionaries.fr) — et elles apparaissent dans le groupe « Fréquence » de **Paramètres → Recherche → Dictionnaires**. Le [pack recommandé](/faq/pack.fr) inclut déjà des dictionnaires de fréquence.

## Lire la fréquence dans la fenêtre de recherche

Avec un dictionnaire de fréquence installé, chaque entrée de la fenêtre affiche une ligne de fréquence :

- **Par défaut, c'est une seule étiquette « avg »** suivie d'un nombre. C'est « **Agréger les fréquences de mots** » : Fushi combine les rangs de vos dictionnaires de fréquence en un seul nombre grâce à la **moyenne harmonique**. La moyenne harmonique penche vers les petits nombres : si un dictionnaire indique que le mot est très courant, la valeur combinée n'est pas entraînée loin par un grand nombre venant d'un autre.
- **Touchez l'étiquette** pour la déplier en valeurs propres à chaque dictionnaire de fréquence (chacune précédée du nom du dictionnaire) ; touchez à nouveau pour la replier.
- Si vous ne voulez pas de la valeur combinée, désactivez « **Agréger les fréquences de mots** » (activé par défaut) dans **Paramètres → Recherche → Contenu des entrées** : la fenêtre liste alors directement la valeur de chaque dictionnaire.

Certains dictionnaires de fréquence affichent plus qu'un simple nombre — un suffixe ou une mise en forme particulière, comme des marques propres à une lecture. Pour la valeur combinée, Fushi n'utilise que les premiers chiffres.

### Comment lire le nombre

Le nombre est un **rang** : plus il est petit, plus le mot est courant. Une intuition approximative (elle varie selon le corpus et le dictionnaire) :

| Rang | Signification approximative |
|---|---|
| Top 1 000–2 000 | Mots de base très fréquents, rencontrés presque chaque jour ; apprenez-les dès que vous les voyez |
| Top 5 000–10 000 | Le vocabulaire courant des romans et des animés ; créez ces cartes en premier |
| 10 000–30 000 | Fréquence moyenne, souvent liée à des genres particuliers ; vous pouvez attendre de les avoir croisés deux ou trois fois |
| Au-delà de 30 000 | Basse fréquence, termes techniques, graphies rares ; cherchez-les sans les apprendre, sauf envie réelle |

Ce sont des règles empiriques, pas des lois. Un mot classé 40 000 qui apparaît dans chaque épisode de la série que vous regardez est, pour vous, un mot très fréquent : une liste de fréquence décrit le cas moyen, et c'est votre propre exposition qui a le dernier mot.

## Utiliser la fréquence pour décider de créer une carte ou non

Une routine pratique :

1. Cherchez les mots comme d'habitude en regardant et en lisant — **tous les mots recherchés ne deviennent pas des cartes**.
2. Jetez un œil au nombre avg dans la fenêtre : si le rang est élevé et que vous ne connaissez pas le mot, touchez le plus et créez la carte.
3. Laissez pour l'instant ceux qui sont mal classés. Si vous continuez à les croiser, créez la carte à ce moment-là : la répétition dans ce que vous consommez prouve en soi qu'ils comptent pour vous.
4. Pour garder sous contrôle le nombre de nouvelles cartes par jour, voir [Combien de cartes dois-je créer par jour ?](/faq/cards-per-day.fr)

Les cartes avec phrase se retiennent mieux que les cartes de mot seul, car vous vous souvenez « je l'ai vu dans cette scène » ; le plus de Fushi reprend par défaut la phrase d'origine et l'audio — voir [Comment créer ma première carte ?](/faq/first-card.fr)

## La fréquence sur les cartes : deux variables

Quand vous créez une carte avec le plus, la fréquence produit deux valeurs de champ :

| Variable | Contenu |
|---|---|
| `{frequencies}` | La valeur de chaque dictionnaire de fréquence (HTML, utile pour le verso de la carte) |
| `{frequency-harmonic-rank}` | Le **rang unique** après la moyenne harmonique ; 9999999 si aucune fréquence n'a été trouvée |

Avec la révision Fushi, le type de note par défaut « Fushi Card » est déjà associé : le champ `Frequency` reçoit `{frequencies}` et `FrequencyRank` reçoit `{frequency-harmonic-rank}`, sans rien à configurer.

Si vous utilisez Anki : dans le **paquet Lapis** que Fushi crée en une touche, le champ `Frequency` est associé à `{frequencies}` et `FreqSort` à `{frequency-harmonic-rank}`. `FreqSort` sert au tri : un simple nombre que la fonction « Réorganiser les nouvelles cartes par fréquence » décrite plus bas peut lire directement, sans refaire de recherche. Dans les deux cas, avec votre propre type de note, associez les champs à ces variables dans **Paramètres → Création de cartes → Correspondances des champs**.

## Nouvelles cartes par fréquence : les mots courants d'abord

Après une session de création, les nouvelles cartes sortent dans l'ordre où elles ont été ajoutées : un mot rare créé aujourd'hui depuis un animé peut passer avant un mot courant créé demain depuis un livre. Fushi peut les mettre en file par fréquence.

Avec la **révision Fushi**, c'est le plus simple : réglez l'« **Ordre des nouvelles cartes** » du paquet de révision sur « **Par fréquence** », et les nouvelles cartes sortent selon le rang de fréquence enregistré sur chaque carte lors de la création (FreqSort), les mots courants d'abord, sans réorganisation manuelle ; « Par position » utilise les positions écrites par « Réorganiser les nouvelles cartes par fréquence », décrit plus bas.

### Réorganiser à la main : « Réorganiser les nouvelles cartes par fréquence » (ce sur quoi comptent les utilisateurs d'Anki)

Anki lui-même n'affiche les nouvelles cartes que dans l'ordre où elles ont été ajoutées ; avec Anki, c'est donc la fonction à utiliser. Cherchez « **Réorganiser les nouvelles cartes par fréquence** » dans **Paramètres → Création de cartes** :

1. Choisissez un paquet (sous-paquets inclus ; les cartes des paquets filtrés sont ignorées).
2. Choisissez la « **Source de fréquence** » :
   - **Dictionnaires de fréquence** : cherche le mot de chaque carte dans vos dictionnaires de fréquence. Vous pouvez cocher ceux à utiliser ; les dictionnaires de fréquence masqués ne sont pas chargés, donc réaffichez-les d'abord dans la gestion des dictionnaires. Si rien n'est sélectionné, tous les dictionnaires chargés sont utilisés.
   - **Champ de la note** : lit directement le champ associé à `{frequency-harmonic-rank}` (FreqSort dans Lapis) — sans recherche dans les dictionnaires, c'est l'option la plus rapide.
3. Avec plusieurs dictionnaires, choisissez comment « **Combiner plusieurs dictionnaires** » : « Moyenne harmonique » ou « Meilleur rang » (le meilleur rang parmi eux).
4. Pour inverser l'ordre et faire passer les mots rares en premier, cochez « **Mots rares d'abord** ».
5. Appuyez d'abord sur « **Aperçu** » : il indique combien il y a de nouvelles cartes, combien ont une fréquence, combien n'en ont pas (celles-ci restent à la fin) et combien de positions vont changer. Puis appuyez sur « **Appliquer** ».

Quelques règles :

- **Seules les nouvelles cartes sont touchées ; les cartes en révision ne le sont jamais.** Une carte qui cesse d'être nouvelle pendant la réorganisation est ignorée.
- **Les erreurs peuvent être annulées** : « Annuler la dernière réorganisation » restaure les positions enregistrées avant la dernière réorganisation ; les cartes que vous avez étudiées depuis restent où elles sont.
- **L'ordre des nouvelles cartes du paquet doit être séquentiel** : si les options du paquet collectent / trient les nouvelles cartes de façon aléatoire, les positions écrites sont ignorées. Réglez l'ordre de collecte / de tri des nouvelles cartes sur séquentiel dans les options de paquet d'Anki.
- Activez « **Repositionnement automatique après la création** » : les nouvelles cartes du paquet sont réorganisées par fréquence environ 30 secondes après la dernière carte créée, sans que vous ayez à le lancer à la main.
- **Backends pris en charge** : AnkiConnect sur un ordinateur connecté à Anki de bureau (la version d'AnkiConnect doit proposer l'API native `scheduling.repositionNewCards` ; les anciennes versions affichent « Cette version d'AnkiConnect ne peut pas repositionner les nouvelles cartes » — mettez AnkiConnect à jour), et la [révision Fushi](/faq/srs.fr) quand c'est votre cible de création. Ce n'est pas disponible quand vous êtes connecté à AnkiDroid / AnkiMobile ; réorganisez sur l'ordinateur une fois les cartes synchronisées.

Les réglages de la révision elle-même se trouvent dans [Qu'est-ce que la révision Fushi ?](/faq/srs.fr) ; pour Anki, les réglages recommandés (FSRS, utilisation des boutons) sont dans [Que dois-je configurer dans Anki après la connexion ?](/faq/anki-basics.fr)

## Problèmes courants

- **Pas de fréquence dans la fenêtre** : aucun dictionnaire de fréquence n'est installé, ou il est masqué ; vérifiez le groupe « Fréquence » dans la gestion des dictionnaires.
- **Certains mots n'ont pas de fréquence** : la liste n'inclut pas le mot, ou propose une graphie / lecture différente de celle que vous avez trouvée (fréquent avec les graphies en kana et les kanji variants). Les cartes sans fréquence vont à la fin lors de la réorganisation.
- **Le nombre avg est très éloigné de la valeur d'un dictionnaire** : la moyenne harmonique penche vers le rang le plus petit (le plus courant) ; touchez l'étiquette pour voir chaque dictionnaire, ou désactivez « Agréger les fréquences de mots ».
- **L'ordre dans Anki n'a pas changé après la réorganisation** : vérifiez si les options du paquet utilisent un ordre aléatoire des nouvelles cartes.
- **« Disponible uniquement avec AnkiConnect. »** : vous êtes connecté à AnkiDroid / AnkiMobile ; faites-le sur un ordinateur connecté à Anki de bureau, ou, avec la révision Fushi, utilisez « Ordre des nouvelles cartes → Par fréquence ».
