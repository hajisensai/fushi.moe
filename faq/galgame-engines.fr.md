---
title: "Quels moteurs le hook de texte de galgames de Fushi prend-il en charge ? Comment fonctionne-t-il, et comment la carte de recherche apparaît-elle sur l'écran du jeu ?"
description: "Sous Windows, Fushi capte les dialogues des galgames avec un assistant d'injection isolé et LunaHook intégré, puis utilise des adaptateurs par moteur pour la voix de chaque ligne et les cartes de recherche en jeu. L'état de prise en charge suit le manifeste de prise en charge des moteurs : SiglusEngine et Unity IL2CPP sont vérifiés, KiriKiri, TyranoScript et d'autres sont partiels, le reste est implémenté mais non vérifié."
category: "Jeux"
order: 87.6
date: 2026-11-30
lang: fr
---

[Comment connecter un galgame à Fushi ?](/faq/galgame.fr) explique comment l'utiliser ; cet article répond aux questions plus bas niveau : comment Fushi extrait le dialogue d'un jeu, pourquoi cela ne fonctionne que sous Windows, quels moteurs sont pris en charge et à quel degré, et comment fonctionne le « toucher le texte directement sur l'écran du jeu pour le rechercher ».

En bref : **le hook de texte est réservé à Windows**, et « pris en charge » existe à plusieurs niveaux. La liste des moteurs ci-dessous est recopiée du manifeste de prise en charge des moteurs du dépôt Fushi (`native/galgame_hook/engine-support.yaml`), et tout ce qui n'a pas été vérifié sur un vrai jeu est indiqué comme « non vérifié ».

## Fonctionnement : assistant d'injection + LunaHook + adaptateurs de moteur

Quand vous appuyez sur **Lancer et capturer** (ou **Attacher et capturer** pour un jeu déjà en cours d'exécution), Fushi fait à peu près ceci :

1. **Lance un injecteur isolé** : les composants d'injection sont des assistants x86 et x64 compilés séparément (un exe injecteur et une DLL de hook) qui **ne sont pas liés au programme Fushi** : le programme principal ne fait que lancer l'injecteur comme processus enfant. Les deux assistants sont placés dans le dossier du programme avec l'installeur Windows lors de la compilation, et rien n'est téléchargé à l'exécution. Les jeux 32 bits utilisent l'ensemble x86 et les jeux 64 bits l'ensemble x64 ; Fushi choisit pour chaque jeu.
2. **Injecte le hook dans le processus du jeu** : l'assistant embarque le LunaHook open source (tiré d'une version de [LunaTranslator](https://github.com/HIllya51/LunaTranslator), sous GPLv3 comme Fushi) pour la capture de texte générale. Il connaît les fonctions de texte d'un très grand nombre de moteurs et répartit ce qu'il capte en « fils de texte » ; c'est pourquoi, la première fois, vous choisissez le fil du dialogue propre dans le panneau de session.
3. **Complète le reste avec des adaptateurs de moteur** : LunaHook ne s'occupe que du texte. La voix de chaque ligne et la recherche en jeu dépendent d'adaptateurs que Fushi écrit pour chaque moteur : récupérer la voix d'origine de **cette ligne** dans les archives vocales du jeu ou son décodeur, ou capturer du PCM à la sortie audio du moteur (XAudio2 / DirectSound). Ce n'est que si rien de cela ne marche qu'il se rabat sur l'enregistrement du mixage système (loopback, qui inclut musique de fond et effets sonores).
4. **Renvoie tout par mémoire partagée** : l'assistant écrit dialogue, voix et état dans la mémoire partagée ; le programme principal de Fushi la lit, associe « cette ligne + la voix de cette ligne + une capture d'écran de cet instant », et vous laisse toucher des mots et créer des cartes dans la superposition de dialogue.

Les moteurs sont reconnus à **leurs propres caractéristiques structurelles** (fonctions exportées, interfaces de plugins, modules d'exécution, formats d'archive, etc.), et non au nom de fichier ou au titre d'un jeu. Cela signifie que d'autres jeux du même moteur en profitent généralement aussi ; à l'inverse, une version plus récente ou empaquetée du même moteur qui change sa structure peut nécessiter sa propre adaptation.

## Pourquoi uniquement Windows ?

La grande majorité des galgames sont des programmes Windows, et le hook de texte consiste fondamentalement à injecter du code dans le processus du jeu et à intercepter ses appels de fonctions, ce qui ne peut se faire que sur le PC Windows où le jeu s'exécute. Le hook, les assistants et les adaptateurs de moteur de Fushi sont réservés à Windows (x86 / x64) ; Android, iOS, macOS et Linux n'ont pas de hook de texte et aucune prise en charge n'y est revendiquée.

Pour jouer sur un téléphone ou un iPad, gardez le jeu et le hook sur le PC Windows et utilisez le **streaming de jeu** pour envoyer l'image, le son et le dialogue vers le téléphone afin de rechercher et de créer des cartes. Voir [Puis-je jouer depuis un téléphone ou un iPad aux galgames de mon PC ?](/faq/game-streaming.fr).

## Quels moteurs sont pris en charge ? L'état réel du manifeste

Le manifeste classe chaque moteur selon quatre niveaux :

- **Vérifié** : les capacités listées ont été vérifiées sur le chemin de lancement d'origine d'un vrai jeu ; cela ne couvre que les versions et capacités enregistrées.
- **Partiel** : au moins une voie de capture a été vérifiée sur un vrai jeu, mais des capacités clés restent limitées ou non vérifiées.
- **Implémenté, non vérifié** : le code existe, mais il n'y a pas assez de preuves sur de vrais jeux, donc cela **ne compte pas comme pris en charge**.
- **Indisponible** : rien n'est encore implémenté.

**Vérifié** (« verified » dans le manifeste) :

- **SiglusEngine** : sur anemoi (version complète, x86), la voix de chaque ligne (entrées Ogg d'origine dans les archives vocales OVK sous koe, identiques octet pour octet à la source) et la capture DirectSound ont été vérifiées ; la capture de texte et la recherche en jeu elles-mêmes sont encore marquées non vérifiées.
- **Unity IL2CPP** : sur manosaba (x64), la capture de texte générique de LunaHook, les événements de texte TextMeshPro et l'association des ressources vocales AudioClip ont été vérifiés. Unity Mono est une entrée distincte, voir plus bas.
- **Capture générique XAudio2 / DirectSound** : ce n'est pas un moteur mais la couche générique de capture audio ; elle a capturé du PCM non silencieux sur les échantillons KiriKiriZ et Siglus. Notez que ce qu'elle capture peut être toute la sortie mixée par logiciel, pas forcément une voix propre.

**Partiel** (« partial ») :

- **KiriKiri2 / KiriKiri Z** : la capture générique a obtenu du PCM, mais l'échantillon vérifié mélange voix, musique de fond et effets sonores dans une seule sortie ; les hooks d'archive et de décodeur se sont installés sur une démo officielle, mais aucune ligne doublée n'a encore été jouée, donc **aucune voix propre par ligne n'est revendiquée**.
- **TyranoScript / NW.js** : sur le jeu gratuit entièrement doublé « かえりみち » (x64), la voix exportée par ligne correspondait octet pour octet à la ressource du jeu ; seule la convention `data/sound/v_*` avec des fichiers OGG / M4A est reconnue, pas les dossiers vocaux personnalisés ni les archives chiffrées.
- **Artemis Engine (PF8)** : sur la démo « アマナツ » (x64), la voix Ogg dans `sound/vo` de l'archive PF8 a été vérifiée ; l'analyse de PF6 est implémentée mais n'a pas été exécutée sur un vrai échantillon.
- **CatSystem2 (KIF / INT)** : vérifié avec de l'Ogg dans des `pcm_*.int` non chiffrés, à l'aide du « CatSystem2 入門セット » officiel et d'une voix générée localement ; les archives commerciales chiffrées avec `__key__.dat` sont volontairement rejetées, et aucune prise en charge vocale n'est revendiquée pour les titres commerciaux.
- **QLIE (FilePack)** : sur la démo « 美少女万華鏡 -理と迷宮の少女- » (x86), du PCM décodé et séparé par source audio a été vérifié ; seule cette version mesurée est couverte.

**Implémenté, non vérifié** (« implemented_unverified » : le code existe mais pas les preuves, ce n'est donc pas une prise en charge) : elf AI6, RealLive / ancien VisualArt's, CMVS (Purple Software), Ren'Py / FFmpeg, BGI / Ethornell, Malie System (LIBP), Leaf / AQUAPLUS (un seul profil précis de WHITE ALBUM2, pas toute la marque), HUNEX GGE, smash / fzmedia (TYPE-MOON), M2 wind3d11 (STEINS;GATE RE:BOOT), Unreal Engine (IoStore), AOS / SFA, Unity (Mono), YU-RIS, FVP, le moteur Hy de Kogado, SoftPal ADV System, AliceSoft System 4 (nouveau dans la 3.4.0 ; uniquement la génération SACT2 en 32 bits, sans association de voix), Nitroplus N2System (nouveau dans la 3.4.0 ; seul Kikokugai de 2011 a été mesuré, sans recherche en jeu), LucaSystem, knife (le portage PC de Tsukihime -A piece of blue glass moon-), EntisGLS (texte uniquement). L'adaptateur TyranoScript est aussi arrivé dans les versions stables avec la 3.4.0 (état sous « Partiel » ci-dessus).

**Quand le hook ne peut pas entrer** : les jeux en ligne, les émulateurs et les jeux hors manifeste qui ne produisent pas de texte peuvent utiliser le **mode OCR** (depuis la 3.4.0) : sans injection, il reconnaît en continu la zone de dialogue que vous avez marquée à l'écran ; voir [Comment connecter un galgame à Fushi ?](/faq/galgame.fr).

**Moteurs absents du manifeste** : la capture de texte générique de LunaHook essaie quand même, et beaucoup de jeux produisent du texte ainsi ; ils n'ont simplement pas d'adaptateur dédié de voix ou de recherche, donc la voix se rabat sur la capture générique ou le mixage système. Si aucun texte ne sort, essayez un **code spécial** (H-code) ; voir [Comment connecter un galgame à Fushi ?](/faq/galgame.fr).

## Comment la carte de recherche apparaît-elle sur l'écran du jeu ?

En plus de la superposition de dialogue, Fushi travaille sur la **recherche en jeu** : au lieu de regarder la superposition, vous touchez le texte dans le jeu lui-même et la carte de recherche s'affiche par-dessus. Il y a deux difficultés :

1. **Savoir où se trouve chaque caractère à l'écran** (géométrie). Il y a trois sources : les informations de mise en page du moteur à l'exécution, la mise en page interne exacte du texte par le moteur, et la **calibration manuelle** : dans « Recherche en jeu » du panneau de session, appuyez sur **Calibrer** et suivez les instructions pour cliquer sur le premier caractère, un caractère du milieu et le dernier dans le jeu ; Fushi enregistre la boîte de texte et la grille de caractères. La recherche en jeu **n'utilise pas l'OCR** et ne gère actuellement que le texte courant horizontal. Les modes sont « Automatique / Couche calibrée uniquement / Natif uniquement / Désactivé ».
2. **Ne pas faire avancer le jeu quand on touche pour rechercher**. Cliquer sur l'écran du jeu signifie normalement « ligne suivante », donc le « bouclier d'entrée » de Fushi doit absorber ce clic quand vous recherchez quelque chose ; dans les jeux où il ne peut pas tout intercepter, un simple clic gauche peut faire avancer le dialogue ou déclencher un choix en même temps, et le panneau signale le risque de clic.

La carte elle-même est rendue par Fushi : pour certains moteurs (comme KiriKiri), le hook dessine la carte dans la couche propre du jeu ; sinon, c'est une fenêtre Fushi placée au-dessus de la fenêtre du jeu qui ne lui prend pas le premier plan. Les appuis tactiles, appuis longs et balayages ne doivent pas non plus faire avancer le jeu ni voler le premier plan : cela fait partie obligatoire des tests d'adaptation.

**L'état réel** : pour tous les moteurs du manifeste, la recherche en jeu (géométrie, bouclier d'entrée, risque de clic) reste « implémenté, non vérifié ». Vous pouvez l'essayer, mais aucun moteur ne garantit de ne jamais faire avancer l'histoire quand vous touchez un mot. Le choix le plus sûr reste de rechercher dans la superposition de dialogue, ou de sauvegarder avant d'expérimenter.

## Qu'est-ce qu'une adaptation réussie ?

Fushi a une définition claire d'un jeu « adapté avec succès » : **ces quatre conditions sont réunies en même temps** sur le vrai chemin de lancement de l'utilisateur, et il suffit qu'il en manque une pour que l'adaptation ne soit que partielle :

1. **Texte** : le texte de la ligne courante est capté, et le fil sélectionné est du dialogue propre ;
2. **Audio** : la voix correspondant à cette ligne est obtenue (à partir des ressources du moteur ou du PCM du moteur ; le mixage système seul ne compte pas) ;
3. **Recherche en jeu** : une carte de recherche Fushi s'affiche dans l'image du jeu ;
4. **Toucher pour rechercher ne fait pas avancer** : toucher un mot à la souris ou avec le tactile Windows ne fait pas avancer le jeu.

L'adaptation ne se fait aussi **qu'au niveau du moteur** : quand un jeu pose problème, la correction va dans les critères généraux de son moteur, jamais dans un cas particulier codé en dur pour ce seul jeu. Quand votre jeu ne fonctionne pas, les informations les plus utiles sont donc **le nom du moteur, la version du jeu, 32/64 bits et la façon dont vous le lancez** ; envoyez-les via les [retours dans l'application](/faq/feedback.fr).

Pour les problèmes courants (injection bloquée par l'antivirus, autorisations, incompatibilité de bitness, texte illisible), voir la section « Situations courantes » de [Comment connecter un galgame à Fushi ?](/faq/galgame.fr) ; la version Windows se trouve sur la [page de téléchargement](/fr/download).
