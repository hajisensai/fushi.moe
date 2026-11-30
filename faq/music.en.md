---
title: "Can I learn Japanese from songs with Fushi? How do the music library, lyric lookup and animated lyrics work?"
description: "Yes. Fushi's Music module is a lyrics-first player. Add local music folders, connect a Jellyfin / Emby / OpenSubsonic server, or play the library on another of your devices over Fushi Interconnect. On the lyrics page you can tap words to look them up, loop a line, and mine cards that carry that line of the song. Songs without lyrics can get Japanese subtitles from on-device speech recognition. Version 3.4 adds 18 fullscreen animated-lyrics styles, MV tracks, a play queue, audio effects (EQ and more) and .m3u playlist import / export. It's available on Windows, macOS, Linux, Android and iOS."
category: "Learning method"
order: 405
date: 2026-11-30
lang: en
---

Yes. Song lyrics are short and repetitive, and you listen to the same songs again and again, which makes them good for picking up spoken vocabulary and a feel for the language. Fushi has a **Music** module in the bottom bar. What sets it apart from an ordinary player is that it is **built around the lyrics**: every word in them can be looked up, a line you look up can become a card with the song clip attached (in Fushi review or Anki), and listening time and lyric characters count toward your study statistics.

The Music module is available on Windows, macOS, Linux, Android and iOS. If it isn't in your bottom bar, turn on "Music" under **Settings → Navigation and home → Feature modules**.

## Where the music comes from

- **Local files**: on the Music page, use "Add music folder" and Fushi scans the whole folder into the library. Lossless formats such as FLAC, ALAC and APE work, and so do CUE + single-file rips. Lyrics files next to the audio and embedded lyrics are picked up automatically.
- **Media servers**: under "Music sources" on the Music page, choose "Add source" → "Jellyfin / Emby / OpenSubsonic server". Since 3.4, server libraries have albums, favorites, server lyrics and **offline downloads** (download to the device and listen without a connection). For setting up an anime server, see [playing Jellyfin anime in Fushi](/faq/jellyfin-setup.en).
- **The library on your other device**: once your phone and computer are paired with [Fushi Interconnect](/faq/interconnect.en), the phone's Music module automatically gains a source labelled "Fushi device (interconnect)". It plays the computer's library directly, brings over its lyrics, MVs and playlists, and can download tracks to the phone.

## The lyrics page: lookup, looping, mining

While something is playing, tap the now-playing bar to open the player / lyrics page:

- **Tap a word** in the lyrics to open the same lookup popup you use for books and anime. Turn on "Pause while looking up words" to stop the music while you look something up.
- **Loop this line** when you didn't catch it, and use "Add the next line to the loop" to make the loop longer.
- **Mine** with the plus in the popup. The card's sentence is the lyric line you looked up from, the audio is that line's clip from the song (with a little padding on each side), and the picture is the album cover.
- **Show translation / Show romanization / Show furigana** only work when the lyrics source includes them. Furigana always comes from the lyrics source; Fushi never generates it.
- **Search lyrics** finds a word in the current song's lyrics, and tapping a result jumps to that line.
- **Lyrics source**: when there are no local lyrics, Fushi looks for an exact match on "Online lyrics (LRCLIB)" by title, artist, album and duration. If that fails (a cover, or a title that is really a video title), open "Choose lyrics source" and search with the real song title. If the timing is off, nudge it with "Lyrics earlier / Lyrics later".

With "Count listening as study time" on under **Settings → General → Study timer**, listening time and lyric characters (each line counted once) go into your [study statistics](/faq/stats.en). With it off, only the parts where you looked up a word, mined a card or looped a line on the lyrics page count.

## No lyrics? Generate them on-device

Anime songs, drama CDs and ASMR often have no lyrics anywhere. You can have Fushi **transcribe Japanese subtitles on the device** from several places: the lyrics page (there's a button when a song has no lyrics, and it's also in the source menu), the track details, an album's "Generate subtitles for this album", or a music source's "Generate subtitles for this source". The result becomes the "Generated subtitles (on-device ASR)" source, and you can switch between it and online lyrics at any time. It uses the same models as [video subtitle generation](/faq/asr-subtitles.en) and audiobook transcription, and nothing is uploaded. Songs on Jellyfin / Subsonic servers can be transcribed too.

If all you have is **plain lyrics with no timing**, use "Auto-sync lyrics to the audio". Fushi separates the vocals, transcribes them, times the plain lyrics line by line and saves the result as a local LRC.

## Fullscreen animated lyrics (new in 3.4)

Press "**Animated lyrics**" in the lyrics page toolbar to switch to fullscreen animated lyrics, with **18 styles**: Luminous, Mindscape, Metaphor, Lumiere, Hanabi, Nebbia, Diorama, Monet and more. Pick one in the chooser, or turn on "Random style for each song". The animation follows the song's beats, drums and vocals. That analysis runs on your device: without the analysis models it uses a lightweight analysis, and it gets more accurate once you download the models under **Settings → Music**. "Animation intensity" ranges from Calm through Normal to Chaotic, and an "AI theme" can generate colours for each song (assign an AI provider to that feature under Settings → AI first).

Two things to know:

- Animated lyrics **need time-synced lyrics**. Plain lyrics won't open them.
- The fullscreen animation is **for watching only**, so words can't be looked up there. A tap, Esc or the back key returns to the normal lyrics page, which is where you look things up.

## MV tracks

Since 3.4, video files inside music folders join the library as **MV tracks** (marked "MV" in lists), so move videos that aren't music videos out of those folders first. Under "Music video" in the track details you can "Find local MV", "Bind" one by hand and "Play MV". With "Show the MV behind lyrics" on, the lyrics page and animated lyrics play the song's MV muted in the background, aligned with the library audio.

In the video library you can also use "Listen (audio only)" on local videos. They play as audio in the music player, in the background, and join the Music library as MVs. Add them to a playlist to keep a listening list.

## Play queue, audio effects, playlists

- **Play queue**: open it from the now-playing bar or the lyrics page to rearrange what plays next.
- **Audio effects**: equalizer (EQ), bass / treble, channel balance, stereo width, mono and an anti-clipping limiter. With everything at zero, or "Enable audio effects" off, no filter is inserted and playback stays bit-perfect.
- **Playlists**: use "New playlist". "Import playlist file" accepts .m3u / .m3u8, and "Export as .m3u8" takes a playlist to other players.

## Not the same as the audiobook "Lyrics mode"

Audiobooks on the shelf have a reading mode called "**Lyrics mode**" (its own reading mode since 3.4). It lays the text out sentence by sentence, keeps the current sentence centred and scrolls along with the narration, and you can tap words to look them up there too. It belongs to [audiobooks](/faq/audiobook.en) and is separate from the Music module's lyrics page.

## Platform differences

- Playback, lyrics, lookup, mining, animated lyrics, media servers and interconnect sharing are available on all five platforms.
- **Online music source plugins** (third-party sources installed from .fushiplug files) are not available on iOS. See [the iOS limits](/faq/ios-limits.en) for why.
- Generating lyrics needs on-device speech recognition, and its buttons only appear on devices that support it.
