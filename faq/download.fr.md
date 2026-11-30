---
title: "Le téléchargement de Fushi est lent, échoue sans cesse ou la page de téléchargement ne s'ouvre pas : que faire ?"
description: "La page de téléchargement de Fushi choisit automatiquement une source qui fonctionne entre le miroir Cloudflare et GitHub, et « Télécharger » récupère le fichier en morceaux parallèles et vérifie son SHA-256. Toujours lent ? Utilisez le lien « GitHub direct » avec IDM / aria2, ou téléchargez directement depuis GitHub Releases. Une fois l'application installée, les mises à jour intégrées vous permettent de choisir une « Source de téléchargement préférée »."
category: "Dépannage"
order: 310
date: 2026-11-30
lang: fr
---

Essayez d'abord ce que propose déjà la [page de téléchargement](/fr/download), puis changez de source :

1. **La page choisit une source pour vous** : au chargement, elle teste le miroir Cloudflare et GitHub et utilise celui qui répond (vous pouvez aussi choisir vous-même « Miroir Cloudflare » ou « GitHub direct »).
2. **« Télécharger » récupère le fichier en morceaux parallèles** : le navigateur découpe le fichier en parties, les télécharge simultanément, les assemble et vérifie le SHA-256 du manifeste de la version — « SHA-256 vérifié » signifie que le fichier est complet. Les navigateurs qui n'en sont pas capables reviennent à un téléchargement classique.
3. **Toujours lent ou qui s'interrompt** : utilisez le lien « GitHub direct » à côté du bouton et confiez-le à un gestionnaire de téléchargement multithread comme IDM ou aria2.
4. **La page de téléchargement ne s'ouvre pas du tout** : allez directement sur [GitHub Releases](https://github.com/hajisensai/Fushi/releases) et choisissez le fichier de votre plateforme (les noms de fichiers figurent dans les articles [Android](/faq/android-install.fr), [Windows](/faq/windows-install.fr), [macOS](/faq/macos-install.fr) et [Linux](/faq/linux.fr)). iOS n'a aucun fichier à télécharger : l'installation passe par TestFlight, voir [Comment installer la version iOS ?](/faq/ios-limits.fr).

Une fois Fushi installé, vous n'avez plus besoin de la page de téléchargement : Fushi vérifie lui-même les mises à jour, et sous **Réglages → Système et à propos → Mises à jour de l'application**, la « Source de téléchargement préférée » peut être « Automatique (recommandé) », « Miroir Cloudflare » ou « GitHub direct » ; si cette source est indisponible, Fushi bascule automatiquement sur les autres.

Le pack recommandé de 9,5 Go a ses propres liens de fichiers fractionnés et de téléchargement du pack complet, voir [Qu'est-ce que le pack recommandé ?](/faq/pack.fr).
