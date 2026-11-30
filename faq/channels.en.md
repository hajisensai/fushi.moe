---
title: "Fushi stable vs. beta vs. debug builds: which one gets the newest features?"
description: "Stable releases are tested and ship every few weeks — the recommended choice for everyday use. Debug builds are produced automatically after every code merge, so new features and fixes arrive there first, but they aren't fully tested. Beta is a pre-release published by hand before a stable release. The download page offers Stable and Debug; once installed, switch between all three under Settings → System and about → App updates → \"Update channel\"."
category: "Setup"
order: 42
date: 2026-11-30
lang: en
---

For everyday use, install **Stable**. If you want new features the moment they exist and don't mind reporting a bug, install **Debug**. The top of the [download page](/download) switches between these two channels.

| | Stable | Beta | Debug |
|---|---|---|---|
| Where it comes from | A tested batch of changes published by hand every few weeks | A pre-release published by hand before the next stable | Built automatically after every merge, almost daily |
| New features | Wait for the next stable | One step ahead of stable | **Land here first** |
| Stability | Went through a round of testing | Mostly final, out for a trial period | Not fully tested; you may hit a bug introduced yesterday |
| Where to get it | Download page, "Stable" | Switch to "Beta" inside the app | Download page, "Debug", or switch to "Debug" inside the app |
| For whom | People who just want to watch and read in peace | People who want the next release early without updating daily | People who want new things right away and will report bugs |

Debug version numbers contain `debug` (for example `3.4.2-debug.33327`); beta ones contain `beta`.

## Switching

- **Before installing**: pick "Stable" or "Debug" at the top of the [download page](/download), then download the package for your platform. Debug has a single arm64 package on Android, see [How do I install Fushi on Android?](/faq/android-install.en); on iOS both channels go through TestFlight.
- **After installing**: go to **Settings → System and about → App updates** and choose "Stable", "Beta" or "Debug" under "Update channel"; "Check for updates" then looks for new versions on that channel. The Linux Flatpak follows the branch you installed — to change channel, install the other branch, see [Does Fushi run on Linux?](/faq/linux.en).

Export a backup under **Settings → Sync & backup** before switching. Normally your data carries over, but a debug build may already have upgraded the database format; older stable builds can't open an upgraded database, and in-app updates never push you back to such a version. So after moving from Debug back to Stable you often won't get an update until the next stable release; on Android you also can't install an older version over a newer one — going back means backing up, uninstalling, installing the older version and importing the backup.

## Tips for debug users

- When the FAQ says a feature is "debug only", it hasn't reached stable yet; the next stable release picks it up automatically.
- Hit a problem? Check you're on the latest build first — debug bugs are often fixed the next day, so update and retry.
- When reporting, include the version (Settings → System and about → About) and steps to reproduce; the easiest way is the in-app "Feedback", see [Where do I report a bug?](/faq/feedback.en).
- Backups never hurt: export one under Settings → Sync & backup, or turn on cloud sync / [Fushi Interconnect](/faq/interconnect.en).
