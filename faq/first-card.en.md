---
title: "Fushi is installed — how do I mine cards while watching anime? From onboarding to the first card"
description: "Follow the onboarding wizard to install dictionaries (the recommended pack) and choose how you review (Fushi's built-in review by default, or Anki if you prefer), import or download anime into the video library, then tap words in the subtitles to look them up and tap the plus next to the definition to make a card with the sentence, a screenshot and the original audio. The flow is the same on Windows, macOS, Linux, Android and iOS."
category: "Review & card creation"
order: 58
date: 2026-11-30
lang: en
---

Many people get stuck at the same point after downloading Fushi: it's installed, but how do dictionaries, review and anime fit together? This walks the road from zero to the first card, using Japanese as the example.

## Step 0: finish the onboarding wizard

The wizard opens automatically on first launch and sets up a few things in order:

1. **What do you want to use Fushi for** — untick modules you won't use; they disappear from the navigation bar. Learning from anime? Video and Review are enough; you can change it any time.
2. **Recommended pack** — Japanese vocabulary, pitch-accent and frequency dictionaries plus local Japanese / English pronunciation libraries, about 9.5 GB. Install it if you're learning Japanese and skip picking dictionaries one by one.
3. **How you review** — where the cards go once made:
   - **Fushi review** (recommended, the first option): the built-in spaced repetition. No Anki, no setup; cards go straight to the "Review" tab and are scheduled with RWKV by default. See [What is Fushi review?](/faq/srs.en).
   - **If you'd rather keep using Anki**: tap "Use Anki instead…", which continues to the "Set up Anki" step. On desktop, install Anki with the [AnkiConnect](https://ankiweb.net/shared/info/2055492159) add-on and keep Anki open; Android uses AnkiDroid, iOS uses AnkiMobile. Once connected, "Create and use Lapis" sets up the deck in one tap; see [How do I connect Fushi to Anki?](/faq/anki.en).

You can change this later under "Mining target" in **Settings → Card creation**. Closed the wizard halfway and want to redo it? **Settings → General → Getting started guide**.

## Step 1: get anime into Fushi

Three ways:

- **Local files**: already have video and subtitle files? Just import them into the video library (works on all five platforms).
- **Media server**: if you run Jellyfin / Emby / Plex at home, connect and play from it; see [media servers](/faq/media-servers.en).
- **In-app download** (Windows, macOS, Linux, Android): first add your own BT site or Torznab indexer under **Settings → Online services → Resource indexers** (Fushi ships no BT sites), then find the work under **Browse → Discover**, hit "Search resources" and download a whole season in one go; it's added to the library automatically and plays while downloading; subscribe and new episodes arrive by themselves. libtorrent is built in, no separate download client needed; see [Stream or download anime?](/faq/anime-download.en). With AI set up, you can also just tell [AI download](/faq/ai-download.en) the title.

## Step 2: watch, and tap any word you don't know

Subtitles are tappable during playback. Tap a word and the dictionary entry pops up; a word in the definition you don't know either? Keep tapping — lookups nest. Close the popup and keep watching — no notes at this stage, and it's fine to skip whatever you don't understand. Immersion only works if you're watching something you actually like.

## Step 3: worth remembering? Tap the plus

Next to the definition is a plus. One tap and the card is made, carrying the place it was born:

- **the sentence**: the line of dialogue the word came from;
- **the picture**: a screenshot or a video clip of the line;
- **the audio**: that line of dialogue, plus the word's own pronunciation.

With Fushi review, cards go into its default deck (the "Fushi Card" note type); if you switched to Anki, they use the Lapis note type and go into the Anki you connected in step 0. When you review later you see not a lone word but the scene you watched it in.

## Which words deserve a card?

A rough but useful rule: **only one unknown word in the sentence.** A sentence you don't understand at all won't stick as a card either — skip it; a sentence that's off by exactly one word is the best card, because the context explains most of it already.

Fewer is better. Ten-odd new cards a day while you keep watching beats a hundred one day followed by not wanting to review the next; see [How many new cards a day?](/faq/cards-per-day.en).

## Next

- Why cards carry the sentence, picture and audio: [What is sentence mining?](/faq/sentence-mining.en)
- How reviews are scheduled and what target retention to use: [What is Fushi review?](/faq/srs.en), [What makes RWKV scheduling better?](/faq/rwkv.en)
- If you use Anki, what goes into each card field and how to restyle cards: [the Lapis template](/faq/lapis-template.en)
- The full immersion route (why immersion, kana, Kaishi 1.5k): [immersion guide](/immersion)
