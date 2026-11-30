---
title: "Qu'est-ce que le serveur Fushi (fushi_server) et comment le déployer sur un NAS ou un serveur Linux ?"
description: "fushi_server est un hôte Fushi sans interface graphique, avec une interface d'administration web (WebUI), conçu pour un NAS, un serveur domestique ou un VPS. Une fois votre téléphone et votre ordinateur appairés avec lui via Fushi Interconnect, ils peuvent y lire en streaming animes, livres et mangas, y chercher des mots dans ses dictionnaires et lui confier l'OCR de manga, la reconnaissance de sous-titres (ASR), les téléchargements d'animes et la révision Fushi. Une image Docker officielle existe ; le déploiement sous Linux et les étapes systemd sont inclus."
category: "Installation et configuration"
order: 56
date: 2026-11-30
lang: fr
---

La façon habituelle d'utiliser [Fushi Interconnect](/faq/interconnect.fr) est « l'ordinateur comme hôte, le téléphone comme client ». Le problème, c'est que l'ordinateur doit rester allumé : vous êtes dehors, vous voulez regarder l'anime stocké sur votre ordinateur à la maison, et il s'est mis en veille. **fushi_server** est fait pour cela : un processus hôte Fushi sans interface graphique, qui tourne sur un NAS, un serveur domestique ou un VPS et reste en ligne jour et nuit.

Il exécute le **même** code d'hôte d'interconnexion que Fushi pour ordinateur lorsqu'il joue le rôle d'hôte ; Fushi sur votre téléphone ou votre ordinateur n'a donc besoin d'aucune configuration supplémentaire : vous appairez une fois, et dans vos listes de sources il apparaît exactement comme un ordinateur dont le service d'hôte est activé.

## Ce qu'il sait faire

| Fonction | Description |
|---|---|
| **Hôte de bibliothèque multimédia** | Analyse les dossiers de vidéos, de livres, de mangas et de livres audio du serveur ; les clients parcourent, lisent en streaming et synchronisent leur progression. Il peut aussi stocker des paquets de dictionnaires |
| **OCR de volumes de manga entiers** | Un client lui confie un volume de manga ; le serveur lance la détection et la reconnaissance, puis renvoie des résultats mokuro, si bien que le téléphone ne télécharge jamais de modèle |
| **Reconnaissance de sous-titres (ASR)** | Transcrit une piste audio, ou une vidéo présente sur le serveur, en sous-titres SRT (avec horodatage mot à mot) ; voir [de la voix aux sous-titres](/faq/asr-subtitles.fr) |
| **Téléchargements sur le serveur** | Moteur BitTorrent intégré (ou un qBittorrent externe) ; animes, romans, mangas et livres audio arrivent sur le serveur et sont ajoutés automatiquement à la bibliothèque |
| **Abonnements de contenu** | Les abonnements aux séries en cours de diffusion résident sur le serveur, qui les vérifie (auprès des sites BT / Torznab que vous ajoutez vous-même — Fushi n'a aucun site BT intégré), de sorte que les nouveaux épisodes arrivent même téléphone éteint |
| **OCR d'écran** | Un client lui envoie une capture d'écran et reçoit le texte reconnu ligne par ligne |
| **Recherche à distance** | Avec le moteur de dictionnaires inclus, les mots qu'un client ne trouve pas en local peuvent être cherchés sur le serveur |
| **Révision Fushi** | Conserve la collection de révision Fushi de vos appareils appairés : les téléphones peuvent utiliser la « révision à distance », et les paquets RWKV sont eux aussi planifiés avec RWKV sur le serveur. Un point d'accès facultatif compatible AnkiConnect permet à Yomitan et à d'autres d'ajouter des cartes à la bibliothèque de révision (désactivé par défaut). Choisissez les profils à servir dans la page de révision de la WebUI |
| **Livraison vers Anki** | Les cartes créées sur un téléphone sans Anki peuvent être écrites dans Anki par le serveur, puis synchronisées avec un serveur de synchronisation Anki (nécessite le composant de synchronisation Anki inclus) |
| **WebUI** | Reconstruite en M3E depuis la 3.4.0. Dans le navigateur : état, code PIN d'appairage, dossiers de la bibliothèque, envois, tâches et téléchargements, modèles, réglages, journaux |

Ce qu'il **ne** fait **pas** : il n'y a ni bibliothèque de jeux ni streaming de jeux ; pas de lecture de la prononciation des mots (les bases audio locales n'y sont stockées que pour que d'autres appareils les récupèrent) ; pas d'interface de découverte — les abonnements se créent depuis la page de découverte d'un client, ou dans la WebUI à partir d'un terme de recherche ; et pas encore de bibliothèque musicale (il n'existe pas de `kind` `music`).

## Téléchargements et prérequis

Les paquets des versions se trouvent dans le dépôt GitHub distinct [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases) :

- `fushi_server-<version>-<seq>-linux-x64.tar.gz`
- `fushi_server-<version>-<seq>-windows-x64.zip`

Le numéro de version est le même que celui de l'application Fushi, et les trois canaux sont publiés automatiquement en même temps que l'application : les versions officielles sont marquées Latest, les bêtas sont des préversions, et les builds de débogage forment la version continue `debug-rolling`. **En passant à la 3.4, mettez à jour le serveur en même temps que l'application** : la bibliothèque de révision est passée au protocole 4, et un serveur plus ancien ne peut plus se synchroniser avec elle.

Prérequis de la machine cible :

- **Linux x86-64 avec glibc ≥ 2.35** (Debian 12 / Ubuntu 22.04 ou plus récent). Le moteur BitTorrent intégré et onnxruntime (version CPU), utilisé pour l'OCR / l'ASR, sont fournis dans le paquet : il n'y a ni libtorrent ni libssl à installer.
- **ffmpeg / ffprobe** : utilisés pour les images de couverture des vidéos, le décodage audio pour l'ASR et le remuxage après les téléchargements. S'ils ne sont pas dans le PATH, indiquez les chemins `ffmpeg:` / `ffprobe:` dans le fichier de configuration.
- **Facultatif** `avahi-utils` : si `avahi-publish` est disponible, le serveur s'annonce sur le réseau local et les téléphones le trouvent automatiquement ; sans lui, vous pouvez toujours appairer en saisissant l'adresse.

Est-ce que ça tournera sur mon NAS ? Un NAS x86-64 convient dès lors qu'il peut fournir un environnement Linux avec glibc ≥ 2.35 : soit le système lui-même, soit une machine virtuelle ou un conteneur Debian 12 / Ubuntu 22.04+ que vous montez sur le NAS et dans lequel vous décompressez le paquet. Vous pouvez aussi utiliser l'image Docker officielle (voir la section suivante). **Les NAS ARM et les Raspberry Pi n'ont pas de paquet précompilé, et l'image Docker n'existe qu'en amd64** ; compilez-le vous-même avec le SDK Dart (≥ 3.8) en exécutant `dart pub get` puis `dart build cli` dans `packages/fushi_server` de l'arborescence des sources (pas `dart compile exe` : il ne peut pas embarquer sqlite3).

## Déploiement avec Docker

Chaque version publie l'image officielle `ghcr.io/hajisensai/fushi-server` (linux/amd64 uniquement, basée sur Debian, avec ffmpeg / ffprobe / 7z inclus). Les tags suivent les canaux : versions officielles `latest` (plus `x.y.z` / `x.y` / `x`), bêtas `beta`, builds de débogage `debug`.

Le dossier `packages/fushi_server/docker/` de l'arborescence des sources contient une configuration Compose : copiez `.env.example` vers `.env`, renseignez `PUID` / `PGID`, les ports ainsi que les dossiers de configuration et de médias, définissez `FUSHI_IMAGE` sur `ghcr.io/hajisensai/fushi-server:latest`, puis lancez `docker compose up -d`. Points clés :

- Toutes les données se trouvent dans le volume `/config` (le fichier de configuration et `data/`) ; ce dossier est donc la seule chose à sauvegarder. Montez vos médias sur `/media` et ajoutez les bibliothèques dans la WebUI avec leurs chemins dans le conteneur (par exemple `/media/anime`).
- Le `admin_token` du premier lancement et le code PIN d'appairage s'affichent dans `docker compose logs fushi-server`.
- Le conteneur ne s'annonce pas sur le réseau local ; appairez en saisissant `<adresse de l'hôte>:38765` dans Fushi.
- Pour mettre à jour, récupérez la nouvelle image et recréez le conteneur ; les mises à jour à distance depuis l'application sont refusées dans le conteneur. Une fois qu'une version plus récente a migré la base de données, on ne peut plus revenir à une image plus ancienne : sauvegardez donc `/config` avant de changer de version.

Pour Unraid, Synology et TrueNAS SCALE, voir `docker/README.md` dans l'arborescence des sources.

## Déploiement sous Linux

### 1. Décompresser et initialiser

```bash
tar -xzf fushi_server-*-linux-x64.tar.gz -C /opt
cd /opt/fushi_server
bin/fushi_server init                # writes fushi_server.yaml (with a random admin_token)
```

### 2. Modifier le fichier de configuration

Ouvrez `fushi_server.yaml`. L'essentiel est `libraries` — l'endroit où se trouvent vos animes, livres et mangas :

```yaml
data_dir: "data"              # database, interconnect identity, jobs, logs, downloads
port: 38765                   # interconnect port that clients connect to
tls: true                     # self-signed certificate + fingerprint check; leave it on
device_name: "nas"
lan_requires_pin: true        # pairing PIN; leave it on
admin_port: 38780             # WebUI port; 0 = off
metadata_locale: "en"         # language for scraped metadata
libraries:
  - id: "anime"
    path: "/srv/media/anime"
    kind: "video"
    enabled: true
  - id: "manga"
    path: "/srv/media/manga"
    kind: "manga"
    enabled: true
```

`kind` vaut `video`, `book`, `manga` ou `audiobook`. Les dossiers de manga reconnaissent les volumes `.mokuro`, les volumes en un seul fichier (cbz / zip / cbr / rar / cb7 ; la famille rar nécessite 7-Zip) et les simples dossiers d'images — le PDF n'est pas encore pris en charge. Une bibliothèque de livres audio traite chaque dossier contenant de l'audio comme un livre, éventuellement accompagné d'un EPUB / de sous-titres.

Le scraping d'animes (jaquettes, synopsis, infos d'épisodes) utilise les mêmes sources de métadonnées que l'application (AniDB comme source principale par défaut, TMDB en complément), mais le serveur **n'a pas la clé TMDB intégrée de l'application** — pour utiliser TMDB, mettez votre propre `tmdb_api_key` dans la configuration. Pour savoir ce qu'est le scraping, voir [scraping d'animes](/faq/scraping.fr).

### 3. Le lancer et faire la première analyse

```bash
bin/fushi_server serve --scan
```

Le terminal affiche le port d'interconnexion, l'empreinte TLS et l'adresse de la WebUI. Ouvrez `https://<adresse du serveur>:38780/` dans un navigateur (le certificat est auto-signé, le navigateur avertit donc une fois) et connectez-vous à la WebUI avec le `admin_token` du fichier de configuration. Token oublié ? Exécutez `fushi_server admin reset-token`.

### 4. Démarrage au boot (systemd)

Créez `/etc/systemd/system/fushi_server.service` :

```ini
[Unit]
Description=Fushi headless server
After=network-online.target

[Service]
User=fushi
WorkingDirectory=/opt/fushi_server
ExecStart=/opt/fushi_server/bin/fushi_server serve --config /opt/fushi_server/fushi_server.yaml
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Puis `systemctl enable --now fushi_server`.

## Connecter votre téléphone et votre ordinateur

Dans Fushi sur votre téléphone ou votre ordinateur : **Paramètres → Interconnexion Fushi → Activer l'interconnexion → Appairage et appareils**. Si le serveur apparaît sur le réseau local, touchez-le ; sinon, ajoutez l'adresse `https://<adresse du serveur>:38765` à la main. Le serveur n'a pas de fenêtre où toucher « Autoriser », l'appairage passe donc par un code PIN : le code à 6 chiffres s'affiche dans le terminal du serveur et sur la page « Appairage » de la WebUI — saisissez-le dans Fushi et c'est appairé.

Ensuite, le client fonctionne exactement comme avec un ordinateur hôte : les sources de vidéos / livres / mangas gagnent une source Fushi Interconnect ; si vous réglez « Télécharger sur l'appareil » dans les paramètres de téléchargement sur le serveur, les animes arrivent sur le NAS ; si vous choisissez l'option « Serveur Interconnect » comme moteur d'OCR de manga, le serveur appairé fait le travail, sans rien télécharger sur le téléphone.

Pour joindre votre domicile quand vous êtes dehors : dans la carte « Accès à distance » de la page des paramètres de la WebUI, saisissez une adresse publique / de proxy inverse / DDNS (`public_urls`) ou activez le tunnel P2P (`p2p`). Les appareils appairés apprennent ces adresses automatiquement ; l'enregistrement prend effet immédiatement, sans redémarrage.

## Gestion au quotidien

- **WebUI** : état, appairage, racines de bibliothèque, envois (par morceaux et reprenables, avec un quota cumulé par défaut de 50 Go pour qu'elle ne serve pas de stockage cloud), tâches, téléchargements, abonnements, modèles, réglages et journaux s'y trouvent. Les changements de port, de TLS, d'adresse de liaison ou de réglages torrent nécessitent de redémarrer `serve`.
- **Ligne de commande** : `fushi_server status` résume les bibliothèques et les appairages, `fushi_server pair ls` / `pair revoke <peerId>` gèrent les appareils appairés, et `fushi_server models pull <language|ocr>` récupère à l'avance les modèles d'ASR / d'OCR. Pour piloter un serveur en cours d'exécution, utilisez `fushi_server ctl …` (par exemple `ctl scan` pour réanalyser, `ctl dl` pour la file de téléchargement, `ctl logs -f` pour suivre les journaux) ; les commandes hors ligne qui ouvrent directement la base de données sont refusées tant que `serve` tourne, afin que des écritures simultanées ne la corrompent pas.
- **Sauvegarde et restauration** : service arrêté, `fushi_server backup create -o <file>` écrit un zip de sauvegarde de tout le serveur (base de données, bibliothèque de révision, configuration, appairages et identité TLS ; par défaut aussi les livres et les téléchargements, `--no-documents` ne conserve que les réglages et l'état) ; en cours d'exécution, utilisez `fushi_server ctl backup create`. Pour restaurer, arrêtez le service et lancez `fushi_server backup restore <file> --yes` ; les données actuelles sont mises de côté, pas supprimées. La sauvegarde contient des identifiants tels que le `admin_token` : gardez-la aussi précieusement qu'une clé.
- **Accélération GPU** : le paquet embarque la version CPU d'onnxruntime. Avec une carte NVIDIA, vous pouvez passer à la version GPU (≥ 1.22, avec CUDA 12.x + cuDNN 9), pointer `onnxruntime_library` vers elle dans la configuration, et après un redémarrage `fushi_server models status` affiche `cuda` ; si la détection échoue, il revient automatiquement au CPU.

## Questions fréquentes

- **Mon téléphone ne trouve pas le serveur** : en général avahi n'est pas installé, ou le routeur a l'isolation des clients Wi-Fi / un réseau invité. Saisissez simplement `https://<IP>:38765` à la main.
- **TMDB est toujours indisponible** : le serveur n'a pas de clé intégrée ; mettez `tmdb_api_key` dans la configuration et redémarrez.
- **Est-ce que ça tourne sous Windows ?** Oui, il existe un paquet `windows-x64` ; mais un serveur domestique toujours allumé est généralement sous Linux / un NAS, c'est pourquoi cette page prend Linux comme exemple.
- **En quoi est-ce différent de Fushi pour ordinateur utilisé comme hôte ?** Les capacités d'hôte — bibliothèque multimédia, interconnexion, téléchargements — reposent sur le même code ; le serveur ajoute une WebUI et une ligne de commande et est conçu pour rester allumé, mais n'a ni interface graphique, ni bibliothèque de jeux, ni streaming de jeux.
- Pour la liste complète des options de configuration et des commandes, voir le [README de fushi_server](https://github.com/hajisensai/Fushi/blob/develop/packages/fushi_server/README.md) dans l'arborescence des sources. Pour déplacer et sauvegarder vos données, voir [Comment sauvegarder et migrer mes données ?](/faq/backup.fr)
