---
title: "Qu'est-ce que le modèle de carte Lapis ? Que met Fushi dans chaque champ quand il crée une carte, et comment le modifier ?"
description: "Lapis est le type de note Anki que Fushi crée en un geste dans Paramètres → Création de cartes quand ta cible est Anki (il intègre Lapis 1.7.0 ; la révision Fushi par défaut utilise sa version plus récente, le type de note Fushi Card) : le mot, la lecture, l'audio du mot, la phrase source, l'audio de la phrase, la capture ou l'animation, l'accent de hauteur, la fréquence et la source ont chacun leur propre champ, et le type de carte par défaut est \"mot + phrase\". Modifie les correspondances de champs dans Paramètres → Création de cartes → Correspondances des champs, et change l'apparence des cartes dans \"Style des cartes Lapis\" sans écrire de CSS."
category: "Révision et création de cartes"
order: 59.5
date: 2026-11-30
lang: fr
---

Quand tu touches le bouton plus dans Fushi, la carte n'est pas un simple bloc de texte : Fushi remplit un ensemble de champs distincts définis par un type de note Anki (modèle de carte) appelé **Lapis**. Une fois que tu sais ce qui va dans quel champ, tu comprends pourquoi la carte a cet aspect et où aller pour la modifier. Par défaut, Fushi utilise sa [révision Fushi](/faq/srs.fr) intégrée, dont les cartes emploient Fushi Card, la version plus récente de Lapis (voir la fin de cet article) ; cet article s'adresse surtout à celles et ceux qui ont choisi Anki. Pour la configuration (installer Anki et le connecter à Fushi), voir [Comment connecter Anki ?](/faq/anki.fr) ; pour créer ta première carte, voir [Comment créer des cartes en regardant un anime ?](/faq/first-card.fr).

## Qu'est-ce que Lapis ?

Lapis est un type de note Anki open source créé par Ruri, itokatsu et kuri (donkuri/lapis sur GitHub), publié sous licence GPL-3.0. Il est conçu pour le flux « chercher un mot et en faire une carte » : une seule carte contient le mot, la lecture, les définitions, la phrase d'exemple, l'audio de la phrase et une image, et le recto t'en montre le moins possible ; tout le détail est au verso.

Fushi embarque tels quels le recto, le verso et la feuille de style de Lapis **1.7.0**, plus un petit bloc de CSS supplémentaire qui corrige des problèmes d'affichage (comme une pastille d'accent de hauteur trop large, ou des listes de définitions trop indentées sur d'anciennes cartes). Il ne modifie pas la structure d'origine.

Pour le créer : dans **Paramètres → Création de cartes**, touche **« Créer un paquet Lapis »**. Cela ajoute à Anki un type de note nommé Lapis et un paquet nommé Lapis, et les sélectionne comme cible de création ; l'étape Anki de l'assistant de démarrage te guide pour la même opération. Si Anki possède déjà Lapis, Fushi affiche « Le type de note et le paquet Lapis existent déjà — sélectionnés. » et ne crée pas de seconde copie.

Un Lapis que tu as installé toi-même fonctionne aussi : si le nom du type de note contient « lapis », ou s'il possède les trois champs `Expression`, `MainDefinition` et `Sentence`, Fushi le traite comme Lapis et applique les correspondances par défaut aux **champs pas encore associés**. Les champs que tu as déjà associés à la main ne sont pas touchés.

## Que met Fushi dans chaque champ ?

Voici les correspondances de champs d'origine de Fushi pour Lapis. La colonne de gauche est le nom du champ Anki, celle du milieu l'espace réservé de Fushi (écrit exactement de la même façon dans **Paramètres → Création de cartes → Correspondances des champs**) :

| Champ Lapis | Espace réservé | Ce qui y va |
|---|---|---|
| Expression | `{expression}` | Le mot-vedette lui-même (forme du dictionnaire, p. ex. 食べる) |
| ExpressionFurigana | `{furigana-plain}` | Le mot-vedette avec furigana |
| ExpressionReading | `{reading}` | La lecture |
| ExpressionAudio | `{audio}` | **Audio du mot**, issu de la bibliothèque d'audio de mots que tu as installée |
| SelectionText | `{popup-selection-html}` | La partie d'une définition que tu as surlignée dans la fenêtre de recherche, avec les couleurs et la mise en page du dictionnaire |
| MainDefinition | `{glossary-first}` | **Définition principale** : le dictionnaire sur lequel tu as fait un appui long dans la fenêtre, ou le premier si tu n'en as pas choisi |
| Sentence | `{sentence}` | **Phrase source** : la ligne où le mot est apparu, avec le mot cible en gras |
| SentenceAudio | `{sentence-audio}` | **Audio de la phrase** : l'audio d'origine de cette ligne dans la vidéo, ou cette phrase d'un livre audio |
| Picture | `{card-image}` | **Image de la carte** : une capture ou une animation pour la vidéo, la couverture pour les livres |
| Glossary | `{glossary}` | Les définitions de tous les dictionnaires |
| PitchPosition | `{pitch-accent-positions}` | Position de l'accent de hauteur (nécessite un dictionnaire d'accent de hauteur) |
| PitchCategories | `{pitch-accent-categories}` | Schéma de l'accent de hauteur (heiban, atamadaka, …) |
| Frequency | `{frequencies}` | Les fréquences indiquées par chaque dictionnaire de fréquences |
| FreqSort | `{frequency-harmonic-rank}` | Un rang de fréquence agrégé, utilisé par « Réorganiser les nouvelles cartes par fréquence » |
| MiscInfo | `{source-link} {clip-timestamp}` | **Source** : le titre de l'œuvre (un lien vers l'endroit exact dans Fushi) + l'heure de l'extrait |
| IsWordAndSentenceCard | `x` | Interrupteur du type de carte, voir la section suivante |

**Champs laissés vides volontairement** : DefinitionPicture, SentenceFurigana, Hint, IsClickCard, IsSentenceCard et IsAudioCard. Laisser SentenceFurigana vide est ce que recommande Lapis lui-même (les furigana de la phrase t'afficheraient les lectures au recto) ; les trois autres champs `Is…` sont des interrupteurs de type de carte et un seul doit être rempli à la fois.

Quelques détails de plus :

- **Capture ou animation** : choisis dans « Image de carte vidéo » sous **Paramètres → Création de cartes → Médias des cartes** : « Capture d'écran au moment de la création », « Capture d'écran au début du sous-titre », « GIF animé (clip de sous-titre) » ou « Clip vidéo avec son ». Le format d'animation peut être AVIF, WebP ou GIF ; « Qualité image / GIF » et « Qualité audio » se trouvent sur la même page.
- **Clip vidéo avec son** nécessite un type de note capable de lire de la vidéo : adapte Lapis dans « Adaptation de la lecture vidéo » sur la même page. Sans cette adaptation, Fushi se rabat sur GIF + audio et affiche « Ce type de note n'est pas adapté à la vidéo… ». Si tu révises avec AnkiMobile sur iPhone, règle « Format de l'extrait vidéo » sur MP4 (AnkiMobile ne lit pas le WebM).
- **Audio de la phrase coupé au début ou à la fin** : ajuste « Marge audio avant la phrase » et « Marge audio après la phrase ». La marge n'empiète jamais sur la ligne précédente ou suivante.
- **Une réplique répartie sur plusieurs sous-titres** : sélectionne-les ensemble dans la liste des sous-titres avant de créer la carte, et la phrase et son audio couvriront toute la plage.
- **Champs d'accent de hauteur ou de fréquence vides** : en général, le dictionnaire correspondant n'est pas installé. Le [pack recommandé](/faq/pack.fr) de l'assistant de démarrage inclut des dictionnaires japonais d'accent de hauteur et de fréquence.

## Comment passer d'un des cinq types de carte de Lapis à un autre ?

Lapis utilise quelques champs interrupteurs pour décider de ce que montre le recto. La règle : **mets n'importe quoi (par convention `x`) dans un seul d'entre eux au plus et laisse les autres vides.**

| Interrupteur rempli | Le recto montre |
|---|---|
| Aucun | **Carte de mot** : seulement le mot |
| IsWordAndSentenceCard (par défaut dans Fushi) | **Carte mot + phrase** : le mot, avec en dessous la phrase source comme indice |
| IsSentenceCard | **Carte de phrase** : la phrase entière — la comprends-tu ? |
| IsClickCard | **Carte à clic** : d'abord le mot ; touche-le (ou appuie sur C) pour passer à la phrase |
| IsAudioCard | **Carte audio** : la phrase avec son audio, le mot cible en gras remplacé par [...] |

Le réglage par défaut de Fushi est mot + phrase : pas d'audio au recto, seulement le mot et la phrase d'où il vient, si bien qu'une révision teste « en voyant ce mot dans un vrai contexte, puis-je retrouver sa lecture et son sens ? ». Pourquoi l'audio reste hors du recto est expliqué dans [Comment utiliser Anki ?](/faq/anki-basics.fr)

Pour changer le type de carte, va dans **Paramètres → Création de cartes → Correspondances des champs**, touche le champ et saisis `x` dans la zone de saisie ou efface-la. (Cette boîte de dialogue te laisse choisir un espace réservé dans la liste ou saisir du texte directement ; les combinaisons comme les deux espaces réservés de MiscInfo s'y écrivent aussi.) Les correspondances de champs n'affectent que les cartes que tu crées **à partir de maintenant** ; les cartes déjà dans Anki doivent être modifiées dans le navigateur d'Anki.

## Comment changer l'apparence des cartes Lapis dans Fushi ?

**Paramètres → Création de cartes → Style des cartes Lapis** est un éditeur qui ne demande pas d'écrire du CSS. (Il n'apparaît qu'avec AnkiConnect et AnkiDroid ; AnkiMobile n'autorise pas la modification des types de note, donc il n'y a pas cette entrée sur iPhone.)

- **Éditeur visuel** : un aperçu en direct de la carte Lapis en haut, qui peut basculer entre recto et verso. Touche n'importe quelle partie de l'aperçu (mot, lecture, phrase, encadré de définitions, définition principale, …) pour la sélectionner, puis ajuste en dessous la taille de police, la couleur du texte, la surbrillance d'arrière-plan, le gras, l'alignement, la hauteur de ligne, la marge et le remplissage, la bordure et le rayon des coins.
- **Disposition** : utilise les propres interrupteurs de disposition de Lapis, de sorte qu'Anki sur ordinateur et sur mobile la respectent — « Position de l'image » (à gauche du mot / à droite du mot / dans la phrase), « Position de la phrase » (au-dessus / en dessous des définitions) et « Boutons audio » (à côté de la lecture / dans la phrase / fixés en bas).
- **Zones personnalisées** : affichent des champs existants ailleurs sur la carte (haut de la carte, sous le mot, sous la phrase, sous les définitions, bas de la carte). Affichage uniquement : aucun champ Anki n'est ajouté ni supprimé.
- **Échelle de police de la carte**, **CSS personnalisé**, **CSS avancé** : change l'échelle de toutes les tailles de police d'un coup, ou ajoute ton propre CSS (il va dans une section utilisateur protégée de la feuille de style).

Rien n'atteint Anki tant que tu n'as pas touché **« Appliquer le style à Anki »**, et Fushi fait d'abord une sauvegarde. Si Fushi remarque que le modèle Lapis dans Anki a été modifié à la main, il demande d'abord confirmation (« Modèle modifié dans Anki ») avant de l'écraser. Si quelque chose casse, il y a trois façons de revenir en arrière : **« Sauvegarder le modèle Lapis »** pour enregistrer toi-même une copie, **« Restaurer depuis une sauvegarde »** et **« Restaurer le Lapis d'usine »** (écrase le style et les modèles recto/verso avec la version intégrée et réinitialise l'échelle de police, le CSS personnalisé et les zones personnalisées ; les données de tes cartes ne sont pas touchées).

## Dois-je utiliser Lapis ?

Non. Choisis un autre paquet et un autre type de note dans **Paramètres → Création de cartes**, puis donne un espace réservé à chaque champ dans « Correspondances des champs ». Tous les espaces réservés du tableau ci-dessus fonctionnent avec n'importe quel type de note, et il y en a d'autres, comme « Titre du document » et « Phrase de sous-titre ». À garder en tête :

- Le **premier champ** du type de note doit être associé, sinon Anki rejette la carte (« The first field of the selected note type is empty… ») ;
- après un changement de type de note, si aucune des anciennes correspondances n'appartient au nouveau, Anki rejette aussi la carte : refais les associations ;
- l'éditeur « Style des cartes Lapis » ne comprend que Lapis ; pour les autres modèles, change l'apparence toi-même dans Anki.

Dans le doute avec Anki, utilise Lapis : c'est le modèle par défaut de Fushi pour Anki, les correspondances d'origine fonctionnent d'emblée, « Réorganiser les nouvelles cartes par fréquence » peut utiliser directement son champ FreqSort, et l'éditeur de style ainsi que la sauvegarde/restauration n'existent que pour lui.

## Et la révision Fushi ?

Avec le réglage par défaut, la révision intégrée de Fushi ([Puis-je réviser sans Anki ?](/faq/srs.fr)), les cartes utilisent le type de note **Fushi Card** — la version plus récente du modèle Lapis, dont les champs correspondent à ceux de Lapis par le sens et dont l'historique de révision suit la carte. Quand tu déplaces un ancien paquet Lapis d'Anki vers la révision Fushi, tu peux cocher « Convertir les anciennes notes Lapis en carte Fushi ».
