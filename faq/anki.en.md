---
title: "How do I connect Fushi to Anki? What do I install on PC, Android and iPhone?"
description: "Fushi uses its built-in Fushi review by default, no Anki needed. If you'd rather keep using Anki: on Windows / macOS / Linux install Anki desktop plus the AnkiConnect add-on, on Android install AnkiDroid, on iOS install AnkiMobile, then press \"Create and use Lapis\" under Settings → Card creation in Fushi. Cards made while Anki is closed wait in Pending cards; you can also sync straight to an Anki server without installing Anki."
category: "Review & card creation"
order: 57
date: 2026-11-30
lang: en
---

By default Fushi uses its built-in [Fushi review](/faq/srs.en): cards you mine go straight into its decks, with no Anki to install and nothing to connect. This article is for people who'd rather keep using Anki (AnkiDroid, AnkiMobile or desktop Anki).

## If you'd rather keep using Anki

Fushi sends cards to three Anki clients; install the one for your device:

- **Windows / macOS / Linux**: install Anki, then the [AnkiConnect](https://ankiweb.net/shared/info/2055492159) add-on (with Anki running, "Install AnkiConnect" in Fushi's card creation settings downloads it and hands it to Anki — confirm and restart when Anki asks), and keep Anki open while mining — or turn on "Launch Anki when Fushi starts" in the card creation settings so you don't have to.
- **Android**: install AnkiDroid.
- **iOS**: install AnkiMobile.

Tap "Use Anki instead…" at the "How you review" step of the onboarding wizard, or set "Mining target" to **Anki** under **Settings → Card creation**; once connected, "Create and use Lapis" sets up a deck with the built-in Lapis note type in one tap.

From then on, whenever you look a word up while watching, reading or gaming, the plus next to the definition makes a card carrying the original sentence, a screenshot / video clip and the original audio.

Video clip cards need a note type that can play video: if you use your own template (Kiku and the like) rather than the Lapis deck Fushi creates, press "Enable / update" under "Video playback adaptation" in **Settings → Card creation** to adapt it (a backup is made first and the original template can be restored); note types that aren't adapted fall back to GIF + audio.

## What if Anki is closed or unreachable?

Cards made while Anki can't be reached are not lost: they go into the device's **Pending cards** and are sent automatically the next time Anki is reachable; you can also hit "Send all" under **Settings → Card creation → Pending cards**. To collect a batch and send it in one go, turn on "Batch mining".

Two more ways to mine on a device without Anki:

- **Hand cards to another device**: once your phone is paired through [Fushi Interconnect](/faq/interconnect.en), turn on "Mine to Fushi Interconnect server" and cards go into your computer's Anki; while the computer is off they wait on the phone and are delivered once it's reachable. With cloud sync (Google Drive, WebDAV and so on), you can instead turn on "Receive cards from other devices" on the device that has Anki, and cards mined elsewhere are handed to it through sync.
- **Sync straight to an Anki server**: **Settings → Card creation → Anki sync (no Anki needed)** — turn on "Sync cards straight to Anki", enter your self-hosted sync server and account, then "Sign in and download collection". Leaving the server empty means AnkiWeb — but AnkiWeb's terms only allow official clients to sync; Fushi identifies itself honestly, so AnkiWeb may refuse the connection or act against your account. A self-hosted sync server has no such restriction.

## How do I switch back to Fushi review?

Fushi has its own spaced-repetition review (the **Review** tab). Pick **Fushi review** as the "Mining target" under **Settings → Card creation** and cards go straight into Fushi's own decks. It works on all five platforms, imports Anki `.apkg` / `.colpkg` files and exports `.apkg`; see [Can I review without Anki?](/faq/srs.en).
