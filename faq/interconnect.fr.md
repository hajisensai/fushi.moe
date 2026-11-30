---
title: "Comment relier mon téléphone et mon PC avec l'interconnexion Fushi et utiliser la bibliothèque du PC sur le téléphone ?"
description: "Activez le « Service hôte » sur le PC, touchez le PC détecté sous « Appairage et appareils » sur le téléphone (ou scannez le QR code d'appairage du PC), cliquez sur Autoriser sur le PC : c'est appairé, et cela continue de fonctionner quand vous n'êtes pas chez vous. Le téléphone peut alors diffuser en streaming les animes, livres et mangas du PC, chercher des mots avec les dictionnaires et la bibliothèque de prononciation du PC, envoyer des cartes vers la révision Fushi du PC (ou Anki), et la progression se synchronise dans les deux sens."
category: "Installation et configuration"
order: 55
date: 2026-11-30
lang: fr
---

L'interconnexion Fushi est **une connexion directe entre vos propres appareils** (via le réseau local à la maison, et elle peut aussi vous joindre quand vous êtes dehors) : un appareil joue le rôle d'**hôte** (il partage sa bibliothèque), les autres s'y connectent en tant que **clients**. La configuration la plus courante est le PC comme hôte — les animes, livres, mangas, le pack de dictionnaires de 9,5 Go et la bibliothèque de révision s'y trouvent — et le téléphone comme client : regarder au lit, chercher des mots en déplacement, les cartes arrivent dans la révision Fushi du PC (ou dans l'Anki du PC si vous utilisez Anki), et la progression comme les statistiques avancent ensemble.

Un appareil est hôte ou client à un instant donné, pas les deux. L'interconnexion et la sauvegarde cloud (Google Drive / WebDAV…) sont deux canaux distincts qui peuvent fonctionner en même temps.

## Avant de commencer

- Pour le premier appairage, idéalement le téléphone et le PC sont sur le **même Wi-Fi / réseau local** (l'appairage entre réseaux différents est aussi possible, voir « Pas sur le même réseau local » plus bas).
- Les deux exécutent la même version majeure de Fushi ; une version trop ancienne affiche « L'autre appareil est trop ancien ».
- L'hôte est généralement un ordinateur qui reste allumé (Windows / macOS / Linux) ou un [serveur Fushi](/faq/server.fr) ; les téléphones et tablettes (Android / iOS) se connectent en tant que clients.

## Étape 1 : activer le service hôte sur le PC

Sur le PC : **Paramètres → Interconnexion Fushi**

1. Activez **Activer l'interconnexion**.
2. Ouvrez **Service hôte** et activez **Activer le serveur de sync**. Le port par défaut est **38765**, et un appareil qui joue l'hôte pour la première fois active par défaut **Chiffrement de l'interconnexion (HTTPS/TLS)** — laissez-le activé ; des fonctions comme « créer des cartes vers l'hôte » et « synchroniser la configuration du service hôte » en ont besoin.
3. Quand l'état indique « En cours · port 38765 », c'est terminé. Windows affiche une invite de pare-feu la première fois : autorisez-la sur les réseaux privés.

L'hôte est le côté passif : il n'a jamais à appuyer sur « synchroniser » ; ce sont les clients qui pilotent tout.

## Étape 2 : appairer le téléphone

Sur le téléphone : **Paramètres → Interconnexion Fushi → Activer l'interconnexion → Appairage et appareils**

- La liste **Appareils du réseau local**, en bas, détecte les PC du même réseau qui jouent l'hôte — **touchez-le** ;
- une « Demande d'appairage » s'affiche sur le PC, cliquez sur **Autoriser** ;
- le téléphone affiche « Appairé, jeton rempli automatiquement ». Terminé.

Le PC apparaît maintenant sous « Pairs ajoutés » sur le téléphone, et le téléphone sous « Appareils appariés » sur le PC. L'appairage se fait une seule fois ; ensuite les appareils se connectent automatiquement.

**Appairage par QR code / lien / NFC** : dans le service hôte du PC, appuyez sur **Afficher le QR code d'appairage**, puis sur **Scanner le QR code** sur le téléphone — appairé, sans clic sur Autoriser côté PC et sans adresse à saisir (le code est valable 5 minutes et appaire un seul appareil). Les appareils qui ne peuvent pas scanner utilisent « Copier le lien d'appairage » + « Coller le lien d'appairage ». Un téléphone Android déjà appairé peut aussi **Écrire une étiquette NFC** ; les autres téléphones touchent ensuite l'étiquette pour lancer l'appairage (l'hôte doit tout de même confirmer).

**Le PC n'est pas dans la liste ?** En général, le routeur a l'isolation des clients (AP isolation) activée, ou le pare-feu du PC bloque mDNS. Ajoutez plutôt l'adresse du pair manuellement : repérez l'IP locale du PC (Windows : `ipconfig` ; macOS : Réglages Système → Wi-Fi → Détails) et saisissez sur le téléphone

```
https://192.168.1.23:38765
```

Utilisez `https://` si le TLS est activé sur l'hôte, `http://` sinon (une simple `IP:port` est traitée comme du http) — si vous vous trompez, Fushi vous indique laquelle utiliser.

### Pas sur le même réseau local (en déplacement, Tailscale, réseaux publics…)

Une fois appairé, le téléphone apprend automatiquement toutes les adresses du PC (réseau local, IPv6, adaptateurs virtuels comme Tailscale, et toute adresse publique que vous saisissez), les teste toutes en même temps à chaque connexion et utilise celle qui fonctionne — sans bascule manuelle :

- si le PC a une adresse publique ou un domaine de reverse proxy, saisissez-le dans **Adresses publiques / reverse proxy** du service hôte et les appareils appariés le récupèrent ;
- si aucun des deux n'a d'IP publique, activez **Autoriser les connexions à distance via un tunnel P2P** : quand aucun chemin direct ne fonctionne, le trafic passe par un tunnel P2P (via les serveurs de relais et de découverte d'iroh ; la vidéo peut être plus lente via un relais ; vous pouvez aussi saisir vos propres relais).

Pour un premier appairage entre réseaux, le plus simple est le QR code d'appairage ; vous pouvez aussi saisir une adresse que le téléphone peut joindre (par exemple si les deux utilisent [Tailscale](https://tailscale.com/)), ce qui ajoute une étape — un **code PIN** : après que le PC a cliqué sur « Autoriser », un code PIN à 6 chiffres reste affiché sur son écran ; saisissez-le sur le téléphone. Le PIN ne transite jamais par le réseau ; il sert à empêcher quelqu'un d'usurper votre appareil.

À la première connexion, le téléphone mémorise l'empreinte du certificat du PC ; si le certificat change plus tard (Fushi réinstallé sur le PC), vous obtenez « Certificat modifié » — si c'est votre propre réinstallation, choisissez « Effacer l'empreinte enregistrée et faire de nouveau confiance » et réappairez.

## Étape 3 : ce que le téléphone peut faire maintenant

Rien de plus à configurer sur le téléphone ; les choses apparaissent simplement aux bons endroits :

**Utiliser ce qui est sur le PC**

- La vidéo, les livres et les mangas gagnent chacun une source **Interconnexion Fushi** dans leurs listes de sources — c'est la bibliothèque du PC : les vidéos sont diffusées en streaming, les livres s'ouvrent, les mangas (y compris le mokuro que le PC a déjà traité par OCR) se lisent.
- Envie de l'avoir hors ligne ? **Télécharger sur cet appareil**.
- Avec une connexion faible, activez **Transcoder la vidéo pour les pairs** dans les paramètres d'interconnexion du PC : le PC réencode en temps réel à un débit plus bas pendant que le téléphone lit ses vidéos (nécessite ffmpeg, utilise le processeur du PC).
- **Afficher les entrées distantes** dans les paramètres de Synchronisation (activé par défaut) affiche les livres et vidéos que le PC a et pas le téléphone sous forme de cartes provisoires avec un badge de nuage, directement sur l'étagère — touchez pour diffuser ou télécharger.

**Utiliser les dictionnaires et l'audio du PC**

- **Recherche → Serveurs de dictionnaires** : choisissez le PC apparié, et les mots que le téléphone ne trouve pas localement sont cherchés sur le PC. Pas de pack de 9,5 Go sur le téléphone, mais tous les dictionnaires installés sur le PC sont disponibles.
- **Gérer les sources audio → Fushi Interconnect** : les prononciations de mots viennent de la bibliothèque de prononciation locale du PC.

**Les cartes vont sur le PC**

- Activez **Envoyer au périphérique apparié** sur le téléphone sous **Interconnexion Fushi → Déléguer à l'appareil apparié** (le même interrupteur se trouve aussi dans les paramètres de création de cartes) et réglez « Enregistrer dans » sur la [révision Fushi](/faq/srs.fr) du PC (ou l'Anki du PC si vous utilisez Anki) : les cartes que vous créez sur le téléphone passent par le PC et utilisent les paramètres de paquet et de champs du PC. Pas besoin d'AnkiDroid / AnkiMobile sur le téléphone ; si le PC est hors ligne, les cartes sont mises en file d'attente sur le téléphone.
- Le moteur d'OCR des mangas peut aussi être confié à **l'hôte apparié**, si bien que le téléphone ne télécharge aucun modèle.

**Laisser le PC faire le travail**

- Pointez « Télécharger sur » / « Télécharger sur l'appareil » d'un téléchargement vers le PC et les animes, livres, etc. y sont téléchargés ; le [téléchargement par IA](/faq/ai-download.fr) peut aussi être confié au PC.
- Les galgames du PC peuvent être [diffusés vers un téléphone Android](/faq/galgame.fr) pour y jouer et chercher des mots.

**La progression et les statistiques se synchronisent automatiquement**

- La position de lecture / de visionnage, le temps de lecture et de visionnage, les nombres de recherches et de cartes créées, les mots et phrases mis en favoris sont **fusionnés dans les deux sens** (« Synchronisation automatique » sur la page Interconnexion Fushi se charge de la fusion ; « Partager les statistiques » et « Partager les favoris » sous « Partager avec les appareils appariés » sont activés par défaut).
- Depuis la 3.4.0, les mangas découpés en chapitres (ceux téléchargés depuis des sources en ligne) synchronisent leur progression par chapitre, et les livres PDF se synchronisent avec leur progression de lecture ; les éléments des sources en ligne et les livres en streaming se synchronisent aussi entre appareils.
- Si vous utilisez la révision Fushi, l'accueil de la révision affiche les arborescences de paquets de vos appareils appariés ; la bibliothèque de révision voyage avec la synchronisation, et après la mise à niveau vers le protocole 4, tous les appareils et le serveur doivent être en 3.4 pour continuer à se synchroniser — voir [Puis-je réviser sans Anki ?](/faq/srs.fr).
- Votre **bibliothèque musicale** peut aussi être partagée avec vos autres appareils via l'interconnexion, pour qu'un autre appareil puisse lire les morceaux de l'hôte.

**Du téléphone vers le PC**

- **Envoyer vers le pair d'interconnexion** comporte quatre interrupteurs — envoi des fichiers de livres / mangas / livres audio / vidéos — **tous désactivés par défaut** : cochez ce que vous voulez pousser du téléphone vers le PC ; les lignes des dictionnaires, bases audio locales et polices du même groupe s'envoient ou se téléchargent à la main.
- **Utiliser l'interconnexion comme support de sauvegarde** : pointez le canal de sauvegarde cloud vers le PC plutôt que vers un drive en ligne.

## Le PC peut aussi être client

Les rôles ne sont pas figés : ordinateur de bureau comme hôte, portable comme client, et le portable diffuse les animes du bureau et utilise ses dictionnaires de la même façon. La seule règle : un appareil ne peut pas être hôte et se connecter à un autre hôte en même temps — désactivez le service hôte avant de changer de rôle.

## Pas de PC toujours allumé ? Utilisez le serveur sans interface

Sur un NAS / serveur domestique / VPS, vous pouvez exécuter [fushi_server](/faq/server.fr) : un hôte Fushi sans interface graphique, avec une WebUI ; téléphones et PC s'y connectent tous en tant que clients. L'appairage est identique (Paramètres → Interconnexion Fushi → Appairage et appareils → ajoutez `<hôte>:38765` manuellement ; le PIN s'affiche dans son terminal et sur la page « Appairage » de la WebUI), et il peut prendre en charge l'OCR de volumes entiers de manga, la transcription de sous-titres, les téléchargements et abonnements d'animes, les téléchargements de romans / mangas / livres audio et le téléchargement par IA, et héberger une bibliothèque de livres audio.

## Situations courantes

- **« Appareils du réseau local » affiche toujours « Aucun appareil trouvé »** : vérifiez que c'est le même Wi-Fi et que le service hôte du PC indique bien « En cours » ; l'isolation des clients et les réseaux invités bloquent la détection — saisissez l'adresse manuellement.
- **L'adresse manuelle ne se connecte pas** : le pare-feu du PC bloque-t-il le port 38765 ? `https://` / `http://` correspondent-ils à l'interrupteur TLS de l'hôte ?
- **Vous avez basculé l'interrupteur TLS de l'hôte** : les appareils appariés doivent s'appairer à nouveau (la page de l'hôte l'indique).
- **La vidéo distante ne se charge pas** : le pair est-il en ligne ? Un PC en veille signifie un hôte arrêté. Pas de connexion quand vous êtes dehors ? Vérifiez que l'hôte a une adresse publique saisie ou le tunnel P2P activé.
- **Supprimer un appareil** : sur l'hôte, **Service hôte → Appareils appariés → Retirer** ; sur le client, supprimez-le sous « Pairs ajoutés ».
- **« Réappairer »** : chaque appareil de la liste des pairs a ce bouton ; si le jeton se casse un jour, une touche relance l'appairage.
