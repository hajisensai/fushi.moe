---
title: "Glossaire : que signifient SRS, mining, raw, furigana, accent de hauteur et hook ?"
description: "Immersion, SRS, mining, raw, furigana, accent de hauteur, fréquence, dictionnaire monolingue, OCR, transcription, hook, scraping, seeding, extension / source / dépôt, interconnexion, build de débogage… regroupés par thème, une ligne chacun. Revenez ici dès qu'un autre article emploie un mot que vous ne connaissez pas."
category: "À propos de Fushi"
order: 35
date: 2026-11-30
lang: fr
---

Regroupés par thème, une ou deux phrases chacun. Les termes liés ont un article complet.

## Méthode d'apprentissage

- **Immersion** : acquérir une langue en regardant, écoutant et lisant de grandes quantités de contenus que vous aimez dans cette langue, plutôt qu'en mémorisant des règles et en faisant des exercices. Toute l'appli est conçue pour cela ; la théorie se trouve dans le [guide de l'immersion](/fr/immersion).
- **Input compréhensible / i+1** : un contenu juste un peu au-dessus de votre niveau actuel — en grande partie compris, avec quelques inconnues — est l'input le plus efficace. C'est la mesure pour choisir le matériel.
- **Étude active / immersion passive** : actif = chercher, miner, réviser ; passif = un anime qui tourne en arrière-plan. Il faut les deux : le premier en petite quantité et avec précision, le second en volume.
- **SRS (répétition espacée)** : réviser quelque chose juste avant de l'oublier ; la [révision Fushi](/faq/srs.fr) intégrée et Anki sont tous deux ce type de logiciel.
- **Anki** : logiciel SRS gratuit et alternative à la révision Fushi : les cartes créées par Fushi vont par défaut dans la révision Fushi, ou peuvent être envoyées à Anki pour y être révisées. [Ce que c'est, lequel installer](/faq/anki-intro.fr).
- **FSRS** : le nouvel algorithme de planification d'Anki, désactivé par défaut — [à activer à la main](/faq/anki-basics.fr) ; la révision Fushi peut aussi utiliser FSRS-7.
- **RWKV** : le planificateur par défaut de la révision Fushi ; un réseau de neurones qui estime, à partir de tout votre historique de révisions, à quel point vous vous souvenez encore de chaque carte à l'instant présent.
- **Mining** : transformer les mots inconnus de ce que vous regardez en cartes pour la révision Fushi ou Anki. Dans Fushi, c'est le plus de la fenêtre de recherche. [Qu'est-ce que le sentence mining](/faq/sentence-mining.fr).
- **Paquet (deck)** : un groupe de cartes, dans la révision Fushi comme dans Anki ; **type de note / modèle** : les champs d'une carte et l'affichage de ses deux faces. La révision Fushi utilise « Fushi card » par défaut ; les cartes envoyées à Anki utilisent par défaut le modèle **Lapis**.
- **Kaishi 1.5k** : un paquet de départ de 1 500 mots pour les débutants complets ; dès que vous savez lire des phrases simples, lancez-vous dans l'immersion.

## Japonais

- **Kana / gojūon** : hiragana et katakana, 46 sons de base chacun, le fondement de l'écriture japonaise et la seule chose à mémoriser en premier.
- **Furigana** : petites lectures en kana imprimées au-dessus des kanji. Le lecteur et les dictionnaires de Fushi peuvent les afficher.
- **Accent de hauteur (pitch accent)** : la montée et la descente de la hauteur dans un mot — はし avec une hauteur différente donne 箸 ou 橋. Les marques d'accent de la fenêtre de recherche et le dictionnaire d'accent de hauteur y font référence.
- **Fréquence** : la fréquence d'apparition d'un mot dans un corpus ; nombre plus bas = plus courant. Sert à juger si un mot mérite une carte et à [ordonner les nouvelles cartes](/faq/anki-basics.fr).
- **Monolingue / bilingue** : dictionnaires classés selon la langue de leurs définitions. Le monolingue (J–J) explique le japonais en japonais ; le bilingue ajoute une traduction. À partir du niveau intermédiaire, le monolingue devrait être votre dictionnaire principal.
- **Dictionnaire kokugo** : un dictionnaire de japonais conçu pour les japonophones (Meikyō, Daijisen, Shinmeikai et autres).
- **Rōmaji** : le japonais écrit en lettres latines, `Sousou no Frieren`. [À utiliser pour chercher des releases](/faq/search-tips.fr).
- **Raw / subbed** : l'original sans sous-titres traduits / une version avec ; pour le japonais, il vous faut des raws. [Plus de termes sur les noms de release](/faq/release-names.fr).

## Recherche et dictionnaires

- **Fenêtre de recherche (popup)** : la fenêtre de dictionnaire qui s'ouvre quand on touche un mot — définitions, accent de hauteur, fréquence, audio et le plus s'y trouvent.
- **Yomitan** : l'extension de recherche pour navigateur (anciennement Yomichan) ; son format de dictionnaire est devenu le standard de fait et Fushi le lit directement. [Ce qu'est la recherche avec Shift](/faq/browser-lookup.fr).
- **Dictionnaires Yomitan / MDX / DSL / StarDict** : les formats de dictionnaire acceptés par Fushi, [comment les importer](/faq/dictionaries.fr).
- **Pack recommandé** : le téléchargement de 9,5 Go en une touche lors de la prise en main — dictionnaires, accent de hauteur, fréquence, bibliothèque de prononciation. [Peut-on l'ignorer](/faq/pack.fr).
- **Bibliothèque de prononciation / sources audio** : d'où vient l'audio des mots derrière le bouton haut-parleur ; bibliothèques locales et sources en ligne peuvent être configurées.
- **Recherche globale** : sélectionner du texte dans une autre appli et appeler la recherche de Fushi avec un raccourci (Windows / macOS / Linux) ou via le menu de texte du système / la bulle flottante (Android). [Comment l'utiliser](/faq/global-lookup.fr).
- **Désinflexion** : remettre 食べなかった en 食べる avant la recherche. Les dictionnaires listent les formes de base ; c'est pourquoi n'importe quelle forme fléchie trouve l'entrée.

## Sous-titres et vidéo

- **Externes / intégrés / incrustés** : un fichier de sous-titres à côté de la vidéo / une piste intégrée dans le mkv / du texte peint dans l'image. [Lesquels permettent la recherche](/faq/subtitle-types.fr).
- **SRT / ASS / VTT** : trois formats de sous-titres texte. [Les différences](/faq/subtitle-formats.fr).
- **Sous-titre principal / secondaire** : les deux pistes de sous-titres que Fushi affiche en même temps — le principal pour les recherches, le secondaire comme référence de traduction. [Utiliser un sous-titre secondaire pour faire la transition](/faq/secondary-subtitle.fr).
- **Synchronisation / décalage** : avancer ou retarder tout le sous-titre pour qu'il corresponde au son. [Quand il est décalé](/faq/subtitle-sync.fr).
- **Jimaku** : un site de sous-titres japonais tenu par la communauté ; les téléchargements d'anime de Fushi peuvent y trouver automatiquement des correspondances.
- **mkv / mp4, H.264 / HEVC, 1080p, débit** : conteneur, codec, résolution, netteté. [Les termes vidéo](/faq/video-basics.fr).
- **BDRip / WEB-DL / TVRip, groupe de release, batch** : d'où vient une release et comment elle a été publiée. [Lire les noms de release](/faq/release-names.fr).
- **Scraping** : reconnaître une série à partir du nom de fichier et récupérer sur le web l'affiche, le synopsis et la liste des épisodes. [Ce que c'est et comment l'utiliser](/faq/scraping.fr).
- **Métadonnées** : les données que rapporte le scraping. **NFO** : le format de fichier qui les stocke à côté de la vidéo ; Jellyfin / Kodi le lisent aussi.
- **Jellyfin / Emby / Plex** : des serveurs multimédias qui tournent sur un NAS et diffusent la vidéo vers vos appareils ; Fushi se connecte directement aux trois. [Ce que c'est](/faq/media-servers.fr), [comment se connecter](/faq/jellyfin-setup.fr).
- **Streaming / transcodage** : lire pendant le transfert / le serveur convertit la vidéo en temps réel en un format que le client peut lire.

## Manga et livres

- **OCR** : reconnaître le texte dans les images. Le manga doit passer par l'OCR avant de pouvoir toucher les mots ; le modèle intégré de Fushi tourne sur l'appareil. [Lire des mangas en ligne](/faq/manga-online.fr).
- **mokuro / .mokuro** : un format de manga contenant les résultats de l'OCR (position et contenu de chaque ligne de chaque page) sur lequel repose le toucher de mots dans le manga de Fushi ; le catalogue Mokuro intégré propose des titres déjà traités.
- **EPUB / TXT** : les formats de livres numériques lus par Fushi ; convertissez les autres (mobi, azw3) avec Calibre.
- **Livre audio / fichier d'alignement** : l'audio de la narration plus un sous-titre qui aligne l'audio sur le texte. [Comment les trois s'articulent](/faq/audiobook.fr).
- **Transcription (ASR)** : faire écouter l'audio à une machine pour qu'elle écrive le texte. Fushi l'utilise pour générer des fichiers d'alignement pour les livres audio sans sous-titres, entièrement sur l'appareil.
- **Taux de correspondance** : la part des repères (cues) d'un livre audio qui ont trouvé leur place dans le texte ; ajustez la fenêtre de recherche quand il est bas.

## Sources en ligne et téléchargements

- **Extension / source / dépôt** : une extension est un APK contenant une ou plusieurs sources en ligne (des adaptateurs pour un site web) ; un dépôt est l'adresse qui liste les extensions installables. Fushi est compatible avec les extensions **Mihon** (manga) et **Aniyomi** (vidéo), et utilise les plugins **LNReader** pour les romans. [Les installer](/faq/mihon.fr).
- **Flux (hébergeur)** : les différentes origines de lecture du même épisode dans une source vidéo, variables en qualité et en disponibilité.
- **BT / torrent / lien magnet / seeding / tracker / DHT** : tout est expliqué dans [l'article sur le BT](/faq/bittorrent.fr).
- **Site BT** : un site d'index qui liste des torrents. Fushi n'en fournit aucun ; vous ajoutez les vôtres dans Paramètres → Services en ligne → Indexeurs de ressources. **Torznab** : une API unifiée de sites d'index fournie par Jackett / Prowlarr, ajoutée au même endroit.
- **Parcourir** : un module de la barre du bas qui regroupe Découvrir, les sources en ligne, les extensions et les tâches de téléchargement (absent sur iOS).
- **Téléchargement par IA** : vous donnez le titre à une IA, qui trouve l'œuvre, choisit une release et la télécharge ou s'y abonne, avec un fournisseur d'IA que vous configurez. [Comment ça marche](/faq/ai-download.fr).
- **qBittorrent** : un client BT courant que Fushi peut piloter de l'extérieur.
- **Abonnement** : Fushi vérifie régulièrement les nouveaux épisodes et les télécharge automatiquement.
- **AniList / MAL / AniDB / VNDB / Bangumi** : des bases de données d'œuvres que Fushi utilise pour identifier les séries, récupérer les détails et enregistrer la progression.

## Galgames

- **Galgame / visual novel (VN)** : des jeux qui avancent par le texte, les dessins de personnages et le doublage — le matériel d'immersion le plus riche qui soit. [Le brancher à Fushi avec un hook](/faq/galgame.fr).
- **Hook / texthooker** : extraire du processus du jeu le dialogue actuellement affiché. **Code spécial (H-code)** : une règle de capture écrite à la main pour un jeu précis, utilisée quand le moteur n'est pas reconnu.
- **Fil de texte** : les différents flux de texte capturés par un hook ; vous choisissez celui du dialogue propre.
- **Changement de locale / Locale Emulator** : lancer d'anciens jeux avec une locale japonaise sans changer la langue du système, pour éviter le texte illisible.
- **Upscaling / Magpie** : un outil qui agrandit en plein écran la fenêtre d'un jeu en basse résolution.

## Propre à Fushi

- **Interconnexion** : connexion directe entre appareils Fushi, l'un comme **hôte** qui partage sa bibliothèque, les autres comme **clients** ; en LAN à la maison et, de l'extérieur, elle choisit automatiquement une route qui fonctionne ou passe par un tunnel P2P. [La configurer](/faq/interconnect.fr).
- **fushi_server / serveur Fushi** : un hôte Fushi sans interface graphique, exécuté sur un NAS ou un serveur, qui télécharge, transcrit, fait de l'OCR et exécute la révision Fushi pour vos appareils. [Le déployer](/faq/server.fr).
- **Stable / debug** : les deux canaux de téléchargement ; le debug reçoit les nouveautés en premier. [La différence](/faq/channels.fr).
- **Prise en main (onboarding)** : l'assistant de configuration du premier lancement ; relancez-le depuis Paramètres → Général → Guide de démarrage. [Les étapes](/faq/onboarding.fr).
- **Manga doublé** : transformer un tome de manga en une version audio multivoix que vous pouvez écouter en lisant. [Comment en créer un](/faq/voiced-manga.fr).
- **Suivi des médias** : un module facultatif qui synchronise ce que vous regardez et lisez dans Fushi avec AniList, MangaBaka et Bangumi. [L'activer](/faq/media-tracking.fr).
- **Extension de navigateur** : l'extension propre à Fushi pour chercher des mots sur n'importe quelle page web. [Recherche avec Shift](/faq/browser-lookup.fr).
- **Sauvegarde cloud / Synchro et sauvegarde** : sauvegarder les données sur Google Drive / WebDAV ou dans un fichier local, [où se trouvent vos données](/faq/data.fr).
