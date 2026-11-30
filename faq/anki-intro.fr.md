---
title: "Qu'est-ce qu'Anki ? Lequel installer ? À quoi ressemble une carte et comment réviser ?"
description: "Par défaut, Fushi utilise sa révision intégrée, la révision Fushi ; Anki est l'alternative. Anki est un logiciel gratuit de répétition espacée (SRS) : si vous le choisissez, Fushi transforme les mots que vous cherchez en cartes et Anki planifie les révisions selon votre courbe d'oubli. Sur ordinateur, installez la version officielle depuis apps.ankiweb.net (les téléchargements tiers obsolètes font échouer l'import), AnkiDroid sur Android, AnkiMobile (payant) sur iOS. Avec le contenu du recto et du verso de la carte Lapis et la routine de révision quotidienne."
category: "Révision et création de cartes"
order: 56.7
date: 2026-11-30
lang: fr
---

## Ce qu'est Anki

**Anki** (du japonais 暗記, « mémorisation ») est un logiciel gratuit de **répétition espacée** (SRS) : vous transformez ce que vous voulez retenir en cartes, et il vous remontre chaque carte juste avant que vous l'oubliiez — les cartes bien connues reviennent de plus en plus rarement, celles que vous ratez reviennent souvent. Un maximum de mémorisation pour un minimum de temps de révision : la répétition espacée est le seul élément d'« étude active » dont l'apprentissage par immersion ne peut pas se passer, et c'est ce que fait la révision Fushi (ou Anki).

Le lien avec Fushi : quand vous utilisez Anki, **Fushi crée les cartes et Anki les révise.** En regardant ou en lisant, un mot que vous cherchez devient, d'une pression sur le plus, une carte avec la phrase, l'audio et une capture d'écran, envoyée à Anki ; chaque jour, vous ouvrez Anki et traitez ce qui est dû.

**Le choix par défaut de Fushi n'est pas Anki mais sa révision intégrée, la révision Fushi** : depuis la 3.4, elle est fournie avec Fushi sur les cinq plateformes (l'onglet « Révision »), et avec « Destination des cartes » réglé sur « Révision Fushi », vous n'avez pas besoin d'Anki du tout ; voir [Puis-je réviser sans Anki ?](/faq/srs.fr). Anki est l'alternative, et cet article s'adresse à ceux qui la choisissent : si vous avez l'habitude d'Anki, voulez AnkiWeb et les paquets partagés, ou tout simplement réviser dans AnkiDroid / AnkiMobile / Anki sur ordinateur, installez-le comme indiqué ci-dessous.

## Lequel installer

| Appareil | À installer | Remarques |
|---|---|---|
| Windows / macOS / Linux | **Anki pour ordinateur** | Depuis le site officiel [apps.ankiweb.net](https://apps.ankiweb.net/), gratuit ; ajoutez ensuite le module [AnkiConnect](https://ankiweb.net/shared/info/2055492159), que Fushi utilise pour envoyer les cartes |
| Android | **AnkiDroid** | Google Play ou [GitHub](https://github.com/ankidroid/Anki-Android/releases), gratuit |
| iOS / iPadOS | **AnkiMobile** | App Store, payant en achat unique (quelques dizaines de dollars) — c'est ainsi que le projet officiel finance son développement |

**Ne téléchargez que depuis le site officiel et les endroits ci-dessus.** Les moteurs de recherche mènent souvent à des miroirs tiers qui hébergent des versions **vieilles de plusieurs années** — les conséquences classiques : un paquet partagé (`.apkg`) ne s'importe pas, le paquet Lapis créé par Fushi n'est pas reconnu, l'interrupteur FSRS reste introuvable. Si c'est arrivé, désinstallez et réinstallez depuis le site officiel ; vos données survivent (elles sont dans `collection.anki2`, que la réinstallation conserve — par précaution, exportez d'abord une sauvegarde via Fichier → Exporter dans Anki).

Plusieurs appareils : créez un compte **AnkiWeb** gratuit, connectez-vous sur l'ordinateur et le téléphone, et synchronisez après chaque séance. Les cartes que Fushi a créées sur le PC sont alors révisables sur le téléphone.

Une fois installé, connectez-le à Fushi : [Comment connecter Anki ?](/faq/anki.fr)

## À quoi ressemble une carte

Le paquet que Fushi crée en un geste utilise le type de note **Lapis** (l'un des modèles de cartes de japonais les plus courants dans la communauté de l'immersion). Une carte a deux faces :

**Recto** : un mot, avec en dessous, comme indice, la phrase dont vous l'avez extrait (le type de carte par défaut de Fushi, « mot + phrase »).

```
   気配
 （ふと誰かの気配を感じた。）
```

Votre tâche : regarder le mot et retrouver sa lecture et son sens ; la phrase ne fait que vous rappeler où vous l'avez rencontré. **Le recto n'a volontairement ni audio ni définition** — quand vous croisez le mot dans des sous-titres ou un livre, vous n'avez de même que le mot et sa phrase. Pour un recto avec le mot seul, voir les types de cartes dans [le modèle Lapis](/faq/lapis-template.fr).

**Verso** (après retournement, de haut en bas) :

- le mot + furigana + marques d'**accent de hauteur** (où la hauteur monte et descend) ;
- **prononciation** : l'audio du mot, tiré de votre bibliothèque de prononciation ;
- **la phrase** : la réplique ou le texte dont vous l'avez extrait, avec le mot en surbrillance, à côté de la **capture d'écran** de ce moment et de l'**audio** de cette réplique ;
- **définition** : l'entrée du dictionnaire choisi dans la fenêtre de recherche, ou du premier si vous n'en avez pas choisi ;
- fréquence et autres informations d'appoint.

L'emplacement de la phrase, de l'image et de l'audio au verso et leur mise en surbrillance se règlent dans **Paramètres → Création de cartes** de Fushi, sous « Style de carte Lapis » — inutile de toucher au code du modèle d'Anki. Lapis gère aussi les « cartes de phrase » (la phrase entière au recto, deviner le mot en gras) ; c'est un interrupteur de champ du modèle, pour plus tard.

## La révision quotidienne

1. Ouvrez Anki et touchez le paquet créé par Fushi.
2. Il présente **les cartes dues aujourd'hui** et **un nombre fixé de nouvelles cartes** (20 nouvelles par jour par défaut, modifiable dans les options du paquet ; entre 10 et 20, c'est une bonne plage — la régularité vaut mieux que le volume).
3. Pour chaque carte : regardez le recto et rappelez-vous → retournez → appuyez sur « Encore » ou « Bien » (quel bouton et quand : [Comment utiliser Anki ?](/faq/anki-basics.fr)).
4. Quand le paquet affiche 0, c'est fini — en général 15 à 30 minutes. Trop de cartes créées ? Baissez le nombre de nouvelles ; ne vous arrêtez simplement pas.

**Les cartes viennent toujours de ce que vous regardez et lisez vous-même.** Ne téléchargez pas le « paquet de vocabulaire N1 » de quelqu'un d'autre comme régime principal — ces mots arrivent sans votre contexte et sont un travail lent et ennuyeux ; la seule exception est un paquet de démarrage pour grands débutants comme [Kaishi 1.5k](/fr/immersion).

## Situations courantes

- **Erreur d'import de paquet / « format de fichier non pris en charge »** : un Anki obsolète venu d'un site tiers ; réinstallez la dernière version depuis le site officiel.
- **Fushi dit ne pas pouvoir joindre Anki** : sur ordinateur, Anki doit être lancé avec AnkiConnect installé ; pour les téléphones, voir [connecter Anki](/faq/anki.fr).
- **Les cartes arrivent vides / champs décalés** : refaites la correspondance des champs dans **Paramètres → Création de cartes** de Fushi, ou laissez simplement Fushi recréer le paquet Lapis.
- **Les révisions se sont accumulées par centaines** : baissez les nouvelles cartes, activez [FSRS](/faq/anki-basics.fr), puis reprenez normalement — un arriéré, c'est l'allure d'une habitude brisée, pas un problème de logiciel.
