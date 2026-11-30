---
title: "Bagaimana cara streaming anime lewat sumber video?"
description: "Setelah ekstensi sumber video Aniyomi terpasang, cari serial di Jelajah → Sumber lalu ketuk sebuah episode: episode diputar di pemutar bawaan Fushi dan lanjut otomatis; jika stream membawa subtitle bahasa Jepang, Anda bisa mengetuk kata untuk mencarinya dan membuat kartu (secara default ke ulasan Fushi, atau ke Anki). Anda juga bisa menambahkan serial ke pustaka atau mengunduhnya. Windows, macOS, Linux, dan Android; tidak tersedia di iOS."
category: "Video"
order: 80
date: 2026-11-30
lang: id
---

Anda perlu memasang setidaknya satu ekstensi sumber video lebih dulu (lihat [Apa itu ekstensi Mihon / Aniyomi?](/faq/mihon.id)). Tersedia di Windows, macOS, Linux, dan Android; sesuai aturan App Store, versi iOS tidak memiliki sumber video online.

## Cari → ketuk episode → putar

Buka **Jelajah → Sumber**, beralih ke "Sumber" di sebelah kanan dan pilih "Video" (tab "Sumber" di bagian atas pustaka video adalah halaman yang sama), lalu buka sebuah sumber: Populer / Terbaru / Cari. Halaman serial menampilkan detail dan daftar **episode**; ketuk sebuah episode dan langsung masuk ke pemutar bawaan:

- pemutar memakai stream yang diurutkan pertama oleh ekstensi (atur preferensi kualitas / bahasa di preferensi sumber milik ekstensi itu sendiri); untuk berganti, pilih stream lain di menu **Kualitas** pada pemutar — pilihan Anda diingat untuk episode tersebut;
- episode berikutnya diputar otomatis di akhir; posisi pemutaran, posisi subtitle, dan offset sinkronisasi diingat per episode;
- "Buka di situs web" membawa Anda ke situs sumber.

## Dari mana subtitle berasal

Jika stream membawa trek subtitle (di ekosistem Aniyomi umumnya WebVTT), trek itu dimuat sebagai subtitle eksternal — **hanya subtitle bahasa Jepang yang memungkinkan Anda mengetuk kata dan membuat kartu**; bahasa yang Anda dapat bergantung pada situsnya. Jika situs hanya menyediakan subtitle bahasa Inggris / Mandarin, impor subtitle bahasa Jepang secara manual seperti pada video lokal ([Jimaku](https://jimaku.cc) memiliki sebagian besar serial) dan [sesuaikan waktunya](/faq/subtitle-sync.id) jika tidak pas.

## Menambahkan ke pustaka, mengunduh

Halaman serial juga memiliki:

- **Tambahkan ke pustaka video**: setiap episode menjadi entri online di pustaka video Anda, dikelompokkan menjadi satu koleksi per serial, sehingga Anda bisa langsung melanjutkan dari pustaka; mengetuk lagi hanya menambahkan episode baru. "Hapus dari pustaka video" hanya menghapus entri online — episode yang sudah diunduh tetap ada.
- **Unduh episode ini / Unduh semua**: menyimpan video secara lokal, dengan progres di **Jelajah → Unduhan**; setelah itu mengetuk episode tersebut akan memutar file lokal — offline, dan ekspor klip juga berfungsi.

## Membuat kartu dari video online

Membuat kartu dari stream harus mengambil audio dan frame saat itu juga, yang lebih lambat daripada file lokal, jadi setelah Anda mengetuk buat, popup pencarian langsung tertutup, video terus diputar, dan kartu dibuat di latar belakang. "Mining video online" di **Pengaturan → Pembuatan Kartu** menentukan tujuannya:

- **Di latar belakang** (default): begitu media siap, kartu langsung ditulis ke tujuan mining Anda (ulasan Fushi atau Anki); kegagalan dilaporkan dan bisa dicoba lagi;
- **Setelah menonton**: kartu menunggu di daftar tertunda dan ditulis bersamaan ke tujuan mining saat Anda keluar dari pemutar atau mengetuk "Tambahkan semua" — Anda bisa menghapus ketukan yang keliru lebih dulu.

## Bedanya dengan unduhan anime

Sumber online unggul dalam pemutaran instan; untuk subtitle bahasa Jepang Jimaku otomatis, langganan per episode, dan memilih rilisan sendiri, gunakan [unduhan anime](/faq/anime-download.id).

## Situasi umum

- **Tidak ada stream yang bisa diputar untuk episode ini**: tidak ada satu pun stream situs untuk episode itu yang bisa diselesaikan — coba stream lain, sumber lain, atau "Buka di situs web" untuk melihat apakah situsnya sendiri masih hidup.
- **Kualitas buruk / tersendat**: ganti stream di menu "Kualitas"; jika hanya ada satu stream, Anda mendapat apa yang diberikan situs.
- **Ekstensi sumber video tidak terpasang atau dinonaktifkan**: entri online di pustaka Anda bergantung pada ekstensi aslinya — pasang ulang atau aktifkan di "Jelajah → Sumber → Ekstensi".
- **Verifikasi situs / tidak ada yang ditemukan**: lihat [situasi umum di artikel ekstensi](/faq/mihon.id).
