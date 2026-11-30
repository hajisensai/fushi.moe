---
title: "Quelle voix choisir pour la lecture à voix haute ? Comment installer des moteurs TTS sur l'appareil comme GPT-SoVITS, Irodori-TTS et VOICEVOX ?"
description: "La lecture à voix haute des livres, le manga doublé et la voix de secours pour la prononciation des cartes de Fushi partagent une seule liste de « Voix de lecture à voix haute » : la voix du système (sur les cinq plateformes, fonctionne hors ligne), des services en ligne de Microsoft et Google, et des services externes qui tournent sur votre ordinateur ou votre réseau local. Sur ordinateur, Fushi peut aussi installer en une seule étape GPT-SoVITS local (Windows uniquement, paquet d'environ 11 Go), Irodori-TTS (Windows / Mac Apple silicon / Linux, environnement de 2 à 6 Go plus un modèle d'environ 3,5 Go), VOICEVOX (environ 1,8 Go) et AivisSpeech (environ 200 à 330 Mo)."
category: "Livres"
order: 60.5
date: 2026-11-30
lang: fr
---

Quand vous avez un livre mais pas de livre audio lu par un humain, Fushi peut vous le lire grâce à la synthèse vocale (TTS) : dans le lecteur, touchez **Écouter** → **Lire à voix haute à partir d'ici**. La phrase en cours est surlignée et les pages suivent, et comme avec un livre audio enregistré, vous pouvez toucher des mots pour les chercher et créer des cartes. Les « voix » qui lisent forment une seule liste pour toute l'application, et ce sont les mêmes voix qu'utilisent **Créer un livre audio**, le [manga doublé](/faq/voiced-manga.fr) et la [voix de secours pour la prononciation des cartes](/faq/word-audio.fr) quand un mot n'a pas d'audio enregistré.

Vous gérez la liste dans **Paramètres → Modèles → Synthèse vocale (TTS) → Voix de lecture à voix haute** (l'entrée **Voix de lecture à voix haute** du menu **Écouter** du lecteur ouvre la même page). Touchez **Ajouter une voix** et choisissez un type dans « Choisir un service vocal » ; après avoir créé la voix, touchez **Lancer un test** sur sa page de modification, et quand elle vous plaît, **Utiliser pour la lecture à voix haute**.

## Trois types de voix

| Type | Ce que c'est | Idéal pour |
|---|---|---|
| **Voix du système** | La voix intégrée à cet appareil, fonctionne hors ligne. Disponible sur les cinq plateformes ; les voix proposées et leur qualité dépendent des voix installées dans le système | Démarrer sans rien installer |
| **Service en ligne** | **Microsoft Edge**, **Microsoft Translator** et **Google Traduction** n'ont pas besoin de clé ; **Microsoft Azure** et **Google Cloud** demandent votre propre clé. Ils nécessitent une connexion, et le texte lu est envoyé à ce service | Une voix plus naturelle que celle du système sur un téléphone |
| **Service externe** | Un service vocal qui tourne sur cet ordinateur ou sur votre réseau local ; il suffit d'en saisir l'adresse | Vous faites déjà tourner votre propre service vocal, ou vous voulez cloner une voix précise |

Après avoir créé une voix de service externe, choisissez lequel c'est sous **Service** sur sa page de modification. Fushi intègre ceux-ci :

- **GPT-SoVITS** (adresse par défaut `http://127.0.0.1:9880`), **Studio Irodori**, **Irodori-TTS (serveur officiel)** (par défaut `:8088`) ;
- moteurs compatibles VOICEVOX : **VOICEVOX**, **AivisSpeech**, **SHAREVOX** (d'autres moteurs compatibles fonctionnent en changeant l'adresse) ;
- **Unsloth Studio** : un Unsloth Studio local avec un modèle de synthèse vocale et vos voix clonées enregistrées (par défaut `http://127.0.0.1:8888`) ;
- **API vocale compatible OpenAI** : serveurs locaux ou auto-hébergés avec `/v1/audio/speech`, par ex. VPTTS (par défaut `http://127.0.0.1:8000`) ;
- **API HTTP personnalisée** : tout TTS auto-hébergé qui ne correspond à aucun des précédents (forks de GPT-SoVITS et similaires), avec les espaces réservés `{text}` `{lang}` `{speed}` `{api_key}` ;
- **VOICEPEAK** : logiciel payant, ordinateurs uniquement. Fushi ne peut pas le télécharger pour vous : achetez-le et installez-le depuis le site officiel, puis touchez **Trouver VOICEPEAK installé**, ou choisissez vous-même voicepeak.exe.

## Installer un moteur local sur ordinateur en une seule étape

Si vous préférez ne pas configurer un service vous-même, Fushi peut installer quatre moteurs locaux sur un ordinateur en une seule étape : il télécharge depuis la source officielle, extrait et configure tout, sans ligne de commande. Une fois installé, le moteur démarre automatiquement pendant la lecture à voix haute et s'arrête quand Fushi se ferme. Il y a deux façons d'y accéder :

- En haut de « Choisir un service vocal » (la boîte de dialogue qu'ouvre **Ajouter une voix**), vous trouverez « Installer GPT-SoVITS sur cet ordinateur », « Installer Irodori-TTS sur cet ordinateur », « Installer VOICEVOX sur cet ordinateur » et « Installer AivisSpeech sur cet ordinateur » (les entrées que cet ordinateur ne peut pas exécuter n'apparaissent pas) ;
- **Paramètres → Modèles → Synthèse vocale (TTS)** comporte aussi les lignes **GPT-SoVITS local** et **Irodori-TTS local**, qui indiquent s'ils sont installés et si le service tourne.

Android et iOS n'ont pas ces options. Sur un téléphone, utilisez la voix du système, un service en ligne, ou un service que vous faites tourner vous-même sur une autre machine de votre réseau local.

| Moteur | Plateformes | Téléchargement et espace | Matériel |
|---|---|---|---|
| **GPT-SoVITS local** | Windows uniquement | Paquet officiel d'environ 11 Go, environ 19 Go une fois extrait ; nécessite environ 30 Go libres, le téléchargement est supprimé après l'extraction | Carte graphique NVIDIA ; sans elle, il tourne sur le CPU, bien plus lentement |
| **Irodori-TTS local** | Windows 64 bits, Mac Apple silicon, Linux 64 bits | Son propre Python et PyTorch (2 à 6 Go) plus le modèle v4.1 (environ 3,5 Go) ; nécessite environ 6 à 12 Go libres | GPU NVIDIA (CUDA 12.8), GPU AMD (ROCm, Linux uniquement), Apple silicon (Metal) ou CPU |
| **VOICEVOX local** | Windows 64 bits, Mac Apple silicon, Linux (x64 / ARM64) | Moteur officiel 0.26.0, environ 1,8 Go ; la version NVIDIA environ 3,3 Go | Tourne sur le CPU ; DirectML (toute carte graphique) sous Windows, carte graphique NVIDIA (CUDA) sous Windows et Linux x64 |
| **AivisSpeech local** | Windows 64 bits, Mac Apple silicon, Linux (x64 / ARM64) | Moteur officiel 1.2.0, environ 200 à 330 Mo selon la plateforme ; le premier démarrage télécharge aussi le modèle vocal par défaut | CPU |

Ce que chacun a de particulier :

- **GPT-SoVITS** : une fois installé, un échantillon de voix de 3 à 10 secondes suffit pour lire avec cette voix. La page d'installation détecte votre **Carte graphique** et choisit l'**Édition du paquet** correspondante (**Standard** ou **Série RTX 50**) ; sous **Source de téléchargement**, vous pouvez basculer entre **Hugging Face (officiel)** et **ModelScope (miroir en Chine continentale)**. Si vous avez déjà téléchargé et extrait le paquet vous-même, touchez **Utiliser un paquet extrait** et choisissez ce dossier (il doit contenir runtime et api_v2.py) pour éviter le téléchargement.
- **Irodori-TTS** : téléversez un extrait propre d'un seul locuteur (de quelques secondes à deux minutes) et il lit avec cette voix, ou décrivez une voix avec des mots ; sans téléversement, la voix intégrée « none » lit aussi. Le **Backend de calcul** est par défaut CUDA quand une carte NVIDIA est détectée et le CPU sinon (affiché Apple silicon (Metal) sur un Mac). Il y a trois choix de **Modèle** : **v4.1 Small (meilleure qualité)**, **v4.1 Small MF (plusieurs fois plus rapide, adapté au CPU)** et **v4 Large (packs de voix et production hors ligne ; environ 13 Go, nécessite un GPU avec beaucoup de VRAM)**. La **Source de téléchargement** peut être **Hugging Face (officiel)** ou **hf-mirror.com (miroir en Chine continentale)**.
- **VOICEVOX** : des voix de personnages japonais gratuites ; après l'installation, choisissez un personnage et un style, puis lancez un test. Chaque personnage a ses propres conditions d'utilisation, et quand vous publiez de l'audio généré, vous devez le créditer sous la forme « VOICEVOX:nom du personnage ».
- **AivisSpeech** : également des voix japonaises gratuites ; chaque modèle vocal a sa propre licence, vérifiez-la donc avant de publier de l'audio généré.

Une fois installé, touchez **Créer une voix avec ce service** sur la page d'installation et une voix pointant vers le service local apparaît dans vos voix de lecture à voix haute. Le premier démarrage charge les modèles et peut prendre une ou deux minutes. Pour supprimer un moteur, touchez **Supprimer GPT-SoVITS local** sur sa page d'installation (pour les autres, c'est « Supprimer Irodori-TTS local », etc.) : cela arrête le service et supprime tout le dossier d'installation. Si vous avez pointé GPT-SoVITS vers un paquet que vous avez extrait vous-même, **Ne plus utiliser ce paquet** fait seulement oublier le paquet à Fushi et ne supprime aucun fichier.

## Où trouver le journal d'installation

Le bouton de la page d'installation s'appelle **Télécharger et installer**. Vous pouvez **Annuler** un téléchargement, et toucher de nouveau **Télécharger et installer** après une interruption reprend là où il s'était arrêté.

- **Irodori-TTS local / VOICEVOX / AivisSpeech** : juste sous **Télécharger et installer** se trouve une ligne **Journal d'installation**. Elle ouvre une fenêtre de journal dans laquelle vous pouvez sélectionner et copier, avec la sortie la plus récente en bas. Quand l'installation échoue, un message rouge apparaît sur la page et le texte d'erreur réel figure dans le journal d'installation.
- **GPT-SoVITS local** : sa page d'installation n'a pas de journal d'installation ; un échec n'affiche que le message rouge (voir le tableau ci-dessous).
- Si le service ne démarre pas après l'installation (« Le service s'est arrêté pendant le démarrage. Consultez le journal. » ou « Le service n'a pas été prêt à temps. Consultez le journal. »), consultez **Journal du service** sur la page du moteur installé ; les quatre moteurs en disposent.

## Que signifient les messages d'échec d'installation

| Message | Ce que cela signifie et que faire |
|---|---|
| Échec du téléchargement. Vérifiez votre réseau ou changez de source de téléchargement et réessayez ; il reprendra là où il s'est arrêté. | Une connexion coupée, un délai dépassé ou une connexion HTTPS qui n'a pas pu s'établir aboutissent tous ici. Réessayer reprend le téléchargement ; GPT-SoVITS et Irodori-TTS peuvent aussi passer à une autre **Source de téléchargement**. VOICEVOX et AivisSpeech ne téléchargent que depuis les versions officielles sur GitHub, il n'y a donc pas de source vers laquelle basculer. |
| Le fichier téléchargé n'a pas passé la vérification et a été supprimé. Veuillez réessayer. | Le fichier a fini de se télécharger mais sa somme de contrôle ne correspondait pas (endommagé ou altéré en route). Il a été supprimé ; il suffit de télécharger de nouveau. |
| Impossible d'écrire dans l'emplacement d'installation | Le dossier d'installation n'est pas accessible en écriture ou est utilisé ; choisissez un autre **Emplacement d'installation**. |
| Échec de l'extraction. Vérifiez que le disque dispose de suffisamment d'espace libre. | Généralement un manque d'espace ; libérez ce que le tableau ci-dessus indique et réessayez. |
| Cette version de Windows ne peut pas extraire les archives 7z… | GPT-SoVITS extrait avec un outil intégré à Windows, et les anciennes versions n'en disposent pas : mettez Windows à jour, ou extrayez le paquet vous-même et choisissez **Utiliser un paquet extrait**. |
| Aucun outil pour décompresser le paquet n'a été trouvé… | VOICEVOX / AivisSpeech : sous Linux, installez unzip (VOICEVOX) ou p7zip (AivisSpeech) ; sous Windows, mettez le système à jour. |
| La configuration de l'environnement Python a échoué. Consultez le journal d'installation et réessayez. | Irodori-TTS a rencontré une erreur en installant son propre Python et PyTorch ; la raison figure dans le **Journal d'installation**. |
| Cet ordinateur n'est pas pris en charge / Il n'existe pas de paquet officiel pour cette plateforme | Le système ou l'architecture de cet ordinateur ne figure pas dans le tableau ci-dessus (par exemple Windows sur ARM). |

Si le téléchargement échoue sans cesse et que l'erreur mentionne un certificat ou une négociation (handshake), voir [un modèle ou un moteur TTS local ne se télécharge pas](/faq/model-download.fr).

## Lequel choisir

- **Simplement commencer à écouter** : la voix du système ou **Microsoft Edge**, rien à configurer ;
- **Des voix de personnages japonais sur un ordinateur modeste** : VOICEVOX ou AivisSpeech — de petits téléchargements qui tournent sur le CPU ;
- **Lire avec une voix précise** : GPT-SoVITS (Windows + carte NVIDIA) ou Irodori-TTS — un échantillon de voix suffit pour la cloner ;
- **Produire un livre entier ou un volume de manga hors ligne avec la meilleure qualité** : Irodori-TTS v4 Large avec packs de voix, mais il faut un GPU dédié avec beaucoup de VRAM, et un volume entier peut prendre des heures.

Fushi n'embarque aucune voix de personnage ; chaque voix vient d'un moteur que vous installez ou connectez vous-même. Si vous n'avez pas encore Fushi, récupérez-le sur la [page de téléchargement](/fr/download).
