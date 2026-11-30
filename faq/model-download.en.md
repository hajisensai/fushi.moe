---
title: "A speech recognition model, MOSS or a local TTS engine won't download — what now?"
description: "Tap download again and it resumes where it stopped; nothing starts over. The real reason is in the error text (speech recognition models, MOSS) or the install log (local Irodori-TTS, VOICEVOX, AivisSpeech). If the error mentions a certificate, a handshake or CERTIFICATE_VERIFY_FAILED, the usual causes are antivirus HTTPS / web scanning or a wrong system clock."
category: "Troubleshooting"
order: 312
date: 2026-11-30
lang: en
---

A few things in Fushi have to be downloaded to your device before they work: the [speech recognition models](/faq/asr-subtitles.en) for video subtitles and audiobook transcription, MOSS (the segmentation model for Japanese video subtitles), and the [local TTS engines you can set up in one step](/faq/tts-voices.en) (GPT-SoVITS, Irodori-TTS, VOICEVOX, AivisSpeech). They range from a few hundred MB to well over 10 GB, so a download breaking off halfway is the most common problem.

## Retry first: it resumes

- **Speech recognition models and MOSS**: the part that was already downloaded is kept, and tapping **Download model** or **Download MOSS** again continues from where it stopped. While downloading, Fushi also drops and reopens the connection by itself when it stalls or slows down, and carries on. In **Settings → On-device models → Speech recognition models**, a language that didn't finish is marked **Partially downloaded**.
- **Local TTS engines**: under **Download and install** on the setup page it says "Interrupted downloads resume where they left off"; the same applies if you tapped **Cancel** — the next install continues.

So on a shaky connection there's no need to delete anything and start over; tapping again a few times usually gets it done.

## Where the real reason is shown

The sentence on screen isn't always the whole story. The raw error is here:

- **Speech recognition models**: when you download in the generate-subtitles panel or the On-device transcription panel, the error text appears right below the download button; when you download in **Settings → On-device models → Speech recognition models**, a failure pops up "Download failed:" followed by the reason.
- **MOSS**: shown in red below **Segmentation** in the generate-subtitles panel, or on the **Settings → On-device models → Japanese video subtitles** page.
- **Local Irodori-TTS, VOICEVOX, AivisSpeech**: a red message appears on the setup page, and the raw error is in **Install log** below **Download and install** on the same page — it opens a log window you can select and copy from, with the newest lines at the bottom.
- **Local GPT-SoVITS**: the setup page only shows the red message and has no install log. What each message means is listed in [the local TTS engines article](/faq/tts-voices.en).

When you report a download problem to us, paste that raw error text along with it — it's far easier to track down than "the download failed".

## The error mentions a certificate or a handshake

If the error or the log contains words like `HandshakeException`, `CERTIFICATE_VERIFY_FAILED`, certificate or handshake, the HTTPS connection failed while checking the certificate, before any data was transferred. Common causes:

- **HTTPS scanning or web protection in antivirus / security software**: these features intercept encrypted connections and present their own certificate so they can inspect the content; when the downloader doesn't accept that certificate, the handshake fails. Temporarily turn off options such as "HTTPS scanning", "encrypted connection scanning" or "web protection" in your security software, or add Fushi to its exclusions, and turn them back on after the download.
- **A wrong system clock**: certificates have a start date and an expiry date, and when the computer's date is far off, a perfectly valid certificate is judged "not yet valid" or "expired". Set the system time to sync automatically, check the time zone, and try again.
- **Work or school networks**: some networks inspect HTTPS traffic, with the same effect as the scanning above. Try another network (your home connection or a phone hotspot, for example).

If the error says the file failed verification ("The downloaded file failed verification and was deleted. Please try again."), the file finished downloading but its content was wrong, again usually because something altered it on the way; check the same things. Fushi has already deleted the bad file, so just download again.

## Other common situations

- **Not enough disk space**: GPT-SoVITS needs about 30 GB free and Irodori-TTS about 6–12 GB; the sizes of the speech recognition models and MOSS are shown on the download button or in Settings. Downloads or extraction fail when space runs out.
- **A damaged model file**: when a speech recognition model can't be read, Fushi deletes it automatically and asks you to download it again.
- **It's just slow**: a model of several GB simply takes a while; if the progress bar is moving, be patient. Closing the panel doesn't stop the download, and reopening it picks the progress back up.
