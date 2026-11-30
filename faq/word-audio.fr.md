---
title: "Comment installer l'audio des mots dans Fushi ? Comment l'écouter lors des recherches et le mettre sur mes cartes ?"
description: "La prononciation des mots vient des sources audio : la bibliothèque de prononciation locale du pack recommandé (japonais + anglais), une base de données audio au même format que le Local Audio Server de Yomitan, un lien en ligne personnalisé, ou la bibliothèque de votre ordinateur via Fushi Interconnect. Une fois configuré, touchez le haut-parleur dans la fenêtre de recherche pour écouter, et les cartes créées (révision Fushi ou Anki) reçoivent automatiquement l'audio du mot."
category: "Recherche et dictionnaires"
order: 123
date: 2026-11-30
lang: fr
---

Chaque entrée de la fenêtre de recherche a un **haut-parleur** à côté : touchez-le pour entendre la prononciation standard du mot. En japonais, c'est très important : la lecture d'un mot en kanji, sa hauteur mélodique, les voyelles longues et les consonnes doubles sont faciles à mal deviner à partir des seuls kana et évidentes après une seule écoute. Quand vous créez une carte, ce clip est aussi ajouté à la carte pour que vous puissiez l'entendre pendant la révision dans la révision Fushi (ou dans Anki).

Le haut-parleur ne produit pourtant pas de son par lui-même : il cherche l'audio dans vos **sources audio**. Cette page explique quels types existent, comment les installer et comment les utiliser.

D'abord, deux choses distinctes : l'**audio de mot** est au niveau du dictionnaire, « comment ce mot se prononce », un court clip par mot ; l'**audio de phrase** est la réplique originale de l'anime ou du livre audio que vous consommez, découpée dans le média lui-même. Cette page ne traite que du premier. L'audio de phrase ne demande aucune configuration : Fushi le découpe dans ce qui est en cours de lecture quand vous créez la carte.

## La méthode simple : la bibliothèque locale du pack recommandé

Après avoir installé le [pack recommandé](/faq/pack.fr) dans l'assistant d'accueil, vous disposez d'une **bibliothèque locale d'audio de prononciation** couvrant le japonais et l'anglais. Elle se trouve sur votre appareil : les recherches n'utilisent pas le réseau et n'attendent pas, touchez le haut-parleur et ça joue. Si vous n'étudiez que le japonais ou l'anglais, le pack suffit.

Si vous étudiez une autre langue, ou si vous ne voulez pas du pack (il est volumineux), lisez la suite pour tout configurer vous-même.

## Types de source audio

Tout se trouve dans **Réglages → Recherche → Prononciation et retour → Gérer les sources audio** (le « Configurer l'audio de prononciation » de l'assistant d'accueil ouvre la même boîte de dialogue). Vous pouvez ajouter plusieurs sources ; elles sont essayées dans l'ordre de la liste :

| Source | Ce que c'est | Idéal pour |
|---|---|---|
| **Audio local** | Un fichier de base de données audio sur cet appareil | Hors ligne, rapide, recherches fréquentes |
| **Audio distant** | Un modèle de lien http(s) qui renvoie un fichier audio | Un service de prononciation en ligne déjà existant |
| **Fushi Interconnect** | La bibliothèque de prononciation d'un autre appareil associé (en général votre ordinateur) | Téléphones où vous ne voulez pas d'un gros fichier |

### Base de données audio locale

Touchez « **Ajouter une base de données audio locale** » et choisissez un fichier de base de données audio. Le format est **le même** que celui du Local Audio Server de Yomitan : si vous avez déjà téléchargé ces données pour Yomitan (enregistrements de NHK, de dictionnaires, jpod, forvo, etc.), choisissez simplement son fichier de base de données (`entries.db` ; la version Android utilise couramment `android.db`) et cela fonctionne sans conversion.

Le sélecteur propose l'option « **Référencer le fichier original (ne pas copier)** » : la base de données reste où elle est et est lue depuis son chemin d'origine ; la source ne fonctionne plus si le fichier est déplacé ou supprimé. Ces bases font souvent plusieurs Go, donc référencer vous évite une seconde copie. Sur Android, si le système ne remet à Fushi qu'une copie temporaire (sans chemin réel), vous verrez « Le fichier sélectionné est une copie temporaire. Importation d'une copie persistante à la place. » : copier est alors la seule option.

Une base de données contient généralement plusieurs sources d'enregistrement (différents dictionnaires, différents locuteurs). Après l'ajout, utilisez « **Modifier les sources** » sur cette source pour cocher les sous-sources à utiliser et définir la « **Priorité des sources** » : par exemple, placez NHK avant forvo pour que la lecture standard du présentateur l'emporte.

Si vous voyez « Base de données audio indisponible. Sélectionnez à nouveau le fichier DB d'origine. », vous avez très probablement déplacé ou supprimé un fichier référencé ; utilisez « Sélectionner à nouveau la base de données audio » pour le retrouver — les réglages de vos sous-sources sont conservés.

### Audio distant (lien personnalisé)

Saisissez une adresse http(s) utilisant `{term}` (mot-vedette) et `{reading}` comme marqueurs ; ils sont remplacés par le mot courant lors de la recherche. Le lien doit être en http(s) et contenir un marqueur term ou reading, sinon il ne peut pas être enregistré. Le lien peut renvoyer le fichier audio lui-même ou un JSON de liste de sources audio de style Yomitan (celui que renvoie le serveur audio local de Yomitan) ; les deux fonctionnent.

Les liens pointant vers cet appareil (`127.0.0.1`, `localhost`, etc.) déclenchent un avertissement : repointez-les quand vous changez de machine. Vous pourriez, par exemple, brancher ainsi un Yomitan Local Audio Server que vous hébergez vous-même ; mais comme Fushi peut lire cette base directement, l'« Audio local » ci-dessus est plus simple.

### Fushi Interconnect

Vous ne voulez pas plusieurs Go d'audio sur votre téléphone ? Dès que votre ordinateur exécute un hôte [Fushi Interconnect](/faq/interconnect.fr) et que le téléphone est associé, ajoutez sur le téléphone une source « **Fushi Interconnect** » et les recherches récupéreront l'audio depuis la bibliothèque de l'ordinateur. Tant que l'ordinateur est éteint, cette source ne peut pas répondre ; il vaut donc mieux placer une source distante après elle comme solution de repli.

## Écouter pendant les recherches

- **Toucher le haut-parleur** : joue la source par défaut — la première source de votre liste qui possède le mot.
- **Appui long sur le haut-parleur (tactile) / clic droit (ordinateur)** : ouvre un menu « Choisir la source audio » listant chaque enregistrement trouvé pour ce mot par chaque source activée (nom de la source + locuteur / variante) ; touchez-en un pour le jouer. Avec le focus clavier sur le haut-parleur, Maj+F10 ou la touche Menu l'ouvre aussi. Ce choix **n'affecte que cette lecture**.
- **Raccourci** : « Lire l'audio du mot » dans le groupe « Pop-up du dictionnaire » fonctionne tant que le pointeur est sur la fenêtre ; réassignez-le dans Réglages → Général → Clavier et manette → Raccourcis.
- **Lire automatiquement le mot lors de la recherche** (Réglages → Recherche → Prononciation et retour, activé par défaut) : joue l'audio de la première source dès l'ouverture de la fenêtre. Désactivez-le si c'est trop bruyant.
- **Volume audio de la recherche** : un curseur dans le même groupe qui règle uniquement le volume de l'audio des mots, indépendamment des vidéos et des livres audio.

Quand rien n'est trouvé, « Aucun audio disponible » s'affiche à côté du haut-parleur. Ce n'est pas un dysfonctionnement : la base de données ne contient pas le mot, ou le mot-vedette / la lecture ne correspond pas (fréquent pour les noms propres, les mots nouveaux et les lectures inhabituelles).

### La synthèse vocale en dernier recours

Quand ni l'audio local ni l'audio en ligne n'ont le mot, Fushi se rabat sur la synthèse vocale (TTS) pour générer la prononciation, et les cartes l'utilisent aussi. Par défaut, elle utilise la **Voix du système** (le moteur vocal intégré à chaque plateforme) ; dans le groupe « Repli de prononciation » de **Réglages → Modèles → Synthèse vocale (TTS)**, vous pouvez choisir une autre voix configurée dans « Voix de lecture à voix haute », ou « Ne pas utiliser la TTS », et régler une « Vitesse de la voix de secours » distincte. Avec une voix en ligne, le texte de l'entrée est envoyé à ce service. Les lectures synthétisées ne valent pas de vrais enregistrements — l'accent de hauteur en particulier peut être faux — considérez-la donc uniquement comme un repli.

## Comment l'audio du mot arrive sur les cartes

Quand vous créez avec le plus, l'audio du mot est ajouté automatiquement à la carte. La [révision Fushi](/faq/srs.fr) par défaut utilise le type de note prêt à l'emploi « Fushi Card » : l'audio y est inséré directement et stocké dans la bibliothèque de révision, sans rien à configurer.

### Si vous préférez continuer avec Anki

L'audio du mot remplit le champ associé à `{audio}`, et le fichier audio est stocké dans la collection de médias d'Anki — la carte le joue même en dehors de Fushi.

- Avec le **paquet Lapis** que Fushi crée en une touche, `ExpressionAudio` est déjà associé à `{audio}` ; rien à configurer.
- Avec votre propre type de note, associez le champ audio à `{audio}` dans **Réglages → Création de cartes → Correspondances des champs**.
- La création utilise la **source par défaut** (le même clip que joue le haut-parleur), pas une source choisie temporairement dans le menu d'appui long. Pour que les cartes utilisent toujours une source d'enregistrement donnée, placez-la en tête dans « Gérer les sources audio » / « Modifier les sources ».
- La carte reçoit aussi l'**audio de phrase** (`{sentence-audio}`, la réplique originale) — ne confondez pas les deux.

Savoir si l'audio du mot doit figurer au recto de la carte relève de la méthode d'étude ; nous recommandons de ne pas le mettre au recto et de l'écouter au verso — les raisons sont dans [Que dois-je configurer dans Anki après la connexion ?](/faq/anki-basics.fr) (le même raisonnement vaut pour la révision Fushi).

## Plateformes et problèmes courants

- **Pas assez de stockage sur le téléphone** : utilisez « Référencer le fichier original » pour éviter la copie, ou utilisez simplement une source « Fushi Interconnect » et laissez le téléphone interroger l'ordinateur.
- **Choisir une grosse base de données sur Android est lent / échoue** : assurez-vous d'avoir choisi le fichier de base de données lui-même et non une archive ; avec « Référencer le fichier original (ne pas copier) » coché et un vrai chemin de fichier disponible, Fushi ne fait pas une autre copie de plusieurs Go.
- **Ce fichier n'est pas une base de données audio utilisable** : mauvais fichier (ce n'est pas une base de données Local Audio Server, ou elle ne contient pas d'audio).
- **La source distante expire / l'hôte est introuvable** : le lien est faux, le service n'est pas lancé ou le réseau ne l'atteint pas ; supprimez les sources distantes que vous n'utilisez pas pour que les recherches ne les attendent pas.
- **Seuls certains mots ont de l'audio** : aucune bibliothèque ne couvre tous les mots. Ajouter une autre source (une autre base de données ou une source en ligne) comble certaines lacunes, mais ne courez pas après les 100 %.
- L'accent de hauteur et l'audio fonctionnent mieux ensemble ; voir [Comment afficher l'accent de hauteur du japonais](/faq/pitch-accent.fr). Les autres boutons de la fenêtre sont expliqués dans [Comment fonctionne la fenêtre de recherche ?](/faq/lookup-popup.fr)
