---
title: "I can't follow yet — how do I use a secondary (bilingual) subtitle, and when do I turn it off?"
description: "Primary subtitle in Japanese for tapping words; a second track in your native language as a reference, blurred, revealed on hover only when you're lost. Once you can follow the plot, hide the secondary track; later blur the primary one too to train listening. In Fushi's player the obscure settings live under \"Settings → Video → Subtitles → Listening practice\" and in the player's settings panel."
category: "Video"
order: 81
date: 2026-11-30
lang: en
---

Immersion only works if you're watching something you can actually get through. At the very start you understand nothing, and forcing it just makes you quit; watching with native-language subtitles all the way teaches nothing either — your eyes read your own language without you noticing. Fushi's answer is **two subtitle tracks with different jobs**:

- **Primary subtitle**: Japanese. Tappable, mineable — the track you *learn* from;
- **Secondary subtitle**: English (or Chinese), a **reference track** only, blurred by default, glanced at when needed.

## Attaching a secondary subtitle

The player's subtitle menu has a **Secondary subtitle** entry next to the primary one; pick a track in another language — an external file in the same folder or an embedded track in the mkv both work. (Fansub "bilingual" ASS files usually put both languages in one track; use those as the primary and leave the secondary empty.)

The secondary track has its own:

- **vertical position** (usually above the primary subtitle or at the top of the screen);
- **sync offset**: "Secondary subtitle sync" follows the primary track's offset by default and can be set separately when the two come from different releases ([subtitles out of sync](/faq/subtitle-sync.en)).

To load a native-language secondary track automatically every time, enter that language in "Default secondary subtitle languages" under **Settings → Video → Subtitles → Track selection** (empty = no secondary subtitle by default).

## Four steps down

| Stage | Primary (Japanese) | Secondary (native) | What you're training |
|---|---|---|---|
| 1. Just starting | Shown | **Blurred**, reveal on hover / tap | Follow the plot from Japanese subtitles + lookups, glance at the translation when stuck |
| 2. Mostly following | Shown | **Hidden** | Japanese subtitles only; look up unknowns, mine the worthwhile ones |
| 3. Subtitles read smoothly | **Blurred**, reveal on pause / hover | Hidden | Listening — check the subtitle only when you didn't catch it |
| 4. Listening smoothly | Hidden | Hidden | Pure listening, occasionally verify in the subtitle list |

The settings live under **Settings → Video → Subtitles → Listening practice** (also in the player's settings panel): "Obscure subtitles" for the primary track and "Obscure secondary subtitle" for the secondary each offer off / blur / hide; two separate switches, "Primary: reveal when paused or hovered" and "Secondary: reveal when paused or hovered", decide whether a blurred subtitle shows temporarily when you pause, look up, hover (desktop) or tap (mobile). During playback the shortcuts **Cycle secondary subtitle obscure** and **Hide secondary subtitle** switch on the fly.

Don't follow the table rigidly: the first episodes of a show at stage 1, drifting into stage 2 as you go, then back a step for a harder show — all normal.

## A few principles

- **Glance at the secondary track, don't read it.** It's for checking the plot, not for reading; if you catch yourself reading whole sentences in your own language, hide it.
- **Turn it off as soon as you can.** The earlier the native-language crutch goes, the faster you progress; the point of the blur is that looking costs you a deliberate action.
- **Don't rush to drop the primary subtitle.** Watching with Japanese subtitles is the stage with the most input, and lookups and mining depend on it; only consider it at stage 3.
- **No translation available? Fine.** The secondary track is optional — with Japanese subtitles only, start at stage 2 and rely on lookups.

## Common situations

- **No track to choose in the secondary menu**: there's no second-language subtitle file in the folder and the mkv has a single track; find one on [Jimaku](https://jimaku.cc) or similar, or just go without.
- **The two tracks don't line up**: give the secondary track its own offset with "Secondary subtitle sync".
- **It's blurred but shows whenever I pause**: that's the "reveal when paused or hovered" switch doing its job — turn it off for that track to keep it blurred no matter what.
