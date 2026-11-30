---
title: "Can Fushi sync what I watch and read to AniList, MangaBaka and Bangumi? How do I turn on media tracking, and what gets uploaded?"
description: "Yes. \"Media tracking\" is an optional module added in Fushi 3.4, and it is off by default. Turn it on under Settings → Navigation and home → Feature modules, then sign in to Bangumi, AniList or MangaBaka under Settings → Media tracking. From then on, the episodes you watch and the manga and novel chapters / volumes you read in Fushi are sent to your lists on those sites automatically. Your device talks to the sites directly, sign-ins are stored encrypted on the device, and works marked private are never uploaded. All three sites work on Windows, macOS, Linux and Android; on iOS only Bangumi is available."
category: "Setup"
order: 57.95
date: 2026-11-30
lang: en
---

Yes. If you keep track of the anime you watch and the books you read on Bangumi, AniList or MangaBaka, the **Media tracking** module added in 3.4 can update those lists for you. Finish an episode, a chapter or a volume in Fushi, and the progress goes to your list on those sites automatically, so you don't have to update it by hand.

It is an **optional module and off by default**. While it's off, nothing is sent to any of these sites.

## Which sites, and what gets recorded

| Site | Can track | Types on by default | Sign-in |
|---|---|---|---|
| **Bangumi** (bgm.tv) | Anime, manga, novels, games | All | Personal access token |
| **AniList** | Anime, manga, light novels | Anime | Register your own AniList API client once, then paste the token from the authorization page |
| **MangaBaka** | Manga, novels | Manga, novels | Personal access token |

Under "Sites per media type" you choose, for each type of media, which signed-in sites receive your progress. For example, anime could go only to AniList while manga goes to both Bangumi and MangaBaka.

What gets sent is **how far you've got**: episodes for anime, chapters or volumes for manga and novels, plus the list status (watching, completed and so on). Fushi always follows a few rules:

- **Progress never goes down**: if a site already shows more progress than Fushi, it isn't lowered.
- **Careful with "completed"**: an entry is only marked completed when you've finished it in Fushi and the site's total episode or volume count has been reached. Entries already marked completed or repeating on the site keep their status.

## Turning it on

1. Go to **Settings → Navigation and home → Feature modules** and turn on "Media tracking".
2. Under **Settings → Media tracking** (in the "Connections" group), sign in:
   - **Bangumi**: follow the link to bgm.tv, create a personal access token with write permission and paste it in.
   - **AniList**: AniList only issues tokens to registered API clients, and Fushi doesn't ship one of its own. The first time, register a client on AniList (any name, with redirect URL `https://anilist.co/api/v2/oauth/pin`) and enter its client ID in Fushi. Fushi then opens AniList's authorization page; approve it and paste back the token the page shows. The client ID is remembered, so signing in again later only needs a new token.
   - **MangaBaka**: sign in to mangabaka.org, open Settings › API and apps, create a personal access token (it starts with `mb-` and is shown only once) and paste it in.
3. Then just watch and read as usual.

Bangumi is "Built into Fushi: you can turn it off, but not remove it". AniList and MangaBaka are "Included with Fushi: you can turn it off or remove it", so "Remove" them if you don't want them and "Add back" later if you change your mind. After they're installed but before you sign in, they show "Not in use until you sign in", and nothing is sent in the meantime.

## Matching your works to site entries

Fushi has to know which entry on the site matches the anime you're watching or the book you're reading before it can send anything.

- **Automatic links**: when a work has been [scraped](/faq/scraping.en) and has an anime-database ID, or its title is clear enough, Fushi links it while you watch or read and shows a notice you can "Review" or undo. Nothing is sent until that notice closes. When you link by hand, clicking a search result links it, and again nothing is sent while you can still undo.
- **Works that don't match** appear under "Needs attention" on **Settings → Media tracking → "Tracking page"**, each with the reason ("No scraped info to match from", "Several possible matches", "Last send failed" and so on). Open one to search by title, ID or link and link it by hand.
- **Books and manga**: the book card menu has "Track", which shows or changes the entry a volume is linked to and which volume number it counts as. A manga series page holds the link for the whole series, so volumes you add later are counted too.
- **Collections with several seasons**: tracking sites list each season as a separate entry, so split the collection by season on its page first and link each season.

To leave a work out, use "Don't track" (or "Don't track the series"). It moves to "Ignored" and is never sent or linked automatically again.

The tracking page has four tabs: **Needs attention**, **Linked**, **Activity** (the latest 500 updates sent, newest first) and **Ignored**. Failed updates stay queued and are sent again once the connection is back or you've signed in again. You can also press "Sync now".

## Privacy: where the data goes

- **Only to the sites you sign in to**: your device sends requests straight to the Bangumi / AniList / MangaBaka APIs, and nothing passes through a Fushi server (Fushi has no server of its own). The AniList and MangaBaka plugins run in a sandbox on your device and can only reach the site domains they declare, which are listed when they are installed.
- **Sign-ins stay on your device**, stored encrypted, and are cleared when you remove the plugin or sign out.
- **Only progress and status are sent**: which entry, which episode / chapter / volume you've reached and the list status. Your notes, lookups and cards are never sent.
- **Private works are never uploaded**: progress for works you set to **Private** under the work's or collection's "Privacy" is not sent to these sites, and those works are not used for search matching.
- **Stop any time**: with the "Media tracking" module off, nothing is recorded or sent. Your links, queued updates and sign-ins are kept, so turning it back on picks up where you left off. When you unlink a work or remove a plugin, **progress already sent stays on the site**; delete it there yourself if you want it gone.

For what else Fushi keeps on your device and whether any of it is uploaded, see [where is my data stored?](/faq/data.en).

## Platform differences

- **Windows, macOS, Linux, Android**: all three sites work, and "Install from file" adds third-party tracking plugins for other sites (only install plugins from people you trust).
- **iOS**: App Store rules don't allow running plugins, so only the built-in Bangumi is available there (enter the access token and press "Connect and verify"). There is no AniList, no MangaBaka and no plugin installation on iOS; see [the iOS limits](/faq/ios-limits.en) for why.
