---
title: "Puis-je rechercher des mots dans des sous-titres image comme le PGS des Blu-ray ou le VobSub des DVD ?"
description: "Oui. Une fois « Reconnaître le texte à l'écran en pause » activé, Fushi lance l'OCR quand vous mettez en pause sur l'image du sous-titre et replace le texte au bon endroit : vous pouvez toucher un mot pour le rechercher et créer une carte Anki qui conserve l'audio et le clip de la ligne. « Convertir en sous-titres texte (OCR) » reconnaît toute la piste une fois pour que vous puissiez rechercher pendant la lecture. PGS, VobSub et DVB sont pris en charge, en lecture locale comme à distance."
category: "Vidéo"
order: 87
date: 2026-11-30
lang: fr
---

Les sous-titres des disques Blu-ray, des BDRip et des DVD ne sont souvent pas du texte mais des **images** : le Blu-ray utilise le PGS (`.sup`), le DVD le VobSub (`dvd_subtitle`), et les diffusions télévisées européennes les sous-titres DVB. Le lecteur dessine ces images directement sur la vidéo, si bien qu'elles ressemblent à des sous-titres texte, mais la piste ne contient aucune donnée textuelle : les lecteurs ordinaires peuvent les afficher, pas les sélectionner ni y rechercher quoi que ce soit.

L'approche de Fushi est l'**OCR (reconnaissance optique de caractères)** : lire les caractères sur l'image du sous-titre et les transformer en texte sur lequel on peut toucher. Il y a deux façons de l'utiliser ; choisissez celle qui vous convient. Pour la différence entre les formats eux-mêmes, voir [formats de sous-titres](/faq/subtitle-formats.fr) et [sous-titres intégrés, externes et incrustés](/faq/subtitle-types.fr).

## Comment reconnaître un sous-titre image

Dans le menu des sous-titres du lecteur, les pistes de sous-titres image portent une icône d'image, et le sous-titre est décrit comme « Sous-titre graphique · affiché sur la vidéo · recherche après pause (OCR) » ou « Les sous-titres image sont reconnus par OCR en pause ; touchez un mot pour le rechercher. Utilisez « Convertir en sous-titres texte » ci-dessous pour rechercher pendant la lecture. » Une fois la piste sélectionnée, le lecteur continue de dessiner le sous-titre sur l'image comme d'habitude.

Les sous-titres texte (SRT / ASS / WebVTT, pistes texte dans un mkv) n'ont pas besoin de tout cela : on peut toucher leurs mots directement.

## Option 1 : mettre en pause et toucher un mot

La reconnaissance en pause est désactivée par défaut (chaque pause lance un OCR et, avec le moteur Google Lens, l'image est envoyée), donc activez-la une fois : la première fois que vous mettez en pause sur un sous-titre image, Fushi affiche « Les sous-titres image nécessitent l'OCR pour la recherche au toucher » ; touchez **Activer**. Ou réglez « **Reconnaître le texte à l'écran en pause** » sur « Sous-titres image uniquement » dans le groupe « Sous-titres incrustés » de **Paramètres → Vidéo → Sous-titres** (« Toutes les vidéos » permet aussi de rechercher ainsi le texte incrusté et les panneaux). Ensuite :

1. Sélectionnez la piste de sous-titres image et regardez normalement ;
2. Quand vous voulez rechercher quelque chose, **mettez en pause**. Fushi capture l'image actuelle avec l'image du sous-titre et lance l'OCR dessus ; « Lecture du sous-titre… » s'affiche sous la barre supérieure ;
3. Une fois terminé, « Sous-titre reconnu · touchez un mot » s'affiche, et le texte reconnu est superposé à l'image du sous-titre à sa position d'origine. **Touchez n'importe quel caractère pour lancer une recherche à partir de lui** : la même fenêtre de recherche que pour les sous-titres ordinaires apparaît ;
4. Touchez le plus dans la fenêtre pour [créer une carte](/faq/first-card.fr). La carte est identique à celle créée depuis un sous-titre texte : l'**audio de la phrase** de la ligne, le clip vidéo / l'image animée synchronisés et la capture d'écran sont tous pris aux heures réelles de début et de fin de ce sous-titre à l'écran.

S'il n'y a pas de sous-titre dans l'image actuelle, « Pas de texte de sous-titre ici » s'affiche.

Ce mode reconnaît **uniquement la ligne dont vous avez besoin, au moment où vous en avez besoin** : il n'y a donc pas d'attente préalable ; en contrepartie, on ne peut rechercher qu'en pause, et les fonctions qui dépendent d'une chronologie de texte complète (la liste des sous-titres, la pause automatique) ne sont pas disponibles.

## Option 2 : convertir toute la piste en texte et rechercher pendant la lecture

Pour une expérience strictement identique à celle d'un sous-titre texte (toucher les mots pendant la lecture, passer d'une ligne à l'autre dans la liste des sous-titres, pause automatique après chaque ligne), convertissez la piste une fois :

1. Dans le menu des sous-titres, sous la piste de sous-titres image, se trouve **Convertir en sous-titres texte (OCR)** (« Reconnaître toute la piste une fois, puis toucher les mots pour les rechercher pendant la lecture ») ;
2. Une fenêtre explique que chaque ligne de la piste sera reconnue avec vos réglages OCR (partagés avec l'OCR de manga) et que les gros fichiers prennent du temps à lire. Touchez **Démarrer** ; pour changer d'abord de moteur de reconnaissance, touchez **Réglages OCR** ;
3. Une carte de progression apparaît en haut à gauche : d'abord « Préparation du moteur OCR… », puis la reconnaissance se fait pendant la lecture de la piste de sous-titres (« Lecture x % · n lignes prêtes, lecture en parallèle »), enfin « Reconnaissance x/y ». **Les lignes proches de la position de lecture sont reconnues en premier**, et chaque ligne reconnue devient aussitôt un sous-titre sur lequel on peut toucher : vous pouvez donc commencer à rechercher avant la fin de toute la piste ;
4. La carte de progression peut être **réduite** en une petite icône avec un anneau de progression pour ne pas couvrir l'image ; touchez annuler si vous voulez arrêter ;
5. À la fin, le résultat est associé et sélectionné comme sous-titre externe texte. Dès lors, c'est un sous-titre externe ordinaire : touchez les mots pour les rechercher, et utilisez la [liste des sous-titres](/faq/video-shortcuts.fr), la pause automatique, l'ajustement du décalage et les sous-titres secondaires.

La reconnaissance est rapide : chaque image de sous-titre est déjà une ligne de texte recadrée, donc Fushi la reconnaît comme « une ligne de texte » au lieu de la traiter comme une page de manga entière, lance plusieurs sessions de reconnaissance en parallèle et ne reconnaît chaque image de sous-titre distincte qu'une seule fois. Lire la piste de sous-titres revient à parcourir une fois tout le fichier vidéo : sur de gros fichiers, des disques lents ou un NAS, cette étape prend un peu de temps.

## Précision et moteurs de reconnaissance

Les réglages OCR sont partagés avec l'OCR de manga (**Paramètres → Modèles → OCR**, ou touchez **Réglages OCR** sur la carte de progression / dans la fenêtre de démarrage pour y accéder). Options :

- **Automatique (n'envoie jamais à Lens)** : privilégie un moteur hors ligne que vous avez déjà configuré ;
- **ONNX local** : entièrement hors ligne ; le modèle choisi est téléchargé à la première utilisation, et la vitesse et la précision dépendent du modèle et du matériel ;
- **OCR de l'appareil** : la reconnaissance de texte intégrée au système, sans téléchargement, entièrement hors ligne, rien n'est envoyé ;
- **Google Lens** : nécessite une connexion et envoie l'image à Google, sans téléchargement de modèle ;
- Avec l'[interconnexion Fushi](/faq/interconnect.fr), vous pouvez aussi confier le travail à un serveur d'interconnexion associé.

Les sous-titres sont imprimés et bien mis en page, ils sont donc généralement plus faciles à lire que les bulles de manga ; mais les lettrages stylisés avec de forts contours et ombres, les sous-titres à effets et ceux qui se superposent à des arrière-plans chargés peuvent donner des caractères erronés, et les sous-titres avec beaucoup de furigana méritent un examen plus attentif. Vous pouvez aussi activer la **reconnaissance par IA** (également dans les réglages OCR, désactivée par défaut) : après la reconnaissance locale, les caractères dont elle n'était pas sûre (ou tous) sont envoyés au modèle de vision affecté dans « Paramètres › IA » pour une nouvelle lecture. Cette relecture ne retarde jamais le résultat local : le texte local apparaît d'abord, puis la relecture le remplace à son retour. Cela envoie les images de sous-titres recadrées au fournisseur que vous avez affecté, qui facture le service ; sans fournisseur affecté, rien n'est envoyé.

Avant de créer une carte, vérifiez que la ligne reconnue correspond à l'image ; corrigez les caractères erronés dans l'éditeur de cartes avant d'enregistrer.

## Lecture à distance, masquage des sous-titres et autres détails

- **Formats pris en charge** : les trois formats de sous-titres image (PGS, VobSub et DVB) fonctionnent aussi bien pour la recherche en pause que pour la conversion de toute la piste.
- **La lecture à distance fonctionne aussi** : quand vous regardez une vidéo sur un autre appareil via l'interconnexion Fushi, cet hôte extrait toute la piste de sous-titres et vous la renvoie, si bien que votre téléphone n'a pas à lire tout le film ; en lecture depuis un [serveur multimédia](/faq/media-servers.fr) ou une adresse réseau, la piste est extraite du flux. Chaque ligne a de vrais temps de début et de fin, donc les cartes contiennent toujours l'audio de la phrase. Les hôtes d'interconnexion très anciens ne peuvent pas envoyer de pistes entières ; la conversion de toute la piste signale alors un échec, tandis que la recherche en pause continue de fonctionner avec les temps enregistrés pendant la lecture.
- **Masquage des sous-titres** : l'option « Masquer les sous-titres » pour l'entraînement à l'écoute (flou / masqué) floute les sous-titres image exactement à l'endroit de l'image du sous-titre, plutôt que de flouter tout le bas de l'image ; voir [utiliser les sous-titres secondaires comme passerelle](/faq/secondary-subtitle.fr).
- **La reconnaissance s'exécute sur le CPU** : lors des tests, l'accélération GPU n'a apporté aucun avantage pour des images de sous-titres dont la largeur varie d'une ligne à l'autre ; l'OCR des sous-titres s'exécute donc volontairement sur le CPU ; la ligne « Moteur : … » de la carte de progression indique le moteur réellement utilisé.
- **Les anciennes conversions contiennent des lignes en double** : les premières versions de la conversion de piste entière pouvaient répéter plusieurs fois la même ligne, mêlée à des fragments de furigana. C'est corrigé, mais un ancien sous-titre converti garde l'ancien résultat : relancez simplement « Convertir en sous-titres texte ».

## Préférez un sous-titre texte quand il en existe un

Aussi précis soit-il, l'OCR reste de la reconnaissance. Si vous trouvez un sous-titre texte en japonais pour la même œuvre (la plupart des animes en ont un sur Jimaku), l'utiliser est plus simple ; voir [comment trouver des sous-titres japonais pour un anime](/faq/subtitle-download.fr).

Si vous n'avez pas encore Fushi, récupérez-le sur la [page de téléchargement](/fr/download).
