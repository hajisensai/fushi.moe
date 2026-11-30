---
title: "Bagaimana cara memutar anime dari server Jellyfin / Emby / Plex di Fushi?"
description: "Pengaturan → Layanan daring → Jellyfin · Emby (atau Plex): masukkan alamat server lalu masuk. Setelah itu, jelajahi folder milik server sendiri di bagian «Server media» pada pustaka video; video diputar lewat streaming langsung, trek subtitle tetap bisa diketuk untuk mencari kata dan membuat kartu, dan progres tontonan disinkronkan dua arah dengan server. Berfungsi di Windows, macOS, Linux, Android, dan iOS."
category: "Video"
order: 82
date: 2026-11-30
lang: id
---

Jika Anda menjalankan Jellyfin, Emby, atau Plex di rumah, Anda tidak perlu menyalin anime ke Fushi lagi: masuk sekali, dan video di server langsung diputar di dalam Fushi — ketuk kata, buat kartu seperti biasa. Jellyfin dan Emby memakai API yang sama, jadi langkah di bawah berlaku untuk keduanya; Plex ada di bagian akhir. (Belum tahu apa itu? Mulailah dengan [Apa itu Jellyfin, Emby, dan Plex?](/faq/media-servers.id).)

## Sebelum mulai

- Server sudah terpasang, sudah memindai pustakanya, dan Anda bisa melihat anime Anda di UI web atau aplikasi milik server itu sendiri.
- Anda tahu alamat server: di LAN biasanya `http://192.168.x.x:8096` (Jellyfin dan Emby sama-sama memakai port 8096 secara bawaan; Jellyfin dengan HTTPS aktif memakai 8920; di balik reverse proxy berupa domain Anda sendiri). Di ponsel gunakan alamat IP — Android dan iOS tidak bisa me-resolve nama `.local` atau nama komputer Windows.
- Akun di server (nama pengguna + kata sandi). Pengguna Emby yang masuk lewat Emby Connect memerlukan kata sandi lokal yang diatur di server untuk pengguna tersebut.

## Langkah 1: masuk

**Pengaturan → Layanan daring → Jellyfin · Emby**

1. Ketuk **Tambah server** dan masukkan alamat di atas sebagai **URL server**. Waspadai titik dua dan titik lebar penuh jika Anda mengetik dengan metode input CJK.
2. Masukkan nama pengguna dan kata sandi lalu tekan **Masuk**. Jika berhasil, server muncul di «Server yang sudah masuk». Anda bisa masuk ke beberapa server.

Token masuk disimpan di perangkat; **Keluar** menghapusnya beserta cache server itu.

Jika satu server punya beberapa alamat (LAN, publik, reverse proxy), tambahkan di **Rute** miliknya dengan «Tambah rute» dan beralihlah kapan saja; login berlaku di setiap rute.

## Langkah 2: jelajahi di bagian «Server media»

Pustaka video memiliki bagian **Server media** di paling atas: server → pustaka → serial → musim → episode, menjelajahi pohon folder milik server sendiri, ditambah «Cari di server ini». Ketuk sebuah episode:

- **Streaming langsung**: tanpa transcoding; server mengalirkan berkas aslinya dan pemutar Fushi sendiri yang mendekodenya, jadi HEVC / 10-bit / mkv tidak masalah.
- **Subtitle**: subtitle teks milik server untuk video itu (`.srt` / `.ass` eksternal, atau trek teks di dalam mkv) diambil otomatis dan dimuat sebagai subtitle eksternal — **bisa diketuk dan bisa dipakai membuat kartu**. Trek grafis seperti PGS tidak berisi teks dan memerlukan OCR, lihat [subtitle eksternal, tertanam, dan hardcode](/faq/subtitle-types.id). Tidak ada subtitle bahasa Jepang di server? Impor secara manual atau biarkan Jimaku mencocokkannya, sama seperti video lokal.
- **Sinkronisasi progres dua arah**: server mencatat posisi Anda (setiap 10 detik, seperti klien web Jellyfin) dan Fushi membaca titik lanjut dari server — berhenti di tengah pada aplikasi Jellyfin di ponsel, dan Fushi melanjutkan dari situ, begitu juga sebaliknya.
- **Unduh ke perangkat ini**: untuk menonton offline atau mengekspor klip, unduh seluruh berkas dari menu kartu; ekspor klip hanya berfungsi untuk berkas lokal.
- Membuat kartu dari stream lebih lambat; «Pengaturan → Pembuatan Kartu → Mining video online» memungkinkan Anda membuat kartu di latar belakang atau setelah menonton, lihat [artikel streaming](/faq/anime-online.id).

## Menggabungkan dengan video lokal

Secara bawaan, item server media hanya ada di bagian «Server media». Agar muncul berdampingan dengan video lokal di tampilan beranda, serial, dan semua video, aktifkan **Tampilkan di pustaka video** di pengaturan server, lalu atur dua opsi jika perlu:

- **Pustaka yang didaftarkan**: tidak ada yang dicentang = semua pustaka video. Pada server besar (puluhan ribu item, atau server publik) **centang hanya satu atau dua pustaka yang benar-benar Anda tonton** — menggabungkan berarti memuat daftar server halaman demi halaman, dan menyusuri seluruh server itu lambat serta bisa terlihat seperti penyalahgunaan oleh server.
- **Daftarkan item otomatis saat masuk Video**: pada server yang sangat besar, matikan dan daftarkan hanya saat Anda **tarik untuk menyegarkan** di pustaka video.

## Plex

**Pengaturan → Layanan daring → Plex**: **Masuk dengan Plex** (beri otorisasi Fushi di browser; server akun yang dapat dijangkau ditambahkan otomatis), atau **Hubungkan manual** dengan alamat server dan X-Plex-Token. Lalu jelajahi di bagian «Server media» yang sama; pemutaran mengalirkan berkas asli secara langsung tanpa transcoding Plex. Progres tontonan juga disinkronkan dengan server Plex: posisi Anda disimpan saat menonton, dan episode ditandai sudah ditonton setelah melewati 90%.

## Musik juga

Artikel ini tentang video. Pustaka musik di server Anda juga bisa diputar di modul musik Fushi: server Jellyfin / Emby yang Anda masuki di sini otomatis tercantum di pengaturan server musik, tempat sebuah sakelar menambahkan album mereka ke pustaka Anda; server OpenSubsonic seperti Navidrome ditambahkan terpisah di sana. Sejak 3.4.0, album, unduhan offline, favorit, dan lirik dari server sudah didukung; lihat [musik](/faq/music.id).

## Situasi umum

- **Gagal masuk**: buka dulu alamat yang sama di browser ponsel / desktop untuk memastikan dapat dimuat; sertakan port; di balik reverse proxy dengan HTTPS gunakan `https://`; untuk Jellyfin / Emby, nama pengguna dan kata sandi adalah akun server, bukan akun cloud seperti Emby Connect.
- **Daftarnya kosong**: pustaka bukan bertipe video (di Jellyfin, tipe pustaka harus Film / Acara / Konten campuran); pada mode campuran, «daftar otomatis» juga mungkin mati — tarik untuk menyegarkan.
- **Mode campuran hanya menampilkan sebagian server**: server dengan ratusan ribu item memicu pemutus sirkuit paginasi, dan Fushi memberi tahu bahwa daftarnya tidak lengkap; centang lebih sedikit pustaka, atau cukup jelajahi di bagian «Server media».
- **Server menolak aplikasi**: beberapa server hanya mengizinkan klien tertentu; tanyakan kepada administrator server.
- **Tidak mau menjalankan server sama sekali**: Fushi di komputer Anda bisa menjadi host sendiri, lihat [Interkoneksi Fushi](/faq/interconnect.id).
