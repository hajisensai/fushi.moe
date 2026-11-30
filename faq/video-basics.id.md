---
title: "MKV, MP4, H.264, HEVC, 1080p… apa arti istilah video ini?"
description: "Kontainer (mkv / mp4) adalah kotak tempat semuanya dikemas, codec (H.264 / HEVC / AV1) adalah cara gambar dikompresi, 1080p adalah resolusi, dan bitrate menentukan ketajaman serta ukuran file. Mengetahui ini sudah cukup untuk memilih rilisan."
category: "Dasar subtitle & video"
order: 220
date: 2026-09-20
lang: id
---

File video sebenarnya adalah beberapa hal yang dikemas bersama: **gambar**, **suara**, **subtitle**, dan **kotak** yang menampungnya. Rangkaian singkatan dalam nama rilisan menunjukkan jenis apa yang dipakai untuk masing-masing.

## Kontainer: mkv dan mp4 adalah kotak

Ekstensi file menyebut **kontainer**, yaitu format yang menggabungkan stream video, track audio, track subtitle, dan chapter. Ekstensi ini tidak mengatakan apa pun tentang kualitas gambar.

- **MKV** (Matroska): bisa menampung apa saja, track audio dan subtitle dalam jumlah berapa pun, font terlampir, chapter. BDRip anime dan rilisan fansub hampir semuanya mkv.
- **MP4**: paling kompatibel (ponsel, browser, dan TV memutarnya langsung), tetapi dukungan subtitlenya lemah dan hanya beberapa format subtitle yang muat di dalamnya. Video streaming dan video situs online kebanyakan mp4.
- **WebM**: mkv versi ringkas untuk web, hanya berisi codec terbuka seperti VP9 / AV1.

mkv dan mp4 dari serial yang sama bisa memiliki gambar yang identik; hanya kotaknya yang berbeda.

## Codec: H.264, HEVC, AV1 adalah metode kompresi

Video mentah terlalu besar untuk disimpan; **codec** adalah algoritma yang memperkecilnya. Codec yang lebih baru menghasilkan file lebih kecil pada kualitas yang sama, tetapi butuh lebih banyak CPU / GPU untuk mendekode.

| Codec | Juga dikenal sebagai | Catatan |
|---|---|---|
| H.264 | AVC, x264 | Lama dan universal; semua perangkat mendekodenya dengan perangkat keras |
| H.265 | HEVC, x265 | 30–40% lebih kecil daripada H.264 pada kualitas yang sama; arus utama BDRip |
| AV1 | — | Lebih kecil lagi, terbuka dan bebas royalti; perangkat lama tidak bisa mendekodenya |

**x264 / x265** dalam nama rilisan adalah nama encoder dan berarti H.264 / HEVC. **Hi10P / 10-bit** berarti setiap komponen warna disimpan dengan 10 bit, sehingga gradasi (langit, bayangan) tidak berpita; para encoder anime menyukainya, tetapi ponsel lama mungkin tidak punya dekode perangkat keras untuk H.264 10-bit dan jadi tersendat.

## Resolusi: 1080p, 720p, 4K

Dimensi piksel gambar. **1080p** = 1920×1080, **720p** = 1280×720, **4K / 2160p** = 3840×2160; huruf p berarti progresif, huruf i pada **1080i** berarti interlaced, yang umum pada rekaman TV.

Perlu diingat bahwa sebagian besar anime Jepang sebenarnya diproduksi di kisaran 720p hingga 900p dan «Blu-ray 1080p» adalah hasil upscale. BDRip 720p biasanya sudah lebih dari cukup untuk menonton; 1080p terutama memberi gambar yang lebih stabil dan subtitle yang lebih tajam.

## Bitrate: ketajaman dan ukuran

**Bitrate** adalah jumlah data per detik yang dipakai untuk gambar, dalam Mbps. Pada 1080p yang sama, stream 2 Mbps dan BDRip 15 Mbps tampak jelas berbeda: adegan gelap yang menjadi bubur dan gerakan cepat yang pecah menjadi blok sama-sama tanda bitrate terlalu rendah.

Ukuran file ≈ bitrate × durasi: satu episode 24 menit berukuran beberapa ratus MB sebagai WEB rip streaming dan satu atau dua GB sebagai BDRip, dan seluruh selisihnya adalah bitrate.

## Frame rate: 23,976 dan 24

Jumlah frame per detik. Anime hampir selalu **23,976 fps** (warisan standar TV); beberapa rilisan menyebut 24. Selisihnya 0,1%, tetapi jika subtitle dibuat untuk frame rate yang lain, subtitle itu **bergeser beberapa detik sepanjang satu episode**, salah satu penyebab umum [subtitle tidak sinkron](/faq/subtitle-sync.id).

## Audio: FLAC, AAC, 2.0 / 5.1

- **FLAC**: lossless, umum pada BDRip, berukuran besar; **AAC / Opus**: lossy, dipakai streaming dan encode kecil; **AC3 / DTS**: format surround yang lebih lama.
- **2.0** adalah stereo, **5.1** adalah surround. Satu mkv bisa membawa track bahasa Jepang dan dubbing bahasa Inggris sekaligus, yang dialihkan di pemutar.

Untuk belajar bahasa Jepang, hanya track asli berbahasa Jepang yang penting; formatnya tidak.

## Contoh

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Kontainer mkv, 1080p, 10-bit (Ma10p), HEVC (x265), audio FLAC lossless. Selengkapnya tentang bagian lain dari nama rilisan ada di [cara membaca nama rilisan](/faq/release-names.id).

## Yang penting untuk Fushi

Pemutar Fushi dibangun di atas libmpv dan memutar hampir semua kontainer dan codec di atas. Yang perlu diperhatikan saat memilih rilisan adalah **subtitle**: apakah ada track teks bahasa Jepang di dalam mkv, apakah ada `.srt` / `.ass` di sebelahnya; lihat [subtitle eksternal, tertanam, dan hardsub](/faq/subtitle-types.id).
