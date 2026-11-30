---
title: "What are Jellyfin, Emby and Plex, and how do they relate to Fushi?"
description: "Jellyfin, Emby and Plex are \"media servers\": installed on a NAS or an always-on PC, they organise the videos on your drives into a library with posters that phones, TVs and other computers can stream. Fushi works as a client for all three (subtitles stay tappable for lookups and cards, progress syncs with the server), and also connects to SFTP / WebDAV / AList, Kavita, Audiobookshelf and OPDS, or to another Fushi via interconnect."
category: "Subtitles & video basics"
order: 250
date: 2026-11-30
lang: en
---

## What a media server is

Once you've collected enough anime you hit a problem: the files sit on the study PC (or a NAS), and you want to watch on the living-room TV, the phone in bed, the laptop at work — copying them around every time.

A **media server** solves that: a program running on the machine that holds the files, doing three things —

1. **scanning** your video folders, recognising shows from filenames, [scraping](/faq/scraping.en) posters, synopses and episode lists from the web and arranging it all into a wall of covers;
2. **serving** it: other devices connect over the network, browse the wall, tap a show and it plays — no copying, it streams as it plays;
3. **remembering progress per device** — half an episode on the phone, pick it up on the TV.

The machine running the server is the **server side**; the devices that connect are **clients** — the project's own apps, a web page, a TV box, or Fushi.

## The three names

| | Jellyfin | Emby | Plex |
|---|---|---|---|
| Price | Completely free, open source | Basics free, premium features need Emby Premiere | Basics free, many features need Plex Pass |
| Accounts | Local accounts only, never phones home | Local accounts + optional Emby Connect | Requires a Plex account, sign-in goes through Plex's servers |
| Client coverage | All major platforms, plenty of third-party clients | All major platforms | Widest, best TV / set-top support |
| Anime / fansub releases | Via plugins (AniDB / AniList) and community scrapers | Has anime plugins | Not friendly to fansub naming |
| Default port | 8096 | 8096 | 32400 |

**Jellyfin** forked from Emby's open-source code in 2018, after which Emby went closed-source. Their APIs remain largely compatible to this day, which is why many clients (Fushi included) support both with one codebase. **Plex** is a separate line — more commercial and more hands-off, but accounts and some features depend on Plex's own services and the API differs.

For watching anime to learn Japanese, **Jellyfin** is usually the best fit: free, no account, good subtitle-track and external-subtitle handling, and plenty of anime scraping plugins.

## Terms you'll run into

- **NAS**: network-attached storage — essentially a small always-on computer full of drives (Synology, QNAP, self-built). The usual home for a media server.
- **Direct play vs. transcoding**: if the client can decode the file, the server just streams it as-is (direct play) at almost no CPU cost; if the client can't (a TV that doesn't do HEVC 10-bit), the server re-encodes in real time into something it can, which is heavy on CPU / GPU. Fushi uses libmpv, decodes everything, and normally direct-plays from Jellyfin / Emby / Plex.
- **Scraper / metadata**: the part that recognises shows and fetches posters, see [what scraping is](/faq/scraping.en).
- **SMB / WebDAV / SFTP**: not media servers but **network file-sharing** protocols — they expose a folder with no poster wall or progress, but they're simple. Servers like Jellyfin often read their files from an SMB share themselves; Fushi's network sources support **SFTP, WebDAV and AList / OpenList** (video and music stream in place; books and manga also support FTP and are downloaded, then imported). SMB shares can't be added directly.
- **OPDS**: the equivalent standard for books. Library servers like Calibre-Web, Komga and Kavita publish their catalogue over OPDS and readers connect to download.
- **DLNA**: an older LAN casting protocol supported by TVs and speakers; few features, mostly kept for compatibility.

## How this relates to Fushi

Fushi isn't a media server; it's a player plus learning tool — **tapping words in subtitles to look them up and mine** is the core. But it can take video from all of these:

- **Jellyfin / Emby / Plex**: sign in to your server inside Fushi and browse its own folders in the video library's "Media servers" section; videos stream on tap, subtitle tracks stay tappable, and watch progress syncs both ways with the server. Setup: [How do I play anime from a Jellyfin / Emby / Plex server in Fushi?](/faq/jellyfin-setup.en) Music libraries on the server can be played in Fushi's music module too, see [music](/faq/music.en).
- **SFTP / WebDAV / AList**: add a network source from the import page of video, music, books or manga ("Add source › Network"); video and music stream in place, books and manga are downloaded and imported (they also support FTP).
- **AList / OpenList**: you can also add sites under **Settings → Online services → AList / OpenList sites** to browse and download their files on the "Discover" page.
- **Kavita**: add it under **Settings → Online services → Kavita servers** to read the server's manga and books online, download them, and sync reading progress both ways.
- **Audiobookshelf**: a self-hosted audiobook server, added under **Settings → Online services → Audiobookshelf servers**; stream its audiobooks and podcasts in the library's Audiobookshelf tab.
- **OPDS**: add Calibre-Web, Komga, Kavita and similar servers under **Settings → Online services → OPDS catalogs**, then browse and download books and manga on the "Discover" page.
- **Fushi Interconnect**: no server at all — the Fushi on your PC becomes the "host" with one switch, and the Fushi on your phone connects to it to watch the PC's anime, books and manga and to use its dictionaries and Anki; servers the host is signed in to (Jellyfin, Plex, Kavita and so on) can also be shared to your own other devices so you don't sign in again. See [Fushi Interconnect](/faq/interconnect.en).

Plex signs in differently from the other two: authorise with your Plex account in the browser, or enter the server address and an X-Plex-Token by hand — see [the setup article](/faq/jellyfin-setup.en#plex).
