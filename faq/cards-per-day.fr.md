---
title: "Combien de nouvelles cartes par jour ? Combien de temps réviser ? Que faire face à un retard ?"
description: "Quand vous créez des cartes en regardant des animes, 5 à 20 nouvelles cartes par jour et 15 à 30 minutes de révision suffisent, et une rétention cible de 70 à 80 % réduit nettement la charge de révision. Les nouvelles cartes déterminent votre charge de révision deux ou trois semaines plus tard, et en ajouter trop est la première raison d'abandonner les révisions ; en cas de retard, mettez les nouvelles cartes en pause et résorbez-le un peu chaque jour. Valable pour la révision intégrée de Fushi comme pour Anki."
category: "Méthode d'apprentissage"
order: 403
date: 2026-11-30
lang: fr
---

Presque tous ceux qui débutent la répétition espacée ([révision Fushi](/faq/srs.fr) ou Anki) font la même erreur : un jour de motivation, ils ajoutent des dizaines, voire une centaine de nouvelles cartes ; deux ou trois semaines plus tard, chaque séance commence par des centaines de révisions à faire, et un jour ils n'ouvrent tout simplement plus leurs révisions. Cette page explique combien de cartes ajouter, combien de temps réviser et comment s'en sortir quand un retard s'est accumulé. Les réglages de planification sont décrits dans [Qu'est-ce que la révision Fushi ?](/faq/srs.fr) et [Qu'est-ce qui rend la planification RWKV meilleure ?](/faq/rwkv.fr) (pour Anki, voir [Comment utiliser Anki ?](/faq/anki-basics.fr)) ; cette page ne traite que du volume.

## Combien de nouvelles cartes par jour ?

**Nous recommandons 5 à 20 nouvelles cartes par jour**, soit la même fourchette que le [guide d'immersion](/fr/immersion). Où vous vous situez dépend du temps de révision que vous pouvez dégager de façon fiable chaque jour :

- Peu de temps ou vous débutez : 5 à 10.
- Environ une demi-heure de révision par jour : 10 à 20.
- Vous en voulez plus : tenez bon un à deux mois, regardez où se stabilise votre charge de révision, puis augmentez progressivement.

Dans les réglages de paquet de la révision Fushi, cela s'appelle « Nouvelles cartes par jour » (dans les options de paquet d'Anki : Nouvelles cartes/jour, 20 par défaut). C'est un plafond, pas un quota à atteindre : n'en étudier que 5 aujourd'hui est tout à fait correct.

Pourquoi tant de retenue ? Parce que **le nombre de nouvelles cartes ne détermine pas le travail d'aujourd'hui, mais votre travail quotidien des semaines suivantes.** Une fois une carte apprise, elle revient plusieurs fois dans les semaines qui suivent, à intervalles croissants. Chaque carte supplémentaire ajoutée aujourd'hui devient une série de révisions réparties sur les semaines à venir. La charge de révision a donc toujours deux ou trois semaines de retard sur les nouvelles cartes ; quand vous vous dites « ça fait beaucoup de révisions », les cartes en trop sont arrivées depuis longtemps, et c'est pourquoi trop de nouvelles cartes est la raison pour laquelle la plupart des gens abandonnent les révisions.

## Combien de temps réviser chaque jour ?

**15 à 30 minutes par jour, faites correctement.** C'est mieux qu'une séance de deux heures de temps en temps, car la répétition espacée repose sur la révision le jour où la carte est due : sauter quelques jours fait bien plus de mal que d'en faire un peu moins chaque jour.

Quelques habitudes pratiques :

- **Les révisions d'abord, les nouvelles cartes ensuite.** Venez à bout de ce qui est dû et n'ajoutez de nouvelles cartes que s'il vous reste de l'énergie.
- **Les mauvais jours, cinq minutes seulement.** Cinq minutes comptent. Aller lentement n'est pas grave tant que vous ne décrochez pas : une fois l'habitude rompue, la reprendre coûte bien plus qu'on ne l'imagine.
- **Ne vous torturez pas pendant la révision.** « Encore » et « Bien » sont les seuls boutons dont vous avez besoin ; si une carte ne revient pas, appuyez sur Encore au lieu de la fixer pendant trente secondes.
- **Surveillez le temps par carte.** Si une carte prend régulièrement un temps fou, le problème vient généralement de la carte elle-même (phrase trop difficile, définition trop longue), pas de votre mémoire.

## Contrôler la charge avec la rétention cible

Les planificateurs ont un réglage de rétention : la part des cartes dont vous voulez vous souvenir quand elles apparaissent. Plus vous la réglez haut, plus les cartes reviennent souvent et plus la charge est grande ; en la baissant un peu, les intervalles s'allongent et les révisions diminuent, au prix de davantage de cartes dont vous ne vous souvenez pas à leur apparition.

Le guide d'immersion suggère de **la régler entre 70 et 80 %**. Le raisonnement : si vous apprenez en regardant des contenus, vous recevez énormément d'input en dehors de vos révisions et vous croiserez ces mots encore et encore dans les séries et les livres ; les révisions n'ont donc pas à maintenir seules chaque carte à un taux de rappel très élevé. Confiez cette part du travail à l'input et réviser devient beaucoup plus léger. Une fois que le planificateur s'en charge, cessez de modifier le calendrier à la main et faites confiance aux intervalles calculés.

**Révision Fushi** ([Qu'est-ce que la révision Fushi ?](/faq/srs.fr)) : « Rétention cible » dans les réglages du paquet est ce paramètre, et RWKV (par défaut) comme FSRS-7 (en option) planifient en s'y référant ; « Nouvelles cartes par jour » se trouve sur la même page. Les paquets FSRS-7 peuvent activer « Adapter les nouvelles cartes à la charge de révision » pour qu'il sorte moins de nouvelles cartes quand beaucoup sont dues ; les paquets RWKV ne s'adaptent pas à la charge et affichent toujours la limite complète de nouvelles cartes, et une rétention cible supérieure à votre taux de réussite réel fait exploser les révisions : voir [Qu'est-ce qui rend la planification RWKV meilleure ?](/faq/rwkv.fr).

**Si vous préférez rester sur Anki** : si vous utilisez encore l'ancien algorithme par défaut d'Anki, la première chose à faire est de passer à **FSRS** (étapes dans [Comment utiliser Anki ?](/faq/anki-basics.fr)). FSRS prédit le moment où vous oublierez à partir de votre propre historique de révision et atteint la même rétention avec moins de révisions ; dans Anki, le réglage ci-dessus s'appelle « rétention souhaitée » (desired retention).

## Les fonctions de Fushi qui aident à maîtriser le volume

- **Les mots courants d'abord** : avec la révision Fushi, réglez l'« Ordre des nouvelles cartes » du paquet sur « Par fréquence » et les nouvelles cartes sortent selon le rang de fréquence enregistré sur chaque carte à sa création, les mots courants en premier. Ainsi, la dizaine de cartes que vous apprenez chaque jour sont toujours les mots les plus courants, et les mots rares passent à la fin : les apprendre plus tard, ou jamais, coûte peu. Avec Anki, « Réorganiser les nouvelles cartes par fréquence » dans **Paramètres → Création de cartes** réécrit l'ordre d'apprentissage des nouvelles cartes d'un paquet pour que les mots courants passent d'abord ; les cartes de révision ne sont jamais touchées. La source de fréquence peut être vos dictionnaires de fréquence installés ou le champ FreqSort de Lapis ; vous pouvez prévisualiser d'abord et « Annuler la dernière réorganisation » si besoin, et avec « Repositionnement automatique après la création » activé, Fushi réorganise le paquet environ 30 secondes après votre dernière carte créée. Côté Anki, les deux ne fonctionnent qu'avec AnkiConnect (Anki de bureau) ; de plus, si les options de paquet d'Anki utilisent un ordre aléatoire des nouvelles cartes, la réorganisation reste sans effet : réglez l'ordre de collecte/tri des nouvelles cartes sur séquentiel.
- **Création par lots** (Anki) : une fois activée, les cartes sont d'abord enregistrées sur l'appareil puis envoyées ensemble à Anki plus tard. Pratique pour créer des cartes sur le téléphone en regardant, puis s'en occuper sur l'ordinateur, et pour supprimer les cartes créées sur un coup de tête avant leur envoi.
- **Plusieurs lignes dans une carte** : quand une réplique s'étend sur plusieurs sous-titres, sélectionnez-les ensemble dans la liste des sous-titres et créez une seule carte au lieu de plusieurs.
- **Créez moins** : le contrôle de volume le plus efficace se joue au moment de la création. Ne créez que des phrases où exactement un mot est inconnu et ignorez celles que vous ne comprenez pas du tout ; voir [Qu'est-ce que le sentence mining ?](/faq/sentence-mining.fr)

## Que faire face à un retard ?

Des centaines ou des milliers de révisions en retard ? Pas de panique, et ne supprimez pas le paquet pour tout recommencer. Procédez dans cet ordre :

1. **Arrêtez d'abord les nouvelles cartes.** Mettez la limite de nouvelles cartes par jour du paquet à 0 pour l'instant, ou cessez de créer des cartes dans Fushi un moment. Tant que de nouvelles cartes arrivent, le retard ne fait que grossir.
2. **Fixez une quantité de révision quotidienne** et résorbez le retard sur plusieurs jours, voire une à deux semaines. Écluser des centaines de cartes en une journée est épuisant et pousse à répondre à la légère ; votre temps de révision habituel suffit.
3. **Faites d'abord les cartes échues le plus récemment.** Les cartes en retard depuis longtemps sont probablement déjà oubliées, et un jour ou deux de plus changent peu ; les cartes qui viennent d'arriver à échéance profitent le plus d'une révision à temps. Les paquets RWKV de la révision Fushi ignorent les dates d'échéance et affichent déjà en premier les cartes que vous risquez le plus d'oublier : vous pouvez donc sauter cette étape.
4. **Appuyez sur Encore quand vous ne vous souveniez pas.** Après un retard, beaucoup de cartes ne reviendront pas : c'est normal. N'appuyez pas sur Bien juste pour ne plus les voir. Le planificateur (RWKV, FSRS) replanifie d'après vos vraies réponses.
5. **Éliminez les cartes inutiles.** Si une carte ne semble plus valoir la peine (trop rare, phrase trop difficile, créée par erreur), suspendez-la ou supprimez-la dans la révision Fushi (ou dans Anki) au lieu d'y consacrer du temps de révision.
6. **Réintroduisez les nouvelles cartes une fois le retard résorbé**, en partant plus bas qu'avant : si vous étiez à 20, commencez à 10 et augmentez quand tout est stable.

Un retard vient presque toujours de trop de nouvelles cartes ou d'une pause de quelques jours. Une fois résorbé, visez un peu chaque jour plutôt que de remplir à nouveau la limite.

## Questions fréquentes

- **Les paquets prêts à l'emploi et mes propres cartes comptent-ils séparément ?** Comptez-les ensemble. Que les cartes viennent d'un paquet pour débutants comme Kaishi ou du mining d'animes, gardez le total de nouvelles cartes par jour entre 5 et 20. Au début, le paquet prêt à l'emploi peut occuper la plupart des places ; une fois votre vocabulaire de base en place, cédez-les peu à peu à vos propres cartes.
- **Puis-je étudier davantage le week-end ?** Regardez plus et recevez plus d'input, bien sûr, mais évitez de doubler d'un coup les nouvelles cartes : elles reviendront toutes ensemble sur quelques jours, deux ou trois semaines plus tard.
- **Est-il normal que le temps de révision continue d'augmenter ?** Pendant un moment au début, la charge de révision monte avec les nouvelles cartes, puis se stabilise progressivement. Si elle continue de monter au-delà de ce que vous supportez, baissez la limite de nouvelles cartes.
