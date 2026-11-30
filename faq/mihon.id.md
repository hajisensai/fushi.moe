---
title: "Apa itu ekstensi Mihon / Aniyomi? Bagaimana cara menambah repositori dan memasang sumber?"
description: "Manga, video, dan novel berbagi satu sistem ekstensi sumber online: ekstensi Mihon untuk manga, ekstensi Aniyomi untuk video (keduanya APK), plugin LNReader untuk novel. Semuanya dipasang di «Jelajah → Sumber → Ekstensi»: Fushi tidak menyertakan repositori apa pun, jadi tambahkan dulu URL repositori sendiri (atau impor APK lokal), lalu pasang dari daftar. Tersedia di Windows, macOS, Linux, dan Android, tidak di iOS."
category: "Ekstensi (Mihon / Aniyomi)"
order: 100
date: 2026-11-30
lang: id
---

Fushi memiliki sistem ekstensi bawaan yang kompatibel dengan [Mihon](https://mihon.app/), dipakai bersama oleh manga dan video, ditambah satu sistem terpisah untuk novel:

- **Manga**: pasang APK ekstensi sumber manga Mihon (keluarga Tachiyomi);
- **Video**: pasang APK ekstensi sumber video Aniyomi (extensions-lib 14–17); episode diputar di pemutar bawaan;
- **Novel**: pasang plugin [LNReader](https://github.com/LNReader/lnreader-plugins) untuk membaca online atau mengunduh bab sebagai EPUB ke rak buku Anda.

Sebuah **ekstensi** adalah satu APK yang berisi satu atau beberapa **sumber** (adaptor untuk situs web tertentu). Setelah ekstensi dipasang, sumbernya muncul di daftar sumber online; pencarian dan pengambilan daftar bab / episode dilakukan oleh sumber langsung ke situsnya. Ekstensi tidak dikelola oleh Fushi — ekstensi berasal dari **repositori ekstensi** komunitas.

**Windows, macOS, Linux, dan Android didukung; versi iOS tidak memiliki fitur sumber online karena aturan App Store.**

## Langkah 1: buka daftar ekstensi

Bilah bawah **Jelajah → Sumber**, beralih ke **Ekstensi** di sisi kanan, lalu pilih novel / manga / video di bagian atas. Tab «Sumber» di bagian atas pustaka manga, pustaka video, dan rak buku adalah halaman yang sama.

Ketiganya **tidak menyertakan repositori ekstensi bawaan** (pada instalasi baru daftar repositori kosong; repositori yang Anda pakai sebelum pembaruan tetap ada sebagai entri biasa yang dapat dihapus). Untuk memasang sumber, ketuk **Repositori** di header dan pilih salah satu dari dua cara:

- **Tambah toko ekstensi**: tempel URL repositori yang kompatibel dengan Mihon / Aniyomi (biasanya tautan yang berakhiran `index.min.json`). «This repository returned 0 extensions» paling sering berarti URL menunjuk ke indeks berformat lama; gunakan URL baru yang disediakan repositori.
- **Impor APK lokal**: sudah punya APK ekstensi sebuah sumber? Impor filenya langsung.

## Langkah 2: pasang sumber

Daftar ekstensi dapat difilter menurut **bahasa** (belajar bahasa Jepang: filter bahasa Jepang, biasanya `ja`) dan diurutkan menurut popularitas (jumlah unduhan), dan setiap ekstensi dapat diperluas untuk menampilkan sumber di dalamnya.

- Tekan **Instal**. Ekstensi pertama dari seorang penanda tangan akan menampilkan «Percayai penanda tangan ekstensi?» beserta SHA-256 penanda tangan — ekstensi menjalankan kode dengan izin Fushi, jadi pasang hanya sumber yang Anda percayai.
- Ragu? **Pratinjau** dulu: menjalankan sumber sebelum dipasang dan menampilkan hasil pencarian serta daftar bab / episode; pratinjau bersifat hanya-baca dan tidak menulis apa pun ke pustaka Anda sampai Anda memilih untuk memasang.
- Beberapa sekaligus? Gunakan **Instal massal**; jika repositori memiliki versi lebih baru, **Perbarui semua**.

Sumber yang terpasang muncul di **Jelajah → Sumber → Sumber**; nonaktifkan atau hapus ekstensi yang tidak Anda pakai. Preferensi seperti kualitas dan bahasa ada di «Preferensi sumber» tiap ekstensi.

## Setelah terpasang

- Manga: cari → baca online atau tambahkan ke rak → kenali teks, lihat [Bagaimana cara membaca manga online dan mengenali teksnya dengan OCR untuk membuat kartu?](/faq/manga-online.id)
- Video: cari → ketuk sebuah episode → putar, lihat [Bagaimana cara streaming anime lewat sumber video?](/faq/anime-online.id)
- Novel: «Baca online» di halaman karya, atau «Unduh» rentang bab sebagai satu EPUB ke rak buku Anda.

## Situasi umum

- **Verifikasi situs**: beberapa situs berada di balik Cloudflare dan menampilkan halaman tantangan; lewati sekali di dalam dan pemuatan berlanjut otomatis.
- **Situs yang perlu login**: sumber memiliki «Masuk» — masuk di situs lalu ketuk «Selesai» untuk menyimpan sesi; di desktop Anda juga bisa «Impor dari browser» sesi yang sudah login.
- **Tidak ada hasil / gagal memuat**: periksa dulu apakah situsnya sendiri bisa dibuka. «Hapus data sumber» menghapus preferensi dan cookie sebuah sumber tanpa mencopot ekstensinya.
- **Pembaruan ekstensi**: jika repositori memiliki versi lebih baru, daftar ekstensi menandainya — tekan perbarui (dengan pengingat pembaruan ekstensi manga aktif, pusat pembaruan juga memberi tahu); mengubah URL repositori tidak memengaruhi ekstensi yang sudah terpasang.
