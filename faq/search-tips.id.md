---
title: "Fushi tidak menemukan rilis anime atau manga? Cari dengan romaji atau judul Jepang"
description: "Di situs BT dan indexer, judul rilis hampir selalu berupa romaji (Sousou no Frieren), lalu judul asli Jepang; judul terjemahan jarang cocok. Di Fushi Anda menemukan karyanya dulu, lalu pencarian sumber daya otomatis memakai judul asli / alias karya tersebut; saat mengedit sendiri \"Kata kunci pencarian BT\", coba romaji > kana / kanji > Inggris, jangan pernah judul lokalisasi."
category: "Unduhan"
order: 97
date: 2026-11-30
lang: id
---

Mencari dengan judul terjemahan lalu tidak mendapat hasil bukan berarti tidak ada rilis: **situs indeks tidak mengindeks terjemahan**.

## Seperti apa judul rilis itu

Situs BT dan indexer Torznab yang Anda tambahkan ke Fushi (lihat [artikel BitTorrent](/faq/bittorrent.id)) sebagian besar dibagikan oleh pengunggah di seluruh dunia, dan nama serial dalam judulnya pertama-tama berupa **romaji**, baru kemudian bahasa Jepang:

```
[SubsPlease] Sousou no Frieren - 01 (1080p) [ABCD1234].mkv
[VCB-Studio] 葬送のフリーレン [01][Ma10p_1080p][x265_flac].mkv
Frieren - Beyond Journey's End S01E01 ...
```

Serial yang sama bisa muncul dalam ketiga penulisan, tetapi **romaji jauh lebih umum**, dan rilis fansub kebanyakan memakainya. Judul lokalisasi hanya muncul pada rilis segelintir grup lokal; mencari dengannya akan melewatkan sembilan dari sepuluh rilis.

## Mencari di Fushi

Mengunduh anime di Fushi selalu terdiri dari dua langkah: temukan dulu **karyanya**, lalu **rilisnya**.

1. Langkah pertama mencari di basis data metadata (kotak pencarian di **Jelajah → Jelajahi**, didukung AniList / TMDB dan lainnya), yang menemukan entri lewat judul bahasa Inggris, Jepang, romaji, atau Mandarin;
2. di halaman karya, "Cari sumber daya" menanyakan situs BT dan indexer yang sudah Anda tambahkan dengan **judul asli / alias** karya tersebut (romaji dan Jepang), jadi Anda tidak perlu menulis kueri. Dialog "Unduhan anime" yang terbuka saat Anda mengisi episode koleksi bekerja dengan cara yang sama: setelah serial dipilih, **Kata kunci pencarian BT** terisi judul aslinya, tinggal cari.

Jika hasilnya terlalu sedikit atau terlalu banyak noise (di dialog "Unduhan anime"), edit sendiri kuerinya. Panduan praktis:

- **Romaji dulu**: `Sousou no Frieren`, `Kimetsu no Yaiba`. Judul "Romaji" di AniList adalah penulisan yang paling sering dipakai situs indeks.
- **Judul asli Jepang kedua**: `葬送のフリーレン`; dipakai grup BD Jepang dan sebagian fansubber.
- **Judul resmi bahasa Inggris ketiga**: `Frieren: Beyond Journey's End`, umum pada WEB rip dari layanan streaming.
- **Bentuk singkat menemukan lebih banyak**: `Frieren` menghasilkan lebih banyak daripada judul lengkap; kalau terlalu pendek, hal yang tidak terkait ikut masuk.
- **Hilangkan notasi musim / episode**: `Season 2`, `S2`, `第二季` ditulis berbeda oleh setiap grup; cari judulnya lalu filter di hasil.
- **Judul terjemahan paling akhir**: hanya saat Anda mencari rilis bersubtitle dari grup lokal tertentu.

Rilis manga memakai judul romaji / Jepang dengan cara yang sama; katalog buku dan buku audio dicari dalam bahasa yang dipakai sumbernya (pencocokan subtitle Jimaku juga lewat AniList, jadi setelah serialnya benar, subtitle jarang meleset).

## Menulis romaji

Anda tidak perlu mempelajari aturannya, ada dua jalan pintas:

- salin judul dari halaman AniList / MAL;
- ketik kana dengan IME Jepang lalu baca romaji Hepburn-nya: し = shi, ち = chi, つ = tsu, ふ = fu, ん = n; vokal panjang biasanya dihilangkan (東京 = Tokyo), の ditulis no, partikel は ditulis wa. Beberapa judul memakai gaya Kunrei si / ti / tu; coba penulisan lainnya jika tidak ada hasil.

## Situasi umum

- **Serial ditemukan, nol rilis**: coba kueri yang lebih pendek; serial yang sangat lama atau tidak populer mungkin punya 0 seeder, lihat [artikel BT](/faq/bittorrent.id).
- **Hasilnya semua bersubtitle**: pilih filter "Mentah" di dialog "Unduhan anime", atau tambahkan `raw` ke kueri.
- **Manga hanya menampilkan chapter serial, tanpa volume**: volume biasanya ditulis `第01巻` / `v01`; coba judul Jepang ditambah `巻`.
- **Tidak ada hasil sama sekali**: pastikan Anda sudah menambahkan situs BT atau indexer Torznab dan "Gunakan untuk"-nya mencakup kategori yang tepat (Fushi tidak menyertakan situs BT); lihat [artikel BitTorrent](/faq/bittorrent.id).
