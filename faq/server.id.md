---
title: "Apa itu server Fushi (fushi_server), dan bagaimana cara men-deploy-nya di NAS atau server Linux?"
description: "fushi_server adalah host Fushi tanpa GUI dengan antarmuka admin web (WebUI), dibuat untuk NAS, server rumah, atau VPS. Setelah ponsel dan komputer Anda dipasangkan dengannya melalui Fushi Interconnect, keduanya bisa streaming anime, buku, dan manga miliknya, mencari kata di kamusnya, serta menyerahkan OCR manga, pengenalan subtitle (ASR), unduhan anime, dan ulasan Fushi kepadanya. Tersedia image Docker resmi; langkah deployment di Linux dan systemd juga disertakan."
category: "Instalasi & pengaturan"
order: 56
date: 2026-11-30
lang: id
---

Cara umum memakai [Fushi Interconnect](/faq/interconnect.id) adalah "komputer sebagai host, ponsel sebagai klien". Masalahnya, komputer harus selalu menyala: Anda sedang di luar, ingin menonton anime di komputer rumah, tetapi komputernya sudah masuk mode tidur. **fushi_server** dibuat persis untuk itu — proses host Fushi tanpa antarmuka grafis yang berjalan di NAS, server rumah, atau VPS dan tetap online sepanjang waktu.

Ia menjalankan kode host interkoneksi yang **sama** dengan yang dipakai Fushi desktop saat bertindak sebagai host, sehingga Fushi di ponsel atau komputer Anda tidak memerlukan pengaturan tambahan: pasangkan sekali, dan di daftar sumber Anda ia terlihat persis seperti komputer dengan layanan host yang aktif.

## Apa yang bisa dilakukannya

| Kemampuan | Deskripsi |
|---|---|
| **Host pustaka media** | Memindai folder video, buku, manga, dan buku audio di server; klien menjelajah, streaming, dan menyinkronkan progres. Bisa juga menyimpan paket kamus |
| **OCR manga satu volume penuh** | Klien menyerahkan satu volume manga; server menjalankan deteksi + pengenalan lalu mengirim kembali hasil mokuro, sehingga ponsel tidak perlu mengunduh model |
| **Pengenalan subtitle (ASR)** | Mentranskripsi trek audio, atau video di server, menjadi subtitle SRT (dengan pewaktuan per kata); lihat [ucapan menjadi subtitle](/faq/asr-subtitles.id) |
| **Unduhan di server** | Mesin BitTorrent bawaan (atau qBittorrent eksternal); anime, novel, manga, dan buku audio tersimpan di server dan otomatis ditambahkan ke pustaka |
| **Langganan konten** | Langganan serial yang sedang tayang berada di server dan diperiksa oleh server (terhadap situs BT / Torznab yang Anda tambahkan sendiri — Fushi tidak punya situs BT bawaan), sehingga episode baru tetap masuk saat ponsel Anda mati |
| **OCR layar** | Klien mengirim satu tangkapan layar dan menerima teks hasil pengenalan baris demi baris |
| **Pencarian jarak jauh** | Dengan mesin kamus yang disertakan, kata yang tidak ditemukan klien secara lokal bisa dicari di server |
| **Ulasan Fushi** | Menyimpan koleksi ulasan Fushi untuk perangkat Anda yang dipasangkan: ponsel bisa memakai "ulasan jarak jauh", dan dek RWKV juga dijadwalkan dengan RWKV di server. Endpoint opsional yang kompatibel dengan AnkiConnect memungkinkan Yomitan dan lainnya menambahkan kartu ke pustaka ulasan (nonaktif secara default). Pilih profil mana yang dilayani di halaman ulasan WebUI |
| **Pengiriman ke Anki** | Kartu yang dibuat di ponsel tanpa Anki bisa ditulis ke Anki oleh server dan disinkronkan ke server sinkronisasi Anki (memerlukan komponen sinkronisasi Anki yang disertakan) |
| **WebUI** | Dibangun ulang dengan M3E sejak 3.4.0. Di peramban: status, PIN pemasangan, folder pustaka, unggahan, tugas dan unduhan, model, pengaturan, log |

Yang **tidak** dilakukannya: tidak ada pustaka game dan tidak ada streaming game; tidak ada pemutaran pelafalan kata (database audio lokal hanya disimpan di sana agar bisa diambil perangkat lain); tidak ada antarmuka penemuan — langganan dibuat dari halaman penemuan klien, atau di WebUI lewat kata pencarian; dan belum ada pustaka musik (belum ada `kind` `music`).

## Unduhan dan persyaratan

Paket rilis ada di repositori GitHub terpisah [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases):

- `fushi_server-<version>-<seq>-linux-x64.tar.gz`
- `fushi_server-<version>-<seq>-windows-x64.zip`

Nomor versinya sama dengan aplikasi Fushi, dan ketiga kanal dirilis otomatis bersama aplikasi: rilis resmi ditandai Latest, beta adalah prarilis, dan build debug adalah rilis bergulir `debug-rolling`. **Saat pindah ke 3.4, perbarui server bersama aplikasi** — pustaka ulasan pindah ke protokol 4, dan server lama tidak bisa lagi menyinkronkannya.

Persyaratan mesin target:

- **Linux x86-64 dengan glibc ≥ 2.35** (Debian 12 / Ubuntu 22.04 atau lebih baru). Mesin BitTorrent bawaan dan onnxruntime (versi CPU) yang dipakai untuk OCR / ASR sudah ada di dalam paket, jadi tidak perlu memasang libtorrent atau libssl.
- **ffmpeg / ffprobe**: dipakai untuk frame sampul video, mendekode audio untuk ASR, dan remux setelah unduhan. Jika tidak ada di PATH, atur path `ffmpeg:` / `ffprobe:` di file konfigurasi.
- **Opsional** `avahi-utils`: jika `avahi-publish` tersedia, server mengumumkan dirinya di LAN sehingga ponsel menemukannya otomatis; tanpa itu Anda tetap bisa memasangkan dengan mengetik alamatnya.

Apakah bisa berjalan di NAS saya? NAS x86-64 bisa, selama dapat menyediakan lingkungan Linux dengan glibc ≥ 2.35 — baik sistemnya sendiri, maupun mesin virtual atau kontainer Debian 12 / Ubuntu 22.04+ yang Anda siapkan di NAS lalu paketnya diekstrak ke sana. Anda juga bisa memakai image Docker resmi (lihat bagian berikutnya). **NAS berbasis ARM dan Raspberry Pi tidak punya paket siap pakai, dan image Docker hanya untuk amd64**; build sendiri dengan Dart SDK (≥ 3.8) dengan menjalankan `dart pub get` dan `dart build cli` di `packages/fushi_server` pada pohon sumber (bukan `dart compile exe` — itu tidak bisa menyertakan sqlite3).

## Deployment dengan Docker

Setiap rilis mendorong image resmi `ghcr.io/hajisensai/fushi-server` (hanya linux/amd64, berbasis Debian, dengan ffmpeg / ffprobe / 7z disertakan). Tag mengikuti kanal: rilis resmi `latest` (plus `x.y.z` / `x.y` / `x`), beta `beta`, build debug `debug`.

`packages/fushi_server/docker/` di pohon sumber berisi setup Compose: salin `.env.example` ke `.env`, isi `PUID` / `PGID`, port, serta folder konfigurasi dan media, atur `FUSHI_IMAGE` ke `ghcr.io/hajisensai/fushi-server:latest`, lalu jalankan `docker compose up -d`. Poin penting:

- Semua data berada di volume `/config` (file konfigurasi dan `data/`), jadi hanya satu folder itu yang perlu Anda cadangkan; pasang media Anda di `/media` dan tambahkan pustaka di WebUI dengan path di dalam kontainer (seperti `/media/anime`).
- `admin_token` saat pertama dijalankan dan PIN pemasangan dicetak di `docker compose logs fushi-server`.
- Kontainer tidak mengumumkan dirinya di LAN; untuk memasangkan, masukkan `<alamat host>:38765` di Fushi.
- Untuk memperbarui, tarik image baru dan buat ulang kontainer; pembaruan jarak jauh dalam aplikasi ditolak di dalam kontainer. Setelah versi yang lebih baru meningkatkan database, Anda tidak bisa kembali ke image yang lebih lama, jadi cadangkan `/config` sebelum berganti versi.

Untuk Unraid, Synology, dan TrueNAS SCALE, lihat `docker/README.md` di pohon sumber.

## Deployment di Linux

### 1. Ekstrak dan inisialisasi

```bash
tar -xzf fushi_server-*-linux-x64.tar.gz -C /opt
cd /opt/fushi_server
bin/fushi_server init                # writes fushi_server.yaml (with a random admin_token)
```

### 2. Edit file konfigurasi

Buka `fushi_server.yaml`. Bagian utamanya adalah `libraries` — tempat anime, buku, dan manga Anda berada:

```yaml
data_dir: "data"              # database, interconnect identity, jobs, logs, downloads
port: 38765                   # interconnect port that clients connect to
tls: true                     # self-signed certificate + fingerprint check; leave it on
device_name: "nas"
lan_requires_pin: true        # pairing PIN; leave it on
admin_port: 38780             # WebUI port; 0 = off
metadata_locale: "en"         # language for scraped metadata
libraries:
  - id: "anime"
    path: "/srv/media/anime"
    kind: "video"
    enabled: true
  - id: "manga"
    path: "/srv/media/manga"
    kind: "manga"
    enabled: true
```

`kind` adalah `video`, `book`, `manga`, atau `audiobook`. Folder manga mengenali volume `.mokuro`, volume satu file (cbz / zip / cbr / rar / cb7; keluarga rar memerlukan 7-Zip), dan folder gambar biasa — PDF belum didukung. Pustaka buku audio memperlakukan setiap folder yang berisi audio sebagai satu buku, opsional dengan EPUB / subtitle.

Scraping anime (sampul, sinopsis, info episode) memakai sumber metadata yang sama dengan aplikasi (AniDB sebagai sumber utama default, TMDB sebagai pelengkap), tetapi server **tidak memiliki kunci TMDB bawaan aplikasi** — untuk memakai TMDB, masukkan `tmdb_api_key` milik Anda sendiri di konfigurasi. Tentang apa itu scraping, lihat [scraping anime](/faq/scraping.id).

### 3. Jalankan dan lakukan pemindaian pertama

```bash
bin/fushi_server serve --scan
```

Terminal mencetak port interkoneksi, sidik jari TLS, dan alamat WebUI. Buka `https://<alamat server>:38780/` di peramban (sertifikatnya ditandatangani sendiri, jadi peramban memperingatkan sekali) lalu masuk ke WebUI dengan `admin_token` dari file konfigurasi. Lupa token? Jalankan `fushi_server admin reset-token`.

### 4. Jalankan saat boot (systemd)

Buat `/etc/systemd/system/fushi_server.service`:

```ini
[Unit]
Description=Fushi headless server
After=network-online.target

[Service]
User=fushi
WorkingDirectory=/opt/fushi_server
ExecStart=/opt/fushi_server/bin/fushi_server serve --config /opt/fushi_server/fushi_server.yaml
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Lalu jalankan `systemctl enable --now fushi_server`.

## Menghubungkan ponsel dan komputer Anda

Di Fushi pada ponsel atau komputer: **Pengaturan → Fushi Interconnect → Aktifkan interconnect → Pemasangan & perangkat**. Jika server muncul di LAN, ketuk; jika tidak, tambahkan alamat `https://<alamat server>:38765` secara manual. Server tidak punya pop-up untuk diketuk "Izinkan", jadi pemasangan memakai PIN: PIN 6 digit muncul di terminal server dan di halaman "Pemasangan" WebUI — masukkan di Fushi dan selesai.

Setelah itu, klien bekerja persis seperti dengan host komputer: sumber video / buku / manga mendapat sumber Fushi Interconnect; atur "Unduh di perangkat" di pengaturan unduhan ke server dan unduhan anime akan masuk ke NAS; pilih opsi "Server interconnect" sebagai mesin OCR manga dan server yang dipasangkan yang bekerja, tanpa ada yang diunduh di ponsel.

Untuk menjangkau rumah saat Anda di luar: di kartu "Akses jarak jauh" pada halaman Pengaturan WebUI, masukkan alamat publik / reverse proxy / DDNS (`public_urls`) atau aktifkan terowongan P2P (`p2p`). Perangkat yang dipasangkan mengetahui alamat ini secara otomatis; menyimpan langsung berlaku, tanpa restart.

## Pengelolaan sehari-hari

- **WebUI**: status, pemasangan, folder akar pustaka, unggahan (bertahap dan bisa dilanjutkan, dengan kuota kumulatif default 50 GB agar tidak disalahgunakan sebagai penyimpanan cloud), tugas, unduhan, langganan, model, pengaturan, dan log semuanya ada di sini. Perubahan pada port, TLS, alamat bind, atau pengaturan torrent memerlukan restart `serve`.
- **Baris perintah**: `fushi_server status` merangkum pustaka dan pemasangan, `fushi_server pair ls` / `pair revoke <peerId>` mengelola perangkat yang dipasangkan, dan `fushi_server models pull <language|ocr>` mengambil model ASR / OCR lebih dulu. Untuk mengoperasikan server yang sedang berjalan, gunakan `fushi_server ctl …` (misalnya `ctl scan` untuk memindai ulang, `ctl dl` untuk antrean unduhan, `ctl logs -f` untuk mengikuti log); perintah offline yang membuka database secara langsung ditolak selama `serve` berjalan, agar penulisan bersamaan tidak merusaknya.
- **Cadangan dan pemulihan**: dengan layanan berhenti, `fushi_server backup create -o <file>` menulis zip cadangan seluruh server (database, pustaka ulasan, konfigurasi, pemasangan, dan identitas TLS; secara default buku dan unduhan juga, `--no-documents` hanya menyimpan pengaturan dan status); saat berjalan, gunakan `fushi_server ctl backup create`. Untuk memulihkan, hentikan layanan dan jalankan `fushi_server backup restore <file> --yes`; data saat ini dipindahkan ke samping, bukan dihapus. Cadangan berisi kredensial seperti `admin_token`, jadi simpan seaman sebuah kunci.
- **Akselerasi GPU**: paket menyertakan build CPU onnxruntime. Dengan kartu NVIDIA, Anda bisa beralih ke build GPU (≥ 1.22, dengan CUDA 12.x + cuDNN 9), arahkan `onnxruntime_library` ke sana di konfigurasi, dan setelah restart `fushi_server models status` menampilkan `cuda`; jika deteksi gagal, otomatis kembali ke CPU.

## Pertanyaan umum

- **Ponsel saya tidak menemukan server**: biasanya avahi belum terpasang, atau router memiliki isolasi AP / jaringan tamu. Cukup masukkan `https://<IP>:38765` secara manual.
- **TMDB selalu tidak tersedia**: server tidak punya kunci bawaan; atur `tmdb_api_key` di konfigurasi sendiri lalu restart.
- **Apakah bisa berjalan di Windows?** Bisa, ada paket `windows-x64`; tetapi server rumah yang selalu menyala biasanya Linux / NAS, jadi halaman ini memakai Linux.
- **Apa bedanya dengan Fushi desktop sebagai host?** Kemampuan host — pustaka media, interkoneksi, unduhan — adalah kode yang sama; server menambahkan WebUI dan baris perintah dan dibuat untuk selalu menyala, tetapi tidak memiliki antarmuka grafis, pustaka game, atau streaming game.
- Untuk daftar lengkap opsi konfigurasi dan perintah, lihat [README fushi_server](https://github.com/hajisensai/Fushi/blob/develop/packages/fushi_server/README.md) di pohon sumber. Untuk memindahkan dan mencadangkan data, lihat [Bagaimana cara mencadangkan dan memigrasikan data saya?](/faq/backup.id)
