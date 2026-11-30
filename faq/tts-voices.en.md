---
title: "Which voice should read aloud? How do I install on-device TTS engines like GPT-SoVITS, Irodori-TTS and VOICEVOX?"
description: "Fushi's book read-aloud, voiced manga and card pronunciation fallback share one list of \"Read-aloud voices\": the system voice (all five platforms, works offline), online services from Microsoft and Google, and external services running on your computer or LAN. On a computer Fushi can also set up local GPT-SoVITS (Windows only, package about 11 GB), Irodori-TTS (Windows / Apple-silicon Mac / Linux, 2–6 GB environment plus a model of about 3.5 GB), VOICEVOX (about 1.8 GB) and AivisSpeech (about 200–330 MB) in one step."
category: "Books"
order: 60.5
date: 2026-11-30
lang: en
---

When you have a book but no human-narrated audiobook, Fushi can read it to you with speech synthesis (TTS): in the reader tap **Listen** → **Read aloud from here**. The current sentence is highlighted and the pages follow along, and just like a recorded audiobook you can tap words to look them up and mine cards. The "voices" that read aloud are one app-wide list, and the same voices are used by **Make audiobook**, [voiced manga](/faq/voiced-manga.en), and the [pronunciation fallback for cards](/faq/word-audio.en) when a word has no recorded audio.

You manage the list under **Settings → On-device models → Speech synthesis (TTS) → Read-aloud voices** (the **Read-aloud voices** entry in the reader's **Listen** menu opens the same page). Tap **Add voice** and pick a kind in "Choose a speech service"; after creating the voice, tap **Play a test** on its edit page, and once you like it tap **Use for reading aloud**.

## Three kinds of voice

| Kind | What it is | Good for |
|---|---|---|
| **System voice** | The voice built into this device, works offline. Available on all five platforms; which voices you get and how good they sound depends on the voices installed in the system | Getting started without installing anything |
| **Online service** | **Microsoft Edge**, **Microsoft Translator** and **Google Translate** need no key; **Microsoft Azure** and **Google Cloud** need your own key. They need a connection, and the text being read is sent to that service | A more natural voice than the system one on a phone |
| **External service** | A speech service running on this computer or your LAN; just enter its address | You already run your own speech service, or want to clone a particular voice |

After creating an external-service voice, choose which one it is under **Service** on its edit page. Fushi has these built in:

- **GPT-SoVITS** (default address `http://127.0.0.1:9880`), **Irodori studio**, **Irodori-TTS (official server)** (default `:8088`);
- VOICEVOX-compatible engines: **VOICEVOX**, **AivisSpeech**, **SHAREVOX** (other compatible engines work by changing the address);
- **Unsloth Studio**: a local Unsloth Studio with a text-to-speech model and your saved cloned voices (default `http://127.0.0.1:8888`);
- **OpenAI-compatible speech API**: local or self-hosted servers with `/v1/audio/speech`, such as VPTTS (default `http://127.0.0.1:8000`);
- **Custom HTTP API**: any self-hosted TTS that none of the above fits (GPT-SoVITS forks and the like), with the placeholders `{text}` `{lang}` `{speed}` `{api_key}`;
- **VOICEPEAK**: paid software, computers only. Fushi can't download it for you: buy and install it from the official site, then tap **Find installed VOICEPEAK**, or choose voicepeak.exe yourself.

## Setting up a local engine on a computer in one step

If you'd rather not set up a service yourself, Fushi can install four local engines on a computer in one step: it downloads from the official source, extracts and configures everything, with no command line. Once installed, the engine starts automatically when reading aloud and stops when Fushi exits. There are two ways in:

- At the top of "Choose a speech service" (the dialog **Add voice** opens) you'll find "Set up GPT-SoVITS on this computer", "Set up Irodori-TTS on this computer", "Set up VOICEVOX on this computer" and "Set up AivisSpeech on this computer" (entries this computer can't run don't appear);
- **Settings → On-device models → Speech synthesis (TTS)** also has **Local GPT-SoVITS** and **Local Irodori-TTS** rows that show whether they're installed and whether the service is running.

Android and iOS don't have these. On a phone, use the system voice, an online service, or a service you run yourself on another machine on your LAN.

| Engine | Platforms | Download and space | Hardware |
|---|---|---|---|
| **Local GPT-SoVITS** | Windows only | Official package about 11 GB, about 19 GB once extracted; needs about 30 GB free, the download is deleted after extraction | NVIDIA graphics card; without one it runs on the CPU, which is much slower |
| **Local Irodori-TTS** | 64-bit Windows, Apple-silicon Mac, 64-bit Linux | Its own Python and PyTorch (2–6 GB) plus the v4.1 model (about 3.5 GB); needs about 6–12 GB free | NVIDIA GPU (CUDA 12.8), AMD GPU (ROCm, Linux only), Apple silicon (Metal) or CPU |
| **Local VOICEVOX** | 64-bit Windows, Apple-silicon Mac, Linux (x64 / ARM64) | Official engine 0.26.0, about 1.8 GB; the NVIDIA build about 3.3 GB | Runs on the CPU; DirectML (any graphics card) on Windows, NVIDIA graphics card (CUDA) on Windows and x64 Linux |
| **Local AivisSpeech** | 64-bit Windows, Apple-silicon Mac, Linux (x64 / ARM64) | Official engine 1.2.0, about 200–330 MB depending on the platform; the first start also downloads the default voice model | CPU |

What each one is like:

- **GPT-SoVITS**: once installed, a 3–10 second voice sample is all it needs to read in that voice. The setup page detects your **Graphics card** and picks the **Package edition** to match (**Standard** or **RTX 50 series**); under **Download source** you can switch between **Hugging Face (official)** and **ModelScope (mirror in mainland China)**. If you've already downloaded and extracted the package yourself, tap **Use an extracted package** and choose that folder (it must contain runtime and api_v2.py) to skip the download.
- **Irodori-TTS**: upload a clean clip of one speaker (a few seconds up to two minutes) and it reads in that voice, or describe a voice in words; without an upload the built-in voice "none" reads too. The **Compute backend** defaults to CUDA when an NVIDIA card is detected and to the CPU otherwise (shown as Apple silicon (Metal) on a Mac). There are three **Model** choices: **v4.1 Small (best quality)**, **v4.1 Small MF (several times faster, good for CPU)** and **v4 Large (voice packs and offline production; about 13 GB, needs a GPU with plenty of VRAM)**. **Download source** can be **Hugging Face (official)** or **hf-mirror.com (mirror in mainland China)**.
- **VOICEVOX**: free Japanese character voices; after setup, pick a character and style and play a test. Each character has its own terms of use, and when you publish generated audio you must credit it as "VOICEVOX:character name".
- **AivisSpeech**: also free Japanese voices; each voice model has its own license, so check it before publishing generated audio.

Once installed, tap **Create a voice with this service** on the setup page and a voice pointing at the local service appears in your read-aloud voices. The first start loads the models and can take a minute or two. To get rid of an engine, tap **Delete local GPT-SoVITS** on its setup page (the others are "Delete local Irodori-TTS" and so on): it stops the service and deletes the whole install folder. If you pointed GPT-SoVITS at a package you extracted yourself, **Stop using this package** only makes Fushi forget it and deletes no files.

## Where to find the install log

The button on the setup page is **Download and install**. You can **Cancel** a download, and tapping **Download and install** again after an interruption resumes where it left off.

- **Local Irodori-TTS / VOICEVOX / AivisSpeech**: right below **Download and install** is an **Install log** row. It opens a log window you can select and copy from, with the newest output at the bottom. When installation fails, a red message appears on the page and the actual error text is in the install log.
- **Local GPT-SoVITS**: its setup page has no install log; a failure only shows the red message (see the table below).
- If the service won't start after installation ("The service stopped while starting. Check the log." or "The service did not become ready in time. Check the log."), look at **Service log** on the installed page; all four engines have it.

## What the install failure messages mean

| Message | What it means and what to do |
|---|---|
| The download failed. Check your network or switch the download source and try again; it resumes where it stopped. | A dropped connection, a timeout, or an HTTPS connection that couldn't be established all end up here. Retrying continues the download; GPT-SoVITS and Irodori-TTS can also switch to another **Download source**. VOICEVOX and AivisSpeech only download from the official GitHub releases, so there's no source to switch to. |
| The downloaded file failed verification and was deleted. Please try again. | The file finished downloading but its checksum didn't match (damaged or altered on the way). It has been deleted; just download again. |
| Cannot write to the install location | The install folder isn't writable or is in use; choose another **Install location**. |
| Extraction failed. Make sure the disk has enough free space. | Usually not enough space; free up what the table above lists and try again. |
| This version of Windows cannot extract 7z archives… | GPT-SoVITS extracts with a tool built into Windows, and older versions lack it: update Windows, or extract the package yourself and choose **Use an extracted package**. |
| No tool to unpack the package was found… | VOICEVOX / AivisSpeech: on Linux install unzip (VOICEVOX) or p7zip (AivisSpeech); on Windows, update the system. |
| Setting up the Python environment failed. Check the install log and try again. | Irodori-TTS hit an error installing its own Python and PyTorch; the reason is in the **Install log**. |
| This computer is not supported / There is no official package for this platform | This computer's system or architecture isn't in the table above (for example Windows on ARM). |

If the download keeps failing and the error mentions a certificate or a handshake, see [a model or local TTS engine won't download](/faq/model-download.en).

## Which one to pick

- **Just start listening**: the system voice or **Microsoft Edge**, nothing to set up;
- **Japanese character voices on a modest computer**: VOICEVOX or AivisSpeech — small downloads that run on the CPU;
- **Reading in one particular voice**: GPT-SoVITS (Windows + NVIDIA card) or Irodori-TTS — a voice sample is enough to clone it;
- **Producing a whole book or manga volume offline with the best quality**: Irodori-TTS's v4 Large with voice packs, but it needs a discrete GPU with plenty of VRAM, and a full volume can take hours.

Fushi ships no character voices; every voice comes from an engine you set up or connect yourself. If you don't have Fushi yet, get it from the [download page](/download).
