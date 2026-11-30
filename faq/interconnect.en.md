---
title: "How do I connect my phone and PC with Fushi Interconnect and use my PC library on the phone?"
description: "Turn on \"Host service\" on the PC, tap the discovered PC under \"Pairing & devices\" on the phone (or scan the PC's pairing QR code), click Allow on the PC — paired, and it keeps working when you're away from home. The phone can then stream the PC's anime, books and manga, look words up with the PC's dictionaries and pronunciation library, send cards to the PC's Fushi review (or Anki), and progress syncs both ways."
category: "Setup"
order: 55
date: 2026-11-30
lang: en
---

Fushi Interconnect is **a direct connection between your own devices** (over the LAN at home, and it can reach back when you're out): one device acts as the **host** (shares its library), the others connect to it as **clients**. The most common setup is the PC as host — the anime, books, manga, the 9.5 GB dictionary pack and the review library all live there — and the phone as client: watch in bed, look things up on the go, cards land in the PC's Fushi review (or the PC's Anki if you use Anki), progress and statistics move together.

A device can be host or client at any one time, not both. Interconnect and cloud backup (Google Drive / WebDAV…) are separate channels and can run at the same time.

## Before you start

- For the first pairing, ideally phone and PC are on the **same Wi-Fi / LAN** (pairing across networks is possible too, see "Not on the same LAN" below).
- Both running Fushi on the same major version; an old version gets "The other device is too old".
- The host is usually a computer that stays on (Windows / macOS / Linux) or a [Fushi server](/faq/server.en); phones and tablets (Android / iOS) connect as clients.

## Step 1: turn on the host service on the PC

On the PC: **Settings → Fushi Interconnect**

1. Turn on **Enable interconnect**.
2. Open **Host service** and turn on **Enable sync server**. The default port is **38765**, and a device hosting for the first time turns on **Interconnect encryption (HTTPS/TLS)** by default — leave it on; things like "mine to the host" and "sync host service config" need it.
3. When the status reads "Running · port 38765" you're done. Windows shows a firewall prompt the first time — allow it on private networks.

The host is the passive side: it never has to press "sync"; the clients drive everything.

## Step 2: pair the phone

On the phone: **Settings → Fushi Interconnect → Enable interconnect → Pairing & devices**

- The **LAN devices** list at the bottom discovers PCs on the same network that are hosting — **tap it**;
- a "Pairing request" pops up on the PC, click **Allow**;
- the phone shows "Paired, token filled in automatically". Done.

The PC now appears under "Added peers" on the phone, and the phone under "Paired devices" on the PC. Pairing is one-off; from then on they connect automatically.

**QR code / link / NFC pairing**: in the PC's host service press **Show pairing QR code**, then **Scan QR code** on the phone — paired, with no Allow click on the PC and no address to type (the code is valid for 5 minutes and pairs one device). Devices that can't scan use "Copy pairing link" + "Paste pairing link". An already-paired Android phone can also **Write NFC tag**; other phones then tap the tag to start pairing (the host still has to confirm).

**The PC isn't in the list?** Usually the router has AP isolation on, or the PC's firewall blocks mDNS. Add the peer address manually instead: check the PC's LAN IP (Windows: `ipconfig`; macOS: System Settings → Wi-Fi → Details) and enter on the phone

```
https://192.168.1.23:38765
```

Use `https://` if the host has TLS on, `http://` if not (a bare `IP:port` is treated as http) — get it wrong and Fushi tells you which one to use.

### Not on the same LAN (out and about, Tailscale, public networks…)

Once paired, the phone learns all of the PC's addresses automatically (LAN, IPv6, virtual adapters such as Tailscale, and any public address you enter), probes them all at once on every connection and uses whichever works — no manual switching:

- if the PC has a public address or a reverse-proxy domain, enter it under the host service's **Public / reverse proxy addresses** and paired devices pick it up;
- if neither side has a public IP, turn on **Allow remote connections over a P2P tunnel**: when no direct route works, traffic goes through a P2P tunnel (using iroh's relay and discovery servers; video can be slower over a relay; you can enter self-hosted relays too).

For a first pairing across networks the easiest way is the pairing QR code; you can also enter an address the phone can reach (for example both run [Tailscale](https://tailscale.com/)), which adds one step — a **PIN**: after the PC clicks "Allow", a 6-digit PIN stays on its screen; type it on the phone. The PIN never travels over the network; it exists to stop someone impersonating your device.

On the first connection the phone remembers the PC's certificate fingerprint; if the certificate changes later (Fushi reinstalled on the PC), you get "Certificate changed" — if it was your own reinstall, choose "Clear stored fingerprint and trust again" and re-pair.

## Step 3: what the phone can do now

Nothing more to configure on the phone; things simply appear in the right places:

**Use what's on the PC**

- Video, books and manga each gain a **Fushi Interconnect** source in their source lists — that's the PC's library: videos stream, books open, manga (including mokuro the PC already OCR'd) reads.
- Want it offline? **Download to this device**.
- On a weak connection, turn on **Transcode video for peers** in the PC's interconnect settings: the PC re-encodes to a lower bitrate in real time while the phone plays its videos (needs ffmpeg, uses the PC's CPU).
- **Show remote entries** in the Sync settings (on by default) shows books and videos the PC has and the phone doesn't as placeholder cards with a cloud badge, right on the shelf — tap to stream or download.

**Use the PC's dictionaries and audio**

- **Lookup → Dictionary servers**: pick the paired PC, and words the phone can't find locally are looked up on the PC. No 9.5 GB pack on the phone, yet every dictionary installed on the PC is available.
- **Manage audio sources → Fushi Interconnect**: word pronunciations come from the PC's local pronunciation library.

**Cards go to the PC**

- Turn on **Mine to Fushi Interconnect server** under the phone's **Fushi Interconnect → Use the host's capabilities** (the same switch also lives in the card creation settings) and set "Save to" to the PC's [Fushi review](/faq/srs.en) (or the PC's Anki if you use Anki): cards you make on the phone go through the PC and use the PC's deck and field settings. No AnkiDroid / AnkiMobile needed on the phone; if the PC is offline, cards queue on the phone.
- The manga OCR engine can also be handed to **the paired Fushi Interconnect server**, so the phone downloads no model at all.

**Let the PC do the work**

- Point a download's "Download on" / "Download on device" at the PC and anime, books and so on download there; [AI download](/faq/ai-download.en) can be handed to the PC too.
- Galgames on the PC can be [streamed to an Android phone](/faq/galgame.en#playing-pc-games-on-your-phone) to play and look things up.

**Progress and statistics sync automatically**

- Reading / watching position, reading and watching time, lookup and mining counts, favourited words and sentences are **merged both ways** ("Auto sync" on the Fushi Interconnect page does the merging; "Share statistics" and "Share favorites" under "Two-way sharing" are on by default).
- Since 3.4.0, manga split into chapters (the kind downloaded from online sources) syncs progress per chapter, and PDF books sync along with their reading progress; online-source items and streamed books sync across devices too.
- If you use Fushi review, the review home shows the deck trees of your paired devices; the review library travels with sync, and after the protocol 4 upgrade every device and the server must be on 3.4 to keep syncing — see [Can I review without Anki?](/faq/srs.en).
- Your **music library** can be shared with your other devices over interconnect too, so another device can play the songs on the host.

**Phone to PC**

- **Upload to peer** has four switches — upload book / manga / audiobook / video files — **all off by default**: tick the ones you want pushed from the phone to the PC; the dictionaries, local audio databases and fonts rows in the same group are uploaded or downloaded by hand.
- **Use interconnect as backup backend**: point the cloud-backup channel at the PC instead of a cloud drive.

## The PC can be a client too

Roles aren't fixed: desktop as host, laptop as client, and the laptop streams the desktop's anime and uses its dictionaries just the same. The only rule is that one device can't host and connect to another host at the same time — turn off the host service before switching roles.

## No PC that's always on? Use the headless server

On a NAS / home server / VPS you can run [fushi_server](/faq/server.en): a Fushi host without a GUI, with a WebUI; phones and PCs all connect to it as clients. Pairing is the same (Settings → Fushi Interconnect → Pairing & devices → add `<host>:38765` manually; the PIN shows in its terminal and on the WebUI "Pairing" page), and it can take over whole-volume manga OCR, subtitle transcription, anime downloads and subscriptions, novel / manga / audiobook downloads and AI download, and host an audiobook library.

## Common situations

- **LAN devices keeps saying "No devices found"**: confirm the same Wi-Fi and that the PC's host service really says "Running"; AP isolation / guest networks block discovery — enter the address manually.
- **Manual address won't connect**: is port 38765 blocked by the PC's firewall; do `https://` / `http://` match the host's TLS switch.
- **Toggled the host's TLS switch**: paired devices have to pair again (the host page says so).
- **Remote video fails to load**: is the peer online; a sleeping PC means a stopped host. Can't connect while you're out? Check that the host has a public address entered or the P2P tunnel turned on.
- **Removing a device**: on the host, **Host service → Paired devices → Remove**; on the client, delete it under "Added peers".
- **"Re-pair"**: every device in the peer list has this button; if the token ever breaks, one tap runs pairing again.
