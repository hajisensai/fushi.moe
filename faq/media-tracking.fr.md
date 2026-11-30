---
title: "Fushi peut-il synchroniser ce que je regarde et lis avec AniList, MangaBaka et Bangumi ? Comment activer le suivi des médias, et qu'envoie-t-il ?"
description: "Oui. Le « Suivi des médias » est un module facultatif ajouté dans Fushi 3.4, désactivé par défaut. Activez-le dans Paramètres → Navigation et accueil → Modules de fonctionnalités, puis connectez-vous à Bangumi, AniList ou MangaBaka dans Paramètres → Suivi des médias. Ensuite, les épisodes que vous regardez et les chapitres / tomes de manga et de romans que vous lisez dans Fushi sont envoyés automatiquement vers vos listes sur ces sites. Votre appareil communique directement avec les sites, les connexions sont stockées chiffrées sur l'appareil, et les œuvres marquées comme privées ne sont jamais envoyées. Les trois sites fonctionnent sous Windows, macOS, Linux et Android ; sur iOS, seul Bangumi est disponible."
category: "Installation et configuration"
order: 57.95
date: 2026-11-30
lang: fr
---

Oui. Si vous gardez la trace des anime que vous regardez et des livres que vous lisez sur Bangumi, AniList ou MangaBaka, le module **Suivi des médias** ajouté dans la 3.4 peut mettre ces listes à jour pour vous. Terminez un épisode, un chapitre ou un tome dans Fushi, et la progression est envoyée automatiquement vers votre liste sur ces sites : plus besoin de la mettre à jour à la main.

C'est un **module facultatif, désactivé par défaut**. Tant qu'il est désactivé, rien n'est envoyé à ces sites.

## Quels sites, et ce qui est enregistré

| Site | Peut suivre | Types activés par défaut | Connexion |
|---|---|---|---|
| **Bangumi** (bgm.tv) | Anime, manga, romans, jeux | Tous | Jeton d'accès personnel |
| **AniList** | Anime, manga, light novels | Anime | Enregistrer une fois votre propre client API AniList, puis coller le jeton affiché sur la page d'autorisation |
| **MangaBaka** | Manga, romans | Manga, romans | Jeton d'accès personnel |

Sous « Sites par type de média », vous choisissez, pour chaque type de média, quels sites connectés reçoivent votre progression. Par exemple, les anime peuvent aller uniquement vers AniList tandis que les manga vont à la fois vers Bangumi et MangaBaka.

Ce qui est envoyé, c'est **l'endroit où vous en êtes** : les épisodes pour les anime, les chapitres ou tomes pour les manga et les romans, ainsi que le statut dans la liste (en cours, terminé, etc.). Fushi respecte toujours quelques règles :

- **La progression ne diminue jamais** : si un site affiche déjà une progression supérieure à celle de Fushi, elle n'est pas abaissée.
- **Prudence avec « terminé »** : une entrée n'est marquée comme terminée que si vous l'avez terminée dans Fushi et que le nombre total d'épisodes ou de tomes du site est atteint. Les entrées déjà marquées comme terminées ou en relecture / revisionnage sur le site gardent leur statut.

## L'activer

1. Allez dans **Paramètres → Navigation et accueil → Modules de fonctionnalités** et activez « Suivi des médias ».
2. Dans **Paramètres → Suivi des médias** (groupe « Connexions »), connectez-vous :
   - **Bangumi** : suivez le lien vers bgm.tv, créez un jeton d'accès personnel avec permission d'écriture et collez-le.
   - **AniList** : AniList n'émet des jetons que pour des clients API enregistrés, et Fushi n'en fournit pas. La première fois, enregistrez un client sur AniList (nom au choix, URL de redirection `https://anilist.co/api/v2/oauth/pin`) et saisissez son identifiant client dans Fushi. Fushi ouvre ensuite la page d'autorisation d'AniList ; validez-la et recollez le jeton qu'elle affiche. L'identifiant client est mémorisé : pour vous reconnecter plus tard, il suffit d'un nouveau jeton.
   - **MangaBaka** : connectez-vous à mangabaka.org, ouvrez Settings › API and apps, créez un jeton d'accès personnel (il commence par `mb-` et n'est affiché qu'une seule fois) et collez-le.
3. Ensuite, regardez et lisez comme d'habitude.

Bangumi est « Intégré à Fushi : vous pouvez le désactiver, mais pas le supprimer ». AniList et MangaBaka sont « Inclus avec Fushi : vous pouvez le désactiver ou le supprimer » ; vous pouvez donc les « Supprimer » si vous n'en voulez pas, puis les « Rajouter » plus tard si vous changez d'avis. Une fois installés mais avant la connexion, ils affichent « Inutilisé tant que vous n'êtes pas connecté », et rien n'est envoyé entre-temps.

## Associer vos œuvres aux entrées des sites

Fushi doit savoir quelle entrée du site correspond à l'anime que vous regardez ou au livre que vous lisez avant de pouvoir envoyer quoi que ce soit.

- **Liens automatiques** : lorsqu'une œuvre a été [récupérée](/faq/scraping.fr) et possède un identifiant de base de données d'anime, ou que son titre est assez clair, Fushi la lie pendant que vous regardez ou lisez et affiche une notification que vous pouvez « Vérifier » ou annuler. Rien n'est envoyé tant que cette notification n'est pas fermée. Lorsque vous liez à la main, un clic sur un résultat de recherche crée le lien et, là encore, rien n'est envoyé tant que vous pouvez annuler.
- **Les œuvres sans correspondance** apparaissent sous « Nécessite votre attention » dans **Paramètres → Suivi des médias → « Page de suivi »**, chacune avec sa raison (« Aucune info récupérée pour la correspondance », « Plusieurs correspondances possibles », « Dernier envoi échoué », etc.). Ouvrez-en une pour chercher par titre, identifiant ou lien et la lier à la main.
- **Livres et manga** : le menu de la carte du livre propose « Suivre », qui affiche ou modifie l'entrée à laquelle un tome est lié et le numéro de tome qu'il compte pour. La page d'une série de manga conserve le lien de toute la série, de sorte que les tomes ajoutés plus tard sont également comptés.
- **Collections de plusieurs saisons** : les sites de suivi listent chaque saison comme une entrée distincte ; commencez donc par scinder la collection par saison sur sa page, puis liez chaque saison.

Pour exclure une œuvre, utilisez « Ne pas suivre » (ou « Ne pas suivre la série »). Elle passe dans « Ignorés » et n'est plus jamais envoyée ni liée automatiquement.

La page de suivi comporte quatre onglets : **Nécessite votre attention**, **Liés**, **Activité** (les 500 dernières mises à jour envoyées, de la plus récente à la plus ancienne) et **Ignorés**. Les mises à jour échouées restent en file d'attente et sont renvoyées dès que la connexion revient ou que vous vous êtes reconnecté. Vous pouvez aussi appuyer sur « Synchroniser maintenant ».

## Confidentialité : où vont les données

- **Uniquement vers les sites auxquels vous vous connectez** : votre appareil envoie ses requêtes directement aux API de Bangumi / AniList / MangaBaka, et rien ne transite par un serveur Fushi (Fushi n'a pas de serveur à lui). Les plugins AniList et MangaBaka s'exécutent dans un bac à sable sur votre appareil et ne peuvent atteindre que les domaines des sites qu'ils déclarent, lesquels sont listés lors de leur installation.
- **Les connexions restent sur votre appareil**, stockées chiffrées, et sont effacées lorsque vous supprimez le plugin ou vous déconnectez.
- **Seuls la progression et le statut sont envoyés** : quelle entrée, jusqu'à quel épisode / chapitre / tome vous êtes arrivé et le statut dans la liste. Vos notes, recherches et cartes ne sont jamais envoyées.
- **Les œuvres privées ne sont jamais envoyées** : la progression des œuvres que vous réglez sur **Privé** dans « Confidentialité » de l'œuvre ou de la collection n'est pas envoyée à ces sites, et ces œuvres ne servent pas à la recherche de correspondances.
- **Arrêtez quand vous voulez** : lorsque le module « Suivi des médias » est désactivé, rien n'est enregistré ni envoyé. Vos liens, mises à jour en file d'attente et connexions sont conservés ; en le réactivant, vous reprenez là où vous vous étiez arrêté. Lorsque vous déliez une œuvre ou supprimez un plugin, **la progression déjà envoyée reste sur le site** ; supprimez-la vous-même là-bas si vous souhaitez l'effacer.

Pour savoir ce que Fushi conserve d'autre sur votre appareil et si une partie est envoyée, consultez [où sont stockées mes données ?](/faq/data.fr).

## Différences selon la plateforme

- **Windows, macOS, Linux, Android** : les trois sites fonctionnent, et « Installer depuis un fichier » permet d'ajouter des plugins de suivi tiers pour d'autres sites (n'installez que des plugins de personnes en qui vous avez confiance).
- **iOS** : les règles de l'App Store n'autorisent pas l'exécution de plugins ; seul Bangumi, intégré, y est donc disponible (saisissez le jeton d'accès et appuyez sur « Connecter et vérifier »). Il n'y a ni AniList, ni MangaBaka, ni installation de plugins sur iOS ; voir [les limites d'iOS](/faq/ios-limits.fr) pour comprendre pourquoi.
