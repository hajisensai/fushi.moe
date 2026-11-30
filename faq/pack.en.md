---
title: "What is the Fushi recommended pack? Do I have to install it?"
description: "The recommended pack is about 9.5 GB of Japanese resources: vocabulary, pitch-accent and frequency dictionaries plus local Japanese / English pronunciation audio libraries. Recommended for Japanese learners — tap \"Download and import\" in the onboarding wizard's \"Recommended pack\" step (it downloads in the background and resumes). For other languages, skip it and import your own dictionaries."
category: "Setup"
order: 40
date: 2026-11-30
lang: en
---

The recommended pack is about 9.5 GB: **Japanese vocabulary, pitch-accent and frequency dictionaries**, plus **local Japanese / English pronunciation audio libraries**. If you are learning Japanese, install it — definitions, pitch-accent marks, frequency badges and word audio in the lookup popup all work at once, and you don't have to pick dictionaries one by one. What's inside and what you might add yourself is covered in [How do I import dictionaries?](/faq/dictionaries.en).

If you aren't learning Japanese, you can skip it: which languages you can look up depends on the dictionaries you import, see [Is it only for Japanese?](/faq/languages.en).

## How to install

Easiest: in the "Recommended pack" step of the onboarding wizard, tap **Download and import**. It downloads from several sources at once in the background and imports automatically when done; you can cancel at any time and resume later. Because it runs in the background you can move on or close the wizard, then check progress, cancel or import from the "Recommended pack" row under **Settings → General → Performance and getting started**.

Already have the pack file (say, downloaded on a computer and copied over)? Tap **Choose a pack file** in the same step. The pack goes through the backup import flow, so a confirmation dialog appears with **"Merge into current library"** already selected — that only adds the dictionaries and pronunciation libraries and leaves your books, progress and settings alone. Don't switch it to "Overwrite entire library", which replaces your whole library with the pack.

Short on phone storage? You can install the pack on a computer only and have the phone use that computer's dictionaries and audio over [Fushi Interconnect](/faq/interconnect.en).

## Slow or failing download

The recommended pack section of the [download page](/download) offers three ways:

- **Download the full pack in your browser** (desktop Chrome / Edge): it asks where to save, then downloads the 39 parts in order and checks each one's SHA-256. Keep the page open — the web download can't resume.
- **Part files on GitHub**: hand them to IDM / aria2 or similar, then join them in order into one file (`copy /b` on Windows, `cat` on macOS / Linux; the download page shows the full command).
- **Full pack on Google Drive**.

Then go back to the app, import with "Choose a pack file", and keep "Merge into current library" in the dialog.
