---
title: "Comment connecter Fushi à Anki ? Que faut-il installer sur PC, Android et iPhone ?"
description: "Fushi utilise par défaut sa révision Fushi intégrée, sans besoin d'Anki. Si vous préférez continuer avec Anki : sur Windows / macOS / Linux, installez Anki desktop et le module AnkiConnect ; sur Android, AnkiDroid ; sur iOS, AnkiMobile ; puis appuyez sur « Créer un paquet Lapis » dans Paramètres → Création de cartes de Fushi. Les cartes créées quand Anki est fermé attendent dans Cartes en attente ; vous pouvez aussi synchroniser directement avec un serveur Anki sans installer Anki."
category: "Révision et création de cartes"
order: 57
date: 2026-11-30
lang: fr
---

Par défaut, Fushi utilise sa [révision Fushi](/faq/srs.fr) intégrée : les cartes que vous créez vont directement dans ses paquets, sans Anki à installer ni rien à connecter. Cet article s'adresse à celles et ceux qui préfèrent continuer avec Anki (AnkiDroid, AnkiMobile ou Anki desktop).

## Si vous préférez continuer avec Anki

Fushi envoie les cartes vers trois clients Anki ; installez celui qui correspond à votre appareil :

- **Windows / macOS / Linux** : installez Anki, puis le module [AnkiConnect](https://ankiweb.net/shared/info/2055492159) (Anki étant lancé, « Installer AnkiConnect » dans les réglages de création de cartes de Fushi le télécharge et le transmet à Anki — confirmez et redémarrez quand Anki le demande). Gardez Anki ouvert pendant la création de cartes, ou activez « Lancer Anki au démarrage de Fushi » dans les réglages de création de cartes pour ne pas avoir à y penser.
- **Android** : installez AnkiDroid.
- **iOS** : installez AnkiMobile.

Appuyez sur « Utiliser Anki à la place… » à l'étape « Mode de révision » de l'assistant de démarrage, ou réglez « Destination des cartes » sur **Anki** dans **Paramètres → Création de cartes** ; une fois connecté, « Créer un paquet Lapis » configure en un geste un paquet avec le type de note Lapis intégré.

Dès lors, chaque fois que vous cherchez un mot en regardant une vidéo, en lisant ou en jouant, le plus à côté de la définition crée une carte avec la phrase d'origine, une capture d'écran / un extrait vidéo et l'audio d'origine.

Les cartes avec extrait vidéo nécessitent un type de note capable de lire de la vidéo : si vous utilisez votre propre modèle (Kiku et similaires) plutôt que le paquet Lapis créé par Fushi, appuyez sur « Activer / mettre à jour » sous « Adaptation de la lecture vidéo » dans **Paramètres → Création de cartes** pour l'adapter (une sauvegarde est faite d'abord et le modèle d'origine peut être restauré) ; les types de note non adaptés se rabattent sur GIF + audio.

## Et si Anki est fermé ou injoignable ?

Les cartes créées quand Anki est injoignable ne sont pas perdues : elles vont dans les **Cartes en attente** de l'appareil et sont envoyées automatiquement dès qu'Anki redevient joignable ; vous pouvez aussi appuyer sur « Tout envoyer » dans **Paramètres → Création de cartes → Cartes en attente**. Pour accumuler un lot et l'envoyer d'un coup, activez « Création par lots ».

Deux autres façons de créer des cartes sur un appareil sans Anki :

- **Confier les cartes à un autre appareil** : une fois votre téléphone appairé via l'[interconnexion Fushi](/faq/interconnect.fr), activez « Envoyer les cartes au serveur d'interconnexion Fushi » et les cartes arrivent dans l'Anki de votre ordinateur ; tant que l'ordinateur est éteint, elles attendent sur le téléphone et sont remises dès qu'il est joignable. Avec la synchronisation cloud (Google Drive, WebDAV, etc.), vous pouvez plutôt activer « Recevoir les cartes des autres appareils » sur l'appareil qui possède Anki : les cartes créées ailleurs lui sont transmises via la synchronisation.
- **Synchroniser directement avec un serveur Anki** : **Paramètres → Création de cartes → Synchronisation Anki (sans Anki)** — activez « Synchroniser les cartes directement vers Anki », saisissez votre serveur de synchronisation auto-hébergé et votre compte, puis « Se connecter et télécharger la collection ». Laisser le serveur vide signifie AnkiWeb — mais les conditions d'AnkiWeb n'autorisent la synchronisation qu'aux clients officiels ; Fushi s'identifie honnêtement, donc AnkiWeb peut refuser la connexion ou prendre des mesures contre votre compte. Un serveur de synchronisation auto-hébergé n'a pas cette restriction.

## Comment revenir à la révision Fushi ?

Fushi dispose de sa propre révision à répétition espacée (l'onglet **Révision**). Choisissez **Révision Fushi** comme « Destination des cartes » dans **Paramètres → Création de cartes** et les cartes vont directement dans les paquets propres à Fushi. Elle fonctionne sur les cinq plateformes, importe les fichiers Anki `.apkg` / `.colpkg` et exporte en `.apkg` ; voir [Puis-je réviser sans Anki ?](/faq/srs.fr).
