---
title: "Where does Fushi store my data? Are my books and study history uploaded?"
description: "By default Fushi keeps your books, dictionaries, reading progress, review history and cards on your device — no registration, nothing uploaded. The only thing on by default is a once-a-day usage report you can turn off (install ID, version, platform and similar; no library or reading content; the iOS version doesn't send it). Online features such as cloud sync, interconnect, the leaderboard, AI and media tracking only run if you turn them on."
category: "Troubleshooting"
order: 300
date: 2026-11-30
lang: en
---

By default everything lives on your own device. Fushi needs no registration and never uploads your books, dictionaries, reading progress, review history or cards to any server. Which folder the data lives in and how much space each kind takes is shown under **Settings → Storage**, where you can also move it, **Check database** and **Clear all caches**; for backups and moving devices see [How do I back up my data?](/faq/backup.en).

The one thing that is on by default is **usage statistics**: once a day, the Android, Windows, macOS and Linux versions send a report to fushi.moe with an install ID derived on the device (one-way from the system's machine identifier, so it survives reinstalling; the identifier itself never leaves the device), the app version, platform, update channel, interface language, CPU architecture, major OS version and install source (such as an app store or the installer), so we can count how many people use Fushi and how many are still on old versions. It contains no account, library or reading data; the server does not store your IP address, only the country or region derived from it. While it is on, the announcement check (every few hours) is also counted by date, version, platform and country or region. To stop it, turn off **Share usage statistics** under **Settings → System and about → Privacy**; announcements still arrive, they just aren't counted. The iOS version does not send it.

The features that do go online all have to be turned on by you:

- **Sync & backup**: through services you configure yourself — Google Drive / OneDrive / Dropbox, WebDAV / FTP / SFTP, or [Fushi Interconnect](/faq/interconnect.en) (your own computer or a Fushi server); credentials stay on the device.
- **Fushi account & leaderboard** (experimental): nothing is uploaded until you register with an email verification code. What gets uploaded and made public: nickname, avatar, the titles, authors, covers and finish dates of works you have finished or are reading, characters read and time spent per work, and characters read per day. The email is only used to receive codes; the server keeps an irreversible hash, not the address. Individual works can be marked as not public.
- **AI features**: they use the provider you configure yourself under **Settings → AI**; the relevant content (the sentence of a lookup, a manga text box, …) goes to that provider, which bills you — see [What is AI download?](/faq/ai-download.en).
- **Anki sync (no Anki needed)**: syncs straight to the Anki sync server you enter; the username and password stay on the device.
- **Media tracking** (optional module, off by default): once you sign in to Bangumi / AniList / MangaBaka, the episode, chapter or volume you have reached is sent from your device straight to those sites, see [media tracking](/faq/media-tracking.en).
- **Feedback**: when you send feedback from the app, what you write and whatever you choose to attach (screenshots, videos, files, logs, device info) goes to the developers and is used only to investigate problems, see [where to report](/faq/feedback.en). With device info attached and usage statistics on, the install ID is sent too, so the developers can see which versions that device has run and whether it has received a fix. Crash logs are only sent after Fushi asks you, unless you turn on "Automatically send crash logs".

Details in the [privacy policy](/privacy).
