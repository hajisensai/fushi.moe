---
title: "Subtitle eksternal, tertanam, dan hardsub: mana yang bisa dicari katanya di Fushi?"
description: "Eksternal = file subtitle terpisah di samping video; tertanam = trek subtitle yang bisa diganti di dalam mkv / mp4; hardsub = teks yang dilukis ke dalam gambar. File eksternal dan trek teks tertanam bisa langsung diketuk di Fushi untuk mencari kata dan membuat kartu; trek grafis dan hardsub hanyalah piksel, sehingga \"Kenali teks di layar saat dijeda\" (OCR) harus diaktifkan dulu sebelum kata bisa diketuk."
category: "Dasar subtitle & video"
order: 200
date: 2026-11-30
lang: id
---

Di mana sebuah subtitle berada menentukan apakah ia "teks" atau "gambar", dan itulah yang menentukan apakah Fushi bisa mencari kata dan membuat kartu darinya.

| | Lokasi | Bisa diganti | Berupa teks | Pencarian di Fushi |
|---|---|---|---|---|
| **Eksternal** | File terpisah di samping video (`.srt` / `.ass`…) | Ya | Ya | ✅ |
| **Tertanam** | Trek subtitle di dalam kontainer mkv / mp4 | Ya | Biasanya | ✅ (trek teks) / pencarian OCR saat dijeda (trek grafis) |
| **Hardsub** | Dilukis ke dalam frame video | Tidak | Tidak, berupa piksel | Tidak langsung; pencarian OCR saat dijeda setelah diaktifkan |

## Subtitle eksternal

Sebuah **file subtitle terpisah** di samping video, dengan nama sama tetapi ekstensi berbeda:

```
[Sub] Frieren - 01.mkv
[Sub] Frieren - 01.srt
[Sub] Frieren - 01.ja.ass
```

Saat membuka video, Fushi otomatis mencari `.srt` / `.ass` / `.ssa` / `.vtt` bernama sama di folder yang sama. File dengan tag bahasa diprioritaskan (jika belajar bahasa Jepang, `.ja.srt` lebih dulu), baru kemudian yang tanpa tag. Anda juga bisa mengimpor file subtitle apa pun secara manual di pemutar, atau membiarkan [Jimaku mencarikan satu](/faq/anime-download.id); subtitle yang diimpor dengan cara mana pun disalin ke folder milik Fushi dan diingat lintas episode dan setelah restart.

Eksternal adalah jenis yang paling fleksibel: mengganti, menggeser waktu, atau memperbaiki subtitle hanya menyentuh file kecilnya, tidak pernah videonya.

## Subtitle tertanam

Subtitle-nya adalah **sebuah trek yang dikemas di dalam kontainer**, bersama aliran video dan audio; pemutar bisa mengganti atau mematikannya. Satu mkv sering membawa beberapa: Jepang lengkap, "Signs & Songs" hanya untuk teks di layar dan lirik, Inggris, Mandarin…

Ada dua jenis trek tertanam, dan perbedaannya besar:

- **Trek teks** (ASS / SRT / WebVTT / mov_text): di baliknya tetap teks. Saat Fushi membuka video, ia mendaftar semua trek subtitle di kontainer; pilih satu dan trek itu diekstrak dengan ffmpeg dan berperilaku persis seperti file eksternal, termasuk pencarian kata.
- **Trek grafis** (PGS, VobSub): subtitle Blu-ray dan DVD adalah **gambar bitmap**, satu per baris, tanpa teks. Fushi menampilkannya sebagai subtitle di layar, dan menu subtitle memberi label trek semacam itu "Subtitle grafis · ditampilkan di video · jeda untuk cari kata (OCR)": **jeda**, dan Fushi meng-OCR teks di layar sehingga Anda bisa mengetuknya untuk mencari kata. Pengenalan ini nonaktif secara bawaan: saat pertama kali Anda menjeda pada subtitle grafis, Fushi menawarkan "Aktifkan", atau atur "Kenali teks di layar saat dijeda" ke "Hanya subtitle gambar" di grup "Subtitle tertanam" pada **Pengaturan → Video → Subtitle**. Untuk mencari kata saat memutar, "Ubah ke subtitle teks (OCR)" mengenali seluruh trek sekali, lalu bekerja seperti trek teks. "Buat subtitle" di "Meja kerja subtitle" pada menu subtitle juga bisa membuat subtitle teks dari audio.

BDRip buatan sendiri dan mkv fansub kebanyakan membawa trek teks; file hasil remux langsung dari Blu-ray sering hanya punya PGS.

## Hardsub

Subtitle **dilukis ke dalam frame saat encoding** dan sama menyatunya dengan gambar seperti karakter dan latar: tidak bisa dimatikan, diganti, atau diekstrak, dan tidak ada teks yang bisa diambil. Rip streaming dengan subtitle terjemahan dan video dari banyak situs online seperti ini.

Bagi Fushi, hardsub hanyalah gambar, sehingga tidak bisa diketuk seperti subtitle teks. Untuk baris yang sesekali muncul, atur **Pengaturan → Video → Subtitle → "Kenali teks di layar saat dijeda"** ke "Semua video": saat dijeda, Fushi meng-OCR teks di gambar dan Anda bisa mengetuknya untuk mencari kata (tombol "Kenali teks di layar" di pemutar atau tombol **O** menjalankannya sekali sesuai permintaan). Untuk mencari kata saat memutar, Anda memerlukan subtitle teks terpisah: subtitle eksternal ([Jimaku](https://jimaku.cc) memiliki subtitle bahasa Jepang untuk sebagian besar anime), atau yang dibuat dari audio dengan "Buat subtitle" di "Meja kerja subtitle" pada menu subtitle. Teks aslinya tetap ada di gambar; jika menghalangi, "Masker subtitle" di grup yang sama bisa menutupinya, dan penempatan "Pintar"-nya hanya menutup saat ada teks. Selengkapnya di [apakah subtitle grafis bisa dicari katanya](/faq/graphic-subtitles.id).

## Mengapa istilahnya sering tertukar

"Tertanam" dan "hardsub" (dalam bahasa Mandarin, 内封 dan 内嵌) terus-menerus tertukar di internet: "subtitle tertanam" menurut seseorang sering kali berarti jenis mkv yang bisa diganti. Satu uji sederhana menyelesaikannya: **jika pemutar bisa mematikannya, itu tertanam; jika tidak bisa, itu hardsub.**

## Memilih di Fushi

Menu subtitle pemutar mendaftar file eksternal dari folder dan trek tertanam dari kontainer bersama-sama; pilih yang mana saja. Jika belajar bahasa Jepang, pilih trek teks bahasa Jepang. Jika subtitle dan gambar tidak cocok, lihat [subtitle tidak sinkron](/faq/subtitle-sync.id).
