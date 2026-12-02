---
title: "Qu'est-ce qui rend la planification RWKV meilleure ? Pourquoi les cartes reviennent-elles sans cesse et les révisions s'accumulent-elles ?"
description: "RWKV est le planificateur par défaut de la révision de Fushi. Il prédit le rappel nettement mieux que FSRS et SM-2 et n'a besoin d'aucun entraînement de paramètres. Des cartes qui tournent en boucle toute la journée, pas de place pour de nouvelles cartes, des milliers de révisions juste après le changement : presque toujours, la rétention cible est réglée trop haut (par exemple en recopiant les 90 % par défaut d'Anki). Cet article explique pourquoi et ce qu'il faut changer."
category: "Révision et création de cartes"
order: 55.6
date: 2026-11-30
lang: fr
---

Les paquets de la [révision Fushi](/faq/srs.fr) sont planifiés par **RWKV** par défaut. Cet article explique d'abord pourquoi nous le recommandons à tout le monde, puis répond aux questions les plus fréquentes après le changement.

## Pourquoi RWKV plutôt que FSRS ou SM-2 ?

**RWKV suit votre cerveau** : il apprend de tout votre historique de révisions comment vous retenez et comment vous oubliez, alors que FSRS et SM-2 calculent les intervalles à partir d'une formule écrite à l'avance.

Un planificateur n'a qu'une tâche : **deviner correctement si vous vous souvenez encore d'une carte à l'instant présent**. S'il devine bien, les cartes dont vous avez besoin ne sont jamais oubliées, et celles que vous savez déjà ne sont pas rabâchées pour rien. Le benchmark public [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark) compare des algorithmes sur les historiques de révision de dix mille vrais utilisateurs d'Anki. Dans le tableau qui inclut les révisions du même jour (519 millions de révisions au total) :

| Algorithme | Log Loss (plus bas = mieux) | AUC (plus haut = mieux) |
|---|---|---|
| **RWKV** | **0.2660** | **0.8450** |
| FSRS-7 (optimisé sur vos données) | 0.3206 | 0.7475 |
| FSRS-7 (paramètres par défaut) | 0.3399 | 0.7283 |
| FSRS-6 (optimisé sur vos données ; le FSRS d'Anki, désactivé par défaut et à activer au fond des options du paquet) | 0.3842 | 0.6830 |
| SM-2 (ce qu'Anki utilise par défaut)¹ | 0.8144 | 0.5605 |

<p class="table-note">¹ Les tableaux du README de srs-benchmark ne listent pas SM-2. Cette ligne est calculée à partir des résultats par utilisateur de son dépôt (<code>result/SM2-short-secs.jsonl</code>), pondérés par le nombre de révisions. La méthode diffère légèrement de celle des lignes du dessus, mais l'écart est bien trop grand pour changer la conclusion.</p>

> Tant que vous n'activez pas FSRS vous-même, Anki planifie toujours avec SM-2 : une formule fixe vieille de plus de 30 ans, qui n'apprend rien de votre historique.

**Il n'y a pas photo.** En passant de sa 6e à sa 7e génération, FSRS a gagné 0,065 d'AUC ; RWKV devance FSRS-7 de 0,098, soit une fois et demie ce qu'a apporté toute une génération de FSRS, et son avance en Log Loss approche elle aussi une génération entière. FSRS affine les paramètres d'une formule génération après génération ; RWKV prend une tout autre voie : au lieu d'ajuster une courbe d'oubli par carte, un réseau de neurones lit directement tout votre historique de révisions.

D'où vient l'écart :

- **Il lit tout votre historique, pas seulement cette carte.** FSRS conserve deux ou trois nombres par carte (stabilité, difficulté) et ne regarde que les révisions de cette carte. RWKV est un réseau de neurones qui lit dans l'ordre toutes les révisions que vous avez faites et suit la carte, ses cartes sœurs de la même note, le paquet, et la façon dont vous vous en sortez globalement ces derniers temps. Un coup de mou récent, un paquet globalement difficile, une carte sœur du même mot que vous venez de rater : tout compte.
- **Aucun entraînement, précis dès le premier jour.** FSRS a besoin d'assez de vos propres révisions avant de pouvoir optimiser ses paramètres, et tourne d'ici là sur les valeurs par défaut. Les poids de RWKV ont été entraînés sur des milliers d'autres utilisateurs ; dans le benchmark ci-dessus, **il n'a jamais vu les utilisateurs sur lesquels il a été évalué**, et il reste plus précis que FSRS optimisé sur les données mêmes de ces utilisateurs.
- **Les révisions du même jour sont aussi bien prédites.** L'avance de RWKV est la plus grande dans le tableau avec révisions du même jour : le moment où une carte ratée revient est calculé à partir de son estimation de rappel, pas à partir d'étapes d'apprentissage fixes.
- **Il s'adapte à votre forme du jour.** Chaque réponse le met à jour, et la façon dont vous répondez aux autres cartes change le moment où une carte revient ; les échéances ne sont pas figées au moment où vous répondez.
- **Il regarde aussi le temps que vous avez pris.** Un « Bien » lent et hésitant et un « Bien » instantané ne sont pas la même chose pour lui.

Le modèle par défaut de Fushi est un modèle plus petit de la même famille, dimensionné pour économiser la mémoire sur téléphone (ses auteurs ont mesuré un Log Loss d'environ 0.277 sur des utilisateurs mis de côté, au même niveau que le tableau ; les jeux de test diffèrent, donc les chiffres ne sont pas directement comparables). Il calcule des résultats identiques au bit près sur les cinq plateformes, si bien que les appareils qui synchronisent le même historique de révisions construisent la même file.

Les inconvénients, dits franchement :

- Les cartes de révision **n'ont pas d'échéance fixe** ; le moment où elles apparaissent varie avec votre état global, donc « combien demain » est moins évident qu'avec FSRS.
- **La rétention cible n'a pas le même sens qu'avec FSRS, et recopier votre réglage FSRS peut faire exploser les révisions en très peu de temps** — la plupart des questions ci-dessous viennent de là.
- **Des prédictions précises ne veulent pas dire moins de révisions.** Le benchmark ne mesure que la qualité des prédictions de chaque algorithme, donc RWKV ne peut pas améliorer son score en planifiant des révisions en plus. Il ne promet pas non plus moins de révisions que FSRS, et il n'existe pas de conversion du type « RWKV à 80 % équivaut à FSRS à 80 % ».

## Comment RWKV décide-t-il quelles cartes afficher ?

Comprenez ceci et le reste de la page en découle :

1. À chaque construction de la file, RWKV calcule pour chaque carte de révision **la probabilité que vous y répondiez correctement maintenant** (son rappel).
2. Les cartes dont le rappel est **égal ou inférieur à la rétention cible** sont affichées, la plus basse d'abord ; les autres ne le sont pas. **Il ignore les échéances.**
3. Une carte à laquelle vous avez déjà répondu aujourd'hui ne revient qu'après **5 autres réponses dans le même groupe de paquets et 30 secondes** (les valeurs par défaut de « Répétitions le même jour »).
4. Par défaut, c'est **les révisions d'abord, puis les nouvelles cartes** : les nouvelles cartes n'arrivent qu'une fois les révisions épuisées.
5. « Révisions par jour » est le point d'arrêt du jour, compté par défaut en réponses.

La clé est le point 1 : l'estimation de rappel de RWKV **ne part pas de 100 % pour décroître.** Même juste après une bonne réponse, il estime un rappel proche de votre taux de réussite réel sur des cartes de ce type.

## Les mêmes douze cartes reviennent toute la journée et je n'atteins jamais les nouvelles. Pourquoi ?

Presque toujours parce que **votre rétention cible est plus haute que votre taux de réussite réel sur ces cartes**.

Que faire :

1. **Réglez la rétention cible entre 60 et 80 %.** L'intérêt des 90 % est surtout psychologique : vous rencontrez rarement une carte que vous ne retrouvez pas, donc vous vous demandez moins si quelque chose cloche avec votre mémoire ou avec l'appli. Mais ne pas se rappeler deux à quatre cartes sur dix pendant la révision est normal, et c'est bien ce qui doit arriver : c'est exactement le bon moment pour réviser. Si vous vous souvenez de chaque carte, vous révisez trop tôt et vous passez plus de temps que nécessaire.
2. **Réglez « Nouvelles cartes et révisions » sur « Mixte » ou « Nouvelles d'abord »** (réglages du paquet) pour que de nouvelles cartes sortent encore les jours de grosses révisions. Les paquets RWKV ne réduisent pas les nouvelles cartes à cause de la charge de révision ; ils affichent toujours le total de « Nouvelles cartes par jour ».
3. **Considérez « Révisions par jour » comme le point d'arrêt du jour** : arrêtez-vous quand vous l'atteignez et laissez le reste pour demain.
4. Pour la carte que vous n'arrivez vraiment pas à retenir, **Suspendre** ou **Supprimer**. Chaque paquet a quelques cartes qui ne tiennent jamais ; c'est normal et cela arrive à tout le monde.

## Est-ce parce que je n'appuie que sur « Bien » et jamais sur « Facile » ?

**En gros, non.** RWKV apprend de vos propres habitudes de boutons : si vous n'utilisez que « À revoir » et « Bien », il vous lit à travers ces deux boutons. C'est pourquoi Fushi propose « Masquer les boutons « Difficile » et « Facile » » : n'utiliser que deux boutons est tout à fait correct. La règle : **« Bien » si vous vous en souveniez, « À revoir » sinon**. N'appuyez pas sur « Facile » juste pour faire disparaître une carte ; cela lui fait vous surestimer. De même, **n'utilisez pas « Difficile » à la place de « À revoir »** : « Difficile » signifie que vous vous en souveniez, mais avec effort. Si vous appuyez sur « Difficile » alors que vous avez réellement échoué à vous rappeler la carte, le modèle croira que vous vous en souveniez.

La vraie raison pour laquelle les cartes reviennent est dans la section précédente.

## J'appuie souvent sur « À revoir ». RWKV pense-t-il que je suis mauvais et me noie-t-il sous les révisions ?

À moitié vrai. En plus de chaque carte, RWKV suit aussi le paquet entier et vos résultats globaux récents. Beaucoup de « À revoir » dans un paquet lui indiquent que le paquet est globalement difficile, donc **le rappel des autres cartes de ce paquet est aussi estimé plus bas**, plus de cartes passent sous la cible et les révisions augmentent.

Il ne vous punit pas ; il estime honnêtement que vos chances de réussir ces cartes sont faibles en ce moment. Appuyez sur « À revoir » quand vous échouez. Appuyer sur « Bien » pour réduire la charge fausse ses estimations, et des cartes vous échapperont précisément quand elles ont besoin d'être révisées. Pour la charge elle-même, voir la section précédente.

## Avec FSRS, deux « Bien » terminent une carte pour la journée. Pourquoi RWKV l'affiche-t-il encore après quatre ou cinq ?

Avec FSRS, une carte est terminée pour la journée à cause des **étapes d'apprentissage** : quelques « Bien » la font passer par les étapes, elle est diplômée et planifiée à plusieurs jours. C'est une règle fixe, sans rapport avec le fait que vous la sachiez vraiment.

Au moment où elle est diplômée, la courbe d'oubli de FSRS commence à 100 % : il ne tient pas compte de la difficulté de la carte ni du fait que vous l'ayez vraiment apprise. Quelques jours plus tard, vous pouvez très bien la rater quand même ; vous ne le voyez simplement pas aujourd'hui.

RWKV n'utilise pas d'étapes. Il estime honnêtement la probabilité que vous réussissiez encore la carte un peu plus tard. Tant que cette estimation est sous la cible, la carte peut revenir le même jour (à chaque fois au moins 5 autres réponses et 30 secondes d'écart). La voir encore après quatre ou cinq « Bien » signifie que, d'après lui, vous ne la maîtrisez vraiment pas encore.

La racine du problème n'est donc pas l'algorithme, mais ces quelques cartes : trop difficiles, trop proches d'autres cartes, ou avec une phrase d'exemple faible. Plutôt que de baisser sans cesse la rétention cible, occupez-vous des cartes — **Suspendre** ou **Supprimer**, ou les refaire avec un meilleur exemple. Gardez la rétention cible entre 60 et 80 %.

Par ailleurs, pour les paquets RWKV, il est recommandé de laisser les **Étapes d'apprentissage** et les **Étapes de réapprentissage** vides et de laisser RWKV décider quand une carte ratée revient ; les paquets qui ont repris des étapes d'un préréglage Anki affichent un avertissement dans les réglages.

## Je viens de passer à RWKV (ou d'ouvrir l'appli pour la première fois aujourd'hui) et des centaines ou des milliers de révisions sont apparues. Que s'est-il passé ?

RWKV **ignore les anciennes échéances**. Au moment où vous changez, toutes les cartes de révision dont le rappel est sous la cible deviennent éligibles d'un coup — y compris celles que FSRS avait planifiées à plusieurs jours ou semaines. Plus la rétention cible est haute, plus il en apparaît à la fois. C'est pourquoi ceux qui ont changé à 80 % ont été choqués par le nombre de révisions.

Que faire :

- Commencez par baisser la rétention cible à 60–80 % ; le nombre baisse aussitôt.
- Gardez la limite quotidienne de révisions (200 réponses par défaut) et arrêtez-vous chaque jour quand vous l'atteignez. L'arriéré se résorbe en quelques jours, et les cartes en tête sont toujours celles que vous risquez le plus d'oublier.
- « Révisions minimales par jour » (40 par défaut pour les nouveaux paquets) complète les révisions quand RWKV pense que vous vous souvenez de tout ; cela n'a rien à voir avec un afflux soudain.

## Le nombre à réviser change après chaque réponse, et monte parfois. Pourquoi ?

C'est normal. Le nombre à réviser est **un instantané de l'instant présent** : après chaque réponse, RWKV réestime le rappel de vos autres cartes d'après la façon dont cette réponse s'est passée (« Mettre à jour la file RWKV toutes les N réponses » dans les réglages du paquet vaut 1 par défaut : il recalcule donc en arrière-plan après chaque réponse, et les nouvelles estimations s'appliquent dès la carte suivante). Si vous répondez mieux que prévu, certaines cartes passent au-dessus de la cible et sortent d'elles-mêmes de la file ; si vous répondez moins bien, d'autres cartes passent sous la cible et la rejoignent.

Donc 3 000 à réviser ne veut pas dire qu'il faut répondre 3 000 fois pour les vider : le nombre peut baisser bien plus vite qu'une carte par réponse, ou au contraire monter. Un passage de 1 000 à 3 000 ne signifie pas non plus que votre charge réelle a triplé.

Prenez ce nombre comme un repère, pas comme un chiffre à ramener à zéro aujourd'hui : arrêtez-vous en atteignant « Révisions par jour » et laissez le reste pour demain. Réviser moins peut vouloir dire se souvenir d'une part plus faible de vos cartes ; arbitrer entre temps de révision et rétention vous appartient.

## Je me souviens de tout, pourquoi des cartes s'affichent-elles quand même ?

Vérifiez **Révisions minimales par jour** dans les réglages du paquet : tant que vous n'avez pas révisé ce nombre aujourd'hui, il complète avec les cartes au rappel le plus bas même si toutes sont au-dessus de la cible. Les nouveaux paquets ont 40 par défaut (un cinquième de la limite quotidienne de révisions) ; mettez 0 si vous n'en voulez pas.

## Le rappel d'une carte est sous la rétention cible, mais elle ne s'affiche pas. Est-ce normal ?

En général, oui. Vérifiez d'abord ces cas :

- **Ce n'est pas le rappel de RWKV que vous regardez.** La « Rétention » de « Parcourir » est calculée à partir de la courbe d'oubli de FSRS (l'état mémoire FSRS-7 tenu à jour en arrière-plan), pas par RWKV. Les paquets RWKV ne se classent que selon l'estimation de RWKV lui-même, et les deux peuvent être très éloignées : FSRS peut afficher 60 % alors que RWKV estime 85 %. Les chiffres de RWKV se trouvent dans le panneau RWKV de la page d'accueil, sous « Rappel en ce moment » et « Sous la cible ».
- **Vous y avez déjà répondu aujourd'hui.** « Répétitions le même jour » retient la carte jusqu'à ce qu'il y ait eu 5 autres réponses dans les paquets partageant les mêmes réglages et que 30 secondes se soient écoulées. S'il ne manque que du temps, elle revient d'elle-même ; s'il manque encore des réponses, répondez d'abord à d'autres cartes.
- **Les « Révisions par jour » d'aujourd'hui sont épuisées** (la limite d'un paquet parent compte aussi). Les cartes éligibles sortent du rappel le plus bas au plus haut ; celles au-delà de la limite attendent demain.
- **La carte est suspendue ou enfouie** (« Suspendre » / « Enfouir jusqu'à demain ») : elle ne s'affiche pas, aussi bas que soit son rappel.
- **Vous révisez un autre paquet.** Une révision lancée depuis un sous-paquet n'affiche que les cartes de ce sous-paquet.

## « Sous la cible » sur la page d'accueil ne correspond pas au nombre à réviser du paquet, et deux appareils diffèrent d'une carte ou deux ?

« Sous la cible » dans le panneau RWKV de la page d'accueil est **le nombre de cartes actuellement sous la cible** — une mesure. Le nombre à réviser du paquet est **ce qui est réellement en file aujourd'hui** : il ajoute les cartes complétées par « Révisions minimales par jour » et retire les cartes auxquelles vous venez de répondre et qui attendent, ainsi que celles coupées par la limite quotidienne. Les deux nombres sont faits pour différer.

Quand deux appareils diffèrent d'une carte ou deux, c'est en général une carte pile sur la ligne de la cible qu'un infime décalage de temps fait passer de l'autre côté. Vérifiez aussi que les deux appareils utilisent la même **Taille du modèle** dans les réglages du paquet.

## RWKV lit-il le contenu de mes cartes ?

Non. Il ne lit que vos historiques de révision : le bouton sur lequel vous avez appuyé, le temps écoulé depuis la dernière révision, le temps mis à répondre, si la carte était en apprentissage ou en révision, et à quelle carte, note, paquet et préréglage appartient chaque réponse. Le texte, les images et l'audio de vos cartes ne lui sont jamais transmis.

Il ne « s'entraîne » pas non plus sur votre appareil. Les poids du modèle ont été entraînés à l'avance ; Fushi se contente de lire votre historique de révisions, dans l'ordre, pour mettre à jour son image de votre mémoire. Inutile donc d'attendre qu'il ait accumulé assez de données ou qu'il vous « apprenne » d'abord.

## Les révisions d'un paquet influencent-elles les autres paquets ?

Oui. RWKV lit toutes les révisions de tous les paquets du même profil, et sait de quel paquet et de quel préréglage chacune provient. Cela lui permet de tenir compte de votre état global (par exemple une baisse de forme récente sur l'ensemble) tout en distinguant un paquet difficile d'un paquet facile. C'est aussi pourquoi appuyer souvent sur « À revoir » abaisse le rappel des autres cartes du même paquet, comme décrit plus haut.

Cela fait partie de ce qui le rend précis, et en général il n'y a rien à séparer. Si vous tenez vraiment à ce que deux ensembles de cartes ne s'influencent pas du tout, mettez-les dans des profils différents : chaque profil a ses propres cartes, son propre historique de révisions et son propre état RWKV.

## Si je reviens à FSRS-7 pour l'instant, est-ce que je perds quelque chose ?

Non. Les paquets RWKV tiennent à jour en arrière-plan l'état de mémoire FSRS-7 et l'échéance de chaque carte ; après avoir réglé l'**Algorithme de planification** du paquet sur FSRS-7, il planifie donc à partir de ces échéances. Votre historique de révisions est conservé en entier, et si vous repassez à RWKV, il recalcule à partir de tout cet historique.

## Réglages recommandés en un coup d'œil

| Réglage (réglages du paquet) | Recommandation | Pourquoi |
|---|---|---|
| Rétention cible | 60–80 % ; pas les 90 % par défaut d'Anki | Le rappel de RWKV ne part pas de 100 % pour décroître ; même juste après une bonne réponse, il se situe près de votre taux de réussite réel. Si la cible est au-dessus, les cartes que vous venez de répondre restent sous la cible, le même lot revient sans cesse et les révisions explosent. Oublier deux à quatre cartes sur dix à la révision est le rythme normal |
| Révisions par jour | 200 réponses par défaut, soit 10 fois les nouvelles cartes par jour par défaut (20) ; si vous changez la limite de nouvelles cartes, ajustez celle-ci dans le même rapport | Le nombre de cartes dues de RWKV change à chaque réponse et des cartes passent sans cesse sous la cible ; sans plafond, vous risquez de continuer sans jamais vous arrêter. La limite est le point d'arrêt du jour : les cartes sortent du rappel le plus bas au plus haut ; arrêtez-vous en l'atteignant et laissez le reste pour demain |
| Étapes d'apprentissage / Étapes de réapprentissage | Laisser vides | Les étapes sont une règle fixe : répondez assez de fois et la carte est acquise. Elles ne servent en général qu'aux planificateurs à date d'échéance comme FSRS. RWKV estime lui-même quand une carte échouée doit revenir ; laisser les étapes vides lui confie entièrement ce moment |
| Révisions minimales par jour | 40 par défaut, soit un cinquième de la limite quotidienne de révisions. Tant que vous n'avez pas fait ce nombre de révisions aujourd'hui, le complément est pris parmi les cartes au rappel le plus bas, même si toutes sont au-dessus de la cible ; mettez `0` si vous ne le voulez pas | RWKV ne met à jour ses estimations qu'à partir de nouvelles réponses. Juste après avoir résorbé un arriéré, par exemple, il peut n'afficher qu'une douzaine ou une vingtaine de cartes par jour ; si vous répondez trop peu, il n'obtient aucune information nouvelle et les cartes suivantes ne ressortent pas non plus. Répondre chaque jour à au moins 25 à 50 cartes au rappel le plus bas lui fournit un échantillon frais, et les cartes à réviser se mettent à ressortir |
