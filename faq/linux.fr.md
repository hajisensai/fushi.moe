---
title: "Fushi fonctionne-t-il sous Linux ? Existe-t-il un paquet Linux ?"
description: "Oui : les versions officielles incluent l'application de bureau Linux depuis la 3.4.1, principalement sous forme de Flatpak officiel (x86_64) contenant WPE WebKit, mpv et les autres dépendances, qui se met à jour depuis l'application et se trouve sur la page de téléchargement, ainsi qu'une archive tar.gz portable sur GitHub Releases ; vous pouvez aussi la compiler depuis les sources. Pour faire tourner Fushi sur un serveur Linux ou un NAS, utilisez fushi_server, le serveur sans interface, qui propose lui aussi des paquets Linux officiels."
category: "Installation et configuration"
order: 41.5
date: 2026-11-30
lang: fr
---

Il y a deux réponses, selon ce que vous entendez :

- **L'application de bureau Linux** : il existe des paquets officiels, principalement un **Flatpak (x86_64)** sur la ligne Linux de la [page de téléchargement](/fr/download), plus une archive **tar.gz** portable pour les distributions sans Flatpak, disponible uniquement sur [GitHub Releases](https://github.com/hajisensai/Fushi/releases). Les versions officielles l'incluent depuis la 3.4.1, et chaque build de débogage en fournit un. Vous pouvez toujours la compiler vous-même depuis les sources si vous préférez (voir plus bas).
- **Serveurs Linux / NAS** : il existe un paquet officiel. Le serveur sans interface **fushi_server** propose un build Linux x64 que vous installez sur un serveur domestique, un NAS ou un VPS comme hôte de la médiathèque pour Fushi sur vos téléphones et ordinateurs ; voir [Qu'est-ce que le serveur Fushi (fushi_server) ?](/faq/server.fr)

## Comment installer le Flatpak ?

1. Il vous faut Flatpak sur le système (la plupart des distributions l'incluent ou l'installent en une commande ; le mode bureau du Steam Deck l'intègre).
2. Récupérez `fushi-<version>-linux-x86_64.flatpak` sur la page de téléchargement et lancez `flatpak install --user fushi-<version>-linux-x86_64.flatpak`. Le runtime GNOME nécessaire est téléchargé automatiquement depuis Flathub.
3. Ou passez le fichier et installez directement depuis le dépôt Flatpak de Fushi : `flatpak install --user https://hajisensai.github.io/Fushi/app.fushi.reader.flatpakref` (builds bêta et de débogage : `app.fushi.reader.beta.flatpakref` et `app.fushi.reader.debug.flatpakref`).

Ouvrez ensuite Fushi depuis le menu des applications. Mises à jour : « Vérifier les mises à jour » dans l'application récupère la nouvelle version via le portail Flatpak et redémarre, ou lancez simplement `flatpak update`. Le canal de mise à jour suit la branche que vous avez installée (`stable` pour les versions officielles, `beta` pour les bêtas, `debug` pour les builds de débogage) ; pour changer de canal, installez l'autre branche.

Le Flatpak embarque déjà **WPE WebKit** (la WebView derrière le lecteur, la fenêtre de recherche et les sources de romans) et **mpv** (lecture vidéo) : vous n'avez donc pas à installer ces paquets de votre distribution.

## Sans Flatpak : l'archive tar.gz portable

`fushi-<version>-linux-x64.tar.gz` sur [GitHub Releases](https://github.com/hajisensai/Fushi/releases) (pas sur la page de téléchargement) est le dossier complet du programme ; décompressez-le et lancez `fushi` à l'intérieur. Il n'y a pas d'installateur intégré : quand « Vérifier les mises à jour » trouve une nouvelle version, il ouvre seulement la page de la version, et vous remplacez vous-même le dossier par le nouveau paquet. Elle est compilée sur Debian 13 (trixie), donc la machine cible a besoin au moins de cette glibc — Debian 13, Ubuntu 25.04, Fedora 42 ou plus récent, ou une distribution à publication continue comme Arch / SteamOS — et vous installez vous-même les bibliothèques d'exécution, comme pour une compilation depuis les sources (voir « Autres dépendances d'exécution » et la section sur WPE WebKit ci-dessous).

## En quoi diffère-t-elle des autres versions de bureau ?

Côté fonctionnalités, c'est pour l'essentiel la même chose que les applications de bureau Windows / macOS : light novels EPUB, manga, anime en local, recherche et création de cartes (la révision intégrée de Fushi, ou Anki bureau + AnkiConnect), recherche hors de l'application et OCR d'écran, extensions Mihon, interconnexion et sauvegarde dans le cloud sont tous présents. **La capture de texte / de voix des galgames est réservée à Windows** ; sous Linux, la page « Jeux » est un client de streaming qui peut lancer des jeux sur un PC Windows appairé et vous les diffuser. Les versions ne sont pas testées une par une sur chaque distribution Linux ; si quelque chose ne casse que sous Linux, les retours et les correctifs sont les bienvenus.

## Compiler depuis les sources : de quoi dépendent le lecteur et la fenêtre de recherche ? (WPE WebKit)

Les sections suivantes concernent un build que **vous compilez vous-même depuis les sources** ; le tar.gz nécessite les mêmes bibliothèques d'exécution, alors que le Flatpak embarque déjà ces dépendances.

Le lecteur EPUB de Fushi, la fenêtre de recherche, les sources de romans LNReader et les écrans similaires s'exécutent dans une WebView. Sous Linux, cette WebView est **WPE WebKit**, et c'est une dépendance d'exécution **facultative** :

- **Avec WPE installé** : tout fonctionne. Sous Debian / Ubuntu 25.04 et ultérieures, installez `libwpewebkit-2.0-1 libwpebackend-fdo-1.0-1` ; sous Fedora / Arch, installez `wpewebkit`.
- **Sans WPE** : l'application démarre quand même et tout ce qui n'a pas besoin d'une WebView fonctionne ; à la place du lecteur, de la fenêtre de recherche ou des sources de romans, elle affiche la raison et une indication d'installation au lieu de planter.
- **Attention sous Ubuntu 24.04** : les dépôts officiels **n'ont pas** WPE. De plus, à partir d'Ubuntu 24.04, AppArmor restreint par défaut les espaces de noms utilisateur non privilégiés, dont le bac à sable de WPE a besoin ; quand ils sont restreints, la WebView est elle aussi indisponible (Fushi affiche la raison). Les conteneurs Docker n'ont pas non plus d'espaces de noms utilisateur par défaut.

Il en va de même pour la compilation : la bibliothèque d'implémentation de la WebView n'est construite que si la machine de build dispose des paquets de développement WPE ; sans eux, vous obtenez quand même un build qui démarre, mais sans WebView.

## Autres dépendances d'exécution (builds depuis les sources)

La machine qui exécute un build que vous avez compilé a besoin de ces paquets de distribution :

- **GTK 3**, **libmpv2** (lecture vidéo), **libkeybinder-3.0** (raccourcis globaux) ;
- **ffmpeg / ffprobe** dans le PATH (le build Linux n'embarque pas la version allégée de ffmpeg ; il utilise celle du système) ;
- **parecord** (enregistrement ; fourni par PulseAudio ou PipeWire-pulse) ;
- facultatif : **Open JTalk** (dernier recours pour l'audio des mots sur les cartes, sait lire les kanji ; sous Debian / Ubuntu : `open-jtalk open-jtalk-mecab-naist-jdic hts-voice-nitech-jp-atr503-m001`) ou **espeak-ng** (kana uniquement).

La bibliothèque du moteur BitTorrent intégré n'est embarquée que si elle est présente : si votre build ne l'inclut pas, les téléchargements se rabattent sur un qBittorrent externe ; voir [Qu'est-ce que BitTorrent ?](/faq/bittorrent.fr)

## Comment la compiler depuis les sources ?

Les étapes complètes se trouvent dans la [section Building du dépôt GitHub](https://github.com/hajisensai/Fushi#building) ; les spécificités Linux (liste des dépendances, notes de paquetage, vérification dans Docker) sont dans `docs/agent/build.md` du dépôt, section « Linux 桌面（源码构建） » (bureau Linux, compilation depuis les sources). En gros :

1. Installez **Flutter 3.50.0** (le dépôt est verrouillé sur cette version ; la 3.44 et les précédentes ne peuvent pas le compiler).
2. Installez les dépendances de compilation. Sous Debian trixie, par exemple : `clang cmake ninja-build make pkg-config g++` (g++ 14 ou plus récent), `libgtk-3-dev liblzma-dev libmpv-dev libsecret-1-dev libkeybinder-3.0-dev` ; pour la WebView, ajoutez `libwpewebkit-2.0-dev libwpebackend-fdo-1.0-dev libwpe-1.0-dev libepoxy-dev libwayland-dev`.
3. Lancez `bash tool/bootstrap.sh` à la racine du dépôt (récupère les dépendances et applique les correctifs en une fois), puis, dans `fushi/`, `flutter build linux --release`.
4. Le résultat se trouve dans `build/linux/x64/release/bundle/`. Copiez tout le répertoire bundle pour l'exécuter, pas seulement l'exécutable.

Le dépôt ne fournit pas de fichier `.desktop` ; pour les associations de fichiers et les liens `fushi://`, vous devez donc en écrire un et l'enregistrer vous-même. Fushi est à instance unique au sein d'une session : le relancer transmet le fichier à ouvrir à la fenêtre déjà en cours d'exécution.

## Mon build ne démarre pas sur une autre machine : que faire ?

Quand il fonctionne bien sur la machine de build mais pas sur une autre, c'est presque toujours une bibliothèque d'exécution manquante. Vérifiez dans cet ordre :

1. Dans le répertoire bundle de la machine cible, lancez `ldd ./fushi | grep "not found"` ; ce qui est listé manque. Normalement, seuls les paquets de distribution de « Autres dépendances d'exécution » ci-dessus devraient manquer : installez-les.
2. Lancez `find lib -xtype l` pour vous assurer qu'aucun lien cassé sous `lib/` ne pointe vers la machine de build. Conservez toute la structure du répertoire bundle lors de la copie : le moteur de dictionnaires de Fushi, le moteur BitTorrent, pdfium et d'autres bibliothèques natives sont chargés par chemin absolu depuis le `lib/` situé à côté de l'exécutable.
3. Notez que les vérifications sur la machine de build sont toujours au vert : les plugins enregistrent à la compilation des chemins de recherche de bibliothèques qui pointent vers le répertoire de build. Pour être sûr qu'un paquet est vraiment distribuable, vérifiez-le sur une machine ou un conteneur propre.
4. S'il démarre mais que le lecteur ou la fenêtre de recherche est vide, lisez la raison affichée à cet endroit : généralement WPE n'est pas installé, ou le système interdit les espaces de noms utilisateur non privilégiés (voir plus haut).

Si vous le packagez pour la communauté (par exemple dans un dépôt de distribution), déclarez ces dépendances d'exécution dans le paquet et incluez un fichier `.desktop` pour que les utilisateurs puissent l'ouvrir depuis le menu juste après l'installation.

## Vous le voulez juste sur un serveur Linux ? Utilisez fushi_server

Si votre machine Linux est un NAS ou un serveur dans un coin et que vous n'avez pas besoin de l'application de bureau, utilisez directement **fushi_server** :

- Téléchargez `fushi_server-…-linux-x64.tar.gz` depuis [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases) (les canaux officiel, bêta et débogage sont tous publiés automatiquement avec l'application) et décompressez-le ; il existe aussi une image Docker officielle ; le moteur BitTorrent intégré et l'onnxruntime utilisé pour l'OCR / la reconnaissance de sous-titres sont inclus ;
- il nécessite glibc 2.35 ou plus récent (Debian 12 / Ubuntu 22.04 et ultérieurs), et ffmpeg / ffprobe dans le PATH ou leurs chemins dans la configuration ;
- il dispose d'une WebUI et peut analyser vos dossiers de vidéos / livres / manga pour en faire une bibliothèque, faire l'OCR de volumes de manga entiers, reconnaître les sous-titres et télécharger à votre place ; Fushi sur vos téléphones et ordinateurs s'y appaire via l'[interconnexion Fushi](/faq/interconnect.fr) et le parcourt et le diffuse directement.

Pour les étapes de déploiement, voir [Qu'est-ce que le serveur Fushi (fushi_server) ?](/faq/server.fr) Pour les autres plateformes, voir [Quelles plateformes sont prises en charge ?](/faq/platforms.fr) et [Comment installer Fushi sous Windows ?](/faq/windows-install.fr)
