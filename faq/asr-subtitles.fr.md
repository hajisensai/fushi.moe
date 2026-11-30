---
title: "Mon anime / ma vidéo n'a pas de sous-titres japonais : la reconnaissance vocale peut-elle en générer ?"
description: "Oui. Menu des sous-titres → « Atelier de sous-titres » → « Générer des sous-titres » dans le lecteur de Fushi : un modèle vocal sur l'appareil traite tout l'épisode et produit des sous-titres texte sur lesquels vous pouvez toucher les mots pour les rechercher et créer des cartes Anki. Rien n'est envoyé ; le premier lancement télécharge un modèle (environ 625 Mo pour le modèle japonais pour la vidéo), et cela fonctionne sur les cinq plateformes, pas seulement avec les vidéos locales mais aussi avec les flux en ligne, les vidéos web, les DVD / Blu-ray et les fichiers hors bibliothèque."
category: "Vidéo"
order: 83
date: 2026-11-30
lang: fr
---

La combinaison idéale pour apprendre le japonais avec les animes, c'est « vidéo originale + sous-titres japonais » : des sous-titres sur lesquels toucher pour chercher un mot et dont on fait des cartes avec l'audio et l'image d'origine de la réplique. Mais beaucoup de vidéos n'ont de sous-titres japonais nulle part : anciennes séries confidentielles, dramas, émissions de variétés, interviews enregistrées depuis YouTube, cours que vous avez filmés vous-même. La réponse de Fushi : laisser l'appareil « écouter » lui-même. Un modèle de reconnaissance vocale (ASR) sur l'appareil transforme tous les dialogues de l'épisode en un sous-titre texte synchronisé, que vous utilisez ensuite comme n'importe quel sous-titre externe.

La réponse courte : **ça marche, tout s'exécute sur votre appareil et aucun audio n'est envoyé** ; le prix à payer est un téléchargement de modèle la première fois, un peu d'attente par épisode et une précision inférieure à celle d'un sous-titre fait par un humain. S'il existe un sous-titre tout fait, [cherchez-le d'abord](/faq/subtitle-download.fr) : c'est plus rapide et plus précis ; transcrivez quand il n'y a rien à trouver.

## Générer des sous-titres depuis le lecteur

1. Ouvrez la vidéo, allez dans le menu **sous-titres** du lecteur (le groupe des pistes de sous-titres) et touchez **Atelier de sous-titres**. Depuis la 3.4.0, c'est une page plein écran sur les cinq plateformes : d'un côté le matériel de référence (l'image actuelle, un tableau ligne par ligne de tout le sous-titre, les sous-titres d'autres langues au même instant), de l'autre les outils.
2. En haut des outils se trouve **Générer des sous-titres**, dont les options sont intégrées directement dans l'atelier :
   - **Cible** : l'épisode actuel ;
   - **Enregistrer le fichier de sous-titres** : activé par défaut ; il écrit `<nom de la vidéo>.<langue>.srt` à côté de la vidéo pour que d'autres lecteurs puissent aussi l'utiliser (pour les flux en ligne, les disques et les autres sources à côté desquelles on ne peut pas écrire, il va dans le dossier de sous-titres propre à Fushi) ;
   - **Langue** : uniquement **Japonais** et **Mandarin** ; Fushi en présélectionne une d'après la langue du contenu de la vidéo, les balises de la piste audio ou les métadonnées récupérées ;
   - **Modèle vocal** : indique si le modèle vocal vidéo de cette langue est téléchargé ; sinon, touchez **Télécharger le modèle** ;
   - **Segmentation** : voir « Que fait MOSS sous “Sous-titres vidéo japonais” ? » plus bas ;
   - **Relecture par IA** : voir plus bas.
3. Touchez **Démarrer**. Le panneau affiche la progression étape par étape ; vous pouvez **Annuler** en cours de route, et **Continuer** reprend plus tard à partir des étapes déjà terminées.
4. Une fois terminé, le sous-titre est joint et sélectionné comme sous-titre externe, et une nouvelle entrée apparaît dans la liste des pistes de sous-titres. Touchez un mot du sous-titre pour le chercher, touchez le plus pour [créer une carte](/faq/first-card.fr).

Dans quelques cas (par exemple quand l'audio du titre Blu-ray actuel est illisible), l'atelier n'affiche pas d'options intégrées, seulement une ligne **Générer des sous-titres** ; la toucher explique pourquoi, ou ouvre directement le panneau de transcription décrit plus bas.

### Ni japonais ni mandarin ? Désactivez « Enregistrer le fichier de sous-titres »

Avec **Enregistrer le fichier de sous-titres** désactivé, Générer des sous-titres ne garde que **Cible**, **Enregistrer le fichier de sous-titres** et **Relecture par IA**, et **Démarrer** ouvre le panneau **Transcription sur l'appareil**. Cette voie est destinée à un usage dans Fushi et prend en charge davantage de langues parlées et de moteurs ; ensuite, vous pouvez toujours enregistrer un fichier avec **Exporter le fichier de sous-titres** dans le panneau de transcription :

- **Langue parlée** : la langue parlée dans la vidéo. Choisir la mauvaise langue produit du charabia et c'est la cause d'échec la plus fréquente ;
- **Modèle** : chaque langue a un modèle par défaut ; la liste déroulante indique s'il est « Dédié — le plus précis pour cette langue » ou multilingue, s'il convient aux téléphones ou aux ordinateurs, et la taille du téléchargement ;
- **Accélération** : « Auto » par défaut, ou « CPU uniquement ».

Si le modèle n'est pas encore téléchargé, touchez **Télécharger le modèle**, puis **Démarrer la transcription**. Le panneau affiche la progression, le temps écoulé, le temps restant estimé et la vitesse par rapport au temps réel. Vous pouvez **mettre en pause** en cours de route ; la progression est enregistrée à des points de contrôle, et **Reprendre la transcription** reprend plus tard là où elle s'était arrêtée au lieu de recommencer. Le sous-titre généré est enregistré par épisode, donc il est toujours là à la prochaine ouverture.

La liste de modèles du panneau de transcription propose aussi **Cloud (API Whisper)** : elle envoie l'audio au fournisseur que vous avez affecté à « Transcription dans le cloud » dans « Paramètres › IA », qui vous le facture ; si vous ne le choisissez pas, aucun audio n'est envoyé.

La **Relecture par IA** est facultative. Avec l'enregistrement du fichier de sous-titres activé, elle construit d'abord un glossaire des noms propres de l'œuvre, puis corrige les noms et les mots mal entendus et ajoute la ponctuation ; avec l'enregistrement désactivé, l'IA corrige les fautes de frappe et la ponctuation après la transcription. Ni l'une ni l'autre ne change le nombre de lignes ni les temps ; toutes deux envoient le texte reconnu au fournisseur que vous avez affecté à « Relecture des sous-titres » dans « Paramètres › IA », et expliquent ce qu'elles envoient la première fois que vous les activez ; laissée désactivée, rien n'est envoyé.

Quelles vidéos fonctionnent : tout fichier vidéo local ; depuis la 3.4.0 aussi les flux en ligne, les vidéos lues dans des pages web, les disques DVD / Blu-ray et les fichiers qui ne sont pas dans la bibliothèque : Fushi récupère l'audio complet de l'épisode et génère le sous-titre localement.

Lorsque vous regardez une vidéo d'un autre appareil via l'[interconnexion Fushi](/faq/interconnect.fr), il y a deux cas :

- **Enregistrer le fichier de sous-titres activé** (par défaut) : toute la génération s'exécute sur l'hôte qui possède la vidéo, et le panneau indique « S'exécute sur `<hôte>` ». Le modèle vocal, MOSS et la relecture par IA sont ceux de l'hôte (la relecture par IA utilise le fournisseur affecté à « Relecture des sous-titres » sur l'hôte) ; le sous-titre est écrit à côté de la vidéo sur l'hôte, puis récupéré et joint comme sous-titre externe de votre côté. Si le Fushi de l'hôte est trop ancien, le panneau vous demande de mettre d'abord l'hôte à jour.
- **Enregistrer le fichier de sous-titres désactivé** : l'hôte extrait la piste audio complète actuelle de l'épisode et vous l'envoie, et elle est transcrite dans le panneau de transcription sur cet appareil.

Enfin, où que se trouve la vidéo, quand un hôte d'interconnexion appairé propose la transcription, le panneau de transcription gagne un choix **Exécuter sur** : **Cet appareil** ou « `<hôte>` (hôte d'interconnexion) », qui confie l'audio à cet hôte pour le transcrire.

## Autres outils de l'atelier de sous-titres

- **Extraire le japonais des sous-titres bilingues** : si vous n'avez qu'un sous-titre bilingue chinois-japonais, il enregistre uniquement les lignes japonaises comme nouveau sous-titre et bascule dessus, sans toucher à l'original ;
- **Resynchroniser avec le modèle vocal** : cale chaque ligne sur son audio, voir « Resynchroniser » plus bas ;
- **Aligner sur les sous-titres intégrés** : aligne un sous-titre externe sur la piste de sous-titres texte de la vidéo elle-même.

Si des sous-titres chinois incrustés gênent, le « Masque de sous-titres » du groupe « Sous-titres incrustés » dans **Paramètres → Vidéo → Sous-titres** peut les recouvrir ; avec le mode de positionnement **Intelligent**, il utilise l'OCR sur l'appareil pour repérer le texte incrusté et ne le recouvre que lorsqu'il y a du texte à l'écran, et les sous-titres propres de Fushi restent affichés au-dessus du masque.

## Taille des modèles et emplacement

Les modèles sont répartis par langue ; vous ne téléchargez que ceux que vous utilisez :

- **Le japonais** pour la vidéo utilise NVIDIA Parakeet TDT-CTC 0.6B ja, un modèle dédié au japonais : sur les animes et les autres sons mêlés de musique et de bruitages, son taux d'erreur de lecture est environ moitié moindre que celui de ReazonSpeech. Les téléphones et les ordinateurs sans GPU exploitable exécutent la version quantifiée en int8, d'environ 625 Mo ; sous Windows avec un GPU d'au moins 4 Go de mémoire vidéo, c'est la version fp32 qui est utilisée, d'environ 2,5 Go. Le k2-v2 de ReazonSpeech (environ 160 Mo en int8) est le modèle japonais pour la parole propre, comme les livres audio.
- **L'anglais, le mandarin, le cantonais, le coréen, le russe, le vietnamien et le thaï** ont chacun un modèle dédié.
- **L'allemand, l'espagnol, le français, l'italien, le néerlandais, le portugais, le turc, l'indonésien et l'arabe** partagent un modèle multilingue (Omnilingual, de l'ordre de 1 Go) : large couverture, mais moins précis par langue qu'un modèle dédié ; le panneau de transcription l'indique par « Volumineux — idéal sur un GPU de bureau ».

Les modèles téléchargés se gèrent dans **Paramètres → Modèles → Modèles de reconnaissance vocale** : chaque langue indique si elle est téléchargée et l'espace qu'elle occupe, l'espace nécessaire, ou qu'elle n'est que partiellement téléchargée. Supprimez ceux que vous n'utilisez pas pour libérer de l'espace ; il vous sera proposé de les retélécharger à la prochaine transcription dans cette langue. Si un fichier de modèle est corrompu et illisible, Fushi le supprime automatiquement et vous demande de le retélécharger. Si un téléchargement échoue ou n'aboutit jamais, voir [un modèle ne se télécharge pas](/faq/model-download.fr).

Si vous aimez bricoler avec les modèles, le panneau de transcription propose aussi **Ajouter un modèle local…** : choisissez un dossier contenant un export sherpa-onnx (le trio encoder / decoder / joiner, ou un seul modèle CTC, plus tokens.txt). Les fichiers restent où ils sont et ne sont pas copiés.

## Combien de temps prend un épisode

Cela dépend de l'appareil et de l'accélération. Approximativement :

- **Windows avec GPU dédié** : Automatique exécute le modèle fp32 sur le GPU (DirectML), la combinaison la plus rapide. Le panneau de transcription affiche « Exécution sur … » pour que vous voyiez si c'est le GPU ou le CPU qui travaille, et vous signale quand le GPU n'était pas disponible et que le CPU a pris le relais ;
- **macOS / Windows sans GPU / Linux** : Automatique utilise int8 sur le CPU, ce qui est assez rapide. macOS propose aussi l'option d'accélération **CoreML (FP32)**, mais lors des tests elle n'était pas forcément plus rapide que le CPU sur le modèle japonais, ce n'est donc pas le choix par défaut ;
- **Android / iOS** : le modèle japonais léger tourne aussi sur téléphone, mais nettement plus lentement, avec plus de consommation de batterie et de chaleur : branchez l'appareil et laissez tourner. Le gros modèle multilingue est indiqué « Volumineux — fonctionne sur téléphone, mais lentement ».

Le chiffre « vitesse ×N » du panneau de transcription est la vitesse actuelle par rapport à la durée de l'audio ; d'un coup d'œil, vous savez combien de temps vous allez attendre.

Sous iOS 26 / macOS 26, la liste des modèles comprend aussi **Reconnaissance vocale du système (Apple)** : elle utilise le modèle vocal du système au lieu de télécharger celui de Fushi, bien que, la première fois que vous utilisez une langue, le système télécharge tout de même ses propres ressources linguistiques (conservées par le système et partagées entre les apps). Ce moteur ne peut pas être mis en pause au milieu d'un fichier ; l'arrêter abandonne la progression du fichier en cours.

## Quelle précision, et quand ça se dégrade

La reconnaissance vocale n'est pas une transcription humaine : ajustez vos attentes en conséquence :

- Les scènes à **dialogue clair et musique discrète** (anime tranche de vie, dramas, interviews, contenus de type podcast) sont précises ; le vocabulaire courant est globalement juste et largement suffisant pour chercher et créer des cartes ;
- Les scènes à **musique et effets sonores marqués** (combats, OP / ED, chansons d'insertion) ont tendance à perdre des lignes ou à se tromper de caractères ;
- **Les paroles qui se chevauchent, les cris, les dialectes et les marmonnements** en pâtissent aussi ;
- Les noms, noms propres et mots inventés sont souvent écrits avec un homophone ; vous ne pourriez pas les chercher de toute façon, donc cela compte peu ;
- N'attendez pas grand-chose des chansons.

Conseils pratiques :

- **Choisissez la bonne langue** : la mauvaise est la raison habituelle d'un « c'est sorti en charabia » ;
- Pour les Blu-ray / films avec plusieurs pistes audio, passez d'abord le lecteur sur la piste japonaise ; Fushi transcrit la piste audio actuellement sélectionnée ;
- Avant de créer une carte, vérifiez que la ligne correspond à ce que vous avez entendu ; s'il y a un caractère erroné, corrigez-le dans l'éditeur de cartes avant d'enregistrer plutôt que de mémoriser une erreur de reconnaissance ;
- Les lignes d'un sous-titre généré sont découpées selon les pauses de la parole, leur longueur diffère donc de celle d'un sous-titre fait par un humain : c'est normal.

## Que fait MOSS sous « Sous-titres vidéo japonais » ?

Avant que le modèle vocal puisse transcrire un épisode, l'audio doit être découpé en courts morceaux. Cette étape s'appelle la **segmentation**. Vous choisissez comment elle se fait dans **Paramètres → Modèles → Sous-titres vidéo japonais**, et le panneau de génération propose le même choix **Segmentation** :

- **Fenêtre glissante** : découpe l'audio en fenêtres fixes de 15 secondes. Cela fonctionne sur tous les appareils, mais les coupures ignorent qui parle et où finit une phrase ;
- **MOSS** : un modèle à part, MOSS-Transcribe-Diarize (exécuté via audio.cpp), écoute d'abord tout l'épisode et le découpe en phrases étiquetées par locuteur ; le modèle japonais pour la vidéo, Parakeet, les transcrit ensuite une par une. Le texte que MOSS a lui-même entendu est conservé comme second brouillon, avec lequel la relecture par IA compare quand elle est activée ;
- **Auto** (par défaut) : utilise MOSS quand cet ordinateur peut l'exécuter et que les fichiers MOSS sont déjà téléchargés, sinon la fenêtre glissante, et le panneau indique pourquoi MOSS n'a pas été utilisé (par exemple « MOSS indisponible : le modèle MOSS n'est pas téléchargé »). Si vous choisissez **MOSS** explicitement et qu'il ne peut pas s'exécuter, la génération s'arrête avec une erreur au lieu de basculer discrètement.

MOSS ne se limite pas au japonais : il segmente les deux choix de **Langue** du panneau de génération, **Japonais** et **Mandarin**. En mandarin, les phrases découpées par MOSS sont transcrites par le modèle X-ASR zipformer au lieu de Parakeet.

Pourquoi cela vaut le coup : lors de tests sur 12 épisodes d'anime, passer de la fenêtre glissante à la segmentation MOSS a été le plus gros gain de précision à lui seul (le taux d'erreur de lecture avant relecture par IA est passé d'environ 14 % à environ 11 %), et les lignes se coupent là où le dialogue se coupe.

Quels appareils peuvent l'utiliser :

- **Windows avec une carte graphique NVIDIA** : série RTX 20 ou plus récente avec le pilote R580 ou plus récent ; Auto l'exécute sur CUDA ;
- **Linux (x64)** : quand un GPU est détecté, Auto l'exécute sur Vulkan ;
- Sous Windows avec une carte graphique AMD ou Intel, vous pouvez choisir manuellement Vulkan (non testé) ou CPU dans **Backend MOSS** ;
- **macOS, Android et iOS** n'ont pas MOSS et utilisent toujours la fenêtre glissante. Quand la génération s'exécute sur un hôte appairé (le panneau indique « S'exécute sur … »), l'utilisation de MOSS dépend de la carte graphique de cet hôte.

MOSS est un téléchargement à part et n'est pas fourni avec le modèle de reconnaissance vocale : touchez **Télécharger MOSS** dans **Paramètres → Modèles → Sous-titres vidéo japonais**, ou sous **Segmentation** dans le panneau de génération. Sous Windows avec CUDA, comptez environ 2 Go, environnement d'exécution CUDA compris ; avec Vulkan ou CPU, environ 1,2 Go. Si vous ne l'utilisez plus, **Supprimer les fichiers MOSS** libère l'espace.

## Vous avez déjà un sous-titre simplement décalé ? Utilisez « Resynchroniser »

Si vous avez un sous-titre japonais dont les temps ne correspondent pas à cette version de la vidéo (montages BD ou WEB, ou différence de fréquence d'images qui dérive de plus en plus), inutile de transcrire depuis zéro. **Resynchroniser avec le modèle vocal** dans l'atelier de sous-titres écoute l'épisode et s'appuie sur la reconnaissance comme référence pour corriger les temps de chaque ligne, **sans changer un seul caractère du texte ni son ordre**, puis enregistre le résultat comme nouveau sous-titre, sans toucher au fichier d'origine. Si seules quelques lignes correspondent, il vous invite à vérifier la langue parlée et si ce sous-titre appartient bien à cet épisode. D'autres façons de corriger les temps : [les sous-titres ne collent pas à l'image](/faq/subtitle-sync.fr).

## Les livres audio utilisent la même transcription

La même transcription sur l'appareil alimente aussi les livres audio : à l'import d'un livre audio, vous pouvez générer des sous-titres sur l'appareil, qui sont ensuite alignés avec le texte pour la surbrillance ligne par ligne ; voir [comment fonctionnent les livres audio](/faq/audiobook.fr).

Si vous n'avez pas encore Fushi, récupérez-le sur la [page de téléchargement](/fr/download) ; la transcription sur l'appareil fonctionne sur Android, iOS, Windows, macOS (Apple Silicon) et Linux.
