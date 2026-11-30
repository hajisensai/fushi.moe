---
title: "J'ai trouvé un bogue dans Fushi ou j'ai une suggestion : où la signaler ?"
description: "Le plus simple est d'utiliser les retours dans l'application : Paramètres → Système et à propos → À propos → Commentaires (des boutons existent aussi dans la barre d'outils de l'accueil et sur la bulle flottante). Vous pouvez joindre des captures d'écran, des vidéos, des journaux et des infos sur l'appareil, puis consulter plus tard les réponses du développeur et l'état de la correction dans le centre de retours. Vous pouvez aussi ouvrir un ticket GitHub, discuter sur Discord ou écrire à contact@fushi.moe pour tout ce qui est privé."
category: "Dépannage"
order: 320
date: 2026-11-30
lang: fr
---

Le plus simple est d'utiliser les **retours dans l'application**, disponibles sur les cinq plateformes :

- Vous les trouverez dans **Paramètres → Système et à propos → À propos → Commentaires** ; la barre d'outils de l'accueil et la bulle flottante ont aussi des boutons de retour.
- Renseignez un titre et des détails (ce qui s'est passé, ce que vous attendiez, comment le reproduire). Vous pouvez joindre des captures d'écran, des vidéos et des fichiers d'exemple, et cocher « Joindre les journaux » et « Joindre les infos de l'appareil » (version de l'application, version du système, modèle de l'appareil, etc.).
- Après l'envoi, le centre de retours affiche l'état, les réponses du développeur et l'avancement de la correction, par exemple « Corrigé, sera inclus dans la prochaine version stable » ou « Corrigé dans votre version ». Activez « M'avertir des réponses à mes retours » pour ne pas avoir à vérifier sans cesse.
- Après un plantage, Fushi demande au lancement suivant s'il faut envoyer le journal de plantage au développeur ; activez « Envoyer automatiquement les journaux de plantage » dans **Paramètres → Système et à propos → Confidentialité** pour ne plus avoir la question.

Les retours vont uniquement aux développeurs de Fushi sur fushi.moe et ne servent qu'à examiner les problèmes, voir [Où sont stockées mes données ?](/faq/data.fr).

Les canaux publics fonctionnent aussi : ouvrez un [ticket](https://github.com/hajisensai/Fushi/issues) sur GitHub ou venez discuter sur [Discord](https://discord.gg/WhjwyGmm7f). Pour tout ce que vous préférez ne pas publier, écrivez à [contact@fushi.moe](mailto:contact@fushi.moe).

Quel que soit le canal, indiquez la plateforme, la version (**Paramètres → Système et à propos → À propos**) et les étapes pour reproduire le problème. Si vous devez retrouver les journaux vous-même, les journaux d'erreurs, les vidages de plantage et le journal de débogage se trouvent dans **Paramètres → Système et à propos → Diagnostic**. Avec une version de débogage, commencez par passer à la plus récente et réessayez, voir [Versions stable, bêta et de débogage](/faq/channels.fr).
