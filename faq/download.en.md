---
title: "Fushi download is slow, keeps failing or the download page won't open — what now?"
description: "The Fushi download page automatically picks a working source between the Cloudflare mirror and GitHub, and \"Download\" fetches the file in parallel chunks and checks its SHA-256. Still slow? Use the \"GitHub direct link\" with IDM / aria2, or download straight from GitHub Releases. After installing, in-app updates let you choose a \"Preferred download source\"."
category: "Troubleshooting"
order: 310
date: 2026-11-30
lang: en
---

Try what the [download page](/download) already offers first, then switch sources:

1. **The page picks a source for you**: on load it tests the Cloudflare mirror and GitHub and uses whichever answers (you can also pick "Cloudflare mirror" or "GitHub direct" yourself).
2. **"Download" fetches in parallel chunks**: the browser splits the file into parts, downloads them at the same time, joins them and checks the SHA-256 from the release manifest — "SHA-256 verified" means the file is complete. Browsers that can't do this fall back to a normal download.
3. **Still slow or keeps dropping**: use the "GitHub direct link" next to the button and hand it to a multi-threaded download manager such as IDM or aria2.
4. **The download page won't open at all**: go straight to [GitHub Releases](https://github.com/hajisensai/Fushi/releases) and pick the file for your platform (file names are listed in the [Android](/faq/android-install.en), [Windows](/faq/windows-install.en), [macOS](/faq/macos-install.en) and [Linux](/faq/linux.en) articles). iOS has no file to download — it installs through TestFlight, see [How do I install the iOS version?](/faq/ios-limits.en).

Once Fushi is installed you don't need the download page again: Fushi checks for updates itself, and under **Settings → System and about → App updates** the "Preferred download source" can be "Automatic (recommended)", "Cloudflare mirror" or "GitHub direct"; if that source is unavailable it falls back to the others automatically.

The 9.5 GB recommended pack has its own part-file links and full-pack downloads, see [What is the recommended pack?](/faq/pack.en).
