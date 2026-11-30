---
title: "Apakah Fushi berjalan di Linux? Apakah ada paket Linux?"
description: "Ya: rilis resmi menyertakan aplikasi desktop Linux sejak 3.4.1, terutama sebagai Flatpak resmi (x86_64) dengan WPE WebKit, mpv, dan dependensi lain di dalamnya, yang diperbarui dari dalam aplikasi dan tersedia di halaman unduhan, ditambah tar.gz portabel di GitHub Releases; Anda juga bisa membangunnya dari kode sumber. Untuk menjalankan Fushi di server Linux atau NAS, gunakan fushi_server headless, yang juga menyediakan paket Linux resmi."
category: "Instalasi & pengaturan"
order: 41.5
date: 2026-11-30
lang: id
---

Ada dua jawaban, tergantung maksud Anda:

- **Aplikasi desktop Linux**: ada paket resmi — terutama **Flatpak (x86_64)** di baris Linux pada [halaman unduhan](/id/download), ditambah **tar.gz** portabel untuk distribusi tanpa Flatpak, yang hanya ada di [GitHub Releases](https://github.com/hajisensai/Fushi/releases). Rilis resmi menyertakannya sejak 3.4.1, dan setiap build debug juga menyertakannya. Jika mau, Anda tetap bisa membangunnya sendiri dari kode sumber (lihat di bawah).
- **Server Linux / NAS**: ada paket resmi. Server headless **fushi_server** menyediakan build Linux x64 yang Anda pasang di server rumahan, NAS, atau VPS sebagai host pustaka media untuk Fushi di ponsel dan komputer Anda; lihat [Apa itu server Fushi (fushi_server)?](/faq/server.id)

## Bagaimana cara memasang Flatpak?

1. Anda memerlukan Flatpak di sistem (sebagian besar distribusi sudah menyertakannya atau bisa memasangnya dengan satu perintah; mode desktop Steam Deck sudah memilikinya).
2. Ambil `fushi-<version>-linux-x86_64.flatpak` dari halaman unduhan dan jalankan `flatpak install --user fushi-<version>-linux-x86_64.flatpak`. Runtime GNOME yang dibutuhkan akan ditarik otomatis dari Flathub.
3. Atau lewati berkasnya dan pasang langsung dari repositori Flatpak Fushi: `flatpak install --user https://hajisensai.github.io/Fushi/app.fushi.reader.flatpakref` (build beta dan debug: `app.fushi.reader.beta.flatpakref` dan `app.fushi.reader.debug.flatpakref`).

Lalu buka Fushi dari menu aplikasi. Pembaruan: «Periksa pembaruan» di dalam aplikasi menarik versi baru lewat portal Flatpak lalu memulai ulang, atau cukup jalankan `flatpak update`. Kanal pembaruan mengikuti branch yang Anda pasang (`stable` untuk rilis resmi, `beta` untuk beta, `debug` untuk build debug); untuk berganti kanal, pasang branch yang lain.

Flatpak sudah membawa **WPE WebKit** (WebView di balik pembaca, jendela pop-up pencarian kata, dan sumber novel) serta **mpv** (pemutaran video), sehingga Anda tidak perlu memasang paket distribusi tersebut sendiri.

## Tanpa Flatpak: tar.gz portabel

`fushi-<version>-linux-x64.tar.gz` di [GitHub Releases](https://github.com/hajisensai/Fushi/releases) (bukan di halaman unduhan) adalah seluruh folder program; ekstrak lalu jalankan `fushi` di dalamnya. Tidak ada pemasang di dalam aplikasi: ketika «Periksa pembaruan» menemukan versi baru, ia hanya membuka halaman rilis, dan Anda mengganti folder dengan paket baru sendiri. Paket ini dibangun di Debian 13 (trixie), jadi target setidaknya membutuhkan glibc tersebut — Debian 13, Ubuntu 25.04, Fedora 42 atau yang lebih baru, atau distribusi rolling seperti Arch / SteamOS — dan Anda memasang pustaka runtime sendiri seperti pada build dari kode sumber (lihat «Dependensi runtime lainnya» dan bagian WPE WebKit di bawah).

## Apa bedanya dengan desktop lain?

Dari sisi fitur, pada dasarnya sama dengan aplikasi desktop Windows / macOS: light novel EPUB, manga, anime lokal, pencarian kata dan pembuatan kartu (ulasan bawaan Fushi, atau Anki desktop + AnkiConnect), pencarian kata di luar aplikasi dan OCR layar, ekstensi Mihon, interkoneksi, dan pencadangan cloud semuanya ada. **Penangkapan teks / suara galgame hanya untuk Windows**; di Linux, halaman «Game» adalah klien streaming yang dapat meluncurkan game di PC Windows yang dipasangkan lalu men-streamingnya. Rilis tidak diuji di setiap distribusi Linux satu per satu; jika ada yang hanya rusak di Linux, masukan dan perbaikan sangat diterima.

## Membangun dari kode sumber: apa yang dibutuhkan pembaca dan jendela pencarian kata? (WPE WebKit)

Beberapa bagian berikutnya berlaku untuk build yang **Anda kompilasi sendiri dari kode sumber**, dan tar.gz membutuhkan pustaka runtime yang sama; Flatpak sudah menyertakan dependensi ini.

Pembaca EPUB Fushi, jendela pencarian kata, sumber novel LNReader, dan layar serupa berjalan di dalam WebView. Di Linux, WebView itu adalah **WPE WebKit**, dan ia adalah dependensi runtime yang **opsional**:

- **Dengan WPE terpasang**: semuanya berfungsi. Di Debian / Ubuntu 25.04 ke atas pasang `libwpewebkit-2.0-1 libwpebackend-fdo-1.0-1`; di Fedora / Arch pasang `wpewebkit`.
- **Tanpa WPE**: aplikasi tetap berjalan dan semua yang tidak memerlukan WebView tetap berfungsi; di tempat pembaca / jendela pencarian kata / sumber novel seharusnya berada, ia menampilkan alasan dan petunjuk pemasangan alih-alih crash.
- **Waspada di Ubuntu 24.04**: repositori resmi **tidak memiliki** WPE. Selain itu, sejak Ubuntu 24.04 AppArmor secara default membatasi user namespace tanpa hak istimewa, padahal sandbox WPE membutuhkannya — saat dibatasi, WebView juga tidak tersedia (Fushi menampilkan alasannya). Kontainer Docker juga tidak memiliki user namespace secara default.

Hal yang sama berlaku untuk proses build: pustaka implementasi WebView hanya dibangun jika mesin build memiliki paket pengembangan WPE; tanpanya Anda tetap mendapat build yang bisa berjalan, hanya tanpa WebView.

## Dependensi runtime lainnya (build dari kode sumber)

Mesin yang menjalankan build hasil kompilasi Anda membutuhkan paket distribusi berikut:

- **GTK 3**, **libmpv2** (pemutaran video), **libkeybinder-3.0** (pintasan global);
- **ffmpeg / ffprobe** di PATH (build Linux tidak menyertakan ffmpeg versi ringkas; ia memakai milik sistem);
- **parecord** (perekaman; disediakan oleh PulseAudio atau PipeWire-pulse);
- opsional: **Open JTalk** (cadangan terakhir untuk audio kata pada kartu, bisa membaca kanji; di Debian / Ubuntu: `open-jtalk open-jtalk-mecab-naist-jdic hts-voice-nitech-jp-atr503-m001`) atau **espeak-ng** (hanya kana).

Pustaka mesin BitTorrent bawaan hanya disertakan jika ada: jika build Anda tidak menyertakannya, unduhan beralih ke qBittorrent eksternal; lihat [Apa itu BitTorrent?](/faq/bittorrent.id)

## Bagaimana cara membangunnya dari kode sumber?

Langkah lengkapnya ada di [bagian Building pada repositori GitHub](https://github.com/hajisensai/Fushi#building); hal khusus Linux (daftar dependensi, catatan pengemasan, cara memverifikasi di Docker) ada di `docs/agent/build.md` milik repositori, bagian «Linux 桌面（源码构建）» (desktop Linux, build dari kode sumber). Garis besarnya:

1. Pasang **Flutter 3.50.0** (repositori dikunci pada versi ini; 3.44 dan sebelumnya tidak bisa membangunnya).
2. Pasang dependensi build. Di Debian trixie, misalnya: `clang cmake ninja-build make pkg-config g++` (g++ 14 atau lebih baru), `libgtk-3-dev liblzma-dev libmpv-dev libsecret-1-dev libkeybinder-3.0-dev`; untuk WebView, tambahkan `libwpewebkit-2.0-dev libwpebackend-fdo-1.0-dev libwpe-1.0-dev libepoxy-dev libwayland-dev`.
3. Jalankan `bash tool/bootstrap.sh` di root repositori (mengambil dependensi dan menerapkan patch sekaligus), lalu di `fushi/` jalankan `flutter build linux --release`.
4. Hasilnya ada di `build/linux/x64/release/bundle/`. Salin seluruh direktori bundle untuk menjalankannya, bukan hanya berkas eksekusinya.

Repositori tidak menyertakan berkas `.desktop`, jadi untuk asosiasi berkas dan tautan `fushi://` Anda perlu menulis dan mendaftarkannya sendiri. Fushi berjalan sebagai satu instans dalam satu sesi: meluncurkannya lagi akan menyerahkan berkas yang akan dibuka ke jendela yang sudah berjalan.

## Build saya tidak mau berjalan di mesin lain — bagaimana?

Jika berjalan baik di mesin build tetapi tidak di mesin lain, hampir selalu penyebabnya adalah pustaka runtime yang hilang. Periksa dengan urutan ini:

1. Di direktori bundle pada mesin target, jalankan `ldd ./fushi | grep "not found"`; apa pun yang tercantum berarti hilang. Normalnya hanya paket distribusi dari «Dependensi runtime lainnya» di atas yang hilang — pasanglah.
2. Jalankan `find lib -xtype l` untuk memastikan tidak ada tautan menggantung di bawah `lib/` yang menunjuk kembali ke mesin build. Pertahankan seluruh struktur direktori bundle saat menyalin: mesin kamus Fushi, mesin BitTorrent, pdfium, dan pustaka native lainnya dimuat lewat path absolut dari `lib/` di sebelah berkas eksekusi.
3. Perlu diingat bahwa pemeriksaan di mesin build selalu hijau: plugin mencatat path pencarian pustaka saat build yang menunjuk kembali ke direktori build. Untuk memastikan paket benar-benar bisa didistribusikan, verifikasi di mesin atau kontainer yang bersih.
4. Jika aplikasi berjalan tetapi pembaca atau jendela pencarian kata kosong, baca alasan yang ditampilkan di area tersebut: biasanya WPE belum terpasang, atau sistem melarang user namespace tanpa hak istimewa (lihat di atas).

Jika Anda mengemasnya untuk komunitas (misalnya di repositori distribusi), nyatakan dependensi runtime ini dalam paket dan sertakan berkas `.desktop` agar pengguna dapat membukanya dari menu segera setelah pemasangan.

## Hanya ingin di server Linux? Gunakan fushi_server

Jika mesin Linux Anda adalah NAS atau server yang tergeletak di sudut dan Anda tidak memerlukan aplikasi desktop, gunakan **fushi_server** secara langsung:

- Unduh `fushi_server-…-linux-x64.tar.gz` dari [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases) (kanal resmi, beta, dan debug dirilis otomatis bersama aplikasi) lalu ekstrak — ada juga image Docker resmi; mesin BitTorrent bawaan dan onnxruntime untuk OCR / pengenalan subtitle sudah disertakan;
- ia membutuhkan glibc 2.35 atau lebih baru (Debian 12 / Ubuntu 22.04 ke atas), serta ffmpeg / ffprobe di PATH atau path-nya diatur di konfigurasi;
- ia memiliki WebUI dan dapat memindai folder video / buku / manga Anda menjadi pustaka, meng-OCR seluruh volume manga, mengenali subtitle, dan mengunduh atas nama Anda; Fushi di ponsel dan komputer Anda dipasangkan dengannya lewat [Interkoneksi Fushi](/faq/interconnect.id) dan menjelajah serta men-streaming langsung darinya.

Untuk langkah penerapan, lihat [Apa itu server Fushi (fushi_server)?](/faq/server.id) Untuk platform lain, lihat [Platform apa saja yang didukung?](/faq/platforms.id) dan [Bagaimana cara memasang Fushi di Windows?](/faq/windows-install.id)
