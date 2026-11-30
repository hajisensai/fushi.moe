---
title: "Puis-je jouer aux galgames de mon PC depuis un téléphone ou un iPad, et chercher des mots et créer des cartes en jouant ?"
description: "Oui, avec la diffusion de jeux de Fushi (expérimentale) : le jeu et le hook de texte restent sur le PC Windows, tandis que l'image, le son et les dialogues sont diffusés vers un téléphone ou une tablette appairés. Touchez le dialogue pour chercher des mots (avec les dictionnaires du PC) et créer des cartes (le PC les fabrique et les écrit dans sa propre révision Fushi ou dans Anki) ; les entrées tactiles et de manette retournent au jeu, et vous pouvez même lancer des jeux du PC à distance depuis le téléphone."
category: "Jeux"
order: 87.5
date: 2026-11-30
lang: fr
---

Le hook de texte des galgames ne fonctionne que sous Windows (voir [Comment brancher un galgame sur Fushi ?](/faq/galgame.fr)), mais beaucoup de gens préfèrent jouer allongés avec un téléphone ou un iPad. La **diffusion de jeux** de Fushi est faite exactement pour cela : le jeu continue de tourner sur le PC et le hook continue de capter les dialogues sur le PC, tandis que Fushi envoie l'image et le son de la fenêtre du jeu, avec les dialogues captés, vers un autre appareil. Vous y regardez, écoutez, touchez les mots pour les chercher et créer des cartes, et vos entrées tactiles et de manette sont renvoyées au jeu sur le PC.

La fonctionnalité est actuellement **expérimentale** : l'audio et la vidéo, la synchronisation des dialogues et la recherche ont été testés avec de vrais jeux sur des appareils Android, mais les vérifications de bout en bout de la prise en compte effective des entrées, du lancement à distance et de l'écriture réelle des cartes ne sont pas toutes terminées. Les signalements de problèmes sont les bienvenus via les [retours](/faq/feedback.fr).

## Comment cela fonctionne-t-il, et qui fait quoi ?

Connaître la répartition évite beaucoup de confusion :

- **Le PC Windows (hôte)** : exécute le jeu, injecte le hook, capte l'image de la fenêtre du jeu et son son, détient les dictionnaires — et fabrique les cartes, qu'il écrit dans la destination de création du PC (révision Fushi par défaut, ou l'Anki connecté au PC si vous utilisez Anki) ;
- **Le téléphone / la tablette (récepteur)** : affiche seulement l'image, joue le son, affiche le dialogue et envoie les entrées. Le récepteur **n'a besoin d'aucun dictionnaire installé** : le mot que vous touchez est envoyé au PC, cherché avec les dictionnaires du PC, et le résultat est renvoyé ;
- **La connexion** : les deux appareils sont appairés avec [Fushi Interconnect](/faq/interconnect.fr), négocient via une connexion chiffrée, puis diffusent directement l'audio et la vidéo sur le **réseau local**. La diffusion via Internet n'est pas prise en charge pour le moment (il n'y a pas de serveur relais), donc le téléphone et le PC doivent être sur le même réseau local.

Ce qui est diffusé, c'est **cette seule fenêtre de jeu**, pas tout le bureau : le flux continue quand d'autres fenêtres recouvrent le jeu (le réduire arrête le flux). Un flux ne sert qu'un seul appareil récepteur à la fois.

## Quels appareils peuvent être récepteurs ?

Le module Jeux existe sous deux formes selon la plateforme :

- **Windows** : la bibliothèque de jeux locale plus l'espace de travail du hook de texte ; la page du jeu comporte aussi une section **Streaming**, si bien qu'un PC Windows peut servir de récepteur à un autre PC Windows ;
- **Android, iOS / iPadOS, macOS** (et la version Linux) : le module Jeux est le client de diffusion, avec le sous-titre « Lancez des jeux sur votre PC et diffusez-les ici ».

L'hôte est donc toujours un PC Windows, tandis que le récepteur peut être un téléphone, une tablette ou un Mac. Les appareils Android dotés d'un second écran (consoles portables à double écran comme l'AYN Thor, ou téléphone avec moniteur externe) peuvent aussi régler « Second écran » sur « Auto » dans « Configurer les commandes » : le jeu remplit cet écran, et la ligne actuelle ainsi que le dictionnaire passent sur l'autre. La version iOS n'a pas certaines fonctions en ligne, par conformité avec l'App Store (voir [Que manque-t-il dans la version iOS ?](/faq/ios-limits.fr)), mais le client de diffusion de jeux est conservé.

## Comment me connecter la première fois ?

1. **Appairer** : appairez le téléphone et le PC comme décrit dans [Fushi Interconnect](/faq/interconnect.fr). Si la page des jeux du récepteur indique qu'il n'y a pas encore d'hôte Windows appairé, appuyez sur **Ouvrir les réglages Interconnect** pour le faire.
2. **Activer le chiffrement sur l'hôte** : dans les réglages d'interconnexion sous Windows, activez **Chiffrement de l'interconnexion (HTTPS/TLS)**. Sans lui, le récepteur vous signale que l'hôte a désactivé HTTPS.
3. **Garder le module Jeux activé sur l'hôte** : côté Windows, le module « Jeux » doit être activé ; sinon le récepteur signale que l'hôte n'a pas de bibliothèque de jeux.
4. **Démarrer la diffusion sur le PC** : **Lancez et capturez** un jeu comme d'habitude (on ne peut diffuser que lorsque le hook est connecté — sinon on vous invite à d'abord lancer un jeu avec une session Hook active), puis appuyez sur **Démarrer la diffusion** dans l'espace de travail de capture ; l'état passe à « La diffusion est activée. En attente d'un appareil appairé. »
5. **Rejoindre depuis le téléphone** : ouvrez la page **Jeux** du récepteur. Elle liste chaque hôte (« En ligne · N jeux ») et les sessions **En diffusion** ; appuyez sur **Rejoindre**.

Il existe aussi une entrée « Rejoindre la diffusion du jeu » dans les réglages d'interconnexion de Fushi.

## Lancer des jeux du PC directement depuis le téléphone

Si vous ne voulez pas aller jusqu'au PC appuyer sur « Lancer et capturer » à chaque fois, activez **Autoriser le lancement à distance** dans les réglages d'interconnexion sous Windows (désactivé par défaut) : les appareils appairés peuvent alors choisir un jeu dans la bibliothèque de l'hôte, le lancer et le diffuser directement. Le téléphone affiche successivement « Démarrage du jeu… », « En attente de la fenêtre du jeu… » et « Connexion à la diffusion… ».

Quelques messages courants :

- « Le lancement à distance est désactivé sur cet hôte » : activez l'interrupteur ci-dessus sur le PC ; même sans lui, vous pouvez toujours rejoindre les diffusions démarrées sur le PC ;
- « L'hôte exécute déjà un autre jeu » : un seul jeu tourne à la fois — fermez-le sur le PC, ou rejoignez simplement sa diffusion ;
- « Il manque l'assistant de capture à l'hôte » : il faut réinstaller ou mettre à jour Fushi sur le PC ;
- « Le jeu a démarré, mais sa fenêtre n'est pas apparue à temps » : c'est le cas des jeux avec lanceur, invite de mise à jour ou chargement lent ; allez jeter un œil au PC.

Une session lancée à distance est réservée à l'appareil qui l'a lancée.

## Comment jouer, chercher et créer des cartes sur le téléphone ?

- **Dialogue** : à côté de l'image se trouve le panneau **Ligne actuelle** — une barre latérale en paysage, un panneau en bas en portrait. Vous pouvez le redimensionner en le faisant glisser, ou le réduire avec « Afficher ou masquer le dictionnaire » pour ne voir que l'image.
- **Recherche** : touchez un caractère de la ligne et le texte à partir de ce point est transmis aux dictionnaires du PC ; la fenêtre contextuelle est la même que celle des sous-titres vidéo. Avec un clavier branché, vous pouvez aussi déplacer le curseur dans la ligne et appuyer sur Entrée pour chercher.
- **Création de cartes** : appuyez sur le plus dans le résultat et la carte est fabriquée par **le PC** et écrite dans **la destination de création du PC** (révision Fushi ou Anki) — vous verrez « Carte créée sur l'hôte ». La carte utilise la capture d'écran prise pour cette ligne et la voix de cette ligne (si elle en a une) ; sans voix correspondante, la carte est écrite sans audio de phrase, jamais avec la voix d'une autre ligne. Si la ligne est passée depuis longtemps, on vous indique qu'elle a expiré sur l'hôte et qu'il faut chercher la ligne actuelle.
- **Tactile** : il y a deux modes, que l'on change depuis le menu — **toucher direct** (l'endroit que vous touchez est l'endroit où vous cliquez dans le jeu ; un toucher à deux doigts est un clic droit, un glissement à deux doigts fait défiler) et **pavé tactile** (déplacez le curseur comme sur le pavé tactile d'un portable, touchez pour un clic gauche).
- **Manette** : une manette à l'écran peut être affichée (« Afficher ou masquer les commandes »), et **Configurer les commandes** permet de réaffecter les boutons pour cette seule session de diffusion ; les manettes physiques et les claviers matériels fonctionnent aussi, et il y a un clavier à l'écran. Certains jeux n'acceptent pas les clics tactiles ; on vous invite alors à utiliser les boutons de la manette. La puce « Jeu / Recherche » à l'écran change ce que fait la manette : en mode **Recherche**, ←→ se déplace dans la ligne, A cherche, ↑↓ change d'entrée, Y crée la carte, X joue l'audio et B revient au jeu.
- **Son** : vous pouvez couper ou jouer le son du jeu à tout moment ; les réglages de diffusion ont aussi **Volume du flux** (amplifie un son de jeu faible sur cet appareil seulement) et **Couper le son du PC hôte** (coupe les haut-parleurs du PC tandis que le flux garde son son).

## L'image saccade ou les entrées ne répondent pas : que puis-je régler ?

Les **Réglages de diffusion** (avec un bouton « Recommandé » pour tout réinitialiser) permettent d'ajuster :

- **Limite de résolution** : de 360p à 4K, 1080p par défaut, jamais agrandie au-delà de la taille de la fenêtre du jeu sur l'hôte ;
- **Fréquence d'images** : 30 / 60 / 90 / 120, 60 par défaut ; les écrans de galgame sont surtout statiques, donc 30 suffit en général ;
- **Débit** : 0,5–150 Mbit/s, 20 Mbit/s par défaut ; le **Débit adaptatif** est activé par défaut, démarre à la moitié du débit puis monte progressivement ;
- **Quand la bande passante manque** : Équilibré / Garder la fréquence d'images / Garder la résolution, par défaut Garder la résolution — pour les jeux riches en texte, garder la résolution préserve la netteté du texte ;
- **Codec vidéo** : Auto / H.264 / VP8 / VP9 / AV1, appliqué dès la prochaine connexion, avec repli automatique si l'appareil ne peut pas le décoder ;
- **Saisie dans la fenêtre du jeu** : par défaut **Fenêtre uniquement** (le jeu peut rester en arrière-plan et la saisie va directement à sa fenêtre) ; certains moteurs ignorent les entrées en arrière-plan, donc si le toucher ne fait rien, passez à **Mettre au premier plan**.

Activez « Afficher les statistiques de performance » pour voir la résolution, la fréquence d'images, le débit, la perte de paquets et les images abandonnées réels. Quand vous voyez « La saisie n'a pas été transmise », regardez la raison qui suit : la fenêtre du jeu est réduite ou masquée, ou il faut la mettre au premier plan. La diffusion s'arrête automatiquement quand la fenêtre est réduite sur le PC, que le jeu se ferme, que la session de hook se termine ou qu'aucun récepteur n'a été actif pendant 10 minutes.

Vous n'avez pas encore Fushi ? L'hôte Windows comme les applications mobiles se trouvent sur la [page de téléchargement](/fr/download). Si vous préférez que la carte de recherche s'affiche directement sur l'écran du jeu sur le PC, voir [Quels moteurs le hook de texte de galgames de Fushi prend-il en charge ?](/faq/galgame-engines.fr).
