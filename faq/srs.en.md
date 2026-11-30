---
title: "What is Fushi review? Can I review without Anki?"
description: "Fushi's built-in spaced repetition (the \"Review\" tab) is the recommended default way to review: decks, RWKV / FSRS-7 scheduling and sync across devices. Cards you mine go straight into review with no Anki install, and you can import Anki .apkg / .colpkg packages and CSV / TSV / TXT files. Included in stable releases since 3.4.0; Anki remains available as an alternative."
category: "Review & card creation"
order: 55.5
date: 2026-11-30
lang: en
---

Yes. Fushi has its own spaced repetition, the **Review** tab in the navigation bar: cards you mine while looking words up go straight into its decks and are scheduled with RWKV by default (you can switch a deck to FSRS-7 in its settings). No Anki install and no setup needed.

**Fushi review is the recommended default.** Anki still works, for people who already use it or specifically want to review in AnkiDroid / AnkiMobile / desktop Anki — see "If you'd rather keep using Anki" at the end.

## Which builds have it?

**Stable releases have it since 3.4.0**, on all five platforms (iOS included).

- **Fresh install**: onboarding has a "How you review" step, and **Fushi review** is the first option. Choosing it turns the module on and makes it your mining target; only "Use Anki instead…" switches to Anki, and the next step then connects Anki and picks a deck and note type (see [How do I connect Anki?](/faq/anki.en)).
- **Upgraded from an older version**: the Review module starts switched off; turn on "Review" under **Settings → Navigation and home → Feature modules**.

## What changes when upgrading from 3.3 to 3.4?

- **Review library upgrade (protocol 4)**: on first launch your review library is converted once to the new format; cards, history and settings are kept. Once any 3.4 device syncs with a sync location, older versions stop syncing there, and older versions cannot open the converted library — **update every device and the Fushi server together**.
- **Review gestures changed**: swipe down undoes; on the answer side swipe left is Good and swipe right is Again; tapping no longer flips the card. Custom bindings are kept.
- **Daily limits now count reviews by default**: decks that counted cards get a one-time prompt, where "Keep counting cards" keeps the old behaviour.
- **RWKV model change**: the default model is now sm98; RWKV decks download the new weights and replay your history once.

## What does it do?

- **Works out of the box**: a default deck and the "Fushi Card" note type are ready, and the sentence, screenshot and audio from mining go onto the card as usual.
- **RWKV scheduling (default)**: a neural network estimates from your whole review history how well you still remember each card right now; a small model is downloaded on first use. A deck's **Scheduling algorithm** can be switched to **FSRS-7**, which optimizes its parameters from your own review history. If you'd rather not have four buttons, turn on "Hide 'Hard' and 'Easy' buttons".
- **Display order and daily limits**: a deck's **Display order** can be customized, mixing reviews and new cards; the **Limit unit** of **Reviews per day** can be Reviews, Cards or Minutes.
- **New cards by frequency**: set a deck's **New card order** to "By frequency" and common words come first (using the frequency rank stored on the card when it was mined).
- **"Generate with TTS" for audio fields**: when a card has no audio, you can synthesize it while editing the note.
- **Look words up on the review card**; the card follows your current design system.
- **Sync across devices**: decks and review progress travel with sync, so you can review on your phone and mine on your computer; if both sides changed the same card, a conflict page lets you choose. The review home also lists deck trees from paired devices, and the [Fushi server](/faq/server.en) can run Fushi review too (remote review, RWKV scheduling).
- **Statistics**: the statistics center has a "Review" tab, including model calibration and UM+ charts.
- **Backups**: review data is **backed up automatically** after changes, and you can "Restore to this point". Backups stay on the device, so save a copy of the important ones elsewhere.

## Where do mined cards go?

**Settings → Card creation → Mining target** is one or the other: **Fushi review** (recommended) or **Anki**. A card goes to only one of them; the lookup popup's top bar can switch it on the spot.

## I already have lots of cards in Anki, or a word list

Use **Import** on the deck list of the Review tab and pick an `.apkg` exported from Anki, or a whole-collection `.colpkg`:

- choose whether to import scheduling (review history, due dates) and the deck preset configuration;
- Anki would replace its entire collection with a `.colpkg`; **Fushi merges it instead** and never deletes or replaces the cards you already have;
- review history of cards you already deleted in Anki is kept as well;
- your own word lists can be imported from **CSV / TSV / TXT**, mapping each column to a note field;
- the other way round, **Export (.apkg)** takes your cards back to Anki.

## If you'd rather keep using Anki

You can; Anki is now the alternative. Set (or leave) the mining target on **Anki**, or simply don't turn the Review module on, and everything works as before. You can also import your cards into Fushi review at any time, as in the previous section. See [How do I connect Anki?](/faq/anki.en) and [How do I use Anki?](/faq/anki-basics.en).
