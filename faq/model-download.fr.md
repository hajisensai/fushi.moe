---
title: "Un modèle de reconnaissance vocale, MOSS ou un moteur TTS local ne se télécharge pas : que faire ?"
description: "Touchez de nouveau Télécharger et il reprend là où il s'était arrêté ; rien ne repart de zéro. La vraie raison se trouve dans le texte de l'erreur (modèles de reconnaissance vocale, MOSS) ou dans le journal d'installation (Irodori-TTS local, VOICEVOX, AivisSpeech). Si l'erreur mentionne un certificat, une négociation (handshake) ou CERTIFICATE_VERIFY_FAILED, les causes habituelles sont l'analyse HTTPS / la protection web d'un antivirus ou une horloge système erronée."
category: "Dépannage"
order: 312
date: 2026-11-30
lang: fr
---

Quelques éléments de Fushi doivent être téléchargés sur votre appareil avant de fonctionner : les [modèles de reconnaissance vocale](/faq/asr-subtitles.fr) pour les sous-titres vidéo et la transcription de livres audio, MOSS (le modèle de segmentation pour les sous-titres vidéo japonais) et les [moteurs TTS locaux que vous pouvez installer en une seule étape](/faq/tts-voices.fr) (GPT-SoVITS, Irodori-TTS, VOICEVOX, AivisSpeech). Leur taille va de quelques centaines de Mo à bien plus de 10 Go, et un téléchargement qui s'interrompt en cours de route est donc le problème le plus courant.

## D'abord, réessayer : il reprend

- **Modèles de reconnaissance vocale et MOSS** : la partie déjà téléchargée est conservée, et toucher de nouveau **Télécharger le modèle** ou **Télécharger MOSS** reprend là où il s'était arrêté. Pendant le téléchargement, Fushi coupe aussi et rouvre lui-même la connexion quand elle se fige ou ralentit, puis continue. Dans **Paramètres → Modèles → Modèles de reconnaissance vocale**, une langue dont le téléchargement n'est pas terminé est marquée **Partiellement téléchargé**.
- **Moteurs TTS locaux** : sous **Télécharger et installer** sur la page d'installation, il est écrit « Les téléchargements interrompus reprennent là où ils se sont arrêtés » ; c'est pareil si vous avez touché **Annuler** : l'installation suivante continue.

Sur une connexion instable, il n'y a donc pas besoin de supprimer quoi que ce soit pour tout recommencer ; toucher de nouveau quelques fois suffit généralement.

## Où s'affiche la vraie raison

La phrase à l'écran ne dit pas toujours tout. L'erreur brute se trouve ici :

- **Modèles de reconnaissance vocale** : quand vous téléchargez depuis le panneau de génération de sous-titres ou le panneau « Transcription sur l'appareil », le texte de l'erreur apparaît juste sous le bouton de téléchargement ; quand vous téléchargez depuis **Paramètres → Modèles → Modèles de reconnaissance vocale**, un échec affiche « Échec du téléchargement : » suivi de la raison.
- **MOSS** : affiché en rouge sous **Segmentation** dans le panneau de génération de sous-titres, ou sur la page **Paramètres → Modèles → Sous-titres vidéo japonais**.
- **Irodori-TTS local, VOICEVOX, AivisSpeech** : un message rouge apparaît sur la page d'installation, et l'erreur brute se trouve dans le **Journal d'installation** sous **Télécharger et installer** sur la même page ; il ouvre une fenêtre de journal dans laquelle vous pouvez sélectionner et copier, avec les lignes les plus récentes en bas.
- **GPT-SoVITS local** : la page d'installation n'affiche que le message rouge et n'a pas de journal d'installation. La signification de chaque message est indiquée dans [l'article sur les moteurs TTS locaux](/faq/tts-voices.fr).

Quand vous nous signalez un problème de téléchargement, collez ce texte d'erreur brut avec votre message : c'est bien plus facile à retrouver que « le téléchargement a échoué ».

## L'erreur mentionne un certificat ou une négociation (handshake)

Si l'erreur ou le journal contient des mots comme `HandshakeException`, `CERTIFICATE_VERIFY_FAILED`, certificat ou handshake, la connexion HTTPS a échoué pendant la vérification du certificat, avant tout transfert de données. Causes courantes :

- **Analyse HTTPS ou protection web d'un antivirus / logiciel de sécurité** : ces fonctions interceptent les connexions chiffrées et présentent leur propre certificat pour pouvoir inspecter le contenu ; quand le téléchargeur n'accepte pas ce certificat, la négociation échoue. Désactivez temporairement des options comme « analyse HTTPS », « analyse des connexions chiffrées » ou « protection web » dans votre logiciel de sécurité, ou ajoutez Fushi à ses exclusions, et réactivez-les après le téléchargement.
- **Une horloge système erronée** : les certificats ont une date de début et une date d'expiration, et quand la date de l'ordinateur est très décalée, un certificat parfaitement valide est jugé « pas encore valide » ou « expiré ». Réglez l'heure système sur la synchronisation automatique, vérifiez le fuseau horaire et réessayez.
- **Réseaux professionnels ou scolaires** : certains réseaux inspectent le trafic HTTPS, avec le même effet que l'analyse ci-dessus. Essayez un autre réseau (votre connexion domestique ou un point d'accès de téléphone, par exemple).

Si l'erreur indique que le fichier n'a pas passé la vérification (« Le fichier téléchargé n'a pas passé la vérification et a été supprimé. Veuillez réessayer. »), le fichier a fini de se télécharger mais son contenu était incorrect, là encore généralement parce que quelque chose l'a altéré en route ; vérifiez les mêmes points. Fushi a déjà supprimé le mauvais fichier, il suffit donc de télécharger de nouveau.

## Autres situations courantes

- **Espace disque insuffisant** : GPT-SoVITS nécessite environ 30 Go libres et Irodori-TTS environ 6 à 12 Go ; la taille des modèles de reconnaissance vocale et de MOSS est indiquée sur le bouton de téléchargement ou dans les paramètres. Le téléchargement ou l'extraction échoue quand l'espace manque.
- **Un fichier de modèle endommagé** : quand un modèle de reconnaissance vocale est illisible, Fushi le supprime automatiquement et vous demande de le retélécharger.
- **C'est juste lent** : un modèle de plusieurs Go prend simplement du temps ; si la barre de progression avance, patientez. Fermer le panneau n'arrête pas le téléchargement, et le rouvrir retrouve la progression.
