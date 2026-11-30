---
title: "SRT, ASS, VTT: apa bedanya format subtitle?"
description: "SRT hanya berisi waktu dan teks, paling sederhana dan universal; ASS menambahkan font, warna, posisi, dan efek serta menjadi standar fansub; VTT adalah versi web dari SRT. Fushi membaca semuanya, dan pencarian serta kartu memakai teks polos tanpa gaya."
category: "Dasar subtitle & video"
order: 210
date: 2026-11-30
lang: id
---

Setiap subtitle teks pada dasarnya adalah sebuah tabel: **baris ini ditampilkan dari detik ini sampai detik itu.** Format-format berbeda dalam seberapa banyak lagi yang bisa dimuat tabel itu.

| Format | Ekstensi | Bisa memuat | Sumber umum |
|---|---|---|---|
| SubRip | `.srt` | waktu + teks, paling banyak tebal / miring | rip streaming, Jimaku, dibuat otomatis |
| SubStation Alpha | `.ass` / `.ssa` | font, warna, outline, posisi, animasi, karaoke | grup fansub, BDRip |
| WebVTT | `.vtt` | waktu + teks, sedikit gaya | pemutar web, sumber online |

## SRT: yang paling sederhana

```
12
00:01:04,520 --> 00:01:07,180
魔法使いといえば、たったひとつ。
```

Nomor urut, waktu mulai dan selesai, teks: hanya itu. Tanpa font, tanpa posisi; tampilannya sepenuhnya diserahkan ke pemutar. Karena tidak membawa apa pun yang ekstra, ia **bekerja di mana saja dan siapa pun bisa mengeditnya**: memperbaiki salah ketik atau menggeser semuanya dua detik cukup dikerjakan dengan Notepad.

Subtitle bahasa Jepang dari Jimaku dan subtitle yang diekstrak dari Netflix serta layanan streaming lain sebagian besar berformat SRT.

## ASS: standar fansub

```
[V4+ Styles]
Style: Default,Noto Sans JP,60,&H00FFFFFF,...

[Events]
Dialogue: 0,0:01:04.52,0:01:07.18,Default,,0,0,0,,{\an8}魔法使いといえば、たったひとつ。
```

File ASS lebih dulu mendefinisikan **gaya** (font, ukuran, warna, outline, bayangan) dan tiap baris merujuk ke salah satunya; teks juga bisa berisi **tag override** seperti `{\an8}`: menaruh baris di bagian atas layar, mengubah warna, memudar masuk dan keluar, pewarnaan karaoke karakter demi karakter. Terjemahan papan tanda, pesan teks, dan lirik OP/ED semuanya bergantung pada ini, sehingga hampir semua rilis fansub berformat ASS. `.ssa` adalah versi lamanya; pemutar yang bisa membaca salah satunya bisa membaca keduanya.

Harganya, ia menuntut lebih banyak dari pemutar: satu file ASS bisa tampak berbeda di pemutar yang berbeda, dan font yang hilang akan diganti dengan font bawaan.

## VTT: SRT untuk web

```
WEBVTT

00:01:04.520 --> 00:01:07.180
魔法使いといえば、たったひとつ。
```

Hampir identik dengan SRT, dirancang untuk elemen `<video>` di browser (titik, bukan koma, pada waktu, dan ada header `WEBVTT`). Pemutar web dan trek subtitle yang menyertai sumber online Aniyomi hampir selalu berformat VTT.

## Apa bedanya di Fushi?

**Tidak ada yang penting**: Fushi membaca keempatnya (SRT, ASS, SSA, VTT), baik sebagai file eksternal maupun trek yang tertanam di mkv. **LRC** (format lirik: hanya stempel waktu dan teks) juga didukung, untuk buku audio dan musik, bukan subtitle video.

Hal pertama yang Fushi lakukan pada subtitle adalah **memisahkan gaya dari teks**: pencarian, pembuatan kartu, dan apa yang ditulis ke kartu (di ulasan Fushi atau di Anki) adalah teks polos; tag seperti `{\an8}` tidak pernah bocor ke dalam kalimat. Sebagian gaya ASS ditampilkan (perataan `\an`, `\pos`, miring dan tebal, warna, ukuran, pemisah baris); karaoke, animasi, dan gambar vektor dibuang tanpa pemberitahuan. Subtitle Fushi adalah lapisan karakter yang bisa diketuk dan tidak bisa dilukis ke dalam gambar seperti yang dilakukan mpv, atau ketukan tidak akan berfungsi lagi.

Jadi untuk bahasa Jepang, **jangan memilih berdasarkan format**, pilih berdasarkan isi: satu subtitle Jepang yang barisnya cocok dengan dialog lebih berharga daripada efek apa pun. ASS bahasa Inggris dengan gaya indah dari grup fansub hanyalah referensi; untuk membuat kartu Anda butuh yang bahasa Jepang.

## Catatan: subtitle grafis

PGS (Blu-ray) dan VobSub (DVD) bukan teks melainkan bitmap dan tidak punya «format» dalam arti sebenarnya: Fushi menampilkannya dan, setelah Anda menjeda, menjalankan OCR agar Anda bisa mengetuk untuk mencari, atau mengubah seluruh trek menjadi subtitle teks dengan OCR; lihat [subtitle eksternal, tertanam, dan hardsub](/faq/subtitle-types.id).
