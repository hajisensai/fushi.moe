---
title: "Comment installer Fushi sur Windows ? Installateur ou version portable ?"
description: "Sur Windows, téléchargez l'installateur fushi-…-windows-setup.exe. Il ne demande aucun droit d'administrateur, s'installe pour l'utilisateur courant, inclut l'extraction audio de Galgame et la recherche de texte sur le bureau, et se met à jour tout seul depuis l'application. Voici les étapes d'installation, l'emplacement de vos données, ce qu'il faut faire face à SmartScreen et ce qu'est devenue la version portable."
category: "Installation et configuration"
order: 41.1
date: 2026-11-30
lang: fr
---

Il n'existe qu'une seule façon recommandée d'installer Fushi sur Windows : sur la [page de téléchargement](/fr/download), cliquez sur « Télécharger » sur la ligne Windows, récupérez `fushi-<version>-windows-setup.exe` et double-cliquez dessus. La page de téléchargement décrit cette ligne ainsi : « Inclut l'extraction audio de Galgame et la recherche de texte sur le bureau » — la capture de texte et de voix de Galgame n'existe que sous Windows.

## Installateur ou zip portable ?

**Seul l'installateur est désormais publié.** La page de téléchargement proposait auparavant une ligne « Windows (portable) » pour un `-windows-x64.zip` à décompresser et à lancer (pas de raccourcis, pas d'associations de fichiers, pas de mise à jour automatique). Cette ligne a été supprimée, et les versions actuelles sur GitHub Releases ne fournissent que `-windows-setup.exe`. Il n'y a donc rien à choisir : utilisez l'installateur.

L'installateur est déjà léger, et il évite ce qui inquiète d'habitude :

- **Aucun droit d'administrateur requis.** Il s'installe par utilisateur (pas d'invite UAC), place le programme par défaut dans `%LOCALAPPDATA%\Fushi` et n'écrit que dans la partie du registre de l'utilisateur courant.
- **Il ne s'empare pas de votre lecteur par défaut.** L'étape « Association de fichiers » comporte deux cases facultatives : ajouter Fushi à la liste « Ouvrir avec » du clic droit pour les vidéos mkv / mp4 et autres, et pour les fichiers de livres et de mangas epub / pdf / txt / cbz et autres. Selon les termes de l'installateur lui-même : « ces options ne changeront pas votre lecteur par défaut ».
- **Le raccourci sur le bureau est facultatif.** « Créer un raccourci sur le bureau » est coché par défaut ; décochez-le si vous n'en voulez pas. Les mises à jour automatiques ultérieures ne le recréeront pas et ne déplaceront pas une icône que vous avez déjà placée.

Si vous mettez à jour depuis Hibiki (le nom de Fushi avant son changement de nom), lancez simplement le nouvel installateur : il met à jour sur place et migre vos données automatiquement.

## Étapes d'installation

1. Sur la [page de téléchargement](/fr/download), choisissez « Stable » (recommandée pour un usage quotidien) ou « Débogage » (les nouveautés y arrivent en premier ; voir [Versions stable, bêta et de débogage](/faq/channels.fr)), puis cliquez sur « Télécharger » sur la ligne Windows. La page récupère le fichier par morceaux en parallèle depuis plusieurs sources, dans votre navigateur, puis vérifie son SHA-256 ; « SHA-256 verified » signifie que le fichier est complet. Si le téléchargement est lent ou échoue, voir [Le téléchargement est lent ou ne s'ouvre pas](/faq/download.fr).
2. Double-cliquez sur `setup.exe`. L'assistant d'installation suit la langue d'affichage de Windows ; les pages sont, dans l'ordre : emplacement d'installation → (nouvelles installations uniquement) **emplacement de stockage des données** → raccourcis et associations de fichiers → installation.
3. Laissez « Lancer Fushi » coché sur la dernière page. Le premier lancement ouvre l'assistant d'accueil : choisissez vos fonctions, installez le pack recommandé, choisissez « Mode de révision » et vous êtes prêt (le choix par défaut est **Révision Fushi**, rien d'autre à installer ; pour continuer à utiliser Anki, cliquez sur « Utiliser Anki à la place… » et connectez Anki, voir [Comment connecter Anki ?](/faq/anki.fr)). Voir aussi [J'ai fermé l'assistant d'accueil en cours de route. Comment le rouvrir ?](/faq/onboarding.fr)

## Où va le programme, et où vont mes données ?

Ce sont deux choses différentes, et l'installateur les demande séparément :

- L'**emplacement d'installation** contient le programme lui-même, qui est petit.
- L'**emplacement de stockage des données** contient les livres, les mangas, les couvertures, les sous-titres, les dictionnaires et la base de données. L'installateur prévient : « ces données peuvent être beaucoup plus volumineuses que le programme lui-même — choisissez un emplacement avec beaucoup d'espace ». Par défaut, c'est un dossier `Fushi` dans Documents. Le pack recommandé (dictionnaires de japonais + bibliothèque audio de prononciation) pèse à lui seul environ 9,5 Go ; si votre lecteur C: est à l'étroit, choisissez donc un autre lecteur dès maintenant.

Cette page **n'apparaît que lors d'une nouvelle installation**. Les mises à niveau, réinstallations et mises à jour automatiques dans l'application ne la redemandent jamais et ne touchent jamais à votre bibliothèque existante. Pour déplacer vos données plus tard, utilisez **Paramètres → Stockage → Emplacement de stockage des données** : Fushi les migre et réécrit les chemins enregistrés dans la base de données. Ne coupez pas et ne collez pas le dossier à la main. La question de savoir si vos données restent sur votre machine est traitée dans [Où mes données sont-elles stockées ? Quelque chose est-il envoyé en ligne ?](/faq/data.fr)

Désinstaller Fushi (depuis « Paramètres → Applications » de Windows) supprime le dossier du programme. Votre emplacement de stockage des données n'y est pas, donc pour tout supprimer il faut effacer ce dossier vous-même — vérifiez d'abord que vous avez les sauvegardes dont vous avez besoin.

## « Windows a protégé votre ordinateur » (SmartScreen) : que faire ?

L'installateur Windows et les fichiers du programme de Fushi sont signés par la chaîne de publication. Mais SmartScreen ne regarde pas que les signatures ; il regarde aussi combien de personnes ont téléchargé un fichier. Une version toute neuve démarre à zéro téléchargement, si bien que l'écran bleu « Windows a protégé votre ordinateur » peut encore apparaître à l'occasion. Cela ne signifie pas que le fichier pose problème :

1. Vérifiez que vous l'avez obtenu depuis la page de téléchargement de fushi.moe ou depuis [GitHub Releases](https://github.com/hajisensai/Fushi/releases), et que la page de téléchargement a affiché « SHA-256 verified ».
2. Cliquez sur « Informations complémentaires » dans l'invite, puis sur « Exécuter quand même ».

Les faux positifs des antivirus fonctionnent de la même manière : le composant de capture de Galgame (installé avec le programme, sous `voice_hook` dans le dossier d'installation) injecte une DLL dans le processus du jeu, et les logiciels de sécurité signalent parfois ce comportement. Il ne s'exécute que lorsque vous utilisez la capture de Galgame ; s'il est bloqué, ajoutez le dossier d'installation de Fushi à la liste d'autorisation de votre antivirus.

## Configuration requise et pièges courants

- **Windows 64 bits** : l'installateur est en x64 ; Windows 10 / 11 recommandé. Le lecteur, la fenêtre de recherche et les écrans similaires utilisent le composant Edge WebView2 du système, que Windows 10 / 11 possèdent normalement déjà.
- **Mise à jour automatique** : Fushi vérifie les mises à jour de lui-même. Sous **Paramètres → Système et à propos → Mises à jour de l'application**, vous pouvez changer le « Canal de mise à jour », choisir une « Source de téléchargement préférée » et « Vérifier les mises à jour » manuellement. Avec « Installer automatiquement les mises à jour » activé, une nouvelle version est téléchargée, installée en silence et Fushi se rouvre (votre ordinateur ne redémarre pas). Pour choisir un canal, voir [Versions stable, bêta et de débogage](/faq/channels.fr).
- **« Composant en cours d'utilisation » pendant la mise à jour** : si un jeu est lancé avec la capture de Galgame attachée, la mise à jour signale que le composant de capture de Galgame est en cours d'utilisation — fermez le jeu, puis mettez à jour. Si le composant lecteur `libmpv-2.dll` est retenu, fermez les processus Fushi restants qui sont listés ; si cela ne suffit pas, redémarrez Windows une fois et réinstallez.
- **Données sur un lecteur réseau ou amovible** : vous pouvez placer l'emplacement de stockage des données sur un disque externe, mais si ce disque n'est pas connecté au démarrage, Fushi affiche « Emplacement des données ne répond pas » : une fois le disque prêt, « Réessayer » vous ramène à vos données, ou « Démarrer avec l'emplacement par défaut » démarre cette seule session sur l'emplacement par défaut ; les données de l'emplacement d'origine ne sont pas touchées. N'utilisez qu'un disque toujours branché.
- **Nouvel ordinateur** : sur l'ancien, exportez une sauvegarde dans **Paramètres → Sync et sauvegarde**, installez Fushi sur le nouveau et importez-la ; ou activez la sauvegarde cloud ou la [sauvegarde par interconnexion](/faq/interconnect.fr) pour ne pas avoir à copier de fichiers à la main.
- **Téléphones et tablettes** : pour lire la même bibliothèque sur votre téléphone, faites du PC Windows un hôte avec l'[interconnexion Fushi](/faq/interconnect.fr) au lieu de tout réimporter sur chaque appareil.

Pour les autres plateformes, voir [Comment installer Fushi sur Android ?](/faq/android-install.fr) et [Comment installer Fushi sur macOS ?](/faq/macos-install.fr) ; pour un aperçu des différences entre plateformes, voir [Quelles plateformes sont prises en charge ?](/faq/platforms.fr)
