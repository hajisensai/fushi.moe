---
title: "What is voiced manga? How do I turn a manga volume into a multi-voice audio version in Fushi and listen while I read?"
description: "Voiced manga is new in Fushi 3.4: long-press a local manga volume on the shelf and open the \"Audio manga workbench\". It runs OCR on the dialogue, has AI read the pages to tag who says each line, lets you assign a TTS voice to each character, and generates the whole volume, which you can then review and redo line by line. Lines can also reuse a matching audiobook of the same work or be cut from a drama CD / anime audio track. Then press \"Read aloud\" in the manga reader to listen while you read, and cards you mine carry the voiced line. It works on all five platforms; AI tagging needs your own AI provider with an image-capable model."
category: "Manga"
order: 74
date: 2026-11-30
lang: en
---

Voiced manga turns a manga volume into an **audio version**. Playback moves page by page and highlights each speech bubble as it is read. Different characters get different voices, and pages with no dialogue stay on screen for a moment so you can look at the art. Once it's made, you can listen while you read. Words in the lines still look up when you tap them and can be mined, and the card carries that line's voice audio.

This is new in 3.4. To open it, go to the shelf and **long-press (or right-click) a manga volume → "Audio manga workbench"**. On desktop, the quick view in the manga sidebar also shows an "Add audio" button for volumes that have no audio yet, and it opens the same workbench.

## What you need first

| What | Notes |
|---|---|
| **A local manga volume** | Only **local volumes** work (see [importing local manga](/faq/manga-local.en)). Online chapters that aren't downloaded can't be voiced. |
| **The dialogue text (OCR)** | The first step of the workbench runs OCR over the whole volume and skips pages that are already done. If recognition is poor, see [when manga OCR misreads](/faq/manga-ocr-tips.en). |
| **An AI provider** (only for the "AI tagging + synthesis" route) | Set up a provider under **Settings → AI** and assign it to the "Manga audio direction" feature. The model must accept images. When it tags a volume, Fushi sends every page that has text to that provider as a downscaled JPEG, along with the OCR text, and the provider bills you at its own rates. Fushi asks for your consent the first time and shows a rough request count before each run. If you decline, nothing is uploaded. |
| **TTS voices** (only for synthesis) | These are the same voices the audiobook read-aloud uses: the system voice, online services such as Microsoft Edge, and services running on your own machine or LAN such as VOICEVOX, GPT-SoVITS or Irodori-TTS. On a computer, Fushi can also install Irodori-TTS for you in one step (64-bit Windows, Apple-silicon Mac or 64-bit Linux). How the engines differ and how to install them: [read-aloud voices and local TTS engines](/faq/tts-voices.en). |

The workbench itself runs on Windows, macOS, Linux, Android and iOS. Which voices you can use depends on the platform. Local Irodori-TTS is desktop-only, so phones usually rely on the system voice, online voices, or a service running on another machine on the LAN.

## Three ways to give a volume a voice

You can pick a different route for each work:

1. **AI tagging + synthesis**: the general route, covered in detail in the next section.
2. **Reuse an audiobook**: if the original novel's audiobook is in your library and aligned, add it under "Audiobook source" → "Add audiobook". Fushi looks for each manga line in the novel and uses that stretch of the recording for every line it finds. The "Audio source policy" has three settings: **Audiobook first** (use the recording where found and synthesize the rest), **Audiobook only** (lines that aren't found stay silent) and **Synthesize only**. With the local Irodori engine installed, synthesized lines use the audiobook narrator's voice. This route also needs a performance script, so tag the volume first.
3. **Drama / anime audio track**: under "Drama / anime audio track", add drama-CD tracks or anime videos in playback order and press "Transcribe and match". Fushi transcribes the speech on your device and matches it to the volume page by page, so the pages turn by themselves during playback. Parts that don't match still play, just without highlighting. This route needs the on-device speech recognition model (downloaded in Settings the first time) and FFmpeg, but **no AI provider**.

"Import manga audio", in the workbench and in the book card menu, registers a finished audio manifest you already have.

## AI tagging + synthesis, step by step

The workbench shows four steps, in a side rail on wide screens or across the top on narrow ones, each with its current progress:

1. **Recognize lines**: OCR for the whole volume. It keeps running in the background if you leave the page.
2. **Performance script**: press "Annotate this volume". The AI looks at the page images and marks each line's **speaker**, **type** (narration, thought, spoken, shout, mutter, skip…), **tone** and **reading order**. OCR often returns text blocks out of reading order, and this step puts them back in order. Sound effects and handwritten asides are marked as skip. For a series with several volumes, "Annotate the whole series" carries characters over from one volume to the next. Then use "Review lines on the page", which lists "unknown" speakers and lines the AI marked "Low confidence" first, and fix speakers against the original page. **Lines you edit are kept when the volume is re-annotated.**
3. **Characters & voices**: press "Assign voices" and choose a voice for each character, including the narration. Choices are saved for the **whole series** by default, so later volumes pick them up automatically. Turn on "This volume only" to change only the current volume.
4. **Preview & export**: press "Generate this volume" to synthesize it all, or "Run whole series". Afterwards, play the lines one by one in the studio.

### Reviewing and redoing single lines

- **A line sounds wrong**: open "Edit this line's voice" to change the speaker, type, tone and intensity. You can also write a "Delivery note" (for example 「おずおずと」), which voices that accept instructions will act out, or use "Type what to read" to fix an OCR typo. Only that line is regenerated, not the whole volume.
- **You want a different take**: "New seed" generates a fresh version, which you can then "Keep" or "Revert".
- **Lines that failed to synthesize** are listed under "Unvoiced lines" and are silent in the finished audio for now. Use "Retry with another voice" (which goes through your "Retry voices" in order), "Choose a voice", or "Type the text".

Emotion is used during synthesis too. Voices with emotion control use it directly, and other voices express it by changing speed, pitch and volume.

## Listening and mining

- When the audio is ready, open the volume and press "**Read aloud**" in the reader toolbar. It plays the finished audio, starting from the page you're on. The playback bar has a scrubber and a "Follow pages" switch: turn it off to turn pages yourself without the audio jumping.
- Finished audio uses the same playback channel as audiobooks, so it keeps playing in the background.
- Look up and mine as usual while it plays. The card's sentence audio comes from that voiced line when one is available.

Without finished audio, "Read aloud" works as before: single-voice synthesis on the fly, with no workbench needed.

## Moving to another device: audio manga packages

"Export manga audio package" in the workbench bundles the page images, OCR, performance script, finished audio and series casting into one file. Run "Import manga audio package" on another device (from the workbench or the manga import dialog) and it plays right away, with nothing to regenerate. These packages are only meant for moving audio between **your own devices**.

## Common situations

- **"Assign an AI provider to manga audio direction in Settings › AI first"**: the feature has no AI assigned yet. See the table above.
- **"OCR was run again; the script has to be annotated again"**: the script is anchored to OCR text blocks. After you re-run recognition the block numbers change, so annotate again and then regenerate (your hand-edited lines are kept).
- **Generation is slow**: the speed depends entirely on the TTS engine. Online and system voices are quick. Local Irodori's large model sounds best but needs a discrete GPU with plenty of VRAM, and a full volume can take hours. Generation runs in a background queue, so you can do other things meanwhile.
- **Fushi ships no character voices**: all voices come from TTS engines or voice packs you set up yourself.
