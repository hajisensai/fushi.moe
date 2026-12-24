---
title: "My anime / video has no Japanese subtitles — can speech recognition generate them?"
description: "Yes. Subtitle menu → \"Subtitle workbench\" → \"Generate subtitles\" in Fushi's player runs an on-device speech model over the whole episode and produces text subtitles you can tap to look up words and mine Anki cards from. Nothing is uploaded; the first run downloads a model (about 625 MB for the Japanese video model), and it works on all five platforms — not only on local videos but also on online streams, web videos, DVD / Blu-ray and files outside the library."
category: "Video"
order: 83
date: 2026-11-30
lang: en
---

The ideal combination for learning Japanese from anime is "raw video + Japanese subtitles": subtitles you can tap for lookups and mine into cards that carry the line's original audio and picture. But plenty of videos have no Japanese subtitles anywhere — obscure older shows, dramas, variety shows, interviews saved from YouTube, lectures you recorded yourself. Fushi's answer is to let the device "listen" itself: an on-device speech recognition (ASR) model turns the whole episode's dialogue into a timed text subtitle, which you then use like any external subtitle.

The short answer: **it works, it runs entirely on your device, and no audio is uploaded**; the cost is a model download the first time, some waiting per episode, and accuracy below a human-made subtitle. If a ready-made subtitle exists, [find that first](/faq/subtitle-download.en) — it's faster and more accurate; transcribe when there's nothing to find.

## Generating subtitles from the player

1. Open the video, go to the player's **subtitle** menu (the subtitle-track group) and tap **Subtitle workbench**. Since 3.4.0 this is a full-screen page on all five platforms: one side is reference material (the current frame, a line-by-line table of the whole subtitle, other-language subtitles at the same moment), the other side holds the tools.
2. At the top of the tools is **Generate subtitles**, with its options embedded right in the workbench:
   - **Target**: the current episode;
   - **Save subtitle file**: on by default; it writes `<video name>.<language>.srt` next to the video so other players can use it too (for online streams, discs and other sources it can't write next to, it goes into Fushi's own subtitle folder);
   - **Language**: only **Japanese** and **Mandarin**; Fushi preselects one from the video's content language, audio-track tags or scraped metadata;
   - **Speech model**: whether this language's video speech model is downloaded; if it isn't, tap **Download model**;
   - **Segmentation**: see "What does MOSS under 'Japanese video subtitles' do?" below;
   - **AI proofreading**: see below.
3. Tap **Start**. The panel shows progress stage by stage; you can **Cancel** mid-way, and **Continue** later picks up from the steps already finished.
4. When it finishes, the subtitle is attached and selected as an external subtitle, and a new entry appears in the subtitle-track list. Tap a word on the subtitle to look it up, tap the plus to [make a card](/faq/first-card.en).

In a few cases (for example when the audio of the current Blu-ray title can't be read) the workbench shows no embedded options, only a **Generate subtitles** row; tapping it explains why, or opens the transcription panel described below directly.

### Not Japanese or Mandarin? Turn off "Save subtitle file"

With **Save subtitle file** off, Generate subtitles keeps only **Target**, **Save subtitle file** and **AI proofreading**, and **Start** opens the **On-device transcription** panel. This route is for use inside Fushi and supports more speech languages and engines; afterwards you can still save a file with **Export subtitle file** in the transcription panel:

- **Speech language**: the language spoken in the video. Picking the wrong language produces gibberish and is the most common cause of failure;
- **Model**: each language has a default model; the dropdown says whether it's "Dedicated — most accurate for this language" or multilingual, whether it suits phones or desktops, and how big the download is;
- **Acceleration**: "Auto" by default, or "CPU only".

If the model isn't downloaded yet, tap **Download model**, then **Start transcription**. The panel shows progress, elapsed time, estimated time left and the speed relative to real time. You can **Pause** mid-way; progress is saved at checkpoints, and **Resume transcription** later picks up where it stopped instead of starting over. The generated subtitle is saved per episode, so it's still there the next time you open it.

The transcription panel's model list also has **Cloud (Whisper API)**: it uploads the audio to the provider you assigned to "Cloud transcription" in "Settings › AI", which bills you for it; if you don't pick it, no audio is uploaded.

**AI proofreading** is optional. With Save subtitle file on, it first builds a glossary of the work's proper names, then fixes names and misheard words and adds punctuation; with saving off, AI fixes typos and punctuation after transcription. Neither changes the line count or timing; both send the recognised text to the provider you assigned to "Subtitle proofreading" in "Settings › AI", and explain what they send the first time you turn them on; leave it off and nothing is uploaded.

Which videos work: every local video file; since 3.4.0 also online streams, videos playing in web pages, DVD / Blu-ray discs and files that aren't in the library — Fushi fetches the episode's full audio and generates the subtitle locally.

When you watch a video from another device over [Fushi Interconnect](/faq/interconnect.en), there are two cases:

- **Save subtitle file on** (the default): the whole generation runs on the host that has the video, and the panel says "Runs on `<host>`". The speech model, MOSS and AI proofreading are the host's (AI proofreading uses the provider assigned to "Subtitle proofreading" on the host); the subtitle is written next to the video on the host, then fetched back and attached as an external subtitle on your side. If the host's Fushi is too old, the panel asks you to update the host first.
- **Save subtitle file off**: the host cuts out the episode's full current audio track and sends it over, and it's transcribed in the transcription panel on this device.

Also, wherever the video is, when a paired Interconnect host offers transcription, the transcription panel gains a **Run on** choice: **This device** or "`<host>` (interconnect host)", which hands the audio to that host to transcribe.

## Other tools in the subtitle workbench

- **Extract Japanese from bilingual subtitles**: if all you have is a Chinese–Japanese bilingual subtitle, it saves just the Japanese lines as a new subtitle and switches to it, leaving the original alone;
- **Retime with speech model**: times every line to its audio, see "Retime" below;
- **Align to embedded subtitles**: aligns an external subtitle to the video's own text subtitle track.

If burned-in Chinese subtitles are in the way, the "Subtitle mask" in the "Burned-in subtitles" group of **Settings → Video → Subtitles** can cover them; with the **Smart** positioning mode it uses on-device OCR to find the burned-in text and covers it only while text is on screen, and Fushi's own subtitles still show above the mask.

## How big are the models and where do they live

Models are split by language; you only download the ones you use:

- **Japanese** video uses NVIDIA Parakeet TDT-CTC 0.6B ja, a dedicated Japanese model: on anime and other audio mixed with music and sound effects, its reading error rate is roughly half of ReazonSpeech's. Phones and computers without a usable GPU run the int8-quantized version, about 625 MB; on Windows with a GPU that has at least 4 GB of video memory the fp32 version is used, about 2.5 GB. ReazonSpeech's k2-v2 (about 160 MB as int8) is the Japanese model for clean speech such as audiobooks.
- **English, Mandarin, Cantonese, Korean, Russian, Vietnamese and Thai** each have a dedicated model.
- **German, Spanish, French, Italian, Dutch, Portuguese, Turkish, Indonesian and Arabic** share one multilingual model (Omnilingual, on the order of 1 GB) — wide coverage, but less accurate per language than a dedicated model; the transcription panel marks it "Large — best on a desktop GPU".

Downloaded models are managed under **Settings → On-device models → Speech recognition models**: each language shows whether it's downloaded and how much space it takes, how much it needs, or that it's partially downloaded. Delete the ones you don't use to free space; you'll be prompted to download again the next time you transcribe that language. If a model file got corrupted and can't be read, Fushi removes it automatically and asks you to download it again. If a download fails or never finishes, see [a model won't download](/faq/model-download.en).

If you like tinkering with models, the transcription panel also offers **Add a local model…**: pick a folder containing a sherpa-onnx export (the encoder / decoder / joiner trio, or a single CTC model, plus tokens.txt). The files stay where they are and aren't copied.

## How long does an episode take

It depends on the device and acceleration. Roughly:

- **Windows with a dedicated GPU**: Auto runs the fp32 model on the GPU (DirectML), the fastest combination. The transcription panel says "Running on …" so you can see whether the GPU or the CPU is in use, and tells you when the GPU wasn't available and it fell back to the CPU;
- **macOS / Windows without a GPU / Linux**: Auto uses int8 on the CPU, which is quick enough. macOS also offers a **CoreML (FP32)** acceleration option, but in testing it wasn't necessarily faster than the CPU on the Japanese model, so it isn't the default;
- **Android / iOS**: the light Japanese model runs on phones too, but noticeably slower and with more battery drain and heat — plug in and let it run. The large multilingual model is marked "Large — runs on phones, but slowly".

The "×N speed" figure on the transcription panel is the current speed relative to the audio's duration; one glance tells you how long you'll wait.

On iOS 26 / macOS 26 the model list also has **System speech (Apple)**: it uses the system's own speech model instead of downloading Fushi's, though the first time you use a language the system still downloads its own language assets (kept by the system and shared between apps). This engine can't pause mid-file; stopping discards the current file's progress.

## How accurate is it, and when does it get worse

Speech recognition isn't human transcription — set your expectations accordingly:

- Scenes with **clear dialogue and quiet music** (slice-of-life anime, dramas, interviews, podcast-style content) come out accurate; everyday vocabulary is basically right and more than good enough for lookups and mining;
- Scenes with **heavy music and sound effects** (battles, OP / ED, insert songs) tend to drop lines or get characters wrong;
- **Overlapping speech, shouting, dialects and mumbling** also suffer;
- Names, proper nouns and invented words are often written as a homophone — you couldn't look those up anyway, so it matters little;
- Don't expect much from songs.

Practical tips:

- **Pick the right language** — the wrong one is the usual reason for "it came out as gibberish";
- On Blu-rays / films with several audio tracks, switch the player to the Japanese track first; Fushi transcribes the currently selected audio track;
- Before mining, check that the line matches what you heard; if there's a wrong character, fix it in the card editor before saving rather than memorizing a recognition error;
- Lines in a generated subtitle are cut by speech pauses, so their lengths differ from a human-made subtitle — that's normal.

## What does MOSS under "Japanese video subtitles" do?

Before the speech model can transcribe an episode, the audio has to be cut into short pieces. This step is called **segmentation**. You choose how it's done under **Settings → On-device models → Japanese video subtitles**, and the generate panel has the same **Segmentation** choice:

- **Sliding window**: cuts the audio into fixed 15-second windows. It works on every device, but the cuts ignore who is speaking and where a sentence ends;
- **MOSS**: a separate model, MOSS-Transcribe-Diarize (run through audio.cpp), listens to the whole episode first and splits it into sentences labelled by speaker; the Japanese video model, Parakeet, then transcribes them one by one. The text MOSS heard itself is kept as a second draft that AI proofreading compares against when it's on;
- **Auto** (the default): uses MOSS when this computer can run it and the MOSS files are already downloaded, otherwise the sliding window, and the panel says why MOSS wasn't used (for example "MOSS not available: the MOSS model is not downloaded"). If you pick **MOSS** explicitly and it can't run, generation stops with an error instead of quietly falling back.

MOSS isn't limited to Japanese: it segments both choices under **Language** in the generate panel, **Japanese** and **Mandarin**. For Mandarin, the lines MOSS cuts are transcribed by the X-ASR zipformer model instead of Parakeet.

Why it's worth it: in tests on 12 anime episodes, switching from the sliding window to MOSS segmentation was the biggest single accuracy gain (the reading error rate before AI proofreading dropped from about 14% to about 11%), and lines break where the dialogue does.

Which devices can use it:

- **Windows with an NVIDIA graphics card**: RTX 20 series or newer with driver R580 or newer; Auto runs it on CUDA;
- **Linux (x64)**: when a GPU is detected, Auto runs it on Vulkan;
- On Windows with an AMD or Intel graphics card you can pick Vulkan manually under **MOSS backend** (not tested), or CPU;
- **macOS, Android and iOS** don't have MOSS and always use the sliding window. When the generation runs on a paired host (the panel says "Runs on …"), whether MOSS is used depends on that host's graphics card.

MOSS is a separate download and doesn't come with the speech recognition model: tap **Download MOSS** under **Settings → On-device models → Japanese video subtitles**, or under **Segmentation** in the generate panel. On Windows with CUDA it's about 2 GB including the CUDA runtime; with Vulkan or CPU about 1.2 GB. If you stop using it, **Delete MOSS files** frees the space.

## Already have a subtitle that's just out of sync? Use "Retime"

If you have a Japanese subtitle whose timing doesn't match this version of the video (BD vs. WEB cuts, or a frame-rate difference that drifts further over time), you don't need to transcribe from scratch. **Retime with speech model** in the subtitle workbench listens to the episode and uses the recognition as a reference to correct each line's timing — **without changing a single character of the text or its order** — and saves the result as a new subtitle, leaving the original file untouched. If only a few lines match, it tells you to check the spoken language and whether this subtitle belongs to this episode. More ways to fix timing: [subtitles don't line up with the picture](/faq/subtitle-sync.en).

## Audiobooks use the same transcription

The same on-device transcription also powers audiobooks: when importing an audiobook you can generate subtitles on device, which are then aligned with the text for line-by-line highlighting — see [how audiobooks work](/faq/audiobook.en).

If you don't have Fushi yet, get it from the [download page](/download); on-device transcription works on Android, iOS, Windows, macOS (Apple Silicon) and Linux.
