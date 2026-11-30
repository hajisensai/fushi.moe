---
title: "L’OCR manga de Fushi se trompe ou rate du texte : que faire ? Comment fonctionnent texte vertical/horizontal, modèles et moteurs ?"
description: "Quand l’OCR manga est imprécis, commencez par identifier le type de problème : Fushi aiguille automatiquement le texte vertical et horizontal par zone de texte. Changez de modèle local (Manga CTC, Charspot et d’autres, ou importez votre propre modèle PaddleOCR) ou de moteur (local / appareil / Google Lens / mokuro externe / serveur d’interconnexion), laissez « Reconnaissance par IA » relire le texte incertain, puis relancez l’OCR du volume."
category: "Manga"
order: 73
date: 2026-11-30
lang: fr
---

L’OCR manga devine du texte à partir d’images : bulles irrégulières, texte vertical et horizontal mélangés, furigana coincés à côté, écriture manuscrite et onomatopées partout sur la page — aucun outil de reconnaissance n’a jamais raison à 100 %. Cet article présente ce que vous pouvez régler dans Fushi quand la reconnaissance se trompe, et ne mentionne que des options qui existent réellement dans l’appli. Si vous n’avez jamais utilisé l’OCR manga, commencez par [importer des mangas locaux](/faq/manga-local.fr) ou [lire des mangas en ligne](/faq/manga-online.fr).

## D’abord : raté ou mal lu ?

Ouvrez dans le lecteur **Réglages du lecteur → OCR** (la barre d’outils a aussi un bouton du même nom) et activez **Afficher les zones de texte reconnues**. Chaque zone de texte reconnue reçoit un contour :

- **Aucun cadre sur une bulle** : ce texte n’a pas été détecté (zone manquée). Courant avec du texte très petit, du texte collé au bord de la page et des titres très stylisés ;
- **Un cadre, mais la recherche affiche le mauvais mot** : le texte a été détecté, mais les caractères ont été mal lus ;
- **Un cadre avec le bon texte, mais le toucher ne passe pas** : vous touchez probablement en dehors du cadre, ou, sur ordinateur, vous essayez de rechercher au survol sans maintenir Maj (ou activez « Rechercher le texte OCR au survol »).

Si une page entière n’a aucun cadre, elle n’a simplement pas encore été reconnue. Avec « Déclenchement de l’OCR » sur **Manuel**, appuyez sur **Reconnaître ce volume** dans la barre d’outils ; avec **À l’ouverture**, la reconnaissance s’exécute en arrière-plan à partir de la page actuelle, avec la progression en haut à droite.

## Dois-je basculer entre texte vertical et horizontal ?

Non, et ce réglage n’existe pas. Fushi décide de la direction **pour chaque zone de texte** automatiquement :

- une zone plus haute que large (la bulle verticale typique) est envoyée entière au moteur de reconnaissance principal ;
- une zone au moins aussi large que haute (paragraphes horizontaux comme les résumés de page de titre, présentations de personnages, notes d’auteur) est d’abord découpée en lignes, chaque ligne est reconnue séparément, et les furigana sont filtrés ;
- une bulle large qui est en réalité deux ou trois colonnes de dialogue vertical est tranchée par un vote sur les lignes détectées : si les lignes verticales l’emportent, elle est tout de même reconnue entière comme texte vertical au lieu d’être hachée.

Des problèmes comme « un paragraphe horizontal sort en charabia » ou « une ligne verticale est coupée en deux » se règlent donc généralement en changeant de moteur de reconnaissance, pas en cherchant un réglage de direction.

## Changer de modèle local : Manga CTC, Charspot et autres

**Paramètres → Manga → OCR de manga** (la même page que **Paramètres → Modèles → OCR**) propose ceci sous « Modèle OCR local » :

- **Manga CTC (rapide)** : le modèle par défaut. Un modèle PP-OCRv6 adapté au manga (passé à Kellenok v0.3 dans la 3.4.0) qui lit chaque colonne de texte séparément ; petit téléchargement, rapide et **précis même sur les pages riches en furigana** ;
- **Charspot small (japonais, précis)** : lit un bloc entier d’un coup et se montre bien plus précis que le modèle par défaut sur les mangas japonais, mais environ un tiers plus lent et plus faible sur le texte horizontal et les très longs blocs ;
- **Charspot nano (japonais, le plus rapide)** : un mini Charspot small — 7 Mo à télécharger, environ quatre fois plus rapide, un peu moins précis ;
- **NAR small (japonais, gros téléchargement)** : à peu près aussi précis que Charspot small, mais plus lent et 213 Mo à télécharger ; le toucher des mots est moins précis qu’avec les autres modèles ;
- **PP-OCRv6 medium (chinois)** et **PP-OCRv5 coréen** : pour les mangas chinois et coréens ; moins bons que le modèle par défaut sur les mangas japonais ;
- **Modèle personnalisé** : « Ajouter un modèle… » importe un modèle ONNX de reconnaissance de texte PaddleOCR que vous avez téléchargé, avec son dictionnaire (.yml ou .txt) ; Fushi vérifie d’abord que les deux correspondent.

Les modèles Charspot et NAR sont sous licence non commerciale (CC BY-NC-SA 4.0). Si des furigana s’infiltrent sans cesse dans le texte, activez **Ignorer les furigana** (cela n’agit que sur les modèles basés sur PaddleOCR comme Manga CTC ; Charspot ignore les furigana de lui-même). Un changement s’applique aux nouvelles tâches d’OCR.

Le même volume peut donner des résultats différents selon le modèle, alors cela vaut la peine d’en essayer plusieurs. Les volumes déjà reconnus ne sont pas relancés automatiquement après un changement de modèle ; utilisez **Relancer l’OCR de ce volume…** dans le lecteur pour le refaire avec le nouveau modèle.

Si un modèle ne se télécharge pas, il y a **Importer un modèle local** : appuyez sur « Copier les liens de téléchargement », téléchargez vous-même les fichiers dans un navigateur (ou regroupez-les dans un zip), puis « Choisir des fichiers » / « Choisir un dossier » pour les importer ; un fichier de mauvaise taille est signalé explicitement avec la taille attendue et la taille réelle. Les modèles inutilisés peuvent être retirés avec **Supprimer les modèles** pour libérer de l’espace.

## Changer de moteur : les compromis de chacun

**Moteur OCR par défaut** détermine qui effectue la reconnaissance :

- **ONNX local** (affiché « Local · nom du modèle ») : le réglage d’usine. Entièrement hors ligne, avec le modèle local choisi plus haut — le cheval de trait pour le manga vertical ;
- **Automatique (n’envoie jamais à Lens)** : privilégie un moteur hors ligne déjà configuré et n’envoie jamais rien à Lens de lui-même ;
- **OCR de l’appareil** : la reconnaissance de texte intégrée au système (ML Kit sur Android, Apple Vision sur iOS / macOS, l’OCR système sous Windows). Aucun téléchargement, entièrement hors ligne, rien n’est envoyé — mais nettement plus faible que le modèle local sur les bulles verticales et l’écriture manuscrite, donc à considérer comme solution de repli. Sur Android, il dépend des services Google Play et ne fonctionne pas s’ils sont absents ou désactivés ;
- **Google Lens** : nécessite Internet et envoie à Google des images de page réduites ; avant de reconnaître, l’appli demande votre consentement, et rien n’est envoyé sans votre accord. Rapide et sans téléchargement, mais la qualité est inférieure au modèle local, et ce n’est pas une API publique officielle, donc il peut cesser de fonctionner à tout moment. Il possède un réglage « Langue de reconnaissance » ;
- **mokuro externe** : exécute votre propre ligne de commande mokuro installée, ordinateur uniquement, voir [Qu’est-ce que mokuro ?](/faq/mokuro.fr) ;
- **Serveur Fushi Interconnect** : avec un hôte [Fushi Interconnect](/faq/interconnect.fr) configuré, le serveur appairé fait le travail et cet appareil ne télécharge aucun modèle — à condition que le serveur ait téléchargé le modèle ; sinon, on vous demande de le télécharger d’abord sur le serveur.

Pour la meilleure précision, préférez un modèle local ; si votre appareil est le goulot d’étranglement, utilisez le serveur d’interconnexion ; pour un coup d’œil rapide, l’OCR de l’appareil ou Google Lens est le plus simple.

## Laisser un modèle d’IA relire le texte incertain

Le groupe « Amélioration par IA » contient **Reconnaissance par IA** avec trois réglages :

- **Désactivé** (par défaut) ;
- **Texte incertain uniquement** : les zones de texte sont toujours détectées et reconnues sur l’appareil, et seules les zones à faible confiance sont découpées et envoyées à un modèle de vision pour être relues. Ce réglage nécessite un modèle local, car les autres moteurs ne signalent pas la confiance ;
- **Tout le texte** : le texte de chaque zone est envoyé au modèle d’IA.

Les zones de texte découpées sont envoyées au fournisseur affecté à l’OCR manga dans « Paramètres › IA », qui vous les facture ; sans fournisseur affecté, rien n’est envoyé (un bouton « Ouvrir les paramètres IA » vous y conduit). La réponse du modèle doit passer des vérifications locales avant de remplacer le texte d’origine ; si elle échoue, le résultat de l’appareil est conservé. Les volumes reconnus avant l’activation n’ont pas d’enregistrement de confiance, donc « Texte incertain uniquement » ne les touche pas — reconnaissez d’abord un tel volume avec un modèle local.

## Vitesse, mémoire et autres vérifications

- **Tâches d’OCR** : **Tâches d’OCR** dans la barre supérieure de l’onglet Manga liste les reconnaissances en cours et en attente ; vous pouvez mettre en pause, reprendre ou annuler par œuvre, ou « Tout mettre en pause ».
- **Tâches OCR en parallèle** : par défaut « Automatique (1-2 tâches) » ; des livres différents sont reconnus en même temps, tandis que les chapitres d’un même livre sont traités dans l’ordre. Plus de tâches consomment plus de mémoire ; avec le « Mode mémoire réduite » activé, une seule tâche s’exécute au maximum.
- **État du GPU** : sous Windows, « Accélération OCR : … » s’affiche, et si le GPU n’est pas utilisable, on vous indique le repli utilisé et la raison.
- **Chapitres lus en ligne** : ils sont reconnus pendant la lecture, mais les résultats ne sont pas conservés ; pour des résultats stables sur tout le volume, téléchargez d’abord puis reconnaissez.
- **Qualité du scan** : les pages en basse résolution ou très compressées sont difficiles pour tous les moteurs. S’il existe une édition plus nette du même titre, changer de version aide plus que bricoler les réglages ; les volumes fournis avec de bonnes données OCR au format `.mokuro` peuvent aussi être importés directement.
- **Onomatopées manuscrites, polices décoratives** : un point faible commun à tous les moteurs, donc quelques ratés sont à prévoir.

Le lecteur de manga n’a actuellement **aucun moyen de tracer un cadre autour d’une zone pour ne reconnaître que celle-ci** ; améliorer la reconnaissance revient aux étapes ci-dessus — changer de modèle, changer de moteur, relecture par IA et relance de l’OCR. Une fois le texte reconnu, on suit le flux habituel de toucher, recherche et création de cartes, voir [votre première carte](/faq/first-card.fr).
