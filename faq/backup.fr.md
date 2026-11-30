---
title: "Comment sauvegarder Fushi ? Comment passer à un nouveau téléphone ou ordinateur ?"
description: "Fushi conserve vos livres, dictionnaires, progression de lecture, historique de révision et statistiques d'étude sur votre appareil. Il existe trois façons de les sauvegarder : exporter un fichier de sauvegarde .fushi.zip, synchroniser avec Google Drive / OneDrive / Dropbox / WebDAV / FTP / SFTP, ou utiliser Fushi Interconnect pour garder les données sur votre propre ordinateur ou serveur. Cette page détaille pas à pas le passage à un nouvel appareil."
category: "Dépannage"
order: 305
date: 2026-11-30
lang: fr
---

Fushi n'exige aucun compte, et toutes vos données restent par défaut sur vos propres appareils (voir [Où sont stockées mes données ?](/faq/data.fr)). C'est bon pour la confidentialité, mais cela signifie aussi que si votre téléphone est perdu ou votre ordinateur réinstallé sans que vous ayez rien configuré, votre bibliothèque, votre progression de lecture et vos statistiques d'étude disparaissent avec lui. Cinq minutes consacrées à mettre en place une sauvegarde valent la peine.

Tout ce qui concerne les sauvegardes se trouve dans **Paramètres → Sync et sauvegarde** (sous-titre « Cloud, Fushi Interconnect en réseau local et sauvegarde locale »), plus la page séparée **Paramètres → Interconnexion Fushi**. Les sections ci-dessous les passent en revue selon leur usage.

## Trois façons de sauvegarder : laquelle choisir

| Méthode | Convient pour | Principe |
|---|---|---|
| **Fichier de sauvegarde local** (Exporter la sauvegarde) | Un déménagement ponctuel, une copie de sécurité occasionnelle | Regroupe tout dans un seul `fushi-backup-<date>.fushi.zip` que vous conservez vous-même ; aucun réseau |
| **Synchronisation cloud** (choisir un backend de stockage sous « Synchronisation cloud ») | Sauvegarde automatique et continue | Choisissez Google Drive, OneDrive, Dropbox, WebDAV, FTP ou SFTP ; les identifiants restent sur l'appareil |
| **Interconnexion Fushi** | Vous avez un ordinateur ou un NAS toujours allumé à la maison | Les données vont directement vers votre propre ordinateur ou un [serveur Fushi](/faq/server.fr), sans jamais passer par un cloud |

Elles ne s'excluent pas : vous pouvez garder la synchronisation cloud active au quotidien et exporter quand même un fichier de sauvegarde avant de changer d'appareil, par précaution.

## Méthode 1 : exporter / importer un fichier de sauvegarde

### Exporter

**Paramètres → Sync et sauvegarde → Sauvegarde locale → Exporter la sauvegarde**.

Vous obtenez d'abord « Choisir le contenu à exporter », où chaque élément peut être coché ou décoché :

- **Dictionnaires** (dictionnaires importés et leurs fichiers)
- **Livres** (EPUB et contenu extrait) — « Choisir les livres » permet de n'en inclure qu'une partie
- **Audio des livres audio** (audio des livres audio et alignement)
- **Polices personnalisées**
- **Vidéos** (fichiers vidéo locaux) — de même avec « Choisir les vidéos »
- **Bases audio locales** (bases de données audio de prononciation locales)
- **Jeux** (bibliothèque de jeux, sources de métadonnées et jaquettes)
- **Musique** (listes de lecture, sources de paroles choisies manuellement, liens MV et historique de lecture)
- **Révision** (notes de la [révision Fushi](/faq/srs.fr), historique de révision, images et audio des cartes)
- **Progression de lecture**, **Statistiques**, **Paramètres**, **Profils**

Les vidéos, les livres audio et les bases de prononciation locales sont généralement les éléments les plus volumineux. Si vous ne voulez déplacer que vos historiques de lecture, décochez-les et la sauvegarde sera bien plus légère ; vous pouvez copier vous-même les gros fichiers et les réimporter plus tard.

Attention à la remarque de la boîte de dialogue : **décocher Livres supprime ces livres entièrement — leur contenu et leurs données partent avec**. Autrement dit, la sauvegarde n'emportera pas non plus la progression de ce livre. Pour conserver la progression, incluez aussi le livre.

Une fois l'export terminé :

- **Android / iOS** : la feuille de partage du système s'ouvre — enregistrez le fichier dans Fichiers ou sur un cloud, ou envoyez-le vous-même ;
- **Windows / macOS** : une boîte d'enregistrement s'ouvre ; choisissez où stocker le `.zip`.

Si les fichiers sources de certains dictionnaires sont introuvables sur cet appareil, vous verrez « Exporté, mais N dictionnaire(s) ignoré(s) » ; tout le reste est exporté normalement.

### Importer

Installez Fushi sur le nouvel appareil ([page de téléchargement](/fr/download)), puis **Paramètres → Sync et sauvegarde → Sauvegarde locale → Importer une sauvegarde** et choisissez le `.zip`. Fushi vérifie d'abord la sauvegarde et en affiche un aperçu, puis demande :

- **Mode d'importation** :
  - **Fusionner avec la bibliothèque actuelle** — à utiliser quand le nouvel appareil contient déjà des livres ; il indique « La fusion ajoutera N livres et mettra à jour N positions de lecture » ;
  - **Écraser toute la bibliothèque** — remplace toutes les données actuelles par celles de la sauvegarde ; pour une installation neuve. La bibliothèque, la progression de lecture et les statistiques d'avant l'écrasement sont conservées 30 jours sous forme d'instantané, puis supprimées automatiquement ; si l'écrasement était une erreur, utilisez « Restaurer depuis l'instantané » sous « Récupérer la bibliothèque » dans **Paramètres → Stockage** pour récupérer les livres et la progression que l'instantané possède et que la bibliothèque actuelle n'a pas.
- **Cette sauvegarde contient** : liste chaque élément de la sauvegarde ; décochez-en un pour l'ignorer.
- **Importer les réglages et profils** : activé = restauration complète (polices, apparence et profils viennent de la sauvegarde) ; désactivé = conserve les polices / l'apparence / les profils de cet appareil et ne restaure que les livres et les données de lecture.

Après confirmation, l'application redémarre toute seule. Les réglages de synchronisation de cet appareil (compte et identifiants) sont conservés — la sauvegarde ne les écrase pas.

Messages que vous pouvez rencontrer :

- **« Fichier de sauvegarde invalide »** : mauvais fichier, ou téléchargement incomplet. Les anciennes sauvegardes `*.hibiki.zip` de l'époque Hibiki s'importent toujours sans problème.
- **« Cette sauvegarde nécessite une version plus récente de l'application »** : la sauvegarde a été exportée par une version plus récente de Fushi. Mettez d'abord Fushi à jour sur cet appareil vers la même version ou une version ultérieure.
- Pendant l'import, l'écran affiche « Restauration de vos données. Veuillez ne pas fermer l'application. » Une grosse sauvegarde peut prendre plusieurs minutes ; ne quittez pas en cours de route.

## Méthode 2 : synchronisation cloud (sauvegarde automatique)

**Paramètres → Sync et sauvegarde → Synchronisation cloud**, activez « Activer la synchronisation cloud », puis choisissez un élément sous « Backend de stockage » :

- **Google Drive / OneDrive / Dropbox** : touchez « Se connecter » et autorisez dans le navigateur. Sur ordinateur, votre navigateur par défaut s'ouvre ; si ce n'est pas le cas, ou si la page affiche une erreur, utilisez « Copier le lien de connexion » et ouvrez-le dans un autre navigateur.
- **WebDAV / FTP / SFTP** : ouvrez « Réglages du serveur », renseignez l'adresse du serveur, le nom d'utilisateur et le mot de passe (SFTP demande aussi une clé privée), puis touchez « Tester la connexion ». Tout cloud compatible WebDAV, un NAS comme Synology ou votre propre serveur convient.

Regardez ensuite les groupes situés en dessous :

**Quoi synchroniser**

- **Synchroniser les statistiques** : le temps d'étude, le nombre de caractères et d'autres statistiques sont aussi synchronisés.
- **Synchroniser les réglages** : les préférences portables sont aussi synchronisées entre appareils (les chemins locaux, la disposition des fenêtres et similaires restent en place).
- **Envoyer les fichiers de livres**, **Envoyer les fichiers de manga**, **Envoyer les fichiers vidéo**, **Envoyer les fichiers de livres audio** : envoient les fichiers eux-mêmes. Désactivés, le cloud ne contient que la progression et les données, et vous réimportez vous-même les livres sur le nouvel appareil ; activez-les pour garder aussi les livres eux-mêmes dans le cloud (cela consomme de l'espace de stockage et de la bande passante).

**Quand synchroniser**

- **Sync auto** : lorsqu'elle est activée, Fushi envoie automatiquement les données à l'ouverture de l'application, au passage en arrière-plan ou à la fermeture d'un livre ;
- **Synchroniser maintenant** : lance à la main une synchronisation complète dans les deux sens ;
- **Comparer les données** : affiche « Local vs distant » côte à côte ; pour chaque livre, vous pouvez utiliser le local, utiliser le distant ou ignorer — pratique quand deux appareils divergent sur la progression.

**Transfert des dictionnaires, de l'audio et des polices**

Les dictionnaires, les bases de prononciation locales et les polices sont volumineux : ils **ne se synchronisent pas automatiquement**. Dans ce groupe, touchez « Transférer » et choisissez « Envoyer » (envoie ce que cet appareil a et que le distant n'a pas) ou « Télécharger » (récupère ce que le distant a et que cet appareil n'a pas). Sur un nouvel appareil, télécharger ici vos dictionnaires est la première chose à faire — c'est mieux que de retélécharger le pack recommandé.

Quelques remarques :

- Les identifiants cloud ne vivent que sur l'appareil, et une restauration de sauvegarde ne les écrase jamais.
- Les versions que vous compilez vous-même à partir des sources peuvent ne pas disposer des identifiants de connexion Google intégrés et afficher « Les identifiants de synchronisation Google ne sont pas configurés dans cette version » ; utilisez alors WebDAV ou un autre backend.
- Si le cloud est plein, vous verrez « Le stockage cloud est plein » ; désactivez l'envoi des fichiers de manga / vidéo / livres audio ou faites du ménage dans le cloud.

## Méthode 3 : tout garder sur votre ordinateur avec Interconnexion Fushi

Si vous avez déjà appairé votre téléphone et votre ordinateur en suivant le [guide d'Interconnexion](/faq/interconnect.fr), vous pouvez vous passer complètement des clouds :

- **Sync auto** : à l'ouverture de l'application, au passage en arrière-plan et périodiquement pendant l'exécution, la progression de lecture / de visionnage, les statistiques, les favoris et les collections sont fusionnés dans les deux sens ; « Partager les statistiques » et « Partager les favoris » sous « Partager avec les appareils appariés » sont activés par défaut. Si un appareil tombe en panne, l'autre garde l'historique complet.
- **Envoyer vers le pair d'interconnexion** : quatre interrupteurs — envoyer les fichiers de livres / manga / livres audio / vidéo — tous désactivés par défaut ; cochez ceux que vous voulez copier du téléphone vers l'ordinateur. Les lignes « Dictionnaires », « Bases audio locales » et « Polices et réglages des polices » du même groupe se transfèrent à la main : ouvrez-en une et envoyez ou téléchargez.
- **Utiliser l'interconnexion comme backend de sauvegarde** : touchez « Définir comme support de sauvegarde » dans les réglages d'Interconnexion, et la sauvegarde et la synchronisation qui allaient vers un cloud iront vers l'ordinateur ou le serveur apparié.
- **Fichiers de configuration** : « Envoyer la configuration à l'hôte » / « Télécharger la configuration depuis l'hôte » déplace un profil entier (réglages du lecteur, de la recherche et de la création de cartes) vers un autre appareil, où il arrive comme nouveau profil sans écraser les existants.

Pas d'ordinateur toujours allumé ? Faites tourner un [serveur Fushi](/faq/server.fr) sur un NAS comme « machine à la maison ».

## Passer à un nouveau téléphone ou ordinateur : étapes recommandées

1. **Sur l'ancien appareil** : si vous utilisez la synchronisation cloud ou l'Interconnexion, lancez une fois « Synchroniser maintenant », puis « Exporter la sauvegarde » pour conserver aussi un fichier.
2. **Sur le nouvel appareil** : installez Fushi. Si vous comptez reprendre vos dictionnaires de l'ancien appareil, attendez la fin de la restauration avant d'installer le [pack recommandé](/faq/pack.fr), puis regardez ce qui manque.
3. Restaurez avec la méthode que vous utilisez :
   - Fichier de sauvegarde : **Importer une sauvegarde → Écraser toute la bibliothèque** (quand le nouvel appareil n'a pas encore de données) ;
   - Synchronisation cloud : choisissez le même backend de stockage, connectez-vous au même compte, touchez « Synchroniser maintenant », puis « Télécharger » vos dictionnaires et bases de prononciation sous « Transfert des dictionnaires, de l'audio et des polices » ;
   - Interconnexion : après l'appairage, la source Interconnexion Fushi de votre bibliothèque / vidéothèque affiche le contenu de l'ordinateur, et la progression se fusionne automatiquement.
4. Vérifiez la révision et la création de cartes : avec la [révision Fushi](/faq/srs.fr) intégrée, la bibliothèque de révision correspond à l'élément « Révision » de la sauvegarde et se synchronise aussi entre appareils via un emplacement de synchronisation ou l'interconnexion ; si vous avez choisi Anki, vos cartes sont dans Anki et non dans la sauvegarde de Fushi — sur le nouvel appareil, reconnectez Anki sous **Paramètres → Création de cartes** (voir [Comment connecter Anki ?](/faq/anki.fr)) et déplacez les paquets Anki avec la synchronisation propre à Anki (AnkiWeb ou un serveur de synchronisation auto-hébergé).
5. Les réglages des fournisseurs d'IA sont locaux à chaque appareil et ne sont inclus ni dans les sauvegardes ni dans la synchronisation ; saisissez-les de nouveau sous **Paramètres → IA** sur le nouvel appareil.

### Si vous venez d'un autre lecteur

- **Hoshi Reader** : **Paramètres → Sync et sauvegarde → Sauvegarde locale → Import tiers**, puis choisissez la sauvegarde de bibliothèque `.hoshi` exportée par Hoshi Reader ; les livres, positions de lecture et statistiques sont importés, et importer deux fois la même sauvegarde ne compte pas en double.
- **L'ancienne application Hibiki (Android)** : sous Android, ce groupe propose « Importer depuis Hibiki », qui importe les données exportées par l'ancienne application Hibiki.

## Questions fréquentes

- **Où est stocké le fichier de sauvegarde ?** À l'endroit choisi lors de l'export ; Fushi n'en garde pas de copie pour vous. Si un paquet temporaire d'export est resté, il apparaît sous « Archives de sauvegarde restantes » dans **Paramètres → Stockage**, où vous pouvez le supprimer.
- **Le dossier de données peut-il se trouver sur un autre disque ?** Oui — **Paramètres → Stockage** (emplacement des données et utilisation du disque). Si le disque contenant l'emplacement des données devient temporairement inaccessible, Fushi affiche « Emplacement des données ne répond pas » ; vous pouvez réessayer, ou « Démarrer avec l'emplacement par défaut » — vos données d'origine ne sont pas modifiées.
- **Deux appareils affichent une progression différente** : réglez cela avec « Comparer les données », ou touchez « Synchroniser maintenant » sur les deux.
- **Les sauvegardes fonctionnent-elles d'une plateforme à l'autre ?** Oui. Une sauvegarde exportée sur Android s'importe sur Windows / macOS / iOS, et inversement.
- **Vous soupçonnez un problème de base de données (statistiques illisibles, lenteur croissante) ?** **Vérifier la base de données**, dans le groupe « Maintenance de la base de données » de **Paramètres → Stockage**, contrôle l'intégrité, répare les données défectueuses connues et compacte la base ; il écrit d'abord une sauvegarde complète à côté de la base et annule tout si une étape échoue. Un disque plein est désormais signalé comme un manque d'espace et non plus confondu avec une base corrompue.
- **Manque d'espace disque** : **Vider tous les caches**, sur la même page, supprime en un geste les caches qui peuvent être régénérés ou retéléchargés ; cela ne touche ni les livres, ni les dictionnaires, ni les vidéos, ni les jaquettes, ni les sauvegardes, ni les réglages, ni les données d'apprentissage.
- **Des livres de la bibliothèque affichent « fichier manquant »** : depuis la 3.4.2, réimporter les fichiers d'origine (analyse de la source de la bibliothèque, import manuel ou par lot) les remplit sur place, en conservant la progression de lecture, les statistiques et les collections.
