---
title: "Bagaimana cara memasang Fushi di iOS? Mengapa di iPhone tidak ada Jelajahi dan sumber online?"
description: "Fushi untuk iPhone / iPad dipasang lewat TestFlight dan membutuhkan iOS 15.1 atau lebih baru. Menurut aturan peninjauan App Store, versi iOS tidak memiliki modul Jelajah: tidak ada halaman Jelajahi, tidak ada sumber manga / video / novel online, dan tidak ada pusat unduhan. Light novel, manga, dan anime yang diimpor secara lokal berfungsi seperti biasa, dan pencarian kata serta pembuatan kartu, ulasan Fushi, server media, dan interkoneksi semuanya tersedia; halaman Gim adalah klien streaming."
category: "Instalasi & pengaturan"
order: 41.4
date: 2026-11-30
lang: id
---

Fushi di iPhone dan iPad dipasang lewat **TestFlight** dan membutuhkan **iOS 15.1 atau lebih baru**. Antarmuka, pembaca, dan pemutarnya sama seperti di platform lain, tetapi aturan App Store mengecualikan beberapa jenis fitur. Berikut ini: pertama cara memasangnya, lalu apa saja yang tidak ada, alasannya, dan cara mengakalinya.

## Bagaimana cara memasangnya di iPhone / iPad?

1. Pasang aplikasi **TestFlight** dari Apple lewat App Store.
2. Di iPhone / iPad Anda, buka tautan undangan TestFlight publik Fushi: [testflight.apple.com/join/j88d69jx](https://testflight.apple.com/join/j88d69jx) (baris iOS di [halaman unduhan](/id/download) juga bertuliskan "Pasang lewat TestFlight").
3. Di TestFlight, ketuk "Terima" → "Instal"; setelah itu Fushi muncul di layar utama.
4. Peluncuran pertama membuka panduan awal: pilih bahasa dan tema, pilih fitur, pasang paket rekomendasi, lalu pilih "Cara mengulas". Defaultnya adalah **Ulasan Fushi**, yang juga tertanam di iOS, dan kartu yang Anda buat langsung masuk ke ulasan; lihat [Bisakah saya mengulas tanpa Anki?](/faq/srs.id)
   - **Jika Anda lebih suka tetap memakai Anki**: ketuk "Pakai Anki saja…" pada langkah itu; di iOS ini menghubungkan AnkiMobile; lihat [Bagaimana cara menghubungkan Anki?](/faq/anki.id)

**Pembaruan**: versi baru dikirim lewat TestFlight, biasanya beberapa hari lebih lambat daripada platform lain (karena harus melewati pemrosesan Apple lebih dulu). Di Fushi, buka **Pengaturan → Sistem dan tentang** lalu ketuk "Periksa pembaruan"; jika ada versi baru, muncul tombol "Buka TestFlight" yang membawa Anda ke sana untuk memperbarui. iOS tidak mengizinkan pemasangan dari dalam aplikasi, jadi tidak ada sakelar "Pasang pembaruan otomatis".

GitHub Releases juga memiliki `fushi-<version>-ios.ipa`. Paket itu **tidak ditandatangani** dan hanya untuk orang yang menandatangani dan memasang aplikasi sendiri (sideload); semua orang lain sebaiknya memakai TestFlight. Pemasangan sideload memiliki fitur yang sama dengan versi TestFlight — batasan di bawah juga berlaku untuknya.

## Fitur apa saja yang tidak ada di iOS?

Versi iOS tidak memiliki modul **Jelajah**. Secara konkret, tidak satu pun dari berikut ini tersedia di iPhone / iPad:

| Yang tidak ada | Apa itu di platform lain |
|---|---|
| **Jelajahi** | Tab "Jelajahi" pada modul Jelajah, serta sub-tab "Jelajahi" di setiap halaman pustaka (buku, manga, video, gim); sumber penemuan eksternal bawaan dan pengindeks sumber daya video (server yang alamatnya Anda masukkan sendiri — OPDS, AList / OpenList, Kavita, Audiobookshelf — tidak terpengaruh dan tetap bisa dijelajahi, dibaca, dan diunduh ke perangkat) |
| **Sumber manga online** | Ekstensi Mihon dan unduhan volume dari mokuro.moe; lihat [Bagaimana cara membaca manga online dan meng-OCR teksnya untuk membuat kartu?](/faq/manga-online.id) |
| **Sumber video online** | Ekstensi Aniyomi; lihat [Bagaimana cara menonton anime lewat sumber video?](/faq/anime-online.id) |
| **Sumber novel online** | Plugin LNReader |
| **Pusat unduhan** | Antrean unduhan BitTorrent / magnet / tautan langsung, termasuk qBittorrent eksternal |
| **Sumber musik online** | Sumber plugin di modul musik yang terhubung ke platform musik pihak ketiga, dan sumber YouTube bawaan (pustaka lokal dan server Jellyfin / Subsonic milik Anda sendiri berfungsi seperti biasa) |
| **Dekripsi AACS Blu-ray** | Cakram Blu-ray terenkripsi tidak bisa diputar langsung (salinan yang sudah didekripsi dan cakram tanpa enkripsi diputar seperti biasa) |

"Unduhan AI", yang ada di halaman Jelajahi, juga tidak ada; lihat [Apa itu unduhan AI?](/faq/ai-download.id)

## Mengapa tidak ada? Bukan karena iOS tidak mampu

Tidak satu pun dari ini mustahil secara teknis — kode yang sama berjalan di Android, Windows, dan macOS. Alasannya adalah **pedoman peninjauan App Store tidak mengizinkan** jenis fitur ini: indeks konten pihak ketiga dan sumber torrent bawaan, host sumber konten yang memuat repositori ekstensi pihak ketiga sembarang saat dijalankan (ekstensi Mihon / Aniyomi, plugin LNReader — pluginnya sendiri adalah kode pihak ketiga), pengunduh BitTorrent / magnet serbaguna, dan penghapusan perlindungan salin pada cakram, semuanya membuat aplikasi ditolak.

Karena itu Fushi menghapus persis kemampuan-kemampuan ini dari versi iOS dan tidak ada yang lain; keempat platform lainnya tidak didistribusikan lewat toko dan sama sekali tidak terpengaruh. Yang menentukan adalah "apakah ini iOS?", bukan apakah Anda memasang lewat TestFlight atau sideload.

## Apa yang tetap ada di iOS?

Selain yang ada di tabel itu, semuanya berfungsi seperti di platform lain:

- **Impor lokal, membaca, dan memutar**: light novel EPUB, manga, video dan anime lokal, serta buku audio semuanya bisa diimpor; pembaca, pemutar video, ketuk-untuk-cari-kata, dan subtitle dwibahasa semuanya ada.
- **Impor dari app File** (sejak 3.4.0): di app File, taruh berkas ke folder Buku / Manga / Video di Di iPhone (atau iPad) › Fushi, lalu kembali ke Fushi dan ketuk "Impor dari app File" di halaman impor untuk mengimpornya sekaligus; berkas yang disalin ke tingkat teratas folder Fushi lewat Berbagi File iTunes di komputer diimpor setelah Fushi menanyakannya kepada Anda.
- **Kamus dan pembuatan kartu**: impor kamus, paket rekomendasi, popup pencarian, dan kartu sekali ketuk (dengan kalimat, tangkapan layar, dan audio asli); lihat [Sudah terpasang — bagaimana cara membuat kartu sambil menonton anime?](/faq/first-card.id)
- **Ulasan Fushi**: cara mengulas secara default; pengulangan berjarak bawaan juga berfungsi di iOS dan kartu yang Anda buat langsung masuk ke ulasan; lihat [Bisakah saya mengulas tanpa Anki?](/faq/srs.id). Jika Anda lebih suka tetap memakai Anki, ubah "Tujuan mining" ke Anki di **Pengaturan → Pembuatan Kartu** dan buat kartu ke AnkiMobile.
- **Server media**: hubungkan, jelajahi, dan putar dari Jellyfin / Emby / Plex seperti biasa; lihat [Apa itu Jellyfin, Emby, dan Plex?](/faq/media-servers.id)
- **Interkoneksi Fushi**: pasangkan dengan komputer atau [server Fushi](/faq/server.id) untuk menjelajahi pustaka medianya, streaming darinya, dan menyinkronkan progres serta cadangan.
- **Halaman Gim adalah klien streaming**: penangkapan teks / suara Galgame hanya untuk Windows; di iPhone / iPad halaman "Gim" menampilkan pustaka gim dari PC Windows yang dipasangkan, memungkinkan Anda meluncurkan gim dari jarak jauh dan men-streaming-nya ke Anda, dengan kartu dibuat di PC.

## Lalu bagaimana menonton konten online di iPhone?

Cara paling mulus adalah membiarkan perangkat lain menjadi "sumber" sementara iPhone hanya menonton:

1. Gunakan sumber online atau fitur unduhan Fushi di komputer Windows / Mac untuk membawa buku, manga, dan anime ke pustaka lokal; jika Anda punya NAS, [server Fushi](/faq/server.id) di sana juga bisa mengunduh dan mengimpor untuk Anda.
2. Jadikan komputer atau server itu sebagai host, lalu pasangkan iPhone dengannya lewat [Interkoneksi Fushi](/faq/interconnect.id) (iPhone adalah klien); kemudian jelajahi pustakanya, streaming, dan sinkronkan progres langsung di iPhone.
3. Atau taruh konten di Jellyfin / Emby / Plex milik Anda sendiri dan tonton di iPhone sebagai server media.

Dengan begitu semua yang ada di iPhone adalah "pustaka Anda sendiri", di luar apa yang dibatasi aturan peninjauan, dan pencarian kata serta pembuatan kartu berfungsi persis sama. Untuk gambaran semua platform, lihat [Platform apa saja yang didukung?](/faq/platforms.id); untuk pemasangan di platform lain, lihat [Bagaimana cara memasang Fushi di Android?](/faq/android-install.id) dan [Bagaimana cara memasang Fushi di macOS?](/faq/macos-install.id)
